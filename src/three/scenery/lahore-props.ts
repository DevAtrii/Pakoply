import * as THREE from 'three';
import { board, BRIGHTS, COBALT, CREAM, INK, LEMON, MARIGOLD, mix, PARROT, pick, RANI, SKY, STEEL, TEAL, VERMILION, WOOD, type Clay, type Diorama, type Motion, type V3, type XZ } from './lahore-kit';

/** Things that stand on more than one of the Lahore and Faisalabad boards. */

const STILL: Motion = {};
export const arch = (w: number, h: number): XZ[] => [[-w / 2, 0], [w / 2, 0], [w / 2, h * 0.66], [w * 0.32, h * 0.86], [0, h], [-w * 0.32, h * 0.86], [-w / 2, h * 0.66]];

export function wheel(clay: Clay, at: V3, r: number, color = MARIGOLD, sides = 9): void {
  clay.tube(r, r, 0.1, INK, [at[0], at[1], at[2] - 0.05], sides, [Math.PI / 2, 0, 0], color);
  clay.tube(r * 0.45, r * 0.45, 0.14, VERMILION, [at[0], at[1], at[2] - 0.07], 6, [Math.PI / 2, 0, 0]);
}

/** Striped cloth roof, sloping down towards +Z, with a scalloped front edge. */
export function awning(clay: Clay, w: number, d: number, back: number, front: number, colors: string[], z = 0): void {
  const strips = Math.max(4, Math.round(w / (clay.plain ? 0.55 : 0.36)));
  const s = w / strips;
  for (let k = 0; k < strips; k += 1) {
    const [x, color] = [-w / 2 + k * s, colors[k % colors.length]];
    clay.face([[x, front, z + d / 2], [x + s, front, z + d / 2], [x + s, back, z - d / 2], [x, back, z - d / 2]], color);
    clay.face([[x, front, z + d / 2], [x + s / 2, front - 0.24, z + d / 2 + 0.03], [x + s, front, z + d / 2]], color);
  }
}

export function tree(d: Diorama, x: number, z: number, size: number, leaves: string[], base = 0): void {
  const { solid, rand, low } = d;
  d.soft(x, z, size * 1.25, 'rgba(20,50,50,0.4)');
  solid.at([x, base, z], rand() * 6, size, () => {
    solid.rod([0, 0, 0], [0.06, 1.1, 0], 0.15, WOOD, 5, 0.09);
    solid.rod([0.04, 0.7, 0], [0.45, 1.25, 0.1], 0.07, WOOD, 4, 0.04);
    const blobs: [V3, number][] = [[[0, 1.62, 0], 0.68], [[0.5, 1.34, 0.16], 0.46], [[-0.48, 1.38, 0.1], 0.48], [[0.04, 1.36, -0.46], 0.46], [[0.02, 1.26, 0.5], 0.42]];
    blobs.slice(0, low ? 3 : 4).forEach(([at, r], k) => solid.ball([r, r * 0.84, r], leaves[k % leaves.length], at, low ? 6 : 7, 4, rand() * 3));
  });
}

export function flowers(d: Diorama, x: number, z: number, r: number, colors: string[], count = 14): void {
  const { solid, rand } = d;
  d.disc(x, z, r, '#3f9b4a');
  for (let k = 0; k < (d.low ? count * 0.5 : count); k += 1) {
    const [a, q] = [rand() * 6.3, Math.sqrt(rand()) * r * 0.9];
    const at: V3 = [x + Math.cos(a) * q, 0, z + Math.sin(a) * q];
    const petal = pick(rand, colors);
    solid.tube(0.17, 0.04, 0.16 + rand() * 0.16, mix(petal, INK, 0.2), at, 5, 0, petal);
  }
}

export function charpai(clay: Clay, at: V3, turn: number, cloth: string): void {
  clay.at(at, turn, 1, () => {
    for (const x of [-0.72, 0.72]) for (const z of [-0.34, 0.34]) clay.tube(0.05, 0.05, 0.36, WOOD, [x, 0, z], 4);
    clay.box([1.5, 0.08, 0.76], '#8a3f2a', [0, 0.28, 0], 0, CREAM);
    clay.box([0.8, 0.05, 0.7], cloth, [0.25, 0.36, 0]);
    clay.tube(0.13, 0.13, 0.66, mix(cloth, '#ffffff', 0.5), [-0.52, 0.47, -0.33], 6, [Math.PI / 2, 0, 0]);
  });
}

export function lampPost(d: Diorama, x: number, z: number, h: number, color: string, glow = '#ffd98a', base = 0): V3 {
  d.solid.tube(0.16, 0.2, 0.22, color, [x, base, z], 6);
  d.solid.tube(0.05, 0.07, h, color, [x, base, z], 5);
  d.lit.tube(0.17, 0.1, 0.26, glow, [x, base + h, z], 5);
  d.solid.tube(0, 0.22, 0.16, color, [x, base + h + 0.26, z], 5);
  d.bulbs.add([x, base + h + 0.12, z], glow, 1.5);
  return [x, base + h - 0.15, z];
}

export interface HouseStyle {
  w: number;
  deep: number;
  floors: number;
  wall: string;
  wood: string;
  trim: string;
  turn?: number;
  base?: number;
  /** A shop at street level instead of a door. */
  shop?: string[];
  roof?: 'charpai' | 'flyer' | 'pigeons' | 'laundry' | 'tank' | 'plants' | 'none';
  glass?: string[];
  tall?: number;
}
const GLASS = ['#ffd24d', '#ff5f7e', '#4fd6ff', '#6ff0a0', '#ff9d3c'];

/** A narrow old-city house, front towards +Z. Returns the height of its roof. */
export function house(d: Diorama, x: number, z: number, style: HouseStyle): number {
  const { solid, lit, rand, low } = d;
  const { w, deep, floors, wall, wood, trim, turn = 0, base = 0, glass = GLASS, tall = 1.32 } = style;
  const top = floors * tall;
  const front = deep / 2;
  solid.foot = base;
  lit.at([x, base, z], turn, 1, () =>
    solid.at([x, base, z], turn, 1, () => {
      const roofTone = pick(rand, ['#ffcf8f', '#f7a08a', '#9fdcd2', '#ffe3b0', '#f3a6c4']);
      solid.box([w, top, deep], wall, [0, 0, 0], 0, roofTone);
      for (let f = 0; f < floors; f += 1) {
        const y = f * tall;
        if (f && !low) solid.box([w + 0.12, 0.09, deep + 0.12], trim, [0, y - 0.05, 0]);
        if (!f) {
          if (style.shop) {
            lit.face([[-w * 0.4, 0.05, front + 0.02], [w * 0.4, 0.05, front + 0.02], [w * 0.4, 0.9, front + 0.02], [-w * 0.4, 0.9, front + 0.02]], '#ffd98a');
            solid.box([w * 0.84, 0.36, 0.28], wood, [0, 0, front + 0.14], 0, CREAM);
            if (!low) for (let k = 0; k < 4; k += 1) solid.ball([0.13, 0.11, 0.11], style.shop[k % style.shop.length], [(k - 1.5) * w * 0.19, 0.42, front + 0.15], 5, 3);
            solid.at([0, 0, front + 0.28], 0, 1, () => awning(solid, w * 0.96, 0.62, 1.18, 0.96, [style.shop![0], CREAM]));
          } else {
            solid.cut(arch(0.74, 1.08), 0, trim, [-w * 0.18, 0, front + 0.03]);
            solid.cut(arch(0.52, 0.9), 0, wood, [-w * 0.18, 0, front + 0.06]);
            lit.cut(arch(0.36, 0.5), 0, pick(rand, glass), [w * 0.26, 0.42, front + 0.03]);
          }
          continue;
        }
        const wide = Math.min(w * 0.66, 1.7);
        if (f % 2 === (floors > 2 ? 1 : f % 2)) {
          // Jharoka: a carved wooden balcony with coloured glass.
          solid.box([wide, 0.82, 0.42], wood, [0, y + 0.2, front + 0.2], 0, mix(wood, '#ffffff', 0.3));
          if (!low) solid.cut([[-wide / 2, 0], [wide / 2, 0], [wide * 0.28, -0.26], [-wide * 0.28, -0.26]], 0.34, mix(wood, INK, 0.25), [0, y + 0.2, front + 0.18]);
          solid.box([wide + 0.22, 0.08, 0.56], trim, [0, y + 1.02, front + 0.2]);
          const panes = Math.max(2, Math.round(wide / 0.42));
          for (let k = 0; k < panes; k += 1) lit.cut(arch((wide / panes) * 0.72, 0.5), 0, glass[(k + f) % glass.length], [((k + 0.5) / panes - 0.5) * wide, y + 0.42, front + 0.425]);
          if (!low) solid.face([[-wide * 0.44, y + 0.26, front + 0.42], [wide * 0.44, y + 0.26, front + 0.42], [wide * 0.44, y + 0.35, front + 0.42], [-wide * 0.44, y + 0.35, front + 0.42]], trim);
        } else {
          for (const side of w > 1.7 ? [-1, 1] : [0]) {
            solid.cut(arch(0.64, 0.88), 0, trim, [side * w * 0.24, y + 0.2, front + 0.03]);
            lit.cut(arch(0.42, 0.66), 0, glass[(f + side + 5) % glass.length], [side * w * 0.24, y + 0.28, front + 0.07]);
          }
          solid.box([w * 0.86, 0.06, 0.2], wood, [0, y + 0.1, front + 0.08]);
        }
      }
      const rail = 0.3;
      solid.box([w + 0.14, rail, 0.12], trim, [0, top, front]);
      if (!low) solid.box([w + 0.14, rail, 0.12], trim, [0, top, -front]);
      for (const s of [-1, 1]) solid.box([0.12, rail, deep], trim, [(s * w) / 2, top, 0]);
      if (!low) for (const s of [-1, 1]) solid.tube(0, 0.13, 0.3, wood, [(s * w) / 2, top + rail, front], 4);
      if (!low) solid.cut([[-0.42, 0], [0.42, 0], [0.26, 0.24], [0, 0.4], [-0.26, 0.24]], 0.1, wood, [0, top + rail, front]);
    }),
  );
  const roof = base + top;
  const local = (lx: number, lz: number): V3 => [x + Math.cos(turn) * lx + Math.sin(turn) * lz, roof, z - Math.sin(turn) * lx + Math.cos(turn) * lz];
  solid.foot = null;
  switch (style.roof ?? 'none') {
    case 'charpai': {
      charpai(solid, local(0, -0.1), turn + 0.2, pick(rand, BRIGHTS));
      if (!low) solid.tube(0.1, 0.13, 0.24, TEAL, local(w * 0.34, 0.4), 6);
      break;
    }
    case 'flyer':
      d.person(local(-0.1, 0.1), { turn, arms: 'up', shirt: pick(rand, BRIGHTS), hop: 0.05, speed: 3 });
      break;
    case 'pigeons': {
      const at = local(0, -0.1);
      for (const s of [-0.3, 0.3]) solid.tube(0.04, 0.04, 0.7, WOOD, [at[0] + s, at[1], at[2]], 4);
      solid.box([1, 0.42, 0.6], SKY, [at[0], at[1] + 0.6, at[2]], turn, CREAM);
      for (let k = 0; k < (low ? 2 : 4); k += 1) pigeon(solid, [at[0] - 0.36 + k * 0.24, at[1] + 1.02, at[2] + (k % 2) * 0.2 - 0.1], rand() * 6);
      break;
    }
    case 'laundry':
      laundry(d, local(-w * 0.4, 0), local(w * 0.4, -0.1), 0.95);
      break;
    case 'tank':
      solid.tube(0.36, 0.36, 0.6, COBALT, local(-w * 0.18, -0.2), 9, 0, SKY);
      solid.box([0.3, 0.3, 0.3], VERMILION, local(w * 0.24, 0.1));
      break;
    case 'plants':
      for (let k = 0; k < (low ? 1 : 3); k += 1) {
        const at = local((k - 1) * w * 0.28, 0.1);
        solid.tube(0.17, 0.12, 0.22, VERMILION, at, 6);
        solid.ball(0.22, k % 2 ? PARROT : '#5fc94a', [at[0], at[1] + 0.36, at[2]], 6, 4);
        solid.ball(0.09, k % 2 ? LEMON : RANI, [at[0] + 0.08, at[1] + 0.52, at[2] + 0.12], 5, 3);
      }
      break;
    default:
  }
  solid.foot = 0;
  return roof;
}

/** Goat, cat, dog or buffalo, by its measures. Faces +X. */
export function beast(clay: Clay, at: V3, turn: number, size: number, coat: string, kind: 'goat' | 'cat' | 'buffalo' = 'goat', spots = CREAM): void {
  const foot = clay.foot;
  clay.foot = at[1] - 0.3;
  clay.at(at, turn, size, () => {
    const leg = kind === 'cat' ? 0.18 : 0.36;
    for (const x of [-0.26, 0.26]) for (const z of [-0.11, 0.11]) clay.tube(0.05, 0.04, leg, mix(coat, INK, 0.3), [x, 0, z], 4);
    clay.ball([0.42, 0.22, 0.2], coat, [0, leg + 0.12, 0], 6, 4);
    clay.ball([0.16, 0.1, 0.21], spots, [-0.08, leg + 0.19, 0], 5, 3);
    clay.ball([0.17, 0.14, 0.13], coat, [0.46, leg + 0.38, 0], 5, 4);
    clay.rod([0.3, leg + 0.18, 0], [0.44, leg + 0.36, 0], 0.1, coat, 5);
    if (kind === 'cat') clay.rod([-0.4, leg + 0.15, 0], [-0.62, leg + 0.52, 0], 0.045, coat, 4);
    else clay.rod([-0.4, leg + 0.2, 0], [-0.52, leg, 0], 0.03, coat, 4);
    for (const z of [-1, 1]) {
      if (kind === 'cat') clay.tube(0, 0.06, 0.12, coat, [0.44, leg + 0.48, z * 0.07], 4);
      else if (kind === 'goat') clay.rod([0.44, leg + 0.48, z * 0.06], [0.3, leg + 0.72, z * 0.1], 0.035, CREAM, 4, 0.012);
      else clay.rod([0.42, leg + 0.46, z * 0.1], [0.34, leg + 0.5, z * 0.36], 0.05, '#5b5570', 4, 0.02);
    }
  });
  clay.foot = foot;
}
export function pigeon(clay: Clay, at: V3, turn: number, color = '#e8eef8'): void {
  clay.at(at, turn, 1, () => {
    clay.ball([0.08, 0.08, 0.13], color, [0, 0.09, 0], 5, 3);
    clay.ball(0.055, '#8fa4d8', [0, 0.18, 0.1], 5, 3);
    clay.face([[-0.05, 0.1, -0.1], [0.05, 0.1, -0.1], [0, 0.08, -0.24]], '#8fa4d8');
  });
}
/** Birds that circle over a point with beating wings. */
export function flock(d: Diorama, at: V3, r: number, count: number, color = '#ffffff', speed = 0.7): void {
  const { live, rand } = d;
  live.foot = null;
  for (let k = 0; k < count; k += 1) {
    const a = (k / count) * 1.9 + rand() * 0.3;
    const reach = r * (0.75 + rand() * 0.4);
    live.at([at[0], at[1] + rand() * 1.1, at[2]], a, 1, () => {
      const phase = rand() * 6;
      live.at([reach, 0, 0], 0, 0.95, () => {
        live.moving({ pivot: [-reach / 0.95, 0, 0], spin: speed, speed: 9, phase, slide: [0, 0.2, 0] }, () => {
          live.sheet(1, 1, (u, v) => [0, 0.03, (0.5 - u) * 0.36 + v * 0], color);
          live.ball([0.06, 0.06, 0.18], color, [0, 0, 0], 4, 3);
          for (const s of [-1, 1]) live.sheet(1, 2, (u, v) => [s * v * 0.46, 0.02, (0.5 - u) * 0.22 * (1 - v * 0.6) - v * 0.1], (_u, v) => (v > 0.5 ? '#9db4e8' : color), (_, v) => [v, 0]);
        });
      });
    });
  }
  live.foot = 0;
}
/** Clothes on a line that wave in the wind. */
export function laundry(d: Diorama, a: V3, b: V3, height: number, colors = BRIGHTS, drop = 0.55): void {
  const { live, solid, rand } = d;
  const foot = solid.foot;
  solid.foot = live.foot = null;
  for (const p of [a, b]) solid.tube(0.03, 0.04, height + 0.05, WOOD, p, 4);
  const long = Math.hypot(b[0] - a[0], b[2] - a[2]);
  const count = Math.max(2, Math.floor(long / 0.5));
  d.wire([a[0], a[1] + height, a[2]], [b[0], b[1] + height, b[2]], CREAM);
  for (let k = 0; k < count; k += 1) {
    const t = (k + 0.5) / count;
    const w = (long / count) * 0.8;
    const fall = drop * (0.75 + rand() * 0.4);
    live.at([a[0] + (b[0] - a[0]) * t, a[1] + height, a[2] + (b[2] - a[2]) * t], Math.atan2(-(b[2] - a[2]), b[0] - a[0]), 1, () =>
      live.moving({ slide: [0.03, 0, 0.16], speed: 2.6, phase: k * 0.8 }, () => live.sheet(1, 2, (u, v) => [(u - 0.5) * w, -v * fall, 0], colors[Math.floor(rand() * colors.length)], (_, v) => [v, v * 1.4])),
    );
  }
  solid.foot = foot;
  live.foot = 0;
}

/** A hand cart heaped with something, under an umbrella. */
export function thela(d: Diorama, x: number, z: number, turn: number, goods: string[], shade: string[], base = 0): void {
  const { solid, rand, low } = d;
  d.soft(x, z, 1.3);
  solid.foot = base;
  solid.at([x, base, z], turn, 1, () => {
    solid.box([1.5, 0.2, 0.86], shade[0], [0, 0.42, 0], 0, WOOD);
    for (const s of [-1, 1]) for (const wx of [-0.48, 0.48]) wheel(solid, [wx, 0.26, s * 0.46], 0.26, LEMON);
    for (let k = 0; k < (low ? 7 : 14); k += 1) solid.ball(0.13, goods[k % goods.length], [(rand() - 0.5) * 1.2, 0.68 + (k > 9 ? 0.14 : 0), (rand() - 0.5) * 0.6], 5, 3);
    solid.tube(0.03, 0.03, 1.5, CREAM, [-0.62, 0.5, -0.32], 4);
    umbrella(solid, [-0.5, 1.72, -0.3], 0.82, shade);
  });
  solid.foot = 0;
}
export function umbrella(clay: Clay, at: V3, r: number, colors: string[], sides = 8): void {
  clay.at(at, 0, 1, () => {
    for (let k = 0; k < sides; k += 1) {
      const [a, b] = [(k / sides) * Math.PI * 2, ((k + 1) / sides) * Math.PI * 2];
      const color = colors[k % colors.length];
      clay.face([[Math.sin(a) * r, 0, Math.cos(a) * r], [Math.sin(b) * r, 0, Math.cos(b) * r], [0, r * 0.42, 0]], color);
      const m = (a + b) / 2;
      clay.face([[Math.sin(a) * r, 0, Math.cos(a) * r], [Math.sin(m) * r * 0.98, -0.14, Math.cos(m) * r * 0.98], [Math.sin(b) * r, 0, Math.cos(b) * r]], color);
    }
  });
}

/** Tea stall: striped roof, big kettle on a flame, benches with guests. */
export function chaiStall(d: Diorama, x: number, z: number, turn: number, base = 0): void {
  const { solid, live, livelit } = d;
  d.soft(x, z, 2);
  solid.foot = base;
  solid.at([x, base, z], turn, 1, () => {
    for (const sx of [-0.95, 0.95]) for (const sz of [-0.62, 0.3]) solid.tube(0.05, 0.05, sz < 0 ? 1.75 : 1.45, TEAL, [sx, 0, sz], 5);
    awning(solid, 2.2, 1.1, 1.78, 1.45, [VERMILION, CREAM], -0.15);
    solid.box([1.9, 0.6, 0.5], COBALT, [0, 0, 0.62], 0, LEMON);
    for (const k of [-1, 0, 1]) solid.tube(0.1, 0.1, 0.02, k ? RANI : MARIGOLD, [k * 0.55, 0.3, 0.88], 6, [Math.PI / 2, 0, 0]);
    solid.lathe([[0.2, 0], [0.3, 0.16], [0.24, 0.36], [0.08, 0.44], [0, 0.5]], STEEL, [-0.45, 0.66, 0.62], 8);
    solid.rod([-0.2, 0.82, 0.62], [0.02, 1.0, 0.62], 0.05, STEEL, 4, 0.03);
    for (let k = 0; k < 4; k += 1) solid.tube(0.06, 0.045, 0.13, '#e08a3a', [0.2 + k * 0.17, 0.6, 0.55 + (k % 2) * 0.16], 5, 0, '#fff0d0');
    solid.box([1.7, 0.08, 0.34], WOOD, [0, 0.3, 1.5], 0, MARIGOLD);
    for (const sx of [-0.7, 0.7]) solid.box([0.1, 0.3, 0.28], WOOD, [sx, 0, 1.5]);
  });
  live.at([x, base, z], turn, 1, () =>
    livelit.at([x, base, z], turn, 1, () => {
      for (let k = 0; k < 3; k += 1) livelit.moving({ pivot: [-0.45 + (k - 1) * 0.1, 0.55, 0.62], axis: [0, 0, 1], swing: 0.3, speed: 6, phase: k * 2 }, () => livelit.tube(0, 0.07, 0.17, k % 2 ? LEMON : '#ff8a2a', [-0.45 + (k - 1) * 0.1, 0.52, 0.62], 4));
    }),
  );
  const put = (lx: number, lz: number): V3 => [x + Math.cos(turn) * lx + Math.sin(turn) * lz, base, z - Math.sin(turn) * lx + Math.cos(turn) * lz];
  const spout = put(-0.45, 0.62);
  d.puffs([spout[0], base + 1.2, spout[2]], '#ffffff', 0.13, [0.3, 1.1, 0], 4, 0.4);
  d.person(put(0.2, 0.05), { turn, arms: 'front', shirt: PARROT, head: 'cap', headColor: CREAM });
  for (const lx of [-0.5, 0.05, 0.55]) {
    const at = put(lx, 1.5);
    d.person([at[0], base + 0.38, at[2]], { turn: turn + (lx < 0.3 ? 0.3 : -0.5), sit: true, arms: 'front' });
  }
  solid.foot = 0;
}

/** The nihari cart: one enormous pot, its cook, and a stack of naan. Tapping it is a hidden surprise. */
export function nihari(d: Diorama, x: number, z: number, turn = 0, size = 1, base = 0): void {
  d.soft(x, z, 2.3 * size);
  d.touchable('nihari', [x, base, z], turn, size, 1.9, 1, (still, moves, lit) => {
    still.box([2.7, 0.5, 1.5], VERMILION, [0, 0.34, 0], 0, '#ffcf6b');
    still.box([2.78, 0.1, 1.58], MARIGOLD, [0, 0.78, 0]);
    for (let k = 0; k < 5; k += 1) {
      still.tube(0.17, 0.17, 0.03, k % 2 ? CREAM : TEAL, [(k - 2) * 0.5, 0.58, 0.75], 7, [Math.PI / 2, 0, 0]);
      still.tube(0.07, 0.07, 0.06, k % 2 ? RANI : LEMON, [(k - 2) * 0.5, 0.58, 0.75], 6, [Math.PI / 2, 0, 0]);
    }
    for (const s of [-1, 1]) for (const wx of [-0.95, 0.95]) wheel(still, [wx, 0.34, s * 0.82], 0.34, LEMON, 10);
    const pot = 0.42;
    still.lathe([[0.4, 0.86], [0.78, 1.02], [0.96, 1.36], [0.9, 1.66], [0.66, 1.86], [0.74, 2], [0.62, 2.02]], ['#c8602f', '#e07a3a', '#f09a4c', '#e07a3a', '#ffc070', '#ffc070'], [pot, 0, 0], 14);
    still.tube(0.64, 0.6, 0.03, '#b8301c', [pot, 1.86, 0], 14, 0, '#d8401f');
    for (const [a, r] of [[0.4, 0.34], [2.2, 0.4], [3.9, 0.28], [5.2, 0.44]]) still.tube(0.09, 0.09, 0.02, '#ff9a2e', [pot + Math.cos(a) * r, 1.89, Math.sin(a) * r], 6);
    for (const s of [-1, 1]) still.rod([pot + s * 0.92, 1.36, 0], [pot + s * 1.08, 1.5, 0], 0.06, '#ffc070', 4);
    for (let k = 0; k < 6; k += 1) still.tube(0.3 - (k % 2) * 0.03, 0.3, 0.05, k % 2 ? '#ffe0a0' : '#f5bd6a', [-0.98, 0.88 + k * 0.055, 0.42], 8);
    for (let k = 0; k < 3; k += 1) still.tube(0.15, 0.08, 0.1, k % 2 ? SKY : CREAM, [-0.55, 0.88 + k * 0.05, 0.56], 7, 0, '#d8401f');
    for (let k = 0; k < 7; k += 1) {
      const a = (k / 7) * Math.PI * 2;
      lit.moving({ pivot: [pot + Math.cos(a) * 0.55, 0.86, Math.sin(a) * 0.55], axis: [Math.sin(a), 0, Math.cos(a)], swing: 0.35, speed: 7, phase: k * 1.7 }, () => lit.tube(0, 0.13, 0.36, k % 2 ? LEMON : '#ff7a1f', [pot + Math.cos(a) * 0.6, 0.86, Math.sin(a) * 0.6], 4));
    }
    // The cook stands beside the pot and stirs it with a very long ladle.
    still.foot = null;
    d.person([-0.86, 0.88, -0.28], { size: 1.7, turn: 0.5, shirt: CREAM, lower: COBALT, head: 'cap', headColor: '#ffffff', arms: 'one', phase: 0, hop: 0.03, speed: 2.2 }, { solid: still, live: moves });
    moves.foot = null;
    moves.moving(STILL, () => {
      moves.at([-0.86, 0.88, -0.28], 0.5, 1.7, () => {
        moves.box([0.3, 0.34, 0.04], VERMILION, [0, 0.3, 0.2]);
        moves.cut([[-0.13, 0.03], [0, 0.055], [0.13, 0.03], [0.08, 0], [0, 0.02], [-0.08, 0]], 0.03, INK, [0, 0.715, 0.165]);
      });
    });
    moves.moving({ pivot: [pot, 1.9, 0], spin: 1.6 }, () => {
      moves.rod([pot + 0.3, 1.8, 0.1], [pot - 0.06, 3, -0.1], 0.045, STEEL, 5);
      moves.ball([0.17, 0.09, 0.17], STEEL, [pot + 0.32, 1.93, 0.1], 7, 4);
    });
    for (let k = 0; k < (d.low ? 3 : 5); k += 1) moves.moving({ mode: 'puff', slide: [0.9, 2, -0.3], speed: 0.32, phase: k / 5, swing: 2 }, () => moves.ball(0.2 + (k % 3) * 0.05, '#ffffff', [pot + 0.2 + Math.sin(k * 2.4) * 0.3, 2.1, Math.cos(k * 2.4) * 0.3], 6, 4));
  });
  const at = (lx: number, ly: number, lz: number): V3 => [x + (Math.cos(turn) * lx + Math.sin(turn) * lz) * size, base + ly * size, z + (-Math.sin(turn) * lx + Math.cos(turn) * lz) * size];
  for (const s of [-1.25, 1.25]) d.solid.rod(at(s, 0.8, -0.74), at(s, 2.9, -0.95), 0.06, TEAL, 5);
  d.signs.add('nihari', board('NIHARI', VERMILION, LEMON, MARIGOLD), [2.7 * size, 1.05 * size], at(0, 3.35, -1), [-0.35, turn, 0]);
  d.lights(at(-1.3, 3.95, -1.1), at(1.3, 3.95, -1.1), -0.12, ['#ffcf6b', '#ff7ab0', '#7fe0ff'], 0.36, 0.6);
}

/** Diamond kite in the X-Y plane, about two units across. */
export function kiteShape(clay: Clay, a: string, b: string, c: string): void {
  clay.face([[0, 1.05, 0], [-1.05, 0.1, -0.12], [0, 0.1, 0.02]], a);
  clay.face([[0, 1.05, 0], [0, 0.1, 0.02], [1.05, 0.1, -0.12]], b);
  clay.face([[-1.05, 0.1, -0.12], [0, -0.95, 0], [0, 0.1, 0.02]], b);
  clay.face([[0, 0.1, 0.02], [0, -0.95, 0], [1.05, 0.1, -0.12]], a);
  clay.cut([[-0.3, -1.3], [0.3, -1.3], [0, -0.78]], 0, c, [0, 0, 0.02]);
  clay.tube(0.27, 0.27, 0.02, c, [0, 0.1, 0.02], 10, [Math.PI / 2, 0, 0]);
  clay.tube(0.12, 0.12, 0.02, CREAM, [0, 0.1, 0.045], 8, [Math.PI / 2, 0, 0]);
}
/** A big kite that swoops on a string held by somebody. Tapping it is a hidden surprise. */
export function bigKite(d: Diorama, home: V3, hand: V3): void {
  const { group, clock } = d.touchable('kite', home, 0, 1.25, 1.7, 0, (_still, moves, lit) => {
    lit.moving({}, () => kiteShape(lit, VERMILION, LEMON, COBALT));
    moves.foot = null;
    for (const s of [-1, 0, 1]) moves.moving({ slide: [0.28, 0, 0.16], speed: 4, phase: s }, () => moves.sheet(1, 6, (u, v) => [s * 0.2 + (u - 0.5) * 0.12, -1.25 - v * (1.5 - Math.abs(s) * 0.4), 0], (_u, v) => (Math.floor(v * 6) % 2 ? CREAM : [RANI, PARROT, MARIGOLD][s + 1]), (_u, v) => [v, v * 4]));
  });
  const string = new THREE.BufferGeometry();
  const line = new Float32Array(13 * 3);
  string.setAttribute('position', new THREE.BufferAttribute(line, 3));
  const thread = new THREE.Line(string, d.own(new THREE.LineBasicMaterial({ color: '#fffbe8' })));
  thread.frustumCulled = false;
  d.root.add(thread);
  d.every(() => {
    const t = clock.value;
    group.position.set(home[0] + Math.sin(t * 0.5) * 1.7, home[1] + Math.sin(t * 1.1) * 0.5, home[2] + Math.cos(t * 0.43) * 0.6);
    group.rotation.set(-0.55, Math.sin(t * 0.5) * 0.3, Math.sin(t * 0.5 + 1.2) * 0.42);
    const p = group.position;
    for (let k = 0; k < 13; k += 1) {
      const s = k / 12;
      line.set([hand[0] + (p.x - hand[0]) * s, hand[1] + (p.y - hand[1]) * s - Math.sin(s * Math.PI) * 0.9, hand[2] + (p.z - hand[2]) * s], k * 3);
    }
    string.attributes.position.needsUpdate = true;
  });
}
/** Small kites far up, moved by the shader. */
export function smallKite(d: Diorama, at: V3, a: string, b: string, size = 0.6): void {
  const { livelit, rand } = d;
  livelit.at(at, [-0.55, 0, (rand() - 0.5) * 0.7], size, () =>
    livelit.moving({ slide: [1.3, 0.5, 0.2], swing: 0.25, axis: [0, 0, 1], speed: 0.8 + rand() * 0.5, phase: rand() * 6 }, () => {
      kiteShape(livelit, a, b, CREAM);
      livelit.sheet(1, 1, (u, v) => [(u - 0.5) * 0.1, -1.2 - v * 1.1, 0], b);
    }),
  );
}

/** Street cricket: a chalk pitch, a stack of bricks for a wicket, and children who cannot stand still. */
export function cricket(d: Diorama, x: number, z: number, r: number, turn = 0): void {
  const { pen, solid, live } = d;
  d.disc(x, z, r * 1.12, '#fff3da');
  d.disc(x, z, r * 1.04, '#7fcf5f');
  pen.save();
  pen.translate(x, z);
  pen.rotate(-turn);
  pen.fillStyle = '#ffe9b8';
  pen.beginPath();
  pen.roundRect(-r * 0.95, -0.42, r * 1.9, 0.84, 0.15);
  pen.fill();
  pen.strokeStyle = '#ffffff';
  pen.lineWidth = 0.07;
  for (const s of [-1, 1]) pen.strokeRect(s * r * 0.72 - 0.04, -0.42, 0.08, 0.84);
  pen.restore();
  const put = (lx: number, lz: number, y = 0): V3 => [x + Math.cos(turn) * lx + Math.sin(turn) * lz, y, z - Math.sin(turn) * lx + Math.cos(turn) * lz];
  for (const k of [-0.12, 0, 0.12]) solid.tube(0.035, 0.035, 0.62, CREAM, put(-r * 0.86, k), 4);
  solid.box([0.12, 0.05, 0.4], VERMILION, put(-r * 0.86, 0, 0.62), turn);
  d.person(put(-r * 0.62, 0.2), { turn: turn + Math.PI / 2, shirt: PARROT, arms: 'front', head: 'cap', headColor: PARROT, size: 1.12 });
  const bat = put(-r * 0.5, 0.16, 0.5);
  live.moving({ pivot: bat, axis: [0, 1, 0], swing: 1, speed: 3.4 }, () => live.rod(bat, put(-r * 0.5 + 0.12, 0.62, 0.12), 0.07, LEMON, 4, 0.1));
  d.person(put(r * 0.62, 0), { turn: turn - Math.PI / 2, shirt: COBALT, arms: 'wave', hop: 0.22, speed: 3.4, head: 'hair', size: 1.12 });
  live.at([x, 0, z], turn, 1, () => live.moving({ mode: 'ride', slide: [-r * 1.05, -0.4, 0], lift: 0.45, speed: 0.54 }, () => live.ball(0.11, VERMILION, [r * 0.5, 0.9, 0], 6, 4)));
  for (const [lx, lz, color] of [[0, -r * 0.72, RANI], [r * 0.2, r * 0.72, MARIGOLD]] as const) d.person(put(lx, lz), { turn: turn + (lz < 0 ? 0 : Math.PI), shirt: color, arms: 'up', hop: 0.16, speed: 4.4, size: 1.12 });
}

/** Four friends around a ludo board painted on a cloth. */
export function ludo(d: Diorama, x: number, z: number, r = 0.8): void {
  const { pen } = d;
  const s = r * 0.82;
  pen.fillStyle = CREAM;
  pen.fillRect(x - s, z - s, s * 2, s * 2);
  ([[VERMILION, -1, -1], [PARROT, 1, -1], [LEMON, 1, 1], [COBALT, -1, 1]] as const).forEach(([color, a, b]) => {
    pen.fillStyle = color;
    pen.fillRect(x + (a < 0 ? -s : s * 0.22), z + (b < 0 ? -s : s * 0.22), s * 0.78, s * 0.78);
    d.disc(x + a * s * 0.61, z + b * s * 0.61, s * 0.22, CREAM);
    d.solid.tube(0.05, 0.1, 0.2, color, [x + a * s * 0.5, 0, z + b * s * 0.5], 6);
  });
  for (let k = 0; k < 4; k += 1) d.person([x + Math.sin((k * Math.PI) / 2) * r * 1.15, 0, z + Math.cos((k * Math.PI) / 2) * r * 1.15], { sit: true, turn: (k * Math.PI) / 2 + Math.PI, arms: 'front', size: 1 });
}

/** A cloth on the ground with things for sale and somebody behind it. */
export function mat(d: Diorama, x: number, z: number, cloth: string, goods: string[]): void {
  const { pen, solid, low } = d;
  pen.fillStyle = CREAM;
  pen.fillRect(x - 0.95, z - 0.5, 1.9, 1.2);
  pen.fillStyle = cloth;
  pen.fillRect(x - 0.87, z - 0.42, 1.74, 1.04);
  for (let k = 0; k < (low ? 4 : 8); k += 1) {
    const at: V3 = [x - 0.62 + (k % 4) * 0.41, 0, z - 0.1 + Math.floor(k / 4) * 0.42];
    if (k % 2) solid.lathe([[0.1, 0], [0.17, 0.12], [0.07, 0.25], [0.12, 0.32]], goods[k % goods.length], at, 6);
    else solid.tube(0.17, 0.11, 0.14, goods[k % goods.length], at, 6, 0, CREAM);
  }
  d.person([x, 0, z - 0.68], { sit: true, arms: 'front' });
}

type Icon = 'karahi' | 'lassi' | 'tikka' | 'chai' | 'paan' | 'kulfi' | 'machli' | 'jalebi';
function drawIcon(pen: CanvasRenderingContext2D, icon: Icon, x: number, y: number, s: number): void {
  pen.beginPath();
  if (icon === 'karahi') {
    pen.arc(x, y - s * 0.1, s * 0.62, 0, Math.PI);
    pen.closePath();
    for (const k of [-1, 1]) {
      pen.moveTo(x + k * s * 0.62, y - s * 0.1);
      pen.lineTo(x + k * s * 0.9, y - s * 0.3);
    }
    for (const k of [-0.3, 0, 0.3]) {
      pen.moveTo(x + k * s, y - s * 0.35);
      pen.quadraticCurveTo(x + k * s + s * 0.16, y - s * 0.55, x + k * s, y - s * 0.8);
    }
  } else if (icon === 'lassi') {
    pen.moveTo(x - s * 0.42, y - s * 0.55);
    pen.lineTo(x - s * 0.28, y + s * 0.65);
    pen.lineTo(x + s * 0.28, y + s * 0.65);
    pen.lineTo(x + s * 0.42, y - s * 0.55);
    pen.closePath();
    pen.moveTo(x, y - s * 0.55);
    pen.lineTo(x + s * 0.25, y - s * 0.95);
  } else if (icon === 'tikka') {
    pen.moveTo(x - s * 0.8, y + s * 0.6);
    pen.lineTo(x + s * 0.8, y - s * 0.6);
    for (const k of [-0.42, 0, 0.42]) {
      pen.moveTo(x + k * s + s * 0.24, y - k * s * 0.75);
      pen.arc(x + k * s, y - k * s * 0.75, s * 0.24, 0, Math.PI * 2);
    }
  } else if (icon === 'chai') {
    pen.roundRect(x - s * 0.5, y - s * 0.25, s * 0.85, s * 0.8, s * 0.2);
    pen.moveTo(x + s * 0.35, y - s * 0.05);
    pen.arc(x + s * 0.42, y + s * 0.12, s * 0.22, -1.4, 1.4);
    pen.moveTo(x - s * 0.08, y - s * 0.4);
    pen.quadraticCurveTo(x + s * 0.12, y - s * 0.6, x - s * 0.08, y - s * 0.85);
  } else if (icon === 'paan') {
    pen.moveTo(x, y + s * 0.75);
    pen.bezierCurveTo(x - s * 1.1, y - s * 0.1, x - s * 0.5, y - s * 0.95, x, y - s * 0.4);
    pen.bezierCurveTo(x + s * 0.5, y - s * 0.95, x + s * 1.1, y - s * 0.1, x, y + s * 0.75);
    pen.lineTo(x, y - s * 0.4);
  } else if (icon === 'kulfi') {
    pen.roundRect(x - s * 0.3, y - s * 0.8, s * 0.6, s * 1.05, s * 0.28);
    pen.moveTo(x, y + s * 0.25);
    pen.lineTo(x, y + s * 0.8);
  } else if (icon === 'machli') {
    pen.ellipse(x - s * 0.12, y, s * 0.6, s * 0.36, 0, 0, Math.PI * 2);
    pen.moveTo(x + s * 0.46, y);
    pen.lineTo(x + s * 0.88, y - s * 0.36);
    pen.lineTo(x + s * 0.88, y + s * 0.36);
    pen.closePath();
  } else for (let k = 0; k <= 50; k += 1) {
    const a = k * 0.36;
    pen.lineTo(x + Math.cos(a) * s * (0.1 + k * 0.014), y + Math.sin(a) * s * (0.1 + k * 0.014));
  }
  pen.stroke();
}
/** A glowing sign: a picture of the food, and its name. */
export const neon = (word: string, icon: Icon, tube: string, letters: string, back = '#2a1050') => (pen: CanvasRenderingContext2D, w: number, h: number): void => {
  pen.fillStyle = back;
  pen.beginPath();
  pen.roundRect(3, 3, w - 6, h - 6, 24);
  pen.fill();
  pen.lineJoin = pen.lineCap = 'round';
  const glow = (color: string, wide: number, draw: () => void) => {
    pen.shadowColor = color;
    pen.shadowBlur = 16;
    pen.strokeStyle = color;
    pen.lineWidth = wide;
    draw();
    draw();
    pen.shadowBlur = 0;
    pen.strokeStyle = mix(color, '#ffffff', 0.7);
    pen.lineWidth = wide * 0.4;
    draw();
  };
  glow(tube, 7, () => {
    pen.beginPath();
    pen.roundRect(12, 12, w - 24, h - 24, 17);
    pen.stroke();
  });
  glow(tube, 7, () => drawIcon(pen, icon, 57, h / 2, 34));
  let size = 66;
  do pen.font = `${(size -= 2)}px "Bowlby One", system-ui, sans-serif`;
  while (pen.measureText(word).width > w - 122 && size > 16);
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  pen.shadowColor = letters;
  pen.shadowBlur = 14;
  pen.fillStyle = mix(letters, '#ffffff', 0.35);
  pen.fillText(word, 98 + (w - 118) / 2, h / 2 + 3);
  pen.fillText(word, 98 + (w - 118) / 2, h / 2 + 3);
  pen.shadowBlur = 0;
};
