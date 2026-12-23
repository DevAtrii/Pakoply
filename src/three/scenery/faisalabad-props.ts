import { COBALT, CREAM, INK, LEMON, MARIGOLD, mix, PARROT, pick, RANI, SKY, TEAL, VERMILION, VIOLET, WOOD, type Clay, type Diorama, type V3, type XZ } from './lahore-kit';
import { arch, awning } from './lahore-props';

/** One colour for each of the eight bazaars around the clock. */
export const BAZAARS: string[] = [VERMILION, MARIGOLD, PARROT, SKY, COBALT, VIOLET, RANI, TEAL];
export const RAINBOW: string[] = ['#ff4b4b', '#ff8a2e', '#ffd23f', '#3ccf6a', '#22b8d6', '#3b6cf0', '#9a5cf0', '#ff5fa8'];

export function gear(clay: Clay, r: number, teeth: number, depth: number, color: string, hub: string, at: V3 = [0, 0, 0], turn: number | V3 = 0): void {
  clay.at(at, turn, 1, () => {
    const rim: XZ[] = [];
    for (let k = 0; k < teeth; k += 1) for (const [t, q] of clay.plain ? [[0, 0.8], [0.36, 1.02]] : [[0, 0.82], [0.22, 1], [0.5, 1], [0.72, 0.82]]) {
      const a = ((k + t) / teeth) * Math.PI * 2;
      rim.push([Math.cos(a) * r * q, Math.sin(a) * r * q]);
    }
    clay.cut(rim, depth, color, [0, 0, 0], 0, mix(color, INK, 0.25));
    clay.tube(r * 0.5, r * 0.5, 0.06, hub, [0, 0, depth / 2], 10, [Math.PI / 2, 0, 0]);
    for (let k = 0; k < 4; k += 1) clay.tube(r * 0.1, r * 0.1, 0.05, color, [Math.cos(k * 1.571) * r * 0.32, Math.sin(k * 1.571) * r * 0.32, depth / 2 + 0.05], 5, [Math.PI / 2, 0, 0]);
  });
}

/** The clock tower with its eight coloured doors, one per bazaar. About eight units tall at size 1. Tapping it is a hidden surprise. */
export function clockTower(d: Diorama, x: number, z: number, size: number, tones: [wall: string, light: string, trim: string] = ['#f2604a', '#ff9468', CREAM]): void {
  const [wall, light, trim] = tones;
  d.soft(x, z, 3.4 * size);
  d.touchable('ghanta', [x, 0, z], 0, size, 2.9, 3.6, (still, moves, lit) => {
    const eighth = Math.PI / 8;
    // The eight doors need eight real walls, even in the simple version.
    still.plain = false;
    still.at([0, 0, 0], eighth, 1, () => {
      still.tube(2.35, 2.45, 0.2, TEAL, [0, 0, 0], 8, 0, '#ffe7b8');
      still.tube(2, 2.08, 0.2, RANI, [0, 0.2, 0], 8, 0, CREAM);
      still.tube(1.55, 1.62, 1.75, wall, [0, 0.4, 0], 8);
      still.tube(1.82, 1.6, 0.18, trim, [0, 2.15, 0], 8);
      still.tube(1.5, 1.5, 0.3, light, [0, 2.33, 0], 8, 0, LEMON);
    });
    still.plain = d.low;
    for (let k = 0; k < 8; k += 1) {
      const a = k * eighth * 2;
      const [s, c] = [Math.sin(a), Math.cos(a)];
      still.cut(arch(0.98, 1.5), 0, trim, [s * 1.5, 0.4, c * 1.5], a);
      still.cut(arch(0.74, 1.28), 0, BAZAARS[k], [s * 1.53, 0.4, c * 1.53], a);
      still.tube(0.1, 0.1, 0.3, BAZAARS[k], [s * 1.66, 2.33, c * 1.66], 5);
      if (!d.low) still.ball(0.13, LEMON, [s * 1.66, 2.72, c * 1.66], 5, 3);
    }
    still.box([1.8, 2, 1.8], wall, [0, 2.6, 0]);
    for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      still.box([0.26, 2, 0.26], trim, [sx * 0.86, 2.6, sz * 0.86]);
      still.tube(0.2, 0.2, 0.34, light, [sx * 1.06, 6.62, sz * 1.06], 6);
      still.tube(0, 0.32, 0.5, TEAL, [sx * 1.06, 6.96, sz * 1.06], 6);
      still.ball(0.09, LEMON, [sx * 1.06, 7.5, sz * 1.06], 5, 3);
    }
    still.box([2.2, 0.16, 2.2], trim, [0, 4.55, 0]);
    still.box([2.1, 1.75, 2.1], light, [0, 4.7, 0]);
    still.box([2.5, 0.2, 2.5], trim, [0, 6.42, 0], 0, '#ffd23f');
    for (let k = 0; k < 4; k += 1) {
      const a = (k * Math.PI) / 2;
      const [s, c] = [Math.sin(a), Math.cos(a)];
      lit.moving({}, () => {
        lit.cut(arch(0.62, 1.4), 0, '#ffd98a', [s * 0.92, 2.85, c * 0.92], a);
        lit.cut(arch(0.4, 1.05), 0, [SKY, RANI, PARROT, MARIGOLD][k], [s * 0.94, 3, c * 0.94], a);
      });
      still.at([s * 1.06, 5.58, c * 1.06], a, 1, () => {
        still.tube(0.92, 0.92, 0.08, COBALT, [0, 0, 0], 20, [Math.PI / 2, 0, 0]);
        still.tube(0.79, 0.79, 0.05, '#fffbe8', [0, 0, 0.07], 20, [Math.PI / 2, 0, 0]);
        for (let h = 0; h < 12; h += d.low ? 3 : 1) {
          const q = (h * Math.PI) / 6;
          still.box([h % 3 ? 0.05 : 0.09, h % 3 ? 0.1 : 0.17, 0.02], h % 3 ? COBALT : VERMILION, [Math.sin(q) * (h % 3 ? 0.62 : 0.56), Math.cos(q) * (h % 3 ? 0.62 : 0.56), 0.13], [0, 0, -q]);
        }
      });
      const face: V3 = [s * 1.22, 5.58, c * 1.22];
      const hand = (long: number, wide: number, tone: string, spin: number, start: number, out: number) =>
        moves.moving({ pivot: face, axis: [s, 0, c], spin }, () => moves.at(face, a, 1, () => moves.at([0, 0, out], [0, 0, start], 1, () => moves.cut([[-wide, -0.12], [wide, -0.12], [wide * 0.7, long * 0.8], [0, long], [-wide * 0.7, long * 0.8]], 0, tone))));
      hand(0.42, 0.075, INK, -0.055, -0.9, 0);
      hand(0.68, 0.055, VERMILION, -0.66, 0.4, 0.02);
      still.tube(0.08, 0.08, 0.06, LEMON, [s * 1.22, 5.58, c * 1.22], 6, [Math.PI / 2 * c, 0, -Math.PI / 2 * s]);
    }
    // An open bell house under a striped roof.
    for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) still.tube(0.09, 0.09, 0.8, VERMILION, [sx * 0.58, 6.6, sz * 0.58], 5);
    moves.foot = null;
    moves.moving({ pivot: [0, 7.4, 0], axis: [0, 0, 1], swing: 0.5, speed: 2.2 }, () => moves.lathe([[0.34, 6.76], [0.26, 6.9], [0.2, 7.2], [0, 7.32]], LEMON, [0, 0, 0], 8));
    for (let k = 0; k < 8; k += 1) {
      const [a, b] = [(k - 0.5) * eighth * 2, (k + 0.5) * eighth * 2];
      still.face([[Math.sin(a) * 1.02, 7.35, Math.cos(a) * 1.02], [Math.sin(b) * 1.02, 7.35, Math.cos(b) * 1.02], [0, 8.35, 0]], k % 2 ? CREAM : RANI);
    }
    still.rod([0, 8.2, 0], [0, 9.1, 0], 0.045, LEMON, 4);
    moves.moving({ slide: [0, 0, 0.16], speed: 4 }, () => moves.sheet(4, 1, (u, v) => [u * 0.85, 9.05 - v * 0.42 + u * (v - 0.5) * 0.2, 0], (u) => (u < 0.5 ? PARROT : CREAM), (u) => [u, u * 3]));
  });
}

/** Turns [x, z] around the origin the way `Clay.at` does, and moves it. */
const placed = (x: number, z: number, turn: number, size: number) => (lx: number, y: number, lz: number): V3 => [x + (Math.cos(turn) * lx + Math.sin(turn) * lz) * size, y * size, z + (-Math.sin(turn) * lx + Math.cos(turn) * lz) * size];

function loomParts(still: Clay, moves: Clay, tone: string, low: boolean): void {
  for (const s of [-1, 1]) {
    still.box([0.22, 1.9, 0.26], tone, [s * 1.25, 0, -0.25]);
    still.box([0.2, 0.95, 0.22], tone, [s * 1.25, 0, 0.95]);
    still.box([0.2, 1.1, 0.22], tone, [s * 1.25, 0, -1.15]);
    still.box([0.16, 0.16, 2.3], mix(tone, '#ffffff', 0.3), [s * 1.25, 0.45, -0.1]);
    still.tube(0.13, 0.17, 0.2, LEMON, [s * 1.25, 1.9, -0.25], 6);
  }
  still.box([2.8, 0.26, 0.34], MARIGOLD, [0, 1.66, -0.25], 0, LEMON);
  for (let k = 0; k < 5; k += 1) still.tube(0.09, 0.09, 0.03, k % 2 ? RANI : COBALT, [(k - 2) * 0.48, 1.79, -0.08], 6, [Math.PI / 2, 0, 0]);
  still.tube(0.2, 0.2, 2.4, CREAM, [-1.2, 1, -1.15], 8, [0, 0, -Math.PI / 2]);
  // Warp threads behind the shuttle, finished cloth in front of it.
  const threads = low ? 8 : 14;
  still.sheet(threads, 1, (u, v) => [(u - 0.5) * 2.2, 1.12 - v * 0.12, -1.15 + v * 1.3], (u) => RAINBOW[Math.floor(u * threads) % 8]);
  still.sheet(low ? 6 : 11, 4, (u, v) => [(u - 0.5) * 2.2, 1 - v * 0.02, 0.15 + v * 0.8], (u, v) => {
    const [a, b] = [Math.floor(u * 11), Math.floor(v * 4)];
    return Math.abs(a - 5) % 4 === b ? LEMON : (a + b) % 2 ? RANI : '#ff86b8';
  });
  moves.moving({ pivot: [0, 0.78, 1.02], axis: [1, 0, 0], spin: 1.1 }, () => {
    for (let k = 0; k < 7; k += 1) {
      const [a, b] = [(k / 7) * Math.PI * 2, ((k + 1) / 7) * Math.PI * 2];
      moves.face([[-1.1, 0.78 + Math.cos(a) * 0.27, 1.02 + Math.sin(a) * 0.27], [1.1, 0.78 + Math.cos(a) * 0.27, 1.02 + Math.sin(a) * 0.27], [1.1, 0.78 + Math.cos(b) * 0.27, 1.02 + Math.sin(b) * 0.27], [-1.1, 0.78 + Math.cos(b) * 0.27, 1.02 + Math.sin(b) * 0.27]], k % 2 ? RANI : LEMON);
    }
  });
  for (const k of [0, 1]) moves.moving({ slide: [0, 0.2, 0], speed: 3.2, phase: k * Math.PI }, () => {
    const z = -0.5 + k * 0.26;
    moves.box([2.2, 0.08, 0.06], k ? TEAL : VERMILION, [0, 1.42, z]);
    moves.box([2.2, 0.08, 0.06], k ? TEAL : VERMILION, [0, 0.78, z]);
    for (let q = 0; q < (low ? 4 : 8); q += 1) moves.box([0.03, 0.6, 0.03], CREAM, [((q + 0.5) / (low ? 4 : 8) - 0.5) * 2.1, 0.84, z]);
  });
  moves.moving({ slide: [0.95, 0, 0], speed: 3.2 }, () => {
    moves.cut([[-0.42, 0], [-0.2, 0.12], [0.2, 0.12], [0.42, 0], [0.2, -0.12], [-0.2, -0.12]], 0.18, COBALT, [0, 1.16, 0.12]);
    moves.box([0.26, 0.06, 0.12], LEMON, [0, 1.27, 0.12]);
  });
  moves.moving({ pivot: [1.5, 0.75, -0.3], axis: [1, 0, 0], spin: 1.4 }, () => gear(moves, 0.55, 9, 0.12, VERMILION, LEMON, [1.5, 0.75, -0.3], Math.PI / 2));
  moves.moving({ pivot: [1.5, 1.08, 0.5], axis: [1, 0, 0], spin: -2.1 }, () => gear(moves, 0.36, 6, 0.12, TEAL, CREAM, [1.5, 1.08, 0.5], Math.PI / 2));
}
/** A rattling loom with its weaver. Tapping it is a hidden surprise. */
export function bigLoom(d: Diorama, x: number, z: number, turn: number, size: number): void {
  d.soft(x, z, 2.4 * size);
  d.touchable('loom', [x, 0, z], turn, size, 2, 0.9, (still, moves) => loomParts(still, moves, COBALT, d.low));
  const at = placed(x, z, turn, size);
  d.person(at(-0.1, 0, -1.75), { turn, shirt: LEMON, arms: 'front', size: 1.55 * size, hop: 0.05, speed: 6.4, head: 'turban', headColor: VERMILION });
}
/** A loom that is only for show. */
export function loom(d: Diorama, x: number, z: number, turn: number, size: number, tone: string): void {
  d.soft(x, z, 2.2 * size);
  d.solid.at([x, 0, z], turn, size, () => d.live.at([x, 0, z], turn, size, () => loomParts(d.solid, d.live, tone, true)));
}

/** A roll of cloth lying along X, with a loose end. */
export function clothRoll(clay: Clay, at: V3, turn: number, long: number, r: number, color: string): void {
  clay.at(at, turn, 1, () => {
    const tip = mix(color, '#ffffff', 0.55);
    clay.tube(r, r, long, color, [-long / 2, r, 0], 9, [0, 0, -Math.PI / 2], tip);
    clay.tube(r, r, 0.02, tip, [-long / 2, r, 0], 9, [0, 0, Math.PI / 2], tip);
    if (!clay.plain) for (const s of [-1, 1]) clay.tube(r * 0.4, r * 0.4, 0.05, WOOD, [(s * long) / 2, r, 0], 6, [0, 0, (-s * Math.PI) / 2]);
  });
}
/** A pile of folded cloth. */
export function folded(clay: Clay, at: V3, turn: number, w: number, deep: number, layers: number, thick: number, colors: string[], rand: () => number): number {
  let y = at[1];
  for (let k = 0; k < layers; k += 1) {
    const h = thick * (0.8 + rand() * 0.5);
    const color = colors[k % colors.length];
    const [ww, dd] = [w * (0.9 + rand() * 0.12), deep * (0.9 + rand() * 0.12)];
    const spin = turn + (rand() - 0.5) * 0.16;
    clay.box([ww, h * 0.92, dd], color, [at[0], y, at[2]], spin, mix(color, '#ffffff', 0.22));
    // The fold line along the front.
    if (!clay.plain) clay.at([at[0], y, at[2]], spin, 1, () => clay.face([[-ww / 2, h * 0.4, dd / 2 + 0.012], [ww / 2, h * 0.4, dd / 2 + 0.012], [ww / 2, h * 0.54, dd / 2 + 0.012], [-ww / 2, h * 0.54, dd / 2 + 0.012]], mix(color, INK, 0.3)));
    y += h;
  }
  return y;
}

/** Cloth shop: rolls and folded piles under an awning, scarves blowing at the sides. */
export function clothStall(d: Diorama, x: number, z: number, turn: number, color: string, size = 1): void {
  const { solid, live, rand, low } = d;
  d.softBox(x, z, 2.4 * size, 1.7 * size);
  solid.at([x, 0, z], turn, size, () => {
    solid.box([2.1, 0.5, 1], mix(color, INK, 0.2), [0, 0, 0.1], 0, CREAM);
    for (const s of [-1, 1]) {
      solid.tube(0.05, 0.05, 1.85, CREAM, [s * 1.05, 0, -0.5], 4);
      solid.tube(0.05, 0.05, 1.45, CREAM, [s * 1.05, 0, 0.45], 4);
    }
    awning(solid, 2.4, 1.15, 1.88, 1.46, [color, CREAM], -0.05);
    for (let k = 0; k < (low ? 2 : 4); k += 1) folded(solid, [-0.75 + k * 0.5 * (low ? 2 : 1), 0.5, 0.34], 0, 0.4, 0.42, 3, 0.11, [pick(rand, RAINBOW), pick(rand, RAINBOW), pick(rand, RAINBOW)], rand);
  });
  live.at([x, 0, z], turn, size, () => {
    for (const s of [-1, 1]) live.moving({ slide: [0.04, 0, 0.18], speed: 2.5, phase: x + s }, () => live.sheet(1, 3, (u, v) => [s * 1.12 + (u - 0.5) * 0.26, 1.42 - v * 0.95, 0.5], pick(rand, RAINBOW), (_, v) => [v, v * 1.6]));
  });
  d.person(placed(x, z, turn, size)(0.2, 0, -0.35), { turn, arms: 'front', size: 1.25 * size });
}

/** A wooden reel of thread standing up. */
export function spool(clay: Clay, at: V3, r: number, h: number, color: string, sides = 12): void {
  const rim = h * 0.14;
  clay.tube(r, r, rim, '#ffc98a', at, sides, 0, '#ffe0b0');
  const shade = mix(color, '#ffffff', 0.25);
  const rings = Math.max(4, Math.round((h - rim * 2) / (r * 0.24)));
  const step = (h - rim * 2) / rings;
  clay.lathe(Array.from({ length: rings + 1 }, (_, k): XZ => [r * (k % 2 ? 0.8 : 0.72), rim + k * step]), [color, shade], at, sides);
  clay.tube(r, r, rim, '#ffc98a', [at[0], at[1] + h - rim, at[2]], sides, 0, '#ffe0b0');
  clay.tube(r * 0.28, r * 0.28, 0.03, WOOD, [at[0], at[1] + h, at[2]], 7);
}
export function button(clay: Clay, at: V3, r: number, color: string, turn: number | V3 = 0): void {
  clay.at(at, turn, 1, () => {
    clay.tube(r * 0.94, r, 0.16, color, [0, 0, 0], 14, 0, mix(color, '#ffffff', 0.35));
    clay.tube(r * 0.7, r * 0.7, 0.02, color, [0, 0.16, 0], 12);
    for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) clay.tube(r * 0.13, r * 0.13, 0.02, INK, [x * r * 0.24, 0.18, z * r * 0.24], 6);
  });
}
/** A giant needle with a thread through its eye. */
export function needle(d: Diorama, from: V3, to: V3, color: string): void {
  const { solid } = d;
  const foot = solid.foot;
  solid.foot = null;
  solid.rod(from, to, 0.02, '#dfe8f5', 6, 0.11);
  const spot: V3 = [to[0], to[1] + 0.12, to[2]];
  solid.ball([0.09, 0.26, 0.05], INK, spot, 6, 4);
  solid.ball([0.14, 0.34, 0.045], '#dfe8f5', spot, 8, 4);
  let last = spot;
  for (let k = 1; k <= 9; k += 1) {
    const t = k / 9;
    const next: V3 = [spot[0] + t * 2.2, Math.max(0.05, spot[1] * (1 - t) ** 1.5 + Math.sin(t * 9) * 0.25 * (1 - t)), spot[2] + Math.sin(t * 5) * 0.8 + t * 0.7];
    solid.rod(last, next, 0.045, color, 4);
    last = next;
  }
  solid.foot = foot;
}

/** A cloth roof on four poles that ripples in the wind. */
export function canopy(d: Diorama, x: number, z: number, w: number, deep: number, h: number, colors: string[]): void {
  const { solid, live, low } = d;
  d.softBox(x, z, w, deep, 'rgba(60,20,80,0.3)', 1);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    solid.tube(0.06, 0.08, h + (sz < 0 ? 0.4 : 0), CREAM, [x + (sx * w) / 2, 0, z + (sz * deep) / 2], 5);
    solid.ball(0.14, LEMON, [x + (sx * w) / 2, h + (sz < 0 ? 0.45 : 0.05), z + (sz * deep) / 2], 5, 3);
  }
  const foot = live.foot;
  live.foot = null;
  const strips = Math.max(4, Math.round(w / 0.55));
  live.at([x, h, z], 0, 1, () =>
    live.moving({ slide: [0, 0.2, 0], speed: 2.3, phase: x }, () =>
      live.sheet(strips, low ? 3 : 5, (u, v) => [(u - 0.5) * w, 0.4 * (1 - v) - 0.45 * Math.sin(u * Math.PI) * Math.sin(v * Math.PI), (v - 0.5) * deep], (u, v) => (v > 0.99 ? CREAM : colors[Math.floor(u * strips) % colors.length]), (u, v) => [Math.sin(u * Math.PI) * 0.8 + 0.15, u * 5 + v * 3])),
  );
  live.foot = foot;
}

/** Long dyed cloths drying on a high line, in rainbow order. */
export function dyedLine(d: Diorama, a: V3, b: V3, height: number, drop: number, start = 0): void {
  const { solid, live, low } = d;
  for (const p of [a, b]) {
    solid.tube(0.07, 0.1, height, WOOD, p, 5);
    solid.ball(0.15, MARIGOLD, [p[0], p[1] + height, p[2]], 5, 3);
  }
  const long = Math.hypot(b[0] - a[0], b[2] - a[2]);
  const count = Math.max(2, Math.round(long / 0.82));
  const turn = Math.atan2(-(b[2] - a[2]), b[0] - a[0]);
  d.wire([a[0], a[1] + height - 0.05, a[2]], [b[0], b[1] + height - 0.05, b[2]], CREAM);
  const foot = live.foot;
  live.foot = null;
  for (let k = 0; k < count; k += 1) {
    const t = (k + 0.5) / count;
    const w = (long / count) * 0.86;
    const tone = RAINBOW[(k + start) % 8];
    live.at([a[0] + (b[0] - a[0]) * t, a[1] + height - 0.05, a[2] + (b[2] - a[2]) * t], turn, 1, () =>
      live.moving({ slide: [0.03, 0.02, 0.3], speed: 1.9, phase: k * 0.55 }, () => live.sheet(low ? 1 : 2, low ? 3 : 5, (u, v) => [(u - 0.5) * w, -v * drop, Math.sin(u * 6) * 0.05], (_, v) => (v > 0.78 ? mix(tone, '#ffffff', 0.45) : tone), (u, v) => [v, v * 2.4 + u * 0.8])),
    );
  }
  live.foot = foot;
}
