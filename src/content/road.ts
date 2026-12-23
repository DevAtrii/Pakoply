/** Pure geometry of a board's road. The 3D board, the scenery and the tests all use this one version. */

export const TILE_COUNT = 30;
/** Each city owns 6 tiles in a row: its Gate, 2 places, 1 special tile, 2 places. */
export const CITY_TILES = 6;
export const isPlaceTile = (index: number): boolean => index % CITY_TILES !== 0 && index % CITY_TILES !== 3;
/** Half the width of a normal road, in board units. A Road knows its own `half`. */
export const ROAD_HALF = 1.25;
/** Distance from the middle of a tile to the middle of the building plot beside it. */
export const PLOT_OFFSET = 2.55;

export type P3 = [x: number, y: number, z: number];
export interface Spot {
  x: number;
  y: number;
  z: number;
  /** Direction of travel. `rotation.y = heading` makes a model that faces +X look along the road. */
  heading: number;
}

const STEPS = 1200;
/** Two lanes side by side never come closer to each other than this, from kerb to kerb and a little more. */
const BETWEEN = 0.6;

export class Road {
  /** Length of one lap in board units. */
  readonly length: number;
  readonly tiles: Spot[];
  /** Where the building beside each tile stands. Only place tiles have buildings. */
  readonly plots: Spot[] = [];
  /** Half the width of this road. */
  readonly half: number;
  /** 1 is a normal road. May be less than what was asked for, where the lanes or buildings stand close together. */
  readonly size: number;
  private samples: P3[] = [];
  private far: number[] = [0];

  /** @param size How wide the road should be, where 1 is normal. */
  constructor(points: P3[], size = 1) {
    const n = points.length;
    for (let i = 0; i <= STEPS; i += 1) {
      const u = (i / STEPS) * n;
      const k = Math.floor(u) % n;
      const t = u - Math.floor(u);
      const [a, b, c, d] = [points[(k + n - 1) % n], points[k], points[(k + 1) % n], points[(k + 2) % n]];
      this.samples.push([0, 1, 2].map((axis) => 0.5 * (2 * b[axis] + (c[axis] - a[axis]) * t + (2 * a[axis] - 5 * b[axis] + 4 * c[axis] - d[axis]) * t * t + (3 * b[axis] - a[axis] - 3 * c[axis] + d[axis]) * t ** 3)) as P3);
      if (i > 0) this.far.push(this.far[i - 1] + Math.hypot(...this.samples[i].map((v, axis) => v - this.samples[i - 1][axis])));
    }
    this.length = this.far[STEPS];
    this.tiles = Array.from({ length: TILE_COUNT }, (_, index) => this.at(index / TILE_COUNT));
    const most = size > 1 ? (this.lanes() - BETWEEN) / 2 / ROAD_HALF : size;
    for (this.size = Math.max(Math.min(size, 1), Math.min(size, most)); ; this.size = Math.max(1, this.size - 0.05)) {
      this.half = ROAD_HALF * this.size;
      const tight = this.build();
      if (this.size <= 1 || tight > 0.5) break;
    }
  }

  /** Finds a building plot beside every tile. Returns the room between the road and the tightest one. */
  private build(): number {
    this.plots.length = 0;
    const offset = PLOT_OFFSET + this.half - ROAD_HALF;
    for (const tile of this.tiles) {
      const sides = [1, -1].flatMap((side) =>
        [0, 0.35, -0.35, 0.7].map((extra) => ({
          x: tile.x + Math.sin(tile.heading) * (offset + extra) * side,
          y: tile.y,
          z: tile.z + Math.cos(tile.heading) * (offset + extra) * side,
          heading: tile.heading,
        })),
      );
      const room = (spot: Spot): number => {
        const near = this.plots.filter((other, i) => isPlaceTile(i) && Math.abs(other.y - spot.y) < 2.5).map((other) => Math.hypot(other.x - spot.x, other.z - spot.z) - 2.2);
        return Math.min(0.4, this.clearance(spot.x, spot.z, spot.y) - this.half - 1, ...near);
      };
      this.plots.push(sides.reduce((best, spot) => (room(spot) > room(best) + 0.001 ? spot : best)));
    }
    return Math.min(...this.plots.filter((_, i) => isPlaceTile(i)).map((plot) => this.clearance(plot.x, plot.z, plot.y) - this.half));
  }

  /** The smallest distance between the middles of two pieces of road that only pass each other. */
  private lanes(): number {
    const spots = Array.from({ length: 300 }, (_, i) => this.at(i / 300));
    let best = Infinity;
    spots.forEach((a, i) => {
      for (let j = i + 1; j < 300; j += 1) {
        const b = spots[j];
        if ((Math.min(j - i, 300 - j + i) * this.length) / 300 > 7 && Math.abs(a.y - b.y) < 1.8) best = Math.min(best, Math.hypot(a.x - b.x, a.z - b.z));
      }
    });
    return best;
  }

  /** @param lap 0 to 1 is one lap from tile 0. Other values wrap around. */
  at(lap: number): Spot {
    const want = (((lap % 1) + 1) % 1) * this.length;
    let low = 0;
    let high = STEPS;
    while (high - low > 1) {
      const mid = (low + high) >> 1;
      if (this.far[mid] <= want) low = mid;
      else high = mid;
    }
    const [a, b] = [this.samples[low], this.samples[high]];
    const t = (want - this.far[low]) / (this.far[high] - this.far[low] || 1);
    return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t, z: a[2] + (b[2] - a[2]) * t, heading: Math.atan2(-(b[2] - a[2]), b[0] - a[0]) };
  }

  /** Distance on the ground from a point to the middle of the nearest piece of road. With `y`, a road well above or below does not count. */
  clearance(x: number, z: number, y?: number): number {
    let best = Infinity;
    for (let i = 0; i < STEPS; i += 4) {
      const [sx, sy, sz] = this.samples[i];
      if (y === undefined || Math.abs(sy - y) < 2.5) best = Math.min(best, Math.hypot(sx - x, sz - z));
    }
    return best;
  }

  /** True when something of this radius covers neither the road nor a building plot. */
  free(x: number, z: number, radius: number): boolean {
    return this.clearance(x, z) > this.half + radius + 0.25 && this.plots.every((plot, i) => !isPlaceTile(i) || Math.hypot(plot.x - x, plot.z - z) > 1.25 + radius);
  }
}
