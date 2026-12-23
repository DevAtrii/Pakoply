import { COLUMNS, ROWS } from './dice-body';

/**
 * Paints one side of a die on three canvases at once: colour, height, and shine (green is roughness, blue is metal).
 * Units: the side runs from -1 to 1, x to the right and y down.
 */
type Ctx = CanvasRenderingContext2D;
export const CELL = 320;

export const PIPS: [number, number][][] = [
  [[0, 0]],
  [[0.42, -0.42], [-0.42, 0.42]],
  [[0.48, -0.48], [0, 0], [-0.48, 0.48]],
  [[-0.42, -0.42], [0.42, -0.42], [-0.42, 0.42], [0.42, 0.42]],
  [[-0.48, -0.48], [0.48, -0.48], [0, 0], [-0.48, 0.48], [0.48, 0.48]],
  [[-0.4, -0.52], [0.4, -0.52], [-0.4, 0], [0.4, 0], [-0.4, 0.52], [0.4, 0.52]],
];
/** Hand-drawn numerals, so no font has to load first. Each fits a box from 0 to 1. */
const NUMERALS = [
  'M.3 .3 L.55 .1 L.55 .9 M.3 .9 L.8 .9',
  'M.2 .32 C.2 .02 .8 .02 .8 .34 C.8 .56 .42 .66 .2 .9 L.82 .9',
  'M.22 .1 L.78 .1 L.48 .42 C.9 .4 .9 .9 .5 .9 C.34 .9 .24 .84 .17 .74',
  'M.64 .92 L.64 .1 L.16 .66 L.88 .66',
  'M.76 .1 L.3 .1 L.25 .45 C.42 .35 .82 .38 .82 .64 C.82 .96 .36 .98 .19 .78',
  // The bar underneath keeps a 6 from being read as a 9 while it lies on its side.
  'M.7 0 C.42 .05 .22 .26 .22 .46 C.22 .76 .8 .76 .8 .46 C.8 .2 .36 .2 .24 .42 M.3 .98 L.72 .98',
];

export class Brush {
  constructor(
    private readonly color: Ctx,
    private readonly height: Ctx,
    private readonly shine: Ctx,
    readonly value: number,
    readonly random: () => number,
  ) {}

  /** Whole side: colour, roughness and metal from 0 to 1. */
  fill(color: string, rough: number, metal = 0): void {
    for (const [ctx, paint] of [[this.color, color], [this.height, '#808080'], [this.shine, shine(rough, metal)]] as const) {
      ctx.fillStyle = paint;
      ctx.fillRect(-1, -1, 2, 2);
    }
  }
  /** Draws a filled path. `lift` above 0 stands out, below 0 is pressed in. */
  shape(path: (ctx: Ctx) => void, color: string | null, lift?: number, rough?: number, metal = 0): void {
    const jobs: [Ctx, string][] = [];
    if (color) jobs.push([this.color, color]);
    if (lift !== undefined) jobs.push([this.height, level(lift)]);
    if (rough !== undefined) jobs.push([this.shine, shine(rough, metal)]);
    for (const [ctx, paint] of jobs) {
      ctx.fillStyle = paint;
      ctx.beginPath();
      path(ctx);
      ctx.fill();
    }
  }
  stroke(path: string | ((ctx: Ctx) => void), width: number, color: string | null, lift?: number, rough?: number, metal = 0): void {
    const jobs: [Ctx, string][] = [];
    if (color) jobs.push([this.color, color]);
    if (lift !== undefined) jobs.push([this.height, level(lift)]);
    if (rough !== undefined) jobs.push([this.shine, shine(rough, metal)]);
    for (const [ctx, paint] of jobs) {
      ctx.strokeStyle = paint;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (typeof path === 'string') ctx.stroke(new Path2D(path));
      else {
        ctx.beginPath();
        path(ctx);
        ctx.stroke();
      }
    }
  }
  circle(x: number, y: number, r: number, color: string | null, lift?: number, rough?: number, metal = 0): void {
    this.shape((ctx) => ctx.arc(x, y, r, 0, 7), color, lift, rough, metal);
  }
  ring(x: number, y: number, r: number, width: number, color: string | null, lift?: number, rough?: number, metal = 0): void {
    this.stroke((ctx) => ctx.arc(x, y, r, 0, 7), width, color, lift, rough, metal);
  }
  rect(x: number, y: number, w: number, h: number, color: string | null, lift?: number, rough?: number, metal = 0): void {
    this.shape((ctx) => ctx.rect(x, y, w, h), color, lift, rough, metal);
  }
  polygon(points: [number, number][], color: string | null, lift?: number, rough?: number, metal = 0): void {
    this.shape((ctx) => {
      points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
    }, color, lift, rough, metal);
  }
  /** Soft round shading on the colour only. */
  glow(x: number, y: number, r: number, inner: string, outer = 'rgba(0,0,0,0)'): void {
    const wash = this.color.createRadialGradient(x, y, 0, x, y, r);
    wash.addColorStop(0, inner);
    wash.addColorStop(1, outer);
    this.color.fillStyle = wash;
    this.color.fillRect(-1, -1, 2, 2);
  }
  between(a: number, b: number): number {
    return a + (b - a) * this.random();
  }
  /** Calls `draw` at the middle of each pip. `spread` pulls them together on round sides. */
  pips(draw: (x: number, y: number, index: number) => void, spread = 1): void {
    PIPS[this.value - 1].forEach(([x, y], i) => draw(x * spread, y * spread, i));
  }
  /** Runs `draw` with everything moved, turned and scaled. */
  within(x: number, y: number, scale: number, turn: number, draw: () => void): void {
    for (const ctx of [this.color, this.height, this.shine]) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(turn);
      ctx.scale(scale, scale);
    }
    draw();
    for (const ctx of [this.color, this.height, this.shine]) ctx.restore();
  }
  /** The value as a numeral, `size` tall, drawn as layers from the widest outline to the thin top stroke. */
  numeral(size: number, layers: { width: number; color: string; lift?: number; rough?: number; metal?: number; shift?: [number, number] }[]): void {
    this.within(-size / 2, -size / 2, size, 0, () => {
      for (const { width, color, lift, rough, metal, shift = [0, 0] } of layers) {
        this.within(shift[0], shift[1], 1, 0, () => this.stroke(NUMERALS[this.value - 1], width, color, lift, rough, metal));
      }
    });
  }
  /** Wipes to see-through, for glass. */
  clear(alpha: number): void {
    this.color.clearRect(-1, -1, 2, 2);
    this.color.globalAlpha = alpha;
  }
  solid(): void {
    this.color.globalAlpha = 1;
  }
}

const level = (lift: number): string => {
  const grey = Math.round(128 + Math.max(-1, Math.min(1, lift)) * 127);
  return `rgb(${grey},${grey},${grey})`;
};
const shine = (rough: number, metal: number): string => `rgb(255,${Math.round(rough * 255)},${Math.round(metal * 255)})`;

function dice(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a * 1664525 + 1013904223) >>> 0;
    return a / 4294967296;
  };
}

/** Paints all six sides into one set of canvases. */
export function paintSides(paint: (brush: Brush) => void): { color: HTMLCanvasElement; height: HTMLCanvasElement; shine: HTMLCanvasElement } {
  const sheets = Array.from({ length: 3 }, () => {
    const canvas = document.createElement('canvas');
    canvas.width = CELL * COLUMNS;
    canvas.height = CELL * ROWS;
    return canvas;
  });
  const [color, height, shiny] = sheets.map((sheet) => sheet.getContext('2d')!);
  for (let value = 1; value <= 6; value += 1) {
    for (const ctx of [color, height, shiny]) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(((value - 1) % COLUMNS) * CELL, Math.floor((value - 1) / COLUMNS) * CELL, CELL, CELL);
      ctx.clip();
      ctx.translate((((value - 1) % COLUMNS) + 0.5) * CELL, (Math.floor((value - 1) / COLUMNS) + 0.5) * CELL);
      ctx.scale(CELL / 2, CELL / 2);
    }
    paint(new Brush(color, height, shiny, value, dice(value * 977 + 5)));
    for (const ctx of [color, height, shiny]) ctx.restore();
  }
  return { color: sheets[0], height: sheets[1], shine: sheets[2] };
}
