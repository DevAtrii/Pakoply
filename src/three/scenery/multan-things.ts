import * as THREE from 'three';
import { CITY_TILES, type Road } from '../../content/road';
import { BRIGHTS, COBALT, CREAM, DARKWOOD, INK, MARIGOLD, pick, Pile, RANI, Shine, stands, STEEL, TURQUOISE, VERMILION, WOOD, type Diorama, type Pad, type Tint, type V3 } from './karachi-multan-kit';
import { person, pot } from './karachi-multan-life';

/** Things only Multan has. All stand on y = 0. */

export const CLAY = '#d9713a';
export const GLAZE = '#fdf9ee';

/** A bigger target than the drawing, for thumbs. It is never drawn, but taps still find it. */
function thumb(d: Diorama, parent: THREE.Object3D, shape: THREE.BufferGeometry): void {
  const target = new THREE.Mesh(d.own(shape), d.own(new THREE.MeshBasicMaterial()));
  target.visible = false;
  target.name = 'target';
  parent.add(target);
}

export interface Seats {
  /** Behind the road, for wide screens. */
  back: Pad;
  /** At the left end of the road, which is the far end on upright phones. */
  side: Pad;
}
/**
 * The two places where the sun can sit. Both are as close to the road as possible, because the camera
 * frames the road tightly and anything further away would be cut off. Reserve them before placing other things.
 */
export function sunSeats(road: Road, size: number, want = 0): Seats {
  const all = stands(road);
  const gates = road.tiles.filter((_, i) => i % CITY_TILES === 0);
  const clear = (x: number, z: number) => road.clearance(x, z) > road.half + 0.8 && all.every((stand) => Math.hypot(stand.x - x, stand.z - z) > stand.r + 0.5);
  /** `out` runs away from the road and `across` along the width of the sun. */
  const seek = (point: (out: number, across: number) => [number, number], far: number, wide: number, tall: number, want: number): Pad => {
    let best = { x: 0, z: 0, r: 2.1 * size };
    let most = -Infinity;
    for (let across = -wide; across <= wide; across += 0.5) {
      let out = far;
      while (out > 3 && [-1, -0.5, 0, 0.5, 1].every((k) => clear(...point(out - 0.25, across + k * 2.1 * size)))) out -= 0.25;
      // A gate right in front would hide the face.
      const hidden = gates.some((gate) => { const [x, z] = point(out, across); const [a, b] = [Math.abs(gate.x - x), Math.abs(gate.z - z)]; const [ahead, aside] = point(1, 0)[1] ? [b, a] : [a, b]; return ahead < tall && aside < 4; });
      const score = -out - Math.abs(across - want) * 0.09 - (hidden ? 3 : 0);
      if (score > most) { most = score; const [x, z] = point(out, across); best = { ...best, x, z }; }
    }
    return best;
  };
  return { back: seek((out, across) => [across, -out], 17, 13, 6.5, want), side: seek((out, across) => [-out, across], 30, 6, 4, 0) };
}

/**
 * The sun as a cheerful uncle with a moustache. It looks up at the camera.
 * A hidden child named `glasses` holds sunglasses for the heat surprise: set `visible = true` to put them on.
 */
export function sun(d: Diorama, seats: Seats, size = 1, cheeks: string = '#ff7d5c', ground: (x: number, z: number) => number = () => 0): THREE.Group {
  const [group, inner] = [new THREE.Group(), new THREE.Group()];
  const [face, rays, shades] = [new Pile(d.low), new Pile(d.low), new Pile(d.low)];
  const gold: Tint = ['#ffc21f', 0.55];
  face.ball([2.05, 2.05, 0.9], gold, [0, 0, 0], 2);
  face.hoop(2.02, 0.16, ['#ff9a1f', 0.5], [0, 0, 0.05], undefined, Math.PI * 2, 26);
  for (const side of [1, -1]) {
    face.disc([0.36, 0.44], '#ffffff', [side * 0.68, 0.42, 0.93], [-0.1, side * 0.22, 0], 12);
    face.disc([0.2, 0.26], INK, [side * 0.64, 0.4, 0.99], [-0.1, side * 0.22, 0], 10);
    face.disc(0.075, ['#ffffff', 0.6], [side * 0.64 + 0.07, 0.52, 1.03], [-0.1, side * 0.22, 0], 6);
    face.disc([0.36, 0.27], [cheeks, 0.4], [side * 1.18, -0.22, 0.84], [0.1, side * 0.5, 0], 10);
    face.box([0.72, 0.15, 0.12], '#7a3b12', [side * 0.7, 1.05, 0.82], [-0.3, 0, side * -0.2]);
    // The moustache.
    face.cut([[0, 0.06], [0.45, 0.17], [0.9, 0.02], [1.12, 0.32], [1, -0.18], [0.5, -0.22], [0, -0.1]].map(([x, y]) => [x * side, y] as [number, number]), 0.14, '#7a3b12', [0, -0.32, 1]);
  }
  face.ball([0.2, 0.17, 0.2], ['#ff9a1f', 0.5], [0, 0.04, 0.98]);
  face.hoop(0.62, 0.085, '#8f2a16', [0, -0.52, 0.86], [0.2, 0, Math.PI + 0.35], Math.PI - 0.7, 12);
  for (let i = 0; i < 14; i += 1) {
    const a = (i / 14) * Math.PI * 2;
    const long = i % 2 ? 0.85 : 1.25;
    rays.at([Math.cos(a) * 2.25, Math.sin(a) * 2.25, -0.12], [0, 0, a], 1, () => rays.cut([[0, -0.36], [long, 0], [0, 0.36]], 0.22, i % 2 ? ['#ff7a1f', 0.55] : ['#ffd84a', 0.6]));
  }
  for (const side of [1, -1]) {
    shades.cut([[-0.55, 0.32], [0.55, 0.32], [0.46, -0.3], [-0.4, -0.38]].map(([x, y]) => [x * side, y] as [number, number]), 0.12, INK, [side * 0.72, 0.42, 1.12]);
    shades.box([0.3, 0.07, 0.03], ['#9fe8ff', 0.6], [side * 0.72 - 0.12, 0.55, 1.2], [0, 0, 0.5]);
  }
  shades.box([0.5, 0.1, 0.1], INK, [0, 0.62, 1.14]);
  d.mesh(face, inner).castShadow = false;
  const ring = d.mesh(rays, inner);
  ring.castShadow = false;
  const glasses = d.mesh(shades, inner);
  glasses.name = 'glasses';
  glasses.visible = false;
  thumb(d, inner, new THREE.CircleGeometry(3.6, 12));
  const halo = new Shine();
  halo.add([0, 0, -0.7], [15, 11], '#ffb52e', 0.55, [0, 0, 0]);
  const light = halo.mesh(d.time)!;
  d.own(light.geometry);
  d.own(light.material as THREE.Material);
  // Always drawn, because it is also how the sun notices where the camera stands.
  light.frustumCulled = false;
  inner.add(light);
  // Upright phones see the table from its right end. The sun then sits at the far left end and turns around with them.
  let yaw = 0;
  light.onBeforeRender = (_renderer, _scene, camera) => {
    const m = camera.matrixWorld.elements;
    yaw = Math.atan2(m[8], m[10]);
  };
  inner.rotation.order = 'YXZ';
  inner.scale.setScalar(size);
  group.add(inner);
  const [back, side] = [seats.back, seats.side].map(({ x, z, r }) => new THREE.Vector3(x, Math.max(...[-1, 0, 1].map((k) => ground(x + k * r * 0.8, z))) + 1.8 * size, z));
  group.position.copy(back);
  d.root.add(group);
  d.tick((t) => {
    const aside = Math.abs(yaw) > 0.8;
    ring.rotation.z = t * 0.16;
    if (aside) inner.position.copy(side).sub(back);
    else inner.position.set(0, 0, 0);
    inner.position.y += Math.sin(t * 0.9) * 0.12;
    inner.rotation.set(-0.5, yaw, Math.sin(t * 0.7) * 0.05);
  });
  return group;
}

const LEAVES = ['#2fae4e', '#3cc25a', '#27994a', '#56cf5e'] as const;
/** A round tree so full of mangoes that the branches bend. About 4 tall at size 1. */
export function mangoTree(p: Pile, at: V3, size: number, seed: number, fruit = 12): void {
  p.at(at, seed * 1.7, size, () => {
    p.tube(0.2, 0.36, 1.5, DARKWOOD, [0, 0.75, 0], [0, 0, 0.05], 6);
    p.rod([0, 1.1, 0], [0.75, 1.9, 0.2], 0.12, DARKWOOD, 5);
    p.rod([0, 1.1, 0], [-0.7, 1.8, -0.2], 0.12, DARKWOOD, 5);
    p.move({ axis: [0.6, 0, 1], by: 0.022, speed: 1.3, phase: seed }, [0, 1, 0], () => {
      const blobs: [number, number, number, number][] = [[0, 2.7, 0, 1.3], [1, 2.25, 0.35, 0.92], [-0.95, 2.3, 0.3, 0.95], [0.1, 2.15, 0.9, 0.9], [0.1, 2.35, -0.9, 0.85]];
      const crown = blobs.slice(0, p.low || fruit < 10 ? 3 : fruit > 20 ? 5 : 4);
      crown.forEach(([x, y, z, r], i) => p.ball([r, r * 0.82, r], pick(LEAVES, i + seed), [x, y, z]));
      const count = p.low ? Math.ceil(fruit * 0.5) : fruit;
      for (let i = 0; i < count; i += 1) {
        // Each mango hangs on the outside of one leafy ball, never inside its neighbour.
        const [x, y, z, r] = crown[i % crown.length];
        let spot: V3 = [x, y, z];
        for (let turn = 0; turn < 12; turn += 1) {
          const [a, up] = [i * 2.4 + seed + turn * 0.55, ((i * 7) % 10) * 0.09 - 0.42];
          const far = Math.sqrt(1 - up * up) * r * 0.97;
          spot = [x + Math.cos(a) * far, y + up * r * 0.82, z + Math.sin(a) * far];
          if (crown.every(([bx, by, bz, br]) => Math.hypot(spot[0] - bx, spot[1] - by, spot[2] - bz) > br * 0.8)) break;
        }
        p.bead([0.23, 0.34, 0.23], [pick(['#ffd21f', '#ffbf1f', '#ffa92e'], i), 0.22], spot);
      }
    });
  });
}
export function heroMango(d: Diorama, pad: Pad, size: number, y = 0, basket = true): THREE.Group {
  const [group, inner, pile] = [new THREE.Group(), new THREE.Group(), new Pile(d.low)];
  mangoTree(pile, [0, 0, 0], 1, 1, 26);
  d.mesh(pile, inner);
  thumb(d, inner, new THREE.IcosahedronGeometry(2.25, 1).translate(0, 2.2, 0));
  inner.scale.setScalar(size);
  group.add(inner);
  group.position.set(pad.x, y, pad.z);
  d.root.add(group);
  d.tick((t) => inner.scale.set(size * (1 + Math.sin(t * 1.7) * 0.012), size * (1 - Math.sin(t * 1.7) * 0.014), size * (1 + Math.sin(t * 1.7) * 0.012)));
  if (basket) crate(d.pile, [pad.x + pad.r * 0.75, y, pad.z + pad.r * 0.62], 0.4);
  return group;
}
export function crate(p: Pile, at: V3, turn: number, scale = 1): void {
  p.at(at, turn, scale, () => {
    p.box([1, 0.12, 0.7], WOOD, [0, 0.08, 0]);
    for (const z of [-0.36, 0.36]) for (const y of [0.16, 0.38]) p.box([1.06, 0.15, 0.06], '#d99a54', [0, y, z]);
    for (const x of [-0.5, 0.5]) for (const y of [0.16, 0.38]) p.box([0.06, 0.15, 0.7], '#d99a54', [x, y, 0]);
    const count = p.low ? 6 : 11;
    for (let i = 0; i < count; i += 1) p.ball([0.18, 0.14, 0.14], pick(['#ffd21f', '#ffbf1f', '#ff9f2e'], i), [-0.36 + (i % 4) * 0.24, 0.42 + Math.floor(i / 8) * 0.14, -0.2 + (Math.floor(i / 4) % 2) * 0.32], 0);
  });
}

/** Blue pottery: white glaze with cobalt and turquoise bands. */
export function vase(p: Pile, at: V3, size: number, kind = 0): void {
  const paints: Tint[][] = [
    [COBALT, GLAZE, TURQUOISE, COBALT, GLAZE, TURQUOISE, COBALT, GLAZE],
    [TURQUOISE, COBALT, GLAZE, GLAZE, COBALT, TURQUOISE, GLAZE, COBALT],
    [GLAZE, TURQUOISE, COBALT, GLAZE, COBALT, GLAZE, TURQUOISE, COBALT],
  ];
  const shapes: [number, number][][] = [
    [[0.3, 0], [0.42, 0.16], [0.6, 0.5], [0.64, 0.86], [0.5, 1.2], [0.25, 1.5], [0.22, 1.72], [0.36, 1.92], [0.26, 1.9]],
    [[0.34, 0], [0.3, 0.12], [0.62, 0.4], [0.7, 0.62], [0.62, 0.86], [0.3, 1.02], [0.26, 1.2], [0.4, 1.32], [0.3, 1.3]],
    [[0.26, 0], [0.3, 0.2], [0.46, 0.55], [0.5, 1], [0.42, 1.5], [0.2, 1.8], [0.17, 2.2], [0.3, 2.4], [0.2, 2.38]],
  ];
  const n = Math.abs(kind) % 3;
  p.lathe(shapes[n], pick(paints, kind), at, 12, [0, kind, 0], size);
  if (p.low) return;
  const [belly, high] = [[0.66, 0.86], [0.72, 0.62], [0.52, 1]][n];
  for (let i = 0; i < 5; i += 1) {
    const a = i * 1.257 + 0.3;
    p.flower(0.2 * size, i % 2 ? COBALT : TURQUOISE, MARIGOLD, [at[0] + Math.sin(a) * belly * size, at[1] + high * size, at[2] + Math.cos(a) * belly * size], [0, a, 0]);
  }
}
export function dish(p: Pile, at: V3, size: number, turn: V3, n: number): void {
  p.at(at, turn, size, () => {
    p.disc(1, pick([COBALT, TURQUOISE], n), [0, 0, 0], undefined, 14, true);
    p.disc(0.84, GLAZE, [0, 0, 0.03], undefined, 12);
    if (!p.low) for (let i = 0; i < 8; i += 1) p.disc([0.1, 0.24], pick([TURQUOISE, COBALT], n + i), [Math.cos(i * 0.785) * 0.52, Math.sin(i * 0.785) * 0.52, 0.05], [0, 0, i * 0.785 - Math.PI / 2], 6);
    p.disc(0.22, MARIGOLD, [0, 0, 0.06], undefined, 7);
  });
}

/** The potter, a pot that keeps turning, and everything within reach. */
export function potter(p: Pile, at: V3, turn: number, scale = 1): void {
  p.at(at, turn, scale, () => {
    p.tube(1.9, 2, 0.16, '#f6b26b', [0, 0.08, 0], undefined, 16);
    p.tube(0.75, 0.82, 0.42, WOOD, [0, 0.34, 0.5], undefined, 12);
    p.move({ kind: 'spin', axis: [0, 1, 0], speed: 4 }, [0, 0, 0.5], () => {
      p.stripes(0.72, 0.72, 0.1, [CREAM, VERMILION], [0, 0.6, 0.5], undefined, 12);
      p.disc(0.72, '#f0c48a', [0, 0.65, 0.5], [-Math.PI / 2, 0, 0], 12);
      p.lathe([[0.26, 0], [0.42, 0.2], [0.44, 0.42], [0.26, 0.66], [0.32, 0.82]], [CLAY, '#e88a4f', CLAY, '#f09a5c'], [0, 0.66, 0.5], 8);
      p.box([0.12, 0.12, 0.06], '#f7b27a', [0.42, 1, 0.5]);
    });
    person(p, [0, 0.16, -0.55], 0, { shirt: TURQUOISE, trouser: CREAM, hat: 'pagri', hatColor: MARIGOLD, pose: 'work', scale: 1.35 });
    p.ball([0.45, 0.3, 0.4], CLAY, [1.25, 0.3, 0.1]);
    p.tube(0.3, 0.22, 0.22, COBALT, [-1.2, 0.27, 0.6], undefined, 9);
    p.disc(0.26, '#8fe9ff', [-1.2, 0.39, 0.6], [-Math.PI / 2, 0, 0], 9);
    pot(p, [-1.3, 0.16, -0.4], 0.6);
    pot(p, [1.35, 0.16, -0.75], 0.5);
  });
}
export function kiln(p: Pile, at: V3): void {
  p.at(at, 0, 1, () => {
    p.lathe([[1.35, 0], [1.4, 0.7], [1.15, 1.4], [0.6, 1.9], [0.34, 2.05], [0.36, 2.5]], ['#ef8a4b', '#e2743a', '#ef8a4b', '#e2743a', '#c95a2a'], [0, 0, 0], 12);
    p.box([0.95, 0.95, 0.3], '#b34a22', [0, 0.45, 1.24]);
    p.card([0.68, 0.7], ['#ff8a1f', 1], [0, 0.42, 1.41]);
    for (let i = 0; i < 3; i += 1) p.move({ axis: [0, 0, 1], by: 0.3, speed: 5 + i, phase: i }, [-0.2 + i * 0.2, 0.1, 1.44], () => p.disc([0.13, 0.3], ['#ffe04a', 1], [-0.2 + i * 0.2, 0.36, 1.44], undefined, 5));
    p.puffs([0, 2.5, 0], [0.7, 2.2, -0.3], 0.3, CREAM, 6, 0.28, 0.15);
  });
}

/** A standing fan with blades that never rest. It blows toward +Z. */
export function fan(p: Pile, at: V3, turn: number, tint: Tint, scale = 1): void {
  p.at(at, turn, scale, () => {
    p.tube(0.36, 0.44, 0.14, tint, [0, 0.07, 0], undefined, 8);
    p.rod([0, 0.1, 0], [0, 1.4, 0], 0.06, STEEL, 5);
    p.tube(0.14, 0.17, 0.34, tint, [0, 1.6, -0.12], [Math.PI / 2, 0, 0], 7);
    p.hoop(0.68, 0.045, STEEL, [0, 1.6, 0.14], undefined, Math.PI * 2, 14);
    p.move({ kind: 'spin', axis: [0, 0, 1], speed: 11 }, [0, 1.6, 0.12], () => {
      for (let i = 0; i < 3; i += 1) p.at([0, 1.6, 0.12], [0, 0, i * 2.094], 1, () => p.disc([0.17, 0.31], tint, [0, 0.33, 0], [0, 0.35, 0], 7, true));
      p.ball(0.11, MARIGOLD, [0, 1.6, 0.16], 0);
    });
    // Ribbons show the wind.
    for (let i = 0; i < 3; i += 1) p.move({ axis: [1, 0.4, 0], by: 0.3, speed: 9, phase: i }, [-0.3 + i * 0.3, 1.6, 0.2], () => p.box([0.06, 0.03, 0.75], pick(BRIGHTS, i + 1), [-0.3 + i * 0.3, 1.6, 0.58]));
  });
}
/** Water pots on a stand with a wet red cloth. */
export function waterStand(p: Pile, at: V3, turn: number): void {
  p.at(at, turn, 1, () => {
    p.box([1.9, 0.12, 0.8], WOOD, [0, 0.62, 0]);
    for (const x of [-0.8, 0.8]) for (const z of [-0.3, 0.3]) p.rod([x, 0, z], [x, 0.6, z], 0.06, WOOD, 4);
    [-0.58, 0, 0.58].forEach((x, i) => { pot(p, [x, 0.66, 0], 0.62); p.tube(0.33, 0.35, 0.16, pick([VERMILION, RANI, VERMILION], i), [x, 0.94, 0], undefined, 9); p.disc(0.17, STEEL, [x, 1.28, 0], [-Math.PI / 2, 0, 0], 7); });
  });
}
export function flagpole(p: Pile, at: V3, tall: number, tint: Tint, phase = 0): void {
  p.rod(at, [at[0], at[1] + tall, at[2]], 0.05, CREAM, 5);
  p.ball(0.1, MARIGOLD, [at[0], at[1] + tall, at[2]], 0);
  const top = at[1] + tall - 0.12;
  p.move({ axis: [0, 1, 0.2], by: 0.4, speed: 3.4, phase }, [at[0], top, at[2]], () => {
    const [a, b, c]: V3[] = [[at[0], top, at[2]], [at[0], top - 0.72, at[2]], [at[0] + 1.35, top - 0.36, at[2] + 0.1]];
    p.face(a, b, c, tint);
    p.face(a, c, b, tint);
  });
}
/** A round corner tower of the fort with a shaded lookout on top. */
export function tower(p: Pile, at: V3, radius: number, tall: number, wall: Tint, band: Tint, flag: Tint, sink = 0): void {
  p.at(at, 0, 1, () => {
    p.tube(radius * 0.9, radius * 1.12, tall + sink, wall, [0, (tall - sink) / 2, 0], undefined, 12);
    p.tube(radius * 1.08, radius * 0.94, 0.34, band, [0, tall - 0.1, 0], undefined, 12);
    p.stripes(radius * 0.96, radius * 0.99, 0.26, [COBALT, GLAZE, TURQUOISE, GLAZE], [0, tall * 0.62, 0], undefined, 12);
    const teeth = p.low ? 6 : 9;
    for (let i = 0; i < teeth; i += 1) {
      const a = (i / teeth) * Math.PI * 2;
      p.box([0.3, 0.42, 0.2], CREAM, [Math.sin(a) * radius * 0.96, tall + 0.26, Math.cos(a) * radius * 0.96], [0, a, 0]);
    }
    for (let i = 0; i < 4; i += 1) p.rod([Math.cos(i * 1.571 + 0.78) * radius * 0.5, tall, Math.sin(i * 1.571 + 0.78) * radius * 0.5], [Math.cos(i * 1.571 + 0.78) * radius * 0.5, tall + 1.05, Math.sin(i * 1.571 + 0.78) * radius * 0.5], 0.06, CREAM, 4);
    p.stripes(0, radius * 0.95, 0.62, [VERMILION, MARIGOLD, VERMILION, CREAM], [0, tall + 1.32, 0], undefined, 8);
    flagpole(p, [0, tall + 1.5, 0], 1.25, flag, at[0]);
  });
}
/** An old town house facing +Z, with arches, a hanging balcony and a band of blue tiles. */
export function haveli(p: Pile, at: V3, turn: number, size: V3, wall: Tint, trim: Tint, seed = 0): void {
  const [w, h, depth] = size;
  const front = depth / 2;
  p.at(at, turn, 1, () => {
    p.box([w, h, depth], wall, [0, h / 2, 0]);
    p.box([w + 0.24, 0.16, depth + 0.24], CREAM, [0, h, 0]);
    p.box([w + 0.1, 0.42, 0.08], COBALT, [0, h * 0.55, front]);
    const tiles = Math.round(w / 0.55);
    for (let i = 0; i < tiles; i += 1) p.disc(0.15, i % 2 ? GLAZE : TURQUOISE, [(i - (tiles - 1) / 2) * (w / tiles), h * 0.55, front + 0.05], undefined, 4);
    const teeth = Math.round(w / 0.6);
    for (let i = 0; i < teeth; i += 1) p.box([0.34, 0.3, 0.16], i % 2 ? trim : CREAM, [(i - (teeth - 1) / 2) * (w / teeth), h + 0.22, front]);
    const arch = (x: number, y: number, wide: number, tall: number, tint: Tint, frame: Tint) => {
      for (const [k, far, color] of [[1.28, 0.03, frame], [1, 0.05, tint]] as [number, number, Tint][]) {
        p.card([wide * k, tall], color, [x, y + tall / 2, front + far]);
        p.disc([(wide * k) / 2, wide * 0.56 * k], color, [x, y + tall, front + far], undefined, 8);
      }
    };
    for (const x of [-0.33, 0.33]) arch(x * w, 0, w * 0.16, h * 0.24, '#5b2f6b', CREAM);
    arch(0, 0, w * 0.2, h * 0.28, trim, MARIGOLD);
    for (const x of [-0.36, 0.36]) arch(x * w, h * 0.68, w * 0.1, h * 0.12, '#4a3a7a', CREAM);
    // The hanging balcony.
    p.box([w * 0.3, h * 0.24, 0.5], trim, [0, h * 0.72, front + 0.2]);
    p.box([w * 0.36, 0.1, 0.7], CREAM, [0, h * 0.86, front + 0.22]);
    p.box([w * 0.36, 0.1, 0.62], CREAM, [0, h * 0.6, front + 0.22]);
    for (let i = 0; i < 3; i += 1) p.disc([w * 0.035, h * 0.075], ['#ffe08a', 0.5], [(i - 1) * w * 0.09, h * 0.73, front + 0.47], undefined, 6);
    if (seed % 2) flagpole(p, [w * 0.36, h, 0], 1.3, pick(BRIGHTS, seed), seed);
    else pot(p, [-w * 0.3, h + 0.08, 0], 0.7);
  });
}
/** A bright parrot. With `far` it flies circles, otherwise it sits. */
export function parrot(p: Pile, at: V3, turn: number, far = 0, high = 0, phase = 0): void {
  const body = () => {
    p.ball([0.32, 0.16, 0.15], '#3fd45a', [0, 0, 0], 0);
    p.ball(0.14, '#3fd45a', [0.27, 0.1, 0], 0);
    p.box([0.12, 0.08, 0.07], VERMILION, [0.41, 0.08, 0]);
    p.box([0.5, 0.05, 0.1], TURQUOISE, [-0.48, -0.03, 0]);
    p.box([0.06, 0.06, 0.24], RANI, [0.17, 0.07, 0]);
  };
  if (!far) return p.at(at, turn, 1.1, body);
  p.move({ kind: 'spin', axis: [0, 1, 0], speed: 0.75, phase, hop: -0.4 }, at, () => p.at([at[0] + far, at[1] + high, at[2]], Math.PI / 2, 1.25, () => {
    body();
    for (const side of [1, -1]) {
      const [a, b, c]: V3[] = [[0.16, 0.05, 0], [-0.18, 0.05, 0], [-0.1, 0.4, side * 0.72]];
      p.face(a, b, c, '#25b04a');
      p.face(a, c, b, '#25b04a');
    }
  }));
}
/** A water buffalo that refuses to leave the water. Only its back, neck and head show above y = 0. */
export function buffalo(p: Pile, at: V3, turn: number, rider = false): void {
  p.at(at, turn, 1, () => {
    p.ball([1, 0.5, 0.5], '#5b5670', [0, 0.05, 0]);
    p.ball([0.45, 0.32, 0.34], '#5b5670', [0.85, 0.3, 0], 0);
    p.move({ axis: [0, 0.6, 0.5], by: 0.14, speed: 1.2, phase: at[0] }, [1, 0.3, 0], () => {
      p.ball([0.42, 0.24, 0.24], '#6a6582', [1.35, 0.42, 0], 1, [0, 0, -0.2]);
      p.box([0.16, 0.2, 0.3], '#8d86a6', [1.7, 0.34, 0]);
      for (const z of [1, -1]) {
        p.rod([1.2, 0.58, z * 0.16], [1.02, 0.74, z * 0.52], 0.06, CREAM, 4);
        p.rod([1.02, 0.74, z * 0.52], [0.8, 0.98, z * 0.4], 0.045, CREAM, 4);
        p.box([0.07, 0.07, 0.04], INK, [1.48, 0.55, z * 0.2]);
      }
      p.flower(0.16, RANI, MARIGOLD, [1.28, 0.68, 0], [-1, 0, 0]);
    });
    if (rider) person(p, [-0.15, 0.42, 0], Math.PI / 2, { shirt: VERMILION, pose: 'sit', scale: 1.1 });
  });
}
/** A grey donkey with full side baskets, facing +X. */
export function donkey(p: Pile, at: V3, turn: number, load: (p: Pile) => void): void {
  p.at(at, turn, 1, () => {
    for (const [x, z] of [[0.42, 0.16], [0.42, -0.16], [-0.42, 0.16], [-0.42, -0.16]]) p.tube(0.08, 0.06, 0.66, '#a9a3b8', [x, 0.33, z], undefined, 5);
    p.ball([0.68, 0.3, 0.29], '#b9b3c8', [0, 0.86, 0]);
    p.box([0.6, 0.1, 0.72], RANI, [-0.02, 1.14, 0]);
    for (const z of [0.42, -0.42]) { p.tube(0.32, 0.22, 0.42, WOOD, [-0.02, 0.86, z * 1.1], undefined, 8); }
    load(p);
    p.move({ axis: [0, 0, 1], by: 0.14, speed: 1.6, phase: at[0] }, [0.55, 0.95, 0], () => {
      p.rod([0.5, 0.95, 0], [0.8, 1.36, 0], 0.14, '#b9b3c8', 6);
      p.ball([0.3, 0.15, 0.14], '#b9b3c8', [0.95, 1.36, 0], 0);
      p.box([0.14, 0.15, 0.18], CREAM, [1.2, 1.3, 0]);
      for (const z of [0.09, -0.09]) p.box([0.07, 0.42, 0.09], '#a9a3b8', [0.74, 1.66, z], [z * 2, 0, 0.2]);
      p.box([0.05, 0.05, 0.27], INK, [0.98, 1.44, 0]);
      p.ball(0.08, MARIGOLD, [0.86, 1.56, 0], 0);
    });
    p.rod([-0.66, 0.95, 0], [-0.8, 0.5, 0], 0.04, '#a9a3b8', 4);
  });
}
