import type * as THREE from 'three';
import { BULB, chance, COBALT, CREAM, DARKWOOD, INK, Kit, MARIGOLD, PARROT, RANI, STEEL, TAU, TEAL, VERMILION, WHITE, WOOD, type Paint, type V3 } from './islamabad-kit';

/** People, animals, plants and props shared by the Islamabad boards, the gates and the special tiles. */

export type Tick = (t: number, dt: number) => void;
const SKINS = ['#c98a5b', '#a9683f', '#e0a878', '#8d5433'];
const CLOTHES = [VERMILION, COBALT, MARIGOLD, RANI, PARROT, TEAL, '#8a4fd0', CREAM, '#ff7a3d', '#4cc3ff'];
export const skinOf = (index: number): string => SKINS[index % SKINS.length];
export const clothOf = (index: number): string => CLOTHES[index % CLOTHES.length];

export interface Folk {
  kameez?: Paint;
  shalwar?: string;
  skin?: string;
  hair?: string;
  /** Round cap, peaked cap, sun hat or a dupatta over the head. */
  hat?: 'topi' | 'cap' | 'sun' | 'dupatta';
  hatColor?: string;
  tache?: boolean;
  beard?: string;
  vest?: string;
  sit?: boolean;
  /** Width, for a well-fed uncle. */
  wide?: number;
}
export interface Body {
  body: THREE.Bone;
  head: THREE.Bone;
  /** Arms hang down. Turn x below 0 to raise them forwards, z to spread them. */
  left: THREE.Bone;
  right: THREE.Bone;
  legs: THREE.Bone[];
}
/** A chunky person about 1.35 tall who faces +Z. `hold` draws something in the right hand. */
export function folk(kit: Kit, at: V3, turn: number, size: number, look: Folk = {}, hold?: () => void): Body {
  const { kameez = CREAM, shalwar = CREAM, skin = SKINS[0], hair = INK, hat, hatColor = WHITE, tache, beard, vest, sit, wide = 1 } = look;
  const made = {} as Body;
  kit.at(at, turn, () => {
    made.body = kit.joint([0, 0, 0], () => {
      const base = sit ? -0.3 : 0;
      made.legs = [-0.11, 0.11].map((x) => kit.joint([x, 0.42 + base, 0], () => {
        if (sit) {
          kit.box([0.16, 0.15, 0.42], shalwar, [0, 0, 0.18]);
          kit.box([0.14, 0.12, 0.2], DARKWOOD, [0, -0.06, 0.44]);
        } else {
          kit.tube(0.1, 0.07, 0.36, shalwar, [0, -0.2, 0], undefined, 5, undefined, true);
          kit.box([0.12, 0.07, 0.22], DARKWOOD, [0, -0.38, 0.04]);
        }
      }));
      kit.at([0, base, 0], 0, () => {
        kit.tube(0.17, 0.28, 0.66, kameez, [0, 0.61, 0], undefined, kit.low ? 6 : 8);
        if (vest) {
          kit.tube(0.185, 0.235, 0.36, vest, [0, 0.74, -0.01], undefined, 8);
          kit.box([0.09, 0.34, 0.03], typeof kameez === 'string' ? kameez : kameez[0], [0, 0.74, 0.205], [-0.13, 0, 0]);
        }
      }, [wide, 1, wide]);
      made.head = kit.joint([0, 1.08 + base, 0], () => {
        kit.ball(0.2, skin, [0, 0.05, 0]);
        if (kit.low) kit.box([0.2, 0.04, 0.02], INK, [0, 0.08, 0.17]);
        else {
          for (const x of [-0.075, 0.075]) kit.ball(0.032, INK, [x, 0.08, 0.175], 1, 0);
          kit.ball(0.035, skin, [0, 0.03, 0.205], 1, 0);
        }
        if (tache) kit.cut([[-0.13, 0.02], [0, 0.04], [0.13, 0.02], [0.1, -0.035], [0, -0.01], [-0.1, -0.035]], 0.05, hair, [0, -0.02, 0.19]);
        if (beard) kit.ball(0.15, beard, [0, -0.09, 0.08], [1, 0.9, 0.8]);
        if (hat === 'topi') kit.tube(0.17, 0.19, 0.12, hatColor, [0, 0.2, -0.01], undefined, 8);
        else kit.ball(0.235, hat === 'dupatta' ? hatColor : hair, [0, 0.11, -0.055], [1, 0.92, 0.95], 0, [0.3, 0.3, 0]);
        if (hat === 'cap') {
          kit.tube(0.2, 0.2, 0.12, hatColor, [0, 0.19, -0.02], undefined, 8);
          kit.box([0.26, 0.03, 0.18], INK, [0, 0.15, 0.2]);
        }
        if (hat === 'sun') {
          kit.tube(0.36, 0.38, 0.03, hatColor, [0, 0.18, 0], undefined, 10);
          kit.tube(0.16, 0.2, 0.16, hatColor, [0, 0.26, 0], undefined, 8);
        }
        if (hat === 'dupatta') kit.tube(0.17, 0.27, 0.36, hatColor, [0, -0.13, -0.09], undefined, 7);
      });
      const arm = (side: number, extra?: () => void) => kit.joint([side * 0.2 * wide, 0.87 + base, 0], () => {
        kit.tube(0.075, 0.09, 0.36, kameez, [side * 0.03, -0.16, 0], [0, 0, side * 0.12], 5);
        kit.ball(0.07, skin, [side * 0.055, -0.38, 0], 1, 0);
        if (extra) kit.at([side * 0.055, -0.38, 0], 0, extra);
      });
      made.left = arm(-1);
      made.right = arm(1, hold);
    });
  }, size);
  return made;
}
/** Swings the legs and arms as if walking. */
export function stride(who: Body, beat: number, amount = 1): void {
  const swing = Math.sin(beat) * 0.7 * amount;
  who.legs[0].rotation.x = swing;
  who.legs[1].rotation.x = -swing;
  who.left.rotation.x = -swing * 0.8;
  who.right.rotation.x = swing * 0.8;
  who.body.position.y = Math.abs(Math.cos(beat)) * 0.05 * amount;
}

export function pine(kit: Kit, at: V3, high: number, tones: [string, string], sway = 0.03): void {
  const r = high * 0.27;
  kit.tube(high * 0.035, high * 0.05, high * 0.26, DARKWOOD, [at[0], at[1] + high * 0.12, at[2]], undefined, 5, undefined, true);
  const rows = kit.low ? [[0.34, 1, 0.46], [0.68, 0.66, 0.5]] : [[0.32, 1, 0.38], [0.54, 0.78, 0.36], [0.77, 0.52, 0.38]];
  rows.forEach(([up, wide, tall], i) => kit.tube(0, r * wide, high * tall, tones, [at[0], at[1] + high * up, at[2]], [0, i * 0.7 + at[0], 0], 7, { sway: sway * (i + 1) }, true));
}
export function tree(kit: Kit, at: V3, high: number, tones: [string, string], fruit?: string, seed = at[0] * 7 + at[2] * 13, plain = kit.low): void {
  const random = chance(Math.floor(Math.abs(seed) * 100));
  const sway = { sway: 0.05 };
  kit.tube(high * 0.045, high * 0.075, high * 0.5, WOOD, [at[0], at[1] + high * 0.25, at[2]], undefined, 5, undefined, true);
  const blobs = plain ? 2 : 3;
  for (let i = 0; i < blobs; i += 1) {
    const a = (i / blobs) * TAU + random() * 2;
    const off = high * 0.17;
    kit.ball(high * (i === 0 ? 0.27 : 0.2 + random() * 0.05), tones, [at[0] + (i ? Math.cos(a) * off : 0), at[1] + high * (i === 0 ? 0.74 : 0.56 + random() * 0.1), at[2] + (i ? Math.sin(a) * off : 0)], 1, plain || i ? 0 : 1, [random(), random(), 0], sway);
  }
  if (fruit && !kit.low) for (let i = 0; i < 5; i += 1) kit.ball(high * 0.035, fruit, [at[0] + Math.cos(i * 1.26) * high * 0.3, at[1] + high * (0.52 + (i % 3) * 0.12), at[2] + Math.sin(i * 1.26) * high * 0.3], 1, 0, undefined, sway);
}
export function rock(kit: Kit, at: V3, size: number, paint: Paint, random: () => number): void {
  kit.ball(size, paint, [at[0], at[1] + size * 0.25, at[2]], [1, 0.6 + random() * 0.4, 0.8 + random() * 0.4], 0, [random() * 0.4, random() * 6, 0]);
}
export function flower(kit: Kit, at: V3, color: string, size = 1): void {
  kit.cone(0.13 * size, 0.12 * size, color, [at[0], at[1] + 0.2 * size, at[2]], [Math.PI, 0, 0], 5, { sway: 0.03 });
  kit.tube(0, 0.06 * size, 0.2 * size, '#3f9a45', [at[0], at[1] + 0.09 * size, at[2]], undefined, 3, undefined, true);
}
export function cloud(kit: Kit, at: V3, size: number, tones: [string, string], sway = 0): THREE.Bone {
  return kit.joint(at, () => {
    [[0, 0.1, 0, 1], [1.05, -0.12, 0.1, 0.72], [-1.1, -0.1, 0, 0.78], [0.4, 0.42, -0.2, 0.66], [-1.9, -0.25, 0.1, 0.45], [1.8, -0.28, 0, 0.42]].forEach(([x, y, z, r]) =>
      kit.ball(r * size, tones, [x * size, y * size, z * size], [1, 0.72, 0.85], r > 0.6 ? 1 : 0, undefined, { sway, glow: 0.12 }));
  });
}
export function bird(kit: Kit, at: V3, size: number, color: string): { body: THREE.Bone; wings: THREE.Bone[] } {
  let wings: THREE.Bone[] = [];
  const body = kit.joint(at, () => {
    kit.cone(0.1 * size, 0.6 * size, color, [0, 0, 0], [Math.PI / 2, 0, 0], 4);
    wings = [-1, 1].map((side) => kit.joint([0, 0, 0], () => {
      kit.box([0.6 * size, 0.03 * size, 0.24 * size], color, [side * 0.32 * size, 0, 0], [0, side * 0.3, 0]);
    }));
  });
  return { body, wings };
}
/** Birds that circle over a point. */
export function flock(kit: Kit, count: number, around: V3, radius: number, color: string): Tick {
  const birds = Array.from({ length: count }, (_, i) => bird(kit, [0, around[1] + (i % 3) * 0.35, 0], 0.9, color));
  return (t) => birds.forEach(({ body, wings }, i) => {
    const a = t * 0.32 - i * 0.24 - (i % 2) * 0.1;
    const r = radius * (1 + (i % 3) * 0.08);
    body.position.x = around[0] + Math.cos(a) * r;
    body.position.z = around[2] + Math.sin(a) * r * 0.6;
    body.rotation.y = -a;
    wings.forEach((wing, side) => (wing.rotation.z = Math.sin(t * 9 + i) * 0.55 * (side ? 1 : -1)));
  });
}
export function duck(kit: Kit, size: number, coat = WHITE): void {
  kit.reflect(() => {
    kit.ball(0.3 * size, coat, [0, 0.12 * size, 0], [0.8, 0.62, 1.2]);
    kit.cone(0.14 * size, 0.3 * size, coat, [0, 0.24 * size, -0.36 * size], [-1, 0, 0], 4);
    kit.ball(0.17 * size, coat === WHITE ? coat : PARROT, [0, 0.46 * size, 0.26 * size]);
    kit.box([0.14 * size, 0.06 * size, 0.18 * size], MARIGOLD, [0, 0.43 * size, 0.46 * size]);
  });
}
/** Woolly and always chewing. Turn the returned head. */
export function sheep(kit: Kit, at: V3, turn: number, size: number, coat: Paint = [WHITE, '#e8dcff']): THREE.Bone {
  let head!: THREE.Bone;
  kit.at(at, turn, () => {
    kit.ball(0.36, coat, [0, 0.5, 0], [0.85, 0.8, 1.15]);
    for (const x of [-0.15, 0.15]) for (const z of [-0.22, 0.22]) kit.box([0.08, 0.3, 0.08], INK, [x, 0.14, z]);
    head = kit.joint([0, 0.62, 0.36], () => {
      kit.ball(0.16, '#4a3a55', [0, 0, 0.08], [0.8, 0.9, 1.2], 0);
      kit.ball(0.14, coat, [0, 0.12, 0], 1, 0);
      for (const side of [-1, 1]) kit.box([0.14, 0.04, 0.07], '#4a3a55', [side * 0.15, 0.05, 0.02], [0, 0, side * -0.3]);
    });
  }, size);
  return head;
}
export function bench(kit: Kit, at: V3, turn: number, color = VERMILION): void {
  kit.at(at, turn, () => {
    kit.box([1.3, 0.08, 0.4], color, [0, 0.36, 0]);
    kit.box([1.3, 0.3, 0.07], color, [0, 0.62, -0.2], [-0.15, 0, 0]);
    for (const x of [-0.5, 0.5]) kit.box([0.09, 0.36, 0.36], INK, [x, 0.18, 0]);
  });
}
export function umbrella(kit: Kit, at: V3, radius: number, colors: [string, string]): void {
  kit.tube(0.04, 0.04, 1.7, CREAM, [at[0], at[1] + 0.85, at[2]], undefined, 5);
  for (let i = 0; i < 8; i += 1) {
    const [a, b] = [(i / 8) * TAU, ((i + 1) / 8) * TAU];
    const slice = kit.low ? 0.32 : 0.4;
    kit.at([at[0], at[1] + 1.55, at[2]], 0, () => {
      kit.add(wedge(a, b, radius, slice), colors[i % 2]);
    });
  }
}
import { BufferGeometry, Float32BufferAttribute } from 'three';
/** One slice of a shallow cone, seen from above and below. */
function wedge(a: number, b: number, radius: number, high: number): BufferGeometry {
  const shape = new BufferGeometry();
  const [ax, az, bx, bz] = [Math.cos(a) * radius, Math.sin(a) * radius, Math.cos(b) * radius, Math.sin(b) * radius];
  shape.setAttribute('position', new Float32BufferAttribute([0, high, 0, bx, 0, bz, ax, 0, az, 0, high, 0, ax, 0, az, bx, 0, bz], 3));
  shape.computeVertexNormals();
  return shape;
}

export interface Prop {
  root: THREE.Group;
  update: Tick;
  dispose(): void;
}

const FUR: [string, string] = ['#d99a5e', '#a9673a'];
const FACE = '#ffb9a0';
/** The cheeky Margalla monkey. Sits about 2.6 tall, facing +Z, on its own rock. */
export function monkey(low: boolean): Prop {
  const kit = new Kit(low, true);
  const random = chance(3);
  rock(kit, [0, 0, 0], 1.05, ['#ffd9a8', '#c98a5b'], random);
  rock(kit, [0.85, 0, 0.35], 0.42, ['#ffd9a8', '#c98a5b'], random);
  for (const [x, z, c] of [[-0.95, 0.5, RANI], [-0.6, 0.95, MARIGOLD], [1.15, 0.8, WHITE], [0.3, 1.15, RANI]] as [number, number, string][]) flower(kit, [x, 0, z], c, 1.5);
  let head!: THREE.Bone;
  let left!: THREE.Bone;
  let right!: THREE.Bone;
  let jaw!: THREE.Bone;
  let lid!: THREE.Bone;
  const tail: THREE.Bone[] = [];
  const body = kit.joint([0, 0.78, 0], () => {
    kit.ball(0.56, FUR, [0, 0.5, 0], [0.95, 1.15, 0.85], 2);
    kit.ball(0.42, '#ffe2b8', [0, 0.44, 0.2], [0.85, 1.1, 0.8], 2);
    for (const side of [-1, 1]) {
      kit.ball(0.32, FUR, [side * 0.42, 0.16, 0.26], [0.75, 0.85, 1.25]);
      kit.ball(0.17, FACE, [side * 0.5, 0.0, 0.66], [0.8, 0.6, 1.5]);
    }
    // A stolen marigold garland.
    for (let i = 0; i < 12; i += 1) kit.ball(0.095, i % 3 ? MARIGOLD : VERMILION, [Math.cos((i / 12) * TAU) * 0.42, 0.82 - Math.max(0, Math.sin((i / 12) * TAU)) * 0.22, Math.sin((i / 12) * TAU) * 0.42], 1, 0);
    head = kit.joint([0, 1.22, 0.04], () => {
      kit.ball(0.5, FUR, [0, 0.22, 0], [1.05, 0.98, 0.95], 2);
      kit.ball(0.4, FACE, [0, 0.2, 0.2], [0.98, 0.86, 0.75], 2);
      kit.ball(0.29, '#ffd3bd', [0, 0.02, 0.36], [1.15, 0.72, 0.8], 2);
      for (const side of [-1, 1]) {
        kit.ball(0.2, FUR, [side * 0.55, 0.24, -0.02], [0.5, 1, 1]);
        kit.ball(0.14, FACE, [side * 0.6, 0.24, 0.05], [0.45, 1, 1]);
        kit.ball(0.125, WHITE, [side * 0.16, 0.32, 0.42], [1, 1.15, 0.6]);
        kit.ball(0.065, INK, [side * 0.14, 0.31, 0.5], [1, 1.1, 0.6]);
        kit.ball(0.035, INK, [side * 0.06, 0.1, 0.6], [1, 0.8, 0.5], 0);
      }
      kit.box([0.24, 0.06, 0.08], DARKWOOD, [-0.17, 0.5, 0.42], [0, 0, 0.25]);
      lid = kit.joint([0.17, 0.5, 0.42], () => kit.box([0.24, 0.06, 0.08], DARKWOOD, [0, 0, 0], [0, 0, 0.1]));
      for (const x of [-0.12, 0, 0.12]) kit.cone(0.08, 0.3, FUR[1], [x, 0.76, 0], [0, 0, -x * 3], 4);
      jaw = kit.joint([0, -0.06, 0.5], () => {
        kit.cut([[-0.2, 0.05], [0.2, 0.05], [0.13, -0.09], [0, -0.13], [-0.13, -0.09]], 0.12, '#8a1f2b', [0, 0, 0.02]);
        kit.box([0.28, 0.05, 0.03], WHITE, [0, 0.025, 0.09]);
        kit.ball(0.07, '#ff6f7d', [0, -0.07, 0.08], [1.2, 0.7, 0.6], 0);
      });
    });
    const arm = (side: number, extra: () => void) => kit.joint([side * 0.46, 0.92, 0.02], () => {
      kit.tube(0.13, 0.11, 0.52, FUR, [side * 0.06, -0.24, 0], [0, 0, side * 0.22], 7);
      kit.at([side * 0.12, -0.5, 0], [-1.25, 0, 0], () => {
        kit.tube(0.11, 0.1, 0.46, FUR, [0, -0.2, 0], undefined, 7);
        kit.ball(0.13, FACE, [0, -0.45, 0], 1, 1);
        extra();
      });
    });
    left = arm(-1, () => {});
    right = arm(1, () => {
      // Half-peeled banana, larger than life.
      kit.at([0, -0.5, 0.05], [0.2, 0, 0], () => {
        [0, 1, 2, 3].forEach((i) => kit.tube(0.11 - i * 0.012, 0.115 - i * 0.008, 0.2, i < 2 ? '#ffd52e' : '#fff6cf', [0, -0.12 + 0, 0.12 + i * 0.17], [Math.PI / 2 - 0.35 + i * 0.22, 0, 0], 6));
        for (const a of [0, 2.1, 4.2]) kit.box([0.11, 0.03, 0.34], '#ffd52e', [Math.cos(a) * 0.17, -0.06 + Math.sin(a) * 0.17, 0.42], [0.5 * Math.sin(a), 0.5 * Math.cos(a), a]);
      });
    });
    const curl = (left: number) => tail.push(kit.joint(left === 6 ? [0, 0.05, -0.42] : [0, 0.34, 0], () => {
      kit.tube(0.075, 0.085, 0.38, left > 1 ? FUR[1] : DARKWOOD, [0, 0.17, 0], undefined, 6);
      if (left > 0) curl(left - 1);
    }));
    curl(6);
  });
  kit.hit([2.8, 3.6, 2.4], [0, 1.6, 0.1]);
  tail[tail.length - 1].rotation.x = -1.5;
  return {
    root: kit.build(),
    dispose: () => kit.dispose(),
    update(t) {
      const beat = t % 7;
      const eat = beat < 3 ? 1 : 0;
      const tease = beat > 4 ? Math.sin(((beat - 4) / 3) * Math.PI) : 0;
      body.position.y = 0.78 + Math.abs(Math.sin(t * 6)) * 0.14 * tease;
      body.rotation.z = Math.sin(t * 6) * 0.09 * tease;
      head.rotation.set(Math.sin(t * 1.3) * 0.08, Math.sin(t * 0.8) * 0.3, Math.sin(t * 2.4) * 0.14 * (0.3 + tease));
      right.rotation.set(-0.95 - eat * (0.35 + Math.sin(t * 5) * 0.16) - tease * 1.1, 0, 0.35 - eat * 0.55);
      left.rotation.set(-0.5 - tease * 1.9, 0, -0.5 - tease * 0.5 + Math.sin(t * 11) * 0.22 * tease);
      jaw.scale.y = 1 + (eat ? Math.abs(Math.sin(t * 9)) * 0.7 : tease * 0.8);
      lid.position.y = 0.5 + Math.max(0, Math.sin(t * 1.7)) * 0.08;
      // Bones were added from the tip inwards, so the last one is the root of the tail.
      tail.forEach((bone, i) => {
        if (i < tail.length - 1) bone.rotation.x = 0.34 + Math.sin(t * 1.8 + i * 0.5) * 0.12;
        bone.rotation.z = Math.sin(t * 2.1 + i * 0.6) * 0.13;
      });
    },
  };
}

const COVERS = ['#e8b24a', PARROT, '#d9524a', COBALT, '#f0d9a0', '#8a4fd0', TEAL];
/** Office files piled far too high on a small desk, with a clerk asleep beside them. About 6.4 tall. */
export function filePile(low: boolean, count = low ? 13 : 19): Prop {
  const kit = new Kit(low, true);
  const random = chance(21);
  kit.box([2.3, 0.12, 1.7], WOOD, [0, 0.78, 0]);
  kit.box([2, 0.34, 0.08], DARKWOOD, [0, 0.55, 0.7]);
  for (const x of [-1, 1]) for (const z of [-0.7, 0.7]) kit.box([0.14, 0.74, 0.14], DARKWOOD, [x, 0.37, z], [0, 0, x * 0.1]);
  // Overflow on the floor.
  for (const [x, z, turn] of [[-1.5, 0.9, 0.5], [-1.45, 0.95, 0.1], [1.35, 1.15, -0.4]]) kit.box([0.95, 0.14, 0.7], COVERS[Math.floor(random() * 7)], [x, 0.09 + (turn === 0.1 ? 0.15 : 0), z], [0, turn, 0]);
  const slabs: THREE.Bone[] = [];
  const shift = Array.from({ length: count }, (_, i) => Math.sin(i * 0.42) * 0.17 + (random() - 0.5) * 0.12);
  let top!: THREE.Bone;
  const pile = (i: number, up: number) => {
    const high = 0.22 + random() * 0.13;
    slabs.push(kit.joint([i ? shift[i] : 0, up, 0], () => {
      kit.at([0, 0, 0], (random() - 0.5) * 0.5, () => {
        const [wide, deep] = [1.75 + random() * 0.3, 1.3 + random() * 0.2];
        const cover = COVERS[(i * 3 + Math.floor(random() * 3)) % COVERS.length];
        kit.box([wide, high * 0.72, deep * 0.96], '#fffdf2', [0.03, high / 2, 0]);
        kit.box([wide + 0.1, high * 0.18, deep + 0.06], cover, [0, high * 0.09, 0]);
        kit.box([wide + 0.1, high * 0.18, deep + 0.06], cover, [0, high * 0.91, 0]);
        if (!low) {
          kit.box([0.1, high + 0.03, deep + 0.09], VERMILION, [0.1, high / 2, 0]);
          if (i % 3 === 1) kit.box([0.3, 0.02, 0.5], '#fff3a0', [wide / 2 - 0.1, high * 0.6, deep / 2 + 0.1], [0.35, 0.3, 0]);
        }
      });
      if (i + 1 < count) pile(i + 1, high);
      else top = kit.joint([0.1, high, 0], () => {
        // Forgotten cup of tea and the pigeon that lives up here now.
        kit.tube(0.17, 0.12, 0.22, WHITE, [-0.35, 0.12, 0.2], undefined, 8);
        kit.tube(0.14, 0.14, 0.02, WOOD, [-0.35, 0.23, 0.2], undefined, 8);
        kit.ball(0.26, '#8fa3d9', [0.25, 0.26, 0], [0.8, 0.8, 1.2]);
        kit.ball(0.15, '#5f77c4', [0.25, 0.52, 0.2]);
        kit.cone(0.05, 0.14, MARIGOLD, [0.25, 0.51, 0.38], [Math.PI / 2, 0, 0], 4);
        kit.box([0.2, 0.04, 0.4], '#5f77c4', [0.25, 0.28, -0.38], [0.3, 0, 0]);
      });
    }));
  };
  pile(0, 0.84);
  const clerk = folk(kit, [1.85, 0, 0.55], -0.5, 1.15, { kameez: ['#9fd8ff', '#5aa9e6'], shalwar: '#5aa9e6', vest: '#29407a', tache: true, sit: true, wide: 1.15 });
  kit.box([0.62, 0.42, 0.55], VERMILION, [1.85, 0.0 + 0.1, 0.45]);
  const sheets = Array.from({ length: low ? 2 : 5 }, () => kit.joint([0, 0, 0], () => {
    kit.box([0.36, 0.02, 0.48], WHITE, [0, 0, 0], undefined, { glow: 0.2 });
    kit.box([0.26, 0.025, 0.05], COBALT, [0, 0.005, -0.12]);
    kit.box([0.2, 0.025, 0.05], VERMILION, [0.03, 0.005, 0.08]);
  }));
  kit.hit([3, 7, 2.6], [0.2, 3.4, 0.2]);
  return {
    root: kit.build(),
    dispose: () => kit.dispose(),
    update(t) {
      const heave = Math.sin(t * 1.1) * 0.012 + Math.sin(t * 0.43) * 0.01;
      // Joints were made from the top down. Each one leans a little more than the one under it.
      slabs.forEach((slab, i) => {
        const from = count - 1 - i;
        slab.rotation.z = from ? Math.cos(from * 0.42) * -0.018 + heave : 0;
      });
      top.rotation.y = Math.sin(t * 0.7) * 0.5;
      clerk.head.rotation.set(0.45 + Math.sin(t * 1.4) * 0.12, 0, 0.35);
      clerk.body.scale.y = 1 + Math.sin(t * 1.4) * 0.02;
      sheets.forEach((sheet, i) => {
        const fall = (t * 0.13 + i / sheets.length) % 1;
        const a = i * 2.3 + fall * 5;
        sheet.position.set(Math.cos(a) * (1.2 + fall * 0.9), 6.6 - fall * 6.5, Math.sin(a) * (1 + fall * 0.8) + 0.4);
        sheet.rotation.set(Math.sin(t * 2.3 + i) * 0.7, a, Math.cos(t * 1.9 + i) * 0.6);
        sheet.scale.setScalar(Math.min(1, fall * 12, (1 - fall) * 12));
      });
    },
  };
}
export const garland = (kit: Kit, from: V3, to: V3, sag: number, count: number, bulb = true, size = 0.1): void =>
  kit.string(from, to, sag, count, (at, i) => (bulb
    ? kit.ball(size, [BULB, '#ff9a3d', '#ff7ab8', '#7ee0ff'][i % 4], [at[0], at[1] - 0.08, at[2]], 1, 0, undefined, { glow: 1.9 })
    : kit.cone(0.16, 0.3, [VERMILION, MARIGOLD, PARROT, COBALT, RANI][i % 5], [at[0], at[1] - 0.15, at[2]], [Math.PI, 0, 0], 3, { sway: -0.05 })));
export const pole = (kit: Kit, at: V3, high: number, color = STEEL): void => kit.tube(0.05, 0.07, high, color, [at[0], at[1] + high / 2, at[2]], undefined, 6);
