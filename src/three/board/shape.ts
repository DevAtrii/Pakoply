import { PLOT_OFFSET, ROAD_HALF, Road, TILE_COUNT, isPlaceTile, type P3 } from '../../content/road';

/** Where everything on the road sits. Plain geometry with no 3D library, so it can be tested. */

/** Along the road, then across it. Positive across is the right-hand side when driving. */
export type P2 = [along: number, across: number];

/** Height of the asphalt above the road line, and of the painted tiles on it. */
export const DECK = 0.12;
export const TILE_TOP = 0.2;
export const KERB_WIDTH = 0.17;
export const KERB_TOP = 0.24;
/** Asphalt left free on both sides of a painted tile. */
const MARGIN = 0.08;
const GAP = 0.3;
const LONGEST = 3.7;
const CORNER = 0.32;

const wrap = (angle: number): number => Math.atan2(Math.sin(angle), Math.cos(angle));

export interface TileShape {
  /** Pairs of left and right edge points in the world, from the start of the tile to its end. */
  rows: { left: P3; right: P3 }[];
  /** The same edge as one loop in the tile's own frame: right side forwards, then left side back. */
  outline: P2[];
  /** Matching world points. */
  edge: P3[];
}

export class Track {
  readonly road: Road;
  readonly shapes: TileShape[];
  /** Length of one tile step, and of the painted part. */
  readonly step: number;
  readonly half: number;

  constructor(road: Road) {
    this.road = road;
    this.step = road.length / TILE_COUNT;
    this.half = Math.min(this.step - GAP, LONGEST) / 2;
    this.shapes = road.tiles.map((_, index) => this.shape(index));
  }

  /** Direction of the road, evened out over about two units so tight corners do not twist the tiles. */
  private flow(lap: number): number {
    let [x, z] = [0, 0];
    for (const [off, weight] of [[-1, 0.5], [-0.5, 1], [0, 1.2], [0.5, 1], [1, 0.5]]) {
      const { heading } = this.road.at(lap + off / this.road.length);
      x += Math.cos(heading) * weight;
      z += Math.sin(heading) * weight;
    }
    return Math.atan2(z, x);
  }

  /** How sharply the road bends. Positive turns left. */
  bend(lap: number): number {
    const d = 0.5 / this.road.length;
    return wrap(this.flow(lap + d) - this.flow(lap - d));
  }

  /** A point beside the middle of the road. Inside a tight bend it stays closer, so kerbs never fold over themselves. */
  beside(lap: number, across: number): P3 {
    const spot = this.road.at(lap);
    const heading = this.flow(lap);
    const bend = this.bend(lap);
    let off = across;
    if (across * bend < 0) {
      // Eases towards the limit instead of stopping at it, which keeps the edge a smooth curve.
      const most = 1 / Math.abs(bend);
      const part = Math.abs(across) / most;
      off = Math.sign(across) * most * (part < 0.5 ? part : 0.5 + 0.42 * Math.tanh((part - 0.5) / 0.42));
    }
    return [spot.x + Math.sin(heading) * off, spot.y, spot.z + Math.cos(heading) * off];
  }

  /** World point to the frame of one tile. */
  local(index: number, x: number, z: number): P2 {
    const spot = this.road.tiles[index];
    const [dx, dz] = [x - spot.x, z - spot.z];
    return [dx * Math.cos(spot.heading) - dz * Math.sin(spot.heading), dx * Math.sin(spot.heading) + dz * Math.cos(spot.heading)];
  }

  world(index: number, [along, across]: P2): P3 {
    const spot = this.road.tiles[index];
    return [spot.x + along * Math.cos(spot.heading) + across * Math.sin(spot.heading), spot.y, spot.z - along * Math.sin(spot.heading) + across * Math.cos(spot.heading)];
  }

  private shape(index: number): TileShape {
    const { half } = this;
    const side = this.road.half - MARGIN;
    const round = [0, 22.5, 45, 67.5, 90].map((deg) => (deg * Math.PI) / 180);
    const start = round.map((t): P2 => [-half + CORNER * (1 - Math.cos(t)), side - CORNER * (1 - Math.sin(t))]);
    const middle = Array.from({ length: 5 }, (_, i): P2 => [(half - CORNER) * ((i + 1) / 3 - 1), side]);
    const cuts = [...start, ...middle, ...start.map(([s, w]): P2 => [-s, w]).reverse()];
    const rows = cuts.map(([along, wide]) => {
      const lap = index / TILE_COUNT + along / this.road.length;
      return { left: this.beside(lap, -wide), right: this.beside(lap, wide) };
    });
    const edge = [...rows.map((row) => row.right), ...rows.map((row) => row.left).reverse()];
    return { rows, edge, outline: edge.map(([x, , z]) => this.local(index, x, z)) };
  }

  /** Which tile a point on the ground belongs to, or null. */
  tileAt(x: number, y: number, z: number): number | null {
    let best: number | null = null;
    let near = Infinity;
    this.road.tiles.forEach((spot, index) => {
      const far = Math.hypot(spot.x - x, spot.z - z) + Math.abs(spot.y - y);
      if (far < near && far < 2.6) [best, near] = [index, far];
    });
    return best;
  }

  /** Free ground beside a special tile. `size` shrinks the model to fit between the road and the building plots. */
  sideSpot(index: number): { x: number; y: number; z: number; size: number } {
    const tile = this.road.tiles[index];
    const near = this.road.plots.filter((plot, i) => isPlaceTile(i) && Math.abs(plot.y - tile.y) < 2.5);
    const size = (x: number, z: number) =>
      Math.min(1, (this.road.clearance(x, z, tile.y) - this.road.half - KERB_WIDTH) / 1.1, ...near.map((plot) => (Math.hypot(plot.x - x, plot.z - z) - 1.05) / 1.1));
    // Sceneries keep the road's own spot empty, so another one is used only when that is too tight.
    const own = this.road.plots[index];
    let best = { x: own.x, y: tile.y, z: own.z, size: size(own.x, own.z) };
    if (best.size < 0.7) {
      for (const side of [1, -1]) {
        for (const slide of [0, 0.8, -0.8]) {
          const [x, , z] = this.world(index, [slide, (PLOT_OFFSET + 0.2 + this.road.half - ROAD_HALF) * side]);
          if (size(x, z) > best.size + 0.12) best = { x, y: tile.y, z, size: size(x, z) };
        }
      }
    }
    // In front of its tile a full-size model would cover the lettering.
    const most = best.z - tile.z > 1.5 ? 0.85 : 1;
    return { ...best, size: Math.max(0.45, Math.min(most, best.size)) };
  }

  /** How large the pad beside a place may be, from 0.6 to 1. Some plots stand close together. */
  padSize(index: number): number {
    const plot = this.road.plots[index];
    const gaps = this.road.plots.filter((other, i) => i !== index && isPlaceTile(i) && Math.abs(other.y - plot.y) < 2.5).map((other) => Math.hypot(other.x - plot.x, other.z - plot.z) / 2);
    const road = this.road.clearance(plot.x, plot.z, plot.y) - this.road.half - KERB_WIDTH;
    return Math.max(0.6, Math.min(1, road / 1.12, ...gaps.map((gap) => gap / 1.12)));
  }
}

export interface Slot {
  at: P2;
  size: number;
}
/** Tidy parking for `count` vehicles on one tile. `wide` is the size of the road. `far` is the across side that faces away from the camera. */
export function parking(count: number, far: number, wide = 1): Slot[] {
  if (count <= 1) return [{ at: [0, 0.34 * far * wide], size: 0.92 }];
  if (count === 2) return [-0.52, 0.52].map((across) => ({ at: [0, across * wide], size: 0.78 }));
  const lanes = Math.ceil(count / 2);
  const size = [0.66, 0.56, 0.48][lanes - 2] ?? 0.48;
  return Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / 2);
    const alone = i === count - 1 && count % 2 === 1;
    return { at: [alone ? 0 : i % 2 ? 0.68 : -0.68, ((row + 0.5) / lanes - 0.5) * 2.1 * wide] as P2, size };
  });
}

export const inside = ([x, y]: P2, shape: P2[]): boolean => {
  let hit = false;
  for (let i = 0, j = shape.length - 1; i < shape.length; j = i, i += 1) {
    const [[ax, ay], [bx, by]] = [shape[i], shape[j]];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) hit = !hit;
  }
  return hit;
};

/** The outline moved inwards. */
export function inset(shape: P2[], by: number): P2[] {
  const area = shape.reduce((sum, [x, y], i) => sum + x * shape[(i + 1) % shape.length][1] - shape[(i + 1) % shape.length][0] * y, 0);
  const side = Math.sign(area) || 1;
  return shape.map(([x, y], i) => {
    const [before, after] = [shape[(i + shape.length - 1) % shape.length], shape[(i + 1) % shape.length]];
    const [dx, dy] = [after[0] - before[0], after[1] - before[1]];
    const long = Math.hypot(dx, dy) || 1;
    return [x - (dy / long) * by * side, y + (dx / long) * by * side];
  });
}

export const middleOf = (shape: P2[]): P2 => {
  const [xs, ys] = [shape.map((p) => p[0]), shape.map((p) => p[1])];
  return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
};
