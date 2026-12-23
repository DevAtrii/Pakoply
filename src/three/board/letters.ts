import { inside, middleOf, type P2 } from './shape';

/** Finds the biggest lettering that fits on a tile of any shape. All sizes are in letter heights. */
export interface Block {
  words: string[];
  /** Width of a line when letters are 1 high. */
  width: (line: string) => number;
  /** Room above the words for a picture, and below them for the price: width and height. */
  head?: [number, number];
  foot?: [number, number];
}
export interface Layout {
  lines: string[];
  /** Letter height in board units. */
  size: number;
  /** Lean away from level, in radians. */
  tilt: number;
  at: P2;
}
export const LINE = 0.86;
const BIGGEST = 0.86;
/** Leans to try, in degrees. Level comes first, because a good early answer rules out most of the rest. */
const LEANS = Array.from({ length: 19 }, (_, i) => (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 5 + 0);

/** Splits a name where a line may end. A long word with hyphens can break after its first part. */
export const wordsOf = (name: string): string[] => name.replace(/([^\s-]{4,}-)(?=\S{4})/g, '$1 ').split(/\s+/);

/** Every way to break the words into up to three lines. */
export function breaks(words: string[]): string[][] {
  if (!words.length) return [[]];
  const all: string[][] = [];
  const next = (from: number, lines: string[]) => {
    if (from === words.length) return void all.push(lines);
    if (lines.length === 3) return;
    for (let to = from + 1; to <= words.length; to += 1) next(to, [...lines, words.slice(from, to).join(' ').replace(/- /g, '-')]);
  };
  next(0, []);
  return all;
}

/** Left and right ends of every row of the block, centred on 0,0. */
function corners(lines: string[], { width, head, foot }: Block): P2[] {
  const rows: [wide: number, high: number][] = [...(head ? [head] : []), ...lines.map((line): [number, number] => [width(line), LINE]), ...(foot ? [foot] : [])];
  let top = -rows.reduce((sum, [, high]) => sum + high, 0) / 2;
  return rows.flatMap(([wide, high]) => {
    const [a, b] = [top + 0.06, top + high - 0.06];
    top += high;
    return [[-wide / 2, a], [wide / 2, a], [wide / 2, b], [-wide / 2, b]] as P2[];
  });
}

/** @param level Rotation, in the tile's own frame, that looks level on the screen. */
export function fit(block: Block, shape: P2[], level: number): Layout {
  const middle = middleOf(shape);
  let best: Layout & { score: number } = { lines: block.words, size: 0.1, tilt: 0, at: middle, score: 0 };
  // On a bend the middle is not always the roomiest spot.
  const spots = [[0, 0], [0, 0.22], [0, -0.22], [0, 0.42], [0, -0.42], [0.2, 0], [-0.2, 0]].map(([x, y]): P2 => [middle[0] + x, middle[1] + y]);
  for (const lines of breaks(block.words)) {
    const points = corners(lines, block);
    for (const deg of LEANS) {
      const tilt = (deg * Math.PI) / 180;
      const [cos, sin] = [Math.cos(level + tilt), Math.sin(level + tilt)];
      // Level lettering wins unless leaning makes it clearly bigger.
      const worth = Math.cos(tilt) ** 1.5;
      for (const at of spots) {
        const fits = (size: number) => points.every(([x, y]) => inside([at[0] + (x * cos - y * sin) * size, at[1] + (x * sin + y * cos) * size], shape));
        // Moving off the middle must also pay for itself.
        let [low, high] = [(best.score * (at === spots[0] ? 1 : 1.06) + 1e-4) / worth, BIGGEST];
        if (low > high || !fits(low)) continue;
        if (fits(high)) low = high;
        else for (let i = 0; i < 8; i += 1) fits((low + high) / 2) ? (low = (low + high) / 2) : (high = (low + high) / 2);
        best = { lines, size: low, tilt, at, score: low * worth };
      }
    }
  }
  const { score: _score, ...layout } = best;
  return layout;
}

/** Name and price in a ribbon along the bottom of a painted tile. */
export interface Ribbon {
  lines: string[];
  /** The price stands behind the last line instead of below it. */
  beside: boolean;
  size: number;
  tilt: number;
  /** Middle of the lettering, in the tile's own frame turned back by `level + tilt`. */
  at: P2;
  /** Upper edge of the ribbon, in that same turned frame. */
  top: number;
  /** The tile's extent in that frame: left, top, right, bottom. */
  box: [number, number, number, number];
}
/** Limits of the ribbon: its share of the tile's height, the letter height, and the space above and below the words in letter heights. */
const BAND_MOST = 0.42;
const BAND_BIGGEST = 0.42;
const BAND_PAD = 0.16;
/** Space between the last word and the price behind it. */
export const GAP = 0.32;

/** Tries the price behind the last line and on a line of its own. `width` and `foot` as in a Block. */
export function ribbon({ words, width, foot }: Block, shape: P2[], level: number): Ribbon {
  const price = foot?.[0] ?? 0;
  let best: Ribbon & { score: number } = { lines: [words.join(' ')], beside: false, size: 0.1, tilt: 0, at: [0, 0], top: 0, box: [0, 0, 0, 0], score: 0 };
  const choices = breaks(words).flatMap((lines) => {
    const wide = lines.map(width);
    const last = wide.length - 1;
    return [{ lines, beside: true, wide: wide.map((w, i) => (i === last ? w + GAP + price : w)) }, { lines, beside: false, wide: [...wide, price] }];
  });
  for (const deg of LEANS) {
    const tilt = (deg * Math.PI) / 180;
    const [cos, sin] = [Math.cos(level + tilt), Math.sin(level + tilt)];
    const turned = shape.map(([x, y]): P2 => [x * cos + y * sin, y * cos - x * sin]);
    const [xs, ys] = [turned.map((p) => p[0]), turned.map((p) => p[1])];
    const box: Ribbon['box'] = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    const high = box[3] - box[1];
    const worth = Math.cos(tilt) ** 1.5;
    for (const { lines, beside, wide } of choices) {
      const rows = wide.length;
      for (let step = 0; step < 7; step += 1) {
        // On a bend the lowest strip can be too narrow, so the lettering may move up a little.
        const base = box[3] - step * 0.05 * high;
        const room = high * BAND_MOST - (box[3] - base);
        const most = Math.min(BAND_BIGGEST, room / (rows * LINE + BAND_PAD * 2));
        for (let slide = -3; slide <= 3; slide += 1) {
          const x = (box[0] + box[2]) / 2 + slide * 0.12;
          const fits = (size: number) => wide.every((w, row) => {
            const low = base - (BAND_PAD + (rows - 1 - row) * LINE) * size;
            return [low, low - LINE * size].every((y) => inside([x - (w / 2) * size, y], turned) && inside([x + (w / 2) * size, y], turned));
          });
          let [low, top] = [(best.score * (slide || step ? 1.03 : 1) + 1e-4) / worth, most];
          if (low > top || !fits(low)) continue;
          if (fits(top)) low = top;
          else for (let i = 0; i < 7; i += 1) fits((low + top) / 2) ? (low = (low + top) / 2) : (top = (low + top) / 2);
          const tall = (rows * LINE + BAND_PAD) * low;
          best = { lines, beside, size: low, tilt, at: [x, base - BAND_PAD * low - (rows * LINE * low) / 2], top: Math.min(base - tall - BAND_PAD * low, box[3] - high * 0.22), box, score: low * worth };
        }
      }
    }
  }
  const { score: _score, ...found } = best;
  return found;
}
