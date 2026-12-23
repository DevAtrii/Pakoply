import * as THREE from 'three';
import type { DiceSkinId } from '../content/dice';
import type { SfxId } from '../content/sfx';
import { CREAM, INK, LEAF, MARIGOLD, PARROT, RANI, VERMILION, WHITE, type Pile, type V3 } from './building-kit';
import { SIDES, disc, lines, mirror, rounded, swell, type BodyPlan } from './dice-body';
import type { Brush } from './dice-brush';

export interface Skin {
  body: BodyPlan;
  paint(brush: Brush): void;
  /** Extra solid parts in the die's own units, where the body reaches from -1 to 1. */
  trim?(pile: Pile): void;
  trimMetal?: number;
  bump: number;
  /** Own light, so a die is readable on a dark board. */
  lit: number;
  clear?: boolean;
  /** How strongly it mirrors the room. Left low for matt things, or dark pips turn grey. */
  mirror?: number;
  sound: { id: SfxId; pitch: number; gain: number };
  /** Colours of the bits that fly on landing. */
  bits: [string, string];
}

const GOLD = '#ffc83d';
const wave = (p: THREE.Vector3, k: number): number => Math.sin(p.x * 3.1 + k) * Math.sin(p.y * 2.7 + k * 1.7) * Math.sin(p.z * 3.3 + k * 0.6);
const EDGES: { at: V3; axis: 0 | 1 | 2 }[] = [0, 1, 2].flatMap((axis) =>
  [-1, 1].flatMap((a) => [-1, 1].map((b) => {
    const at: V3 = [a, a, a];
    at[axis] = 0;
    at[(axis + 1) % 3] = a;
    at[(axis + 2) % 3] = b;
    return { at, axis: axis as 0 | 1 | 2 };
  })));
const CORNERS: V3[] = [-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [x, y, z] as V3)));
const along: V3[] = [[0, 0, Math.PI / 2], [0, 0, 0], [Math.PI / 2, 0, 0]];
/** Turns something that faces +Z so it faces the given side. */
const facing = (value: number): V3 => {
  const { n, up, right } = SIDES[value - 1];
  const turn = new THREE.Euler().setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, up, n));
  return [turn.x, turn.y, turn.z];
};

export const SKINS: Record<DiceSkinId, Skin> = {
  /** A box kite: bright tissue stretched over bamboo, sagging between the sticks. */
  'lahore-patang': {
    body: { sculpt: (p, f, u, v) => swell(p.multiplyScalar(0.95), f, u, v, -0.13), grid: lines(0.1, 7, 1), crease: 0.6 },
    paint(b) {
      const pairs = [[RANI, MARIGOLD], [VERMILION, '#ffd84a'], ['#7a35d8', '#ff7ab8'], ['#1677e8', '#4fe0c0'], [PARROT, '#ffe14d'], ['#ff5a1f', '#22c1dc']];
      const [one, two] = pairs[b.value - 1];
      b.fill(one, 0.8);
      b.polygon([[-1, -1], [1, -1], [1, 1]], two);
      b.polygon([[0, -1], [1, 0], [0, 1], [-1, 0]], 'rgba(255,255,255,0.2)');
      for (const d of [-1, 1]) b.stroke(`M${-d} -1 L${d} 1`, 0.05, '#8a4b22', 0.6);
      for (let i = 0; i < 50; i += 1) b.stroke(`M${b.between(-1, 1)} ${b.between(-1, 1)} l${b.between(-0.2, 0.2)} ${b.between(-0.2, 0.2)}`, 0.008, 'rgba(255,255,255,0.35)', b.between(0, 0.2));
      // Every pip is a little kite.
      b.pips((x, y) => b.within(x, y, b.value === 1 ? 0.52 : 0.33, 0, () => {
        b.polygon([[0, -1.12], [1.0, 0], [0, 1.12], [-1.0, 0]], '#ffffff', 0.4);
        b.polygon([[0, -0.86], [0.76, 0], [0, 0.86], [-0.76, 0]], '#1c1238', 0.5);
      }));
    },
    trim(p) {
      for (const { at, axis } of EDGES) p.tube(0.06, 0.06, 1.9, '#c98a45', at.map((v) => v * 0.94) as V3, along[axis], 6);
      CORNERS.forEach((at, i) => p.ball(0.12, [VERMILION, '#1677e8', PARROT, MARIGOLD][i % 4], at.map((v) => v * 0.93) as V3));
    },
    bump: 1.4, lit: 0.42, sound: { id: 'hit-wood', pitch: 1.45, gain: 0.7 }, bits: [RANI, MARIGOLD],
  },

  /** Three courses of old brick with chipped corners and a whitewashed number. */
  'lahore-eent': {
    body: {
      sculpt(p, { n }, u, v) {
        const chip = Math.abs(u) > 0.9 && Math.abs(v) > 0.9 ? 0.07 + 0.09 * Math.abs(wave(p, 2)) : 0;
        const edge = Math.max(Math.abs(u), Math.abs(v)) > 0.95 ? 0.035 * (1 + wave(p.clone().multiplyScalar(5), 1)) : 0;
        const joint = Math.abs(n.y) < 0.5 && (Math.abs(Math.abs(p.y) - 0.34) < 0.03) ? 0.045 : 0;
        return p.multiplyScalar(1 - chip - edge * 0.6).addScaledVector(n, -joint);
      },
      grid: mirror([0.15, 0.3, 0.45, 0.6, 0.75, 0.88, 0.96, 1]),
      gridUp: mirror([0.15, 0.3, 0.315, 0.365, 0.38, 0.55, 0.75, 0.88, 0.96, 1]),
      crease: 0.35,
    },
    paint(b) {
      b.fill('#d9c3a5', 0.95);
      const flat = b.value === 1 || b.value === 6;
      const rows = 3;
      for (let row = 0; row < rows; row += 1) {
        const y = -1 + (row * 2) / rows;
        const cuts = flat ? [-1, 0, 1] : row % 2 ? [-1, -0.34, 1] : [-1, 0.34, 1];
        for (let i = 0; i < cuts.length - 1; i += 1) {
          const color = ['#c8452c', '#d8573a', '#b93c26', '#e06a47'][Math.floor(b.random() * 4)];
          b.rect(cuts[i] + 0.022, y + 0.022, cuts[i + 1] - cuts[i] - 0.044, 2 / rows - 0.044, color, 0.45, 0.92);
        }
      }
      for (let i = 0; i < 170; i += 1) b.circle(b.between(-1, 1), b.between(-1, 1), b.between(0.006, 0.026), b.random() > 0.5 ? 'rgba(90,20,10,0.35)' : 'rgba(255,190,140,0.35)', b.between(-0.4, 0.4));
      b.numeral(1.3, [
        { width: 0.35, color: '#5f160b' },
        { width: 0.25, color: '#fff6e2', lift: 0.75, rough: 0.9 },
      ]);
      for (let i = 0; i < 36; i += 1) b.circle(b.between(-0.7, 0.7), b.between(-0.7, 0.7), b.between(0.005, 0.016), 'rgba(200,69,44,0.75)');
    },
    bump: 5, lit: 0.26, sound: { id: 'hit-stone', pitch: 0.95, gain: 1 }, bits: ['#d8573a', CREAM],
  },

  /** A folded betel leaf, corners pulled to points, pinned with cloves. */
  'lahore-paan': {
    body: {
      sculpt(p, f, u, v) {
        const point = Math.abs(u * v) ** 3;
        return swell(rounded(p, 0.42), f, u, v, 0.05).multiplyScalar(0.97 + point * 0.17);
      },
      grid: lines(0.42, 5, 6),
      crease: 0.9,
    },
    paint(b) {
      b.fill('#23933a', 0.38);
      b.glow(0, 0, 1.25, 'rgba(120,225,80,0.95)', 'rgba(10,95,40,0.55)');
      // Heart-leaf veins from the stalk, bottom to tip.
      b.stroke('M0 1.1 L0 -1.1', 0.05, '#c8f29a', 0.7);
      for (const d of [-1, 1]) for (let i = 0; i < 5; i += 1) b.stroke(`M0 ${0.9 - i * 0.38} Q${d * 0.55} ${0.7 - i * 0.38} ${d * 1.1} ${0.12 - i * 0.42}`, 0.028, '#b4ec86', 0.5);
      b.pips((x, y) => {
        const r = b.value === 1 ? 0.33 : 0.215;
        b.circle(x, y, r * 1.22, '#0c4a22');
        b.circle(x, y, r * 1.06, '#a3201c', 0.3, 0.4);
        b.circle(x, y, r * 0.82, '#fff8ea', 0.7, 0.45);
      }, 0.96);
    },
    trim(p) {
      // Cloves, tucked into four of the edges.
      EDGES.filter(({ axis }) => axis === 1).forEach(({ at }) => {
        const q = p.at([at[0] * 0.8, 0, at[2] * 0.8], [0, Math.atan2(at[0], at[2]), 0]);
        q.tube(0.05, 0.035, 0.18, '#5a2412', [0, 0, 0.04], [Math.PI / 2, 0, 0], 6).ball(0.085, '#7d3518', [0, 0, 0.16]);
        for (let i = 0; i < 4; i += 1) q.cone(0.03, 0.09, '#5a2412', [Math.sin(i * 1.571) * 0.08, Math.cos(i * 1.571) * 0.08, 0.13], undefined, 4);
      });
    },
    bump: 2, lit: 0.3, sound: { id: 'hit-wood', pitch: 0.8, gain: 0.75 }, bits: [LEAF, '#a3201c'],
  },

  /** Sea glass, tumbled smooth, with a small orange fish that never found the way out. */
  'karachi-sheesha': {
    body: { sculpt: (p, f, u, v) => swell(rounded(p, 0.62), f, u, v, 0.03).multiplyScalar(1 + 0.012 * wave(p, 3)), grid: lines(0.62, 4, 7), crease: 3 },
    paint(b) {
      b.clear(0.36);
      b.fill('#35d6cf', 0.16);
      b.glow(-0.4, -0.5, 1.3, 'rgba(190,255,245,0.8)', 'rgba(0,120,170,0.55)');
      for (let i = 0; i < 26; i += 1) {
        const [x, y, r] = [b.between(-0.9, 0.9), b.between(-0.9, 0.9), b.between(0.012, 0.045)];
        b.ring(x, y, r, 0.012, '#eafffb');
      }
      b.solid();
      b.pips((x, y) => {
        const r = b.value === 1 ? 0.31 : 0.2;
        b.circle(x, y, r * 1.2, '#e9fffb', 0, 0.5);
        b.circle(x, y, r, '#0b2a6b', -0.6, 0.35);
        b.circle(x - r * 0.3, y - r * 0.32, r * 0.2, '#6fb4ff');
      }, 0.92);
    },
    trim(p) {
      const q = p.at([0.06, -0.05, 0], [0.2, 0.7, 0.1], 1.15);
      q.ball(0.3, '#ff5a14', [0, 0, 0], 1, [1.35, 0.85, 0.5]);
      q.cut([[-0.32, 0], [-0.68, 0.27], [-0.58, 0], [-0.68, -0.27]], 0.06, '#ffb52e');
      q.cut([[-0.12, 0.2], [0.14, 0.22], [-0.06, 0.42]], 0.05, '#ffb52e').cut([[-0.05, -0.18], [0.12, -0.18], [-0.04, -0.36]], 0.05, '#ffb52e');
      for (const z of [-0.12, 0.12]) q.ball(0.06, WHITE, [0.24, 0.06, z]).ball(0.032, INK, [0.28, 0.07, z * 1.25]);
    },
    bump: 0.6, lit: 0.34, clear: true, mirror: 0.9, sound: { id: 'hit-glass', pitch: 1.1, gain: 1 }, bits: ['#8ff5ea', '#35d6cf'],
  },

  /** Polished like a bus bumper. Rivets, reflector tape and a number plate on every side. */
  'karachi-chrome': {
    body: { sculpt: (p) => rounded(p, 0.2), grid: [-1, -0.8, -0.4, 0, 0.4, 0.8, 1], crease: 0.3 },
    paint(b) {
      b.fill('#e9f0f6', 0.13, 1);
      // Red and white reflector tape round the plate.
      for (let i = 0; i < 4; i += 1) b.within(0, 0, 1, (i * Math.PI) / 2, () => {
        for (let k = 0; k < 8; k += 1) b.polygon([[-0.68 + k * 0.17, -0.77], [-0.51 + k * 0.17, -0.77], [-0.56 + k * 0.17, -0.65], [-0.73 + k * 0.17, -0.65]], k % 2 ? '#e4262b' : '#ffffff', 0.4, 0.35);
      });
      b.shape((ctx) => ctx.roundRect(-0.6, -0.6, 1.2, 1.2, 0.14), INK, 0.5, 0.4);
      b.shape((ctx) => ctx.roundRect(-0.55, -0.55, 1.1, 1.1, 0.11), '#ffd21f', 0.6, 0.42);
      b.numeral(0.94, [{ width: 0.25, color: '#141018', lift: 0.95, rough: 0.5 }]);
      for (const x of [-0.46, 0.46]) b.circle(x, -0.46, 0.035, '#8a6a00', -0.5);
    },
    trim(p) {
      for (const { value } of SIDES) {
        const q = p.at([0, 0, 0], facing(value));
        for (const x of [-0.78, 0.78]) for (const y of [-0.78, 0.78]) q.ball(0.075, '#f4f8fc', [x, y, 0.985], 0, [1, 1, 0.55]);
      }
    },
    trimMetal: 1, bump: 2, lit: 0.1, mirror: 1, sound: { id: 'hit-glass', pitch: 0.72, gain: 1 }, bits: ['#ffd21f', '#e4262b'],
  },

  /** A copper degh seen from the top on every side: saffron rice, with dark dried plums for pips. */
  'karachi-degh': {
    body: {
      sculpt(p, f, u, v) {
        const { ring, across } = disc(f, u, v, 0.86);
        if (ring > 0.77) return rounded(f.n.clone().add(across), 0.36).addScaledVector(f.n, ring < 0.84 ? -0.07 : 0);
        // From the middle out: a heap of rice, the inside of the pot, then the flat rim.
        if (ring > 0.65) return f.n.clone().add(across.normalize().multiplyScalar(ring > 0.7 ? 0.84 : 0.75));
        return f.n.clone().multiplyScalar(0.94 - 0.07 * (ring / 0.62) ** 2).add(across.multiplyScalar(0.735 / 0.62));
      },
      grid: mirror([0.15, 0.3, 0.46, 0.62, 0.66, 0.76, 0.82, 0.88, 0.94, 1]),
      crease: 0.6,
    },
    paint(b) {
      b.fill('#ef8347', 0.24, 1);
      b.ring(0, 0, 0.8, 0.11, '#ffb27a', 0.2, 0.16, 1);
      b.circle(0, 0, 0.745, '#f7b733', 0, 0.8);
      const grains = ['#fff4d2', '#ffe9ae', '#ffc02e', '#f79a1c', '#fff8e4'];
      for (let i = 0; i < 520; i += 1) {
        const [a, r] = [b.random() * 6.283, Math.sqrt(b.random()) * 0.7];
        const [x, y, t] = [Math.cos(a) * r, Math.sin(a) * r, b.random() * 3.14];
        const [dx, dy] = [Math.cos(t) * 0.045, Math.sin(t) * 0.045];
        b.stroke(`M${x - dx} ${y - dy} L${x + dx} ${y + dy}`, 0.034, grains[i % 5], b.between(-0.2, 0.7));
      }
      for (let i = 0; i < 7; i += 1) b.circle(b.between(-0.6, 0.6), b.between(-0.6, 0.6), 0.03, '#35a24a', 0.7);
      b.pips((x, y) => {
        const r = b.value === 1 ? 0.27 : 0.165;
        b.circle(x, y, r * 1.18, '#ffe9ad');
        b.circle(x, y, r, '#4a0f1c', 0.95, 0.3);
        b.circle(x - r * 0.32, y - r * 0.36, r * 0.22, '#c65a72');
      }, 0.8);
    },
    trim(p) {
      EDGES.filter(({ axis }) => axis === 1).forEach(({ at }) => p.ring(0.2, 0.045, '#ffc08f', [at[0] * 0.74, 0, at[2] * 0.74], [0, Math.atan2(at[0], at[2]) + Math.PI / 2, 0], 10));
    },
    trimMetal: 0.9, bump: 3, lit: 0.14, mirror: 0.55, sound: { id: 'hit-glass', pitch: 0.5, gain: 1 }, bits: ['#ffc93d', '#fff8df'],
  },

  /** A stuffed block of handloom cloth with sewn-on buttons and a tassel at each corner. */
  'faisalabad-kapra': {
    body: {
      sculpt(p, f, u, v) {
        const seam = Math.max(Math.abs(u), Math.abs(v)) ** 10;
        return swell(rounded(p, 0.28), f, u, v, 0.13).multiplyScalar(0.93 - seam * 0.045);
      },
      grid: lines(0.28, 6, 4),
      crease: 0.75,
    },
    paint(b) {
      b.fill('#1f49c9', 0.95);
      // Khes weave: broad checks first, then every thread.
      for (let i = -5; i <= 5; i += 1) {
        if (i % 2) continue;
        b.rect(-1, i / 5.5 - 0.09, 2, 0.18, 'rgba(229,64,139,0.75)');
        b.rect(i / 5.5 - 0.09, -1, 0.18, 2, 'rgba(229,64,139,0.6)');
      }
      for (let i = -24; i < 24; i += 1) for (let k = -24; k < 24; k += 1) {
        const over = (i + k) % 2 === 0;
        b.rect(i / 24, k / 24, 1 / 25, 1 / 25, over ? 'rgba(255,255,255,0.13)' : 'rgba(10,0,50,0.16)', over ? 0.35 : -0.1);
      }
      for (let i = 0; i < 4; i += 1) b.within(0, 0, 1, (i * Math.PI) / 2, () => {
        for (let k = -7; k <= 7; k += 1) b.stroke(`M${k * 0.12 - 0.035} -0.86 l0.07 0`, 0.035, MARIGOLD, 0.7);
      });
      b.pips((x, y) => {
        const r = b.value === 1 ? 0.33 : 0.225;
        b.circle(x + 0.015, y + 0.03, r * 1.14, 'rgba(8,2,50,0.8)');
        b.circle(x, y, r, '#fff6e0', 1, 0.35);
        b.ring(x, y, r * 0.78, r * 0.09, '#e0c995', 0.6);
        for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.circle(x + dx * r * 0.24, y + dy * r * 0.24, r * 0.12, '#8c1546', 0);
      }, 0.92);
    },
    trim(p) {
      for (const at of CORNERS) {
        const q = p.at(at.map((v) => v * 0.84) as V3, [0, 0, 0]);
        q.ball(0.1, MARIGOLD, [0, 0, 0]);
        const tip = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), new THREE.Vector3(...at).normalize()));
        q.at([at[0] * 0.05, at[1] * 0.05, at[2] * 0.05], [tip.x, tip.y, tip.z]).cone(0.09, 0.19, RANI, [0, -0.02, 0], [0, 0, 0], 6);
      }
    },
    bump: 2.2, lit: 0.32, sound: { id: 'hit-wood', pitch: 0.6, gain: 0.6 }, bits: [RANI, MARIGOLD],
  },

  /** The Ghanta Ghar's four faces and two more. The gold hand points at the hour you rolled. */
  'faisalabad-ghanta': {
    body: { sculpt: (p) => rounded(p, 0.16), grid: [-1, -0.84, -0.4, 0, 0.4, 0.84, 1], crease: 0.3 },
    paint(b) {
      b.fill('#c63a26', 0.7);
      for (let i = 0; i < 4; i += 1) b.within(0, 0, 1, (i * Math.PI) / 2, () => {
        b.polygon([[-0.97, -0.97], [-0.6, -0.97], [-0.97, -0.6]], CREAM, 0.3);
        b.polygon([[-0.93, -0.93], [-0.72, -0.93], [-0.93, -0.72]], '#1c8f55', 0.4);
      });
      b.circle(0, 0, 0.88, '#7a1d12');
      b.circle(0, 0, 0.84, '#fff8e6', 0.2, 0.4);
      b.ring(0, 0, 0.76, 0.02, INK);
      for (let i = 0; i < 12; i += 1) b.within(0, 0, 1, (i * Math.PI) / 6, () => b.rect(-0.022, -0.8, 0.044, i % 3 ? 0.08 : 0.13, INK, -0.3));
      b.within(0, 0, 1, (b.value * Math.PI) / 6, () => {
        b.polygon([[-0.1, -0.62], [0, -0.83], [0.1, -0.62]], '#e4262b', 0.6);
      });
      b.numeral(0.92, [{ width: 0.25, color: '#16121c', lift: 0.55, rough: 0.4 }]);
    },
    trim(p) {
      for (const { value } of SIDES) p.at([0, 0, 0], facing(value)).ring(0.85, 0.055, GOLD, [0, 0, 0.985], undefined, 26);
      for (const at of CORNERS) p.ball(0.1, GOLD, at.map((v) => v * 0.87) as V3);
    },
    trimMetal: 0.75, bump: 1.6, lit: 0.26, sound: { id: 'hit-stone', pitch: 1.25, gain: 1 }, bits: [GOLD, '#c63a26'],
  },

  /** A fat wooden spool. Thread is wound round four sides, and the two wooden ends carry the 1 and the 6. */
  'faisalabad-dhaga': {
    body: {
      sculpt(p) {
        const thread = Math.abs(p.y) < 0.735;
        const wide = rounded(new THREE.Vector3(p.x, 0, p.z), 0.36);
        const y = p.y;
        const belly = thread ? 0.86 + 0.05 * (1 - (y / 0.735) ** 2) : Math.abs(y) > 0.95 ? 0.96 : 1;
        // The two ends are flat, so only their rim follows the rounded outline.
        if (Math.abs(p.y) === 1) return new THREE.Vector3(wide.x * 0.96, p.y, wide.z * 0.96);
        return new THREE.Vector3(wide.x * belly, y, wide.z * belly);
      },
      grid: lines(0.36, 4, 5),
      gridUp: mirror([0.18, 0.36, 0.54, 0.7, 0.73, 0.74, 0.85, 0.95, 1]),
      crease: 0.6,
    },
    paint(b) {
      if (b.value === 1 || b.value === 6) {
        b.fill('#f2b566', 0.6);
        for (let i = 1; i < 9; i += 1) b.ring(0.05, -0.04, i * 0.13, 0.018, 'rgba(160,85,30,0.45)', -0.2);
        b.ring(0, 0, 0.86, 0.07, '#d8327f', 0.3);
        b.numeral(1.02, [{ width: 0.34, color: '#fff4dc' }, { width: 0.23, color: '#4a1430', lift: -0.6 }]);
        return;
      }
      b.fill('#d61f74', 0.75);
      for (let i = 0; i < 62; i += 1) {
        const y = -1 + i / 31;
        b.stroke(`M-1 ${y} L1 ${y + 0.03}`, 0.019, ['#ff5aa6', '#f03a8c', '#ff7dbb'][i % 3], 0.8);
      }
      b.rect(-1, -1, 2, 0.265, '#f2b566', 0.2, 0.6);
      b.rect(-1, 0.735, 2, 0.265, '#f2b566', 0.2, 0.6);
      for (const y of [-0.87, 0.87]) for (let i = -4; i <= 4; i += 1) b.polygon([[i * 0.22 - 0.07, y], [i * 0.22, y - 0.07], [i * 0.22 + 0.07, y], [i * 0.22, y + 0.07]], i % 2 ? '#1c8f55' : '#2a5bd7', 0.4);
      // Satin-stitched number.
      b.numeral(1.12, [{ width: 0.33, color: '#5c0b33', lift: 0.3 }, { width: 0.24, color: '#fffaf0', lift: 1 }]);
      for (let i = 0; i < 46; i += 1) b.stroke(`M-0.62 ${-0.66 + i * 0.03} l1.24 -0.05`, 0.005, 'rgba(120,20,70,0.2)');
    },
    bump: 1.8, lit: 0.32, sound: { id: 'hit-wood', pitch: 1.05, gain: 1 }, bits: ['#ff5aa6', '#f2b566'],
  },

  /** Kashi pottery: soft porcelain shape, white glaze, cobalt flowers for pips. */
  'multan-neeli': {
    body: {
      sculpt(p) {
        const k = (p.x ** 6 + p.y ** 6 + p.z ** 6) ** (1 / 6);
        return p.multiplyScalar(1 / k);
      },
      grid: lines(0.4, 4, 6),
      crease: 3,
    },
    paint(b) {
      b.fill('#f8fdff', 0.12);
      b.glow(0, 0, 1.4, 'rgba(255,255,255,0)', 'rgba(70,170,225,0.5)');
      // Border of leaves and dots, then a turquoise line.
      for (let i = 0; i < 4; i += 1) b.within(0, 0, 1, (i * Math.PI) / 2, () => {
        b.rect(-1, -1, 2, 0.12, '#1438a8');
        for (let k = -4; k <= 4; k += 1) b.stroke(`M${k * 0.19 - 0.06} -0.83 q0.06 -0.1 0.12 0`, 0.03, '#1438a8');
        b.stroke('M-0.76 -0.76 L0.76 -0.76', 0.026, '#17a3b8');
        b.circle(-0.83, -0.83, 0.075, '#17a3b8');
      });
      b.pips((x, y) => b.within(x, y, b.value === 1 ? 0.4 : 0.24, 0, () => {
        for (let i = 0; i < 6; i += 1) b.within(0, 0, 1, (i * Math.PI) / 3, () => b.circle(0, -0.62, 0.42, '#1030a0', 0.2));
        b.circle(0, 0, 0.62, '#1030a0', 0.2);
        b.circle(0, 0, 0.26, '#ffc83d', 0.3);
      }), 0.95);
    },
    bump: 0.5, lit: 0.22, mirror: 0.45, sound: { id: 'hit-glass', pitch: 0.92, gain: 0.95 }, bits: ['#2f6fe0', WHITE],
  },

  /** A ripe mango with six slices cut off, so there is always a flat side to read. */
  'multan-aam': {
    body: {
      sculpt(p, f, u, v) {
        const { ring, across } = disc(f, u, v, 0.8);
        const cut = 0.83;
        if (ring <= 0.62) return f.n.clone().multiplyScalar(ring > 0.55 ? 0.985 : 1).add(across.multiplyScalar(cut / 0.62));
        const past = (ring - 0.62) / 0.38;
        const rim = f.n.clone().add(across.normalize().multiplyScalar(cut)).normalize();
        const way = rim.lerp(p.clone().normalize(), past).normalize();
        // Fuller on one shoulder and pinched at the beak, like the real thing.
        const lean = way.x * 0.55 + way.y * 0.6 - way.z * 0.55;
        return way.multiplyScalar(1.3 + Math.min(1, past * 3) * 0.06 * lean);
      },
      grid: mirror([0.14, 0.28, 0.42, 0.55, 0.62, 0.7, 0.78, 0.86, 0.93, 1]),
      crease: 0.35,
    },
    paint(b) {
      b.fill('#ff9a1f', 0.36);
      const side = SIDES[b.value - 1];
      // Red cheek towards one corner of the whole fruit, green towards the stalk.
      const lean = (axis: THREE.Vector3): number => axis.x * 0.6 + axis.y * 0.55 - axis.z * 0.6;
      b.glow(lean(side.right) * 1.5, -lean(side.up) * 1.5, 1.5, 'rgba(235,50,30,0.9)', 'rgba(255,190,30,0.35)');
      b.glow(-lean(side.right) * 1.7, lean(side.up) * 1.7, 1.1, 'rgba(120,190,40,0.95)');
      b.circle(0, 0, 0.845, '#ffb01f', 0, 0.4);
      b.circle(0, 0, 0.79, '#ffe58a', 0.1, 0.45);
      b.glow(0, 0, 0.8, 'rgba(255,246,190,0.8)', 'rgba(255,200,60,0)');
      for (let i = 0; i < 44; i += 1) {
        const a = (i / 44) * 6.283;
        b.stroke(`M${Math.cos(a) * 0.6} ${Math.sin(a) * 0.6} L${Math.cos(a) * 0.74} ${Math.sin(a) * 0.74}`, 0.012, 'rgba(240,150,20,0.7)');
      }
      b.pips((x, y) => {
        const r = b.value === 1 ? 0.29 : 0.18;
        b.circle(x, y, r * 1.1, '#e8930c');
        b.circle(x, y, r, '#5b1d0e', -0.8, 0.5);
      }, 0.86);
    },
    trim(p) {
      const q = p.at([-0.74, 0.02, 0.74], [0, -0.785, 0]);
      q.tube(0.04, 0.06, 0.2, '#6d3a1d', [0, 0.04, 0.04], [0.5, 0, 0], 6);
      for (const d of [-1, 1]) q.raw([[0, 0.08, 0.06], [d * 0.14, 0.24, 0.03], [d * 0.12, 0.5, -0.06], [d * 0.02, 0.24, 0.12]], [0, 1, 3, 1, 2, 3, 0, 3, 2], d > 0 ? PARROT : LEAF);
    },
    bump: 1.4, lit: 0.3, sound: { id: 'hit-wood', pitch: 0.72, gain: 0.85 }, bits: ['#ffc52e', LEAF],
  },

  /** Hand-pinched clay, never quite square, with pips pressed in by a thumb and old Indus lines. */
  'multan-mitti': {
    body: {
      sculpt: (p, f, u, v) => swell(rounded(p, 0.2), f, u, v, -0.05).multiplyScalar(0.97 + 0.055 * wave(p, 1.2) + 0.03 * wave(p.clone().multiplyScalar(1.9), 4)),
      grid: lines(0.2, 6, 3),
      crease: 0.12,
    },
    paint(b) {
      b.fill('#dd7a3c', 0.95);
      for (let i = 0; i < 90; i += 1) b.stroke(`M${b.between(-1, 1)} ${b.between(-1, 1)} q0.2 ${b.between(-0.05, 0.05)} ${b.between(0.1, 0.5)} 0`, 0.02, b.random() > 0.5 ? 'rgba(255,190,130,0.28)' : 'rgba(130,50,15,0.2)', b.between(-0.25, 0.25));
      for (let i = 0; i < 4; i += 1) b.within(0, 0, 1, (i * Math.PI) / 2, () => {
        for (let k = -5; k <= 5; k += 1) b.polygon([[k * 0.17 - 0.085, -0.94], [k * 0.17, -0.8], [k * 0.17 + 0.085, -0.94]], '#2a1410', -0.2);
        b.stroke('M-0.78 -0.77 L0.78 -0.77', 0.03, '#fff1d6', 0.2);
      });
      b.pips((x, y) => {
        const r = b.value === 1 ? 0.32 : 0.2;
        b.circle(x, y, r * 1.28, '#fff1d6', 0.2);
        b.circle(x, y, r, '#2a1410', -0.95);
        b.circle(x + r * 0.12, y + r * 0.16, r * 0.62, '#4a241a', -0.7);
      }, 0.9);
    },
    bump: 4, lit: 0.26, sound: { id: 'hit-stone', pitch: 0.8, gain: 0.85 }, bits: ['#dd7a3c', '#fff1d6'],
  },

  /** Government-building marble: deep green, white veins, gold numbers, edges cut in two steps. */
  'islamabad-marble': {
    body: {
      sculpt(p, { n }, u, v) {
        const ring = Math.max(Math.abs(u), Math.abs(v));
        const q = p.clone();
        for (const axis of ['x', 'y', 'z'] as const) if (Math.abs(q[axis]) > 0.88 && n[axis] === 0) q[axis] = Math.sign(q[axis]) * (0.88 + (Math.abs(q[axis]) - 0.88) / 2);
        return q.addScaledVector(n, ring > 0.885 ? -0.06 : 0);
      },
      grid: mirror([0.3, 0.6, 0.88, 0.89, 1]),
      crease: 0.3,
    },
    paint(b) {
      b.fill('#0f6b4b', 0.1);
      for (let i = 0; i < 12; i += 1) b.glow(b.between(-1, 1), b.between(-1, 1), b.between(0.3, 0.8), i % 2 ? 'rgba(40,160,110,0.45)' : 'rgba(3,50,38,0.55)');
      for (let i = 0; i < 9; i += 1) {
        let [x, y] = [b.between(-1.2, 0.4), b.between(-1.1, 1.1)];
        let path = `M${x} ${y}`;
        for (let k = 0; k < 8; k += 1) path += ` L${(x += b.between(0.08, 0.36))} ${(y += b.between(-0.2, 0.2))}`;
        b.stroke(path, i % 3 ? 0.012 : 0.032, i % 3 ? 'rgba(230,255,240,0.6)' : 'rgba(220,250,235,0.42)');
      }
      b.stroke('M-0.76 -0.76 L0.76 -0.76 L0.76 0.76 L-0.76 0.76 Z', 0.045, '#ffd257', 0.1, 0.25, 0.4);
      b.numeral(1.12, [
        { width: 0.35, color: '#04261c' },
        { width: 0.25, color: '#ffcf4a', lift: -0.5, rough: 0.3, metal: 0.25 },
        { width: 0.14, color: '#fff2c0', lift: -0.5, rough: 0.3, metal: 0.1 },
      ]);
    },
    bump: 1.6, lit: 0.22, mirror: 0.4, sound: { id: 'hit-stone', pitch: 1.05, gain: 1 }, bits: ['#ffcf4a', '#3fc08c'],
  },

  /** A log from the Margallas: bark left on four corners, growth rings at both ends, pips burnt in. */
  'islamabad-pine': {
    body: {
      sculpt(p, { n }) {
        const q = p.clone();
        const over = Math.abs(q.x) + Math.abs(q.z) - 1.58;
        if (over > 0) {
          q.x -= (Math.sign(q.x) * over) / 2;
          q.z -= (Math.sign(q.z) * over) / 2;
        }
        const rough = over > 0.02 && n.y === 0 ? 0.022 * Math.sin(q.y * 17 + q.x * 9) : 0;
        q.x += Math.sign(q.x) * rough;
        q.z += Math.sign(q.z) * rough;
        if (Math.abs(q.y) > 0.99 && Math.max(Math.abs(q.x), Math.abs(q.z)) > 0.97) q.x *= 0.96, q.z *= 0.96;
        return q;
      },
      grid: mirror([0.18, 0.36, 0.52, 0.6, 0.72, 0.84, 0.94, 1]),
      gridUp: mirror([0.12, 0.24, 0.36, 0.48, 0.52, 0.6, 0.72, 0.84, 0.94, 1]),
      crease: 0.35,
    },
    paint(b) {
      b.fill('#ffd694', 0.75);
      const end = b.value === 1 || b.value === 6;
      if (end) {
        for (let i = 1; i < 14; i += 1) b.ring(0.06, 0.05, i * 0.085, 0.024, i % 3 ? 'rgba(216,140,60,0.7)' : 'rgba(180,100,35,0.75)', -0.25);
        for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) b.polygon([[x, y * 0.45], [x, y], [x * 0.45, y]], '#6b3a1c', 0.3);
      } else {
        for (let i = 0; i < 17; i += 1) {
          const x = -0.62 + i * 0.078;
          b.stroke(`M${x} -1 C${x + b.between(-0.08, 0.08)} -0.4 ${x + b.between(-0.08, 0.08)} 0.4 ${x} 1`, b.between(0.01, 0.028), 'rgba(214,138,62,0.75)', -0.2);
        }
        for (const d of [-1, 1]) {
          b.rect(d > 0 ? 0.55 : -1, -1, 0.45, 2, '#6b3a1c', 0.3);
          for (let i = 0; i < 26; i += 1) b.stroke(`M${d * b.between(0.56, 1)} ${b.between(-1, 1)} l${b.between(-0.03, 0.03)} ${b.between(0.1, 0.3)}`, 0.03, i % 2 ? '#8f5229' : '#472310', i % 2 ? 0.8 : -0.6);
        }
      }
      b.pips((x, y) => {
        const r = b.value === 1 ? 0.3 : 0.175;
        b.glow(x, y, r * 1.7, 'rgba(120,55,10,0.75)', 'rgba(120,55,10,0)');
        b.circle(x, y, r, '#2c1206', -0.9);
      }, end ? 0.86 : 0.72);
    },
    trim(p) {
      // A sprig of needles pushed into the bark at two corners.
      for (const d of [-1, 1]) for (let i = 0; i < 6; i += 1) p.at([d * 0.79, d * 0.35, d * 0.79], [0, d > 0 ? 0.785 : 0.785 + Math.PI, 0]).cone(0.025, 0.42, i % 2 ? PARROT : LEAF, [(i - 2.5) * 0.045, 0.12, 0], [0.1, 0, -(i - 2.5) * 0.35], 4);
    },
    bump: 2.5, lit: 0.28, sound: { id: 'hit-wood', pitch: 1.2, gain: 1 }, bits: ['#ffd694', LEAF],
  },

  /** A pile of government files tied with red tape. The number is the stamp you waited three weeks for. */
  'islamabad-file': {
    body: {
      sculpt(p, { n }) {
        const layer = Math.min(6, Math.floor((p.y + 1) * 3.5 + 1e-6));
        const cover = layer === 0 || layer === 6;
        const slide = [0, 0.016, -0.026, 0.012, -0.018, 0.026, 0][layer];
        const grow = cover ? 1 : 0.93;
        if (n.y !== 0) return p.clone();
        return new THREE.Vector3(p.x * grow + slide, p.y, p.z * grow - slide * 0.8);
      },
      flatPicture: true,
      grid: [-1, -0.5, 0, 0.5, 1],
      gridUp: [-1, ...[1, 2, 3, 4, 5, 6].flatMap((k) => [-1 + k / 3.5 - 0.002, -1 + k / 3.5 + 0.002]), 1],
      crease: 0.3,
    },
    paint(b) {
      const cover = b.value === 1 || b.value === 6;
      if (cover) {
        b.fill('#2f9a5a', 0.85);
        for (let i = 0; i < 120; i += 1) b.stroke(`M${b.between(-1, 1)} ${b.between(-1, 1)} l0.06 0.02`, 0.008, 'rgba(255,255,255,0.18)');
        b.rect(-0.72, -0.72, 1.44, 1.44, '#fffaf0', 0.4, 0.9);
        b.stroke('M-0.67 -0.67 L0.67 -0.67 L0.67 0.67 L-0.67 0.67 Z', 0.014, '#2f9a5a');
      } else {
        b.fill('#fff6e2', 0.9);
        // Loose sheets between the two green covers.
        for (let i = 0; i < 44; i += 1) b.stroke(`M-1 ${-0.7 + i * 0.032} L1 ${-0.7 + i * 0.032 + b.between(-0.006, 0.006)}`, 0.008, i % 4 ? 'rgba(150,125,85,0.4)' : 'rgba(90,120,190,0.55)', -0.3);
        for (const y of [-1, 0.714]) b.rect(-1, y, 2, 0.286, '#2f9a5a', 0.2);
      }
      // The stamp: two wobbly rings and a number, inked a little unevenly.
      const ink = '#c2183c';
      b.within(0, 0, cover ? 1 : 0.98, cover ? -0.05 : 0, () => {
        b.circle(0, 0, 0.665, '#fffaf0');
        b.ring(0, 0, 0.625, 0.06, ink, 0.1);
        b.ring(0, 0, 0.53, 0.02, ink, 0.1);
        b.numeral(0.78, [{ width: 0.255, color: '#a30f30', lift: 0.15 }]);
        for (let i = 0; i < 26; i += 1) b.circle(b.between(-0.6, 0.6), b.between(-0.6, 0.6), b.between(0.004, 0.013), 'rgba(255,250,240,0.8)');
      });
    },
    trim(p) {
      // The red tape, tied well clear of the numbers.
      const tape = '#ff2f3d';
      for (const x of [-0.85, 0.85]) {
        p.box([0.13, 0.03, 2.04], tape, [x, 1.005, 0], [0, 0, 0]).box([0.13, 0.03, 2.04], tape, [x, -1.005, 0], [0, 0, 0]);
        for (const z of [-1.01, 1.01]) p.box([0.13, 2.02, 0.03], tape, [x, 0, z], [0, 0, 0]);
      }
      p.ball(0.09, tape, [0.85, 0.86, 1.02], 0, [1, 1, 0.6]);
      for (const d of [-1, 1]) p.cut([[0, 0], [d * 0.2, 0.11], [d * 0.22, -0.06]], 0.025, tape, [0.85, 0.86, 1.05]);
    },
    bump: 1.8, lit: 0.3, sound: { id: 'hit-wood', pitch: 0.9, gain: 0.9 }, bits: ['#ff2f3d', '#fff6e2'],
  },
};
