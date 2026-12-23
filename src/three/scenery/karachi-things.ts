import * as THREE from 'three';
import { type Road } from '../../content/road';
import { bus, type BusPaint } from './karachi-bus';
import { BRIGHTS, COBALT, CREAM, GLASS, INK, MARIGOLD, PARROT, pick, Pile, RANI, STEEL, TURQUOISE, VERMILION, WOOD, type Diorama, type Pad, type Tint, type V3 } from './karachi-multan-kit';
import { person } from './karachi-multan-life';

/** Things only Karachi has. All stand on y = 0. */

/** The bus players tap. The board may move or bounce the group, so its own idling happens one level deeper. */
export function heroBus(d: Diorama, pad: Pad, turn: number, paint: BusPaint, options: { lights?: boolean; y?: number; scale?: number; float?: boolean } = {}): THREE.Group {
  const [group, inner, pile] = [new THREE.Group(), new THREE.Group(), new Pile(d.low)];
  bus(pile, [0, 0, 0], 0, paint, { plain: false, lights: options.lights, scale: options.scale ?? 1.1 });
  d.mesh(pile, inner);
  group.add(inner);
  group.position.set(pad.x, options.y ?? 0, pad.z);
  group.rotation.y = turn;
  d.root.add(group);
  d.tick((t) => {
    if (options.float) {
      inner.position.y = Math.sin(t * 1.3) * 0.08;
      inner.rotation.set(Math.sin(t * 1.1) * 0.035, 0, Math.sin(t * 0.9) * 0.025);
    } else {
      inner.position.y = Math.abs(Math.sin(t * 9)) * 0.03;
      inner.rotation.x = Math.sin(t * 4.5) * 0.012;
    }
  });
  return group;
}

/** A painted wooden boat, bow toward +X, about 4.6 long. Its deck is at y = 0.6. */
export function boat(p: Pile, at: V3, turn: number, tints: readonly [Tint, Tint, Tint], scale = 1, lights = false): void {
  p.at(at, turn, scale, () => p.move({ axis: [0.7, 0, 0.5], by: 0.06, speed: 1.3, phase: at[0], hop: -0.08 }, [0, 0, 0], () => {
    const rim: [number, number][] = [[-1.9, 0.6], [0.7, 0.82], [2.6, 0], [0.7, -0.82], [-1.9, -0.6]];
    const ring = (k: number, y: number, bow: number): V3[] => rim.map(([x, z], i) => [i === 2 ? x * bow : x * (0.86 + 0.14 * k), y + (i === 2 ? 0.45 * k : 0), z * k]);
    const [keel, belly, top] = [ring(0.62, -0.3, 0.72), ring(0.86, 0.3, 0.9), ring(1, 0.75, 1)];
    for (const [low, high, tint] of [[keel, belly, tints[0]], [belly, top, tints[1]]] as [V3[], V3[], Tint][]) {
      for (let i = 0; i < 5; i += 1) {
        const n = (i + 1) % 5;
        p.face(low[n], low[i], high[i], tint);
        p.face(low[n], high[i], high[n], tint);
      }
    }
    for (let i = 1; i < 4; i += 1) p.face([top[0][0], 0.6, top[0][2]], [top[i][0], 0.6, top[i][2]], [top[i + 1][0], 0.6, top[i + 1][2]], WOOD);
    for (let i = 0; i < 5; i += 1) p.rod(top[i], top[(i + 1) % 5], 0.06, tints[2], 4);
    p.box([1.1, 0.7, 0.9], CREAM, [-1.1, 0.95, 0]);
    p.box([1.3, 0.12, 1.1], tints[1], [-1.1, 1.35, 0]);
    for (const z of [0.46, -0.46]) p.card([0.4, 0.34], lights ? ['#ffd873', 1] : GLASS, [-1.1, 1, z], [0, z > 0 ? 0 : Math.PI, 0]);
    p.rod([0.3, 0.6, 0], [0.3, 2.7, 0], 0.06, WOOD, 5);
    p.garland([2.5, 1.3, 0], [0.3, 2.7, 0], 0.15, BRIGHTS, lights ? 'bulbs' : 'flags', 0.42);
    p.garland([0.3, 2.7, 0], [-1.8, 1.45, 0], 0.15, BRIGHTS, lights ? 'bulbs' : 'flags', 0.42);
    person(p, [1.1, 0.6, 0], Math.PI / 2, { shirt: tints[2], hat: 'cap', hatColor: VERMILION, scale: 0.85 });
  }));
}

export function rickshaw(p: Pile, at: V3, turn: number, tints: readonly [Tint, Tint]): void {
  p.at(at, turn, 1.15, () => {
    p.cut([[-0.95, 0.28], [0.7, 0.28], [1, 0.55], [0.7, 0.92], [-0.95, 0.92]], 0.86, tints[0]);
    p.cut([[-0.98, 0.94], [0.62, 0.94], [0.46, 1.44], [0.2, 1.58], [-0.78, 1.58], [-0.98, 1.4]], 0.9, tints[1]);
    for (const z of [-0.47, 0.47]) p.card([0.8, 0.36], INK, [-0.3, 1.18, z], [0, z > 0 ? 0 : Math.PI, 0]);
    p.ball(0.1, ['#fff0b0', 0.7], [0.98, 0.62, 0], 0);
    for (const [x, z] of [[-0.6, 0.42], [-0.6, -0.42], [0.72, 0]]) p.tube(0.25, 0.25, 0.14, INK, [x, 0.25, z], [Math.PI / 2, 0, 0], 8);
  });
}

/** A square stall with a striped awning, open toward +Z. */
export function booth(p: Pile, at: V3, turn: number, tints: readonly [Tint, Tint, Tint], sells: 'tickets' | 'paan' | 'chai', lit = false): void {
  p.at(at, turn, 1, () => {
    p.box([2, 0.9, 1.3], tints[0], [0, 0.45, 0]);
    p.box([2.14, 0.1, 1.5], CREAM, [0, 0.94, 0.05]);
    p.box([2, 1.2, 0.12], tints[1], [0, 1.5, -0.6]);
    for (const x of [-0.95, 0.95]) p.box([0.1, 1.2, 1.2], tints[1], [x, 1.5, -0.05]);
    for (let i = 0; i < 6; i += 1) {
      p.box([0.38, 0.06, 1.9], i % 2 ? CREAM : tints[2], [-0.95 + i * 0.38, 2.2, 0.2], [0.22, 0, 0]);
      p.box([0.36, 0.2, 0.04], i % 2 ? tints[2] : CREAM, [-0.95 + i * 0.38, 1.92, 1.13]);
    }
    for (let i = 0; i < 4; i += 1) p.disc(0.17, i % 2 ? ['#f4fbff', 0.4] : tints[2], [-0.72 + i * 0.48, 0.48, 0.67], undefined, 8);
    if (lit) p.box([1.6, 0.08, 0.1], ['#fff2b8', 1], [0, 2, -0.4]);
    if (sells === 'tickets') {
      person(p, [0, 0.55, -0.1], 0, { shirt: COBALT, hat: 'cap', hatColor: MARIGOLD, scale: 0.95 });
      // Tickets instead of a sign: nobody has to read anything.
      for (let i = 0; i < 3; i += 1) p.box([0.62, 0.36, 0.05], pick([RANI, TURQUOISE, MARIGOLD], i), [-0.3 + i * 0.3, 2.72 + i * 0.08, 0.3], [0, 0, 0.3 - i * 0.3]);
    } else if (sells === 'paan') {
      person(p, [0.2, 0.55, -0.1], 0, { shirt: CREAM, hat: 'cap', hatColor: CREAM, pose: 'work', scale: 0.95 });
      for (let i = 0; i < 7; i += 1) p.tube(0.05, 0.08, 0.3, pick(BRIGHTS, i), [-0.85 + i * 0.28, 1.72, -0.48], undefined, 5);
      for (let i = 0; i < 5; i += 1) p.cut([[-0.16, 0], [0, -0.17], [0.16, 0], [0, 0.2]], 0.05, PARROT, [-0.8 + i * 0.2, 1.06, 0.5], [-1.2, i, 0]);
      p.cut([[-0.55, 0], [0, -0.45], [0.55, 0], [0.3, 0.42], [0, 0.3], [-0.3, 0.42]], 0.1, lit ? [PARROT, 0.8] : PARROT, [0, 2.85, 0.2]);
      p.ball(0.13, VERMILION, [0, 2.82, 0.28], 0);
    } else {
      person(p, [-0.2, 0.55, -0.1], 0, { shirt: VERMILION, hat: 'pagri', pose: 'work', scale: 0.95 });
      p.tube(0.2, 0.28, 0.3, STEEL, [0.55, 1.14, 0.2], undefined, 8);
      p.rod([0.75, 1.15, 0.2], [0.98, 1.32, 0.2], 0.05, STEEL);
      for (let i = 0; i < 3; i += 1) p.tube(0.08, 0.06, 0.16, '#d98a4a', [-0.75 + i * 0.22, 1.07, 0.5], undefined, 6);
      p.puffs([0.55, 1.35, 0.2], [0.1, 1.2, 0], 0.13, CREAM, 5, 0.4, 0.08);
      // A giant cup on the roof.
      p.tube(0.42, 0.28, 0.6, lit ? [RANI, 0.7] : RANI, [0, 2.75, 0.1], undefined, 9);
      p.disc(0.36, '#c9793a', [0, 3.06, 0.1], [-Math.PI / 2, 0, 0], 9);
      p.hoop(0.18, 0.05, lit ? [RANI, 0.7] : RANI, [0.45, 2.78, 0.1], undefined, Math.PI * 2, 8);
    }
  });
}
export function tyres(p: Pile, at: V3, rows: number, tints: readonly Tint[]): void {
  for (let i = 0; i < rows; i += 1) {
    p.hoop(0.42, 0.17, INK, [at[0] + Math.sin(i * 2) * 0.05, at[1] + 0.16 + i * 0.3, at[2]], [Math.PI / 2, 0, 0], Math.PI * 2, 10);
    p.tube(0.36, 0.36, 0.1, pick(tints, i), [at[0] + Math.sin(i * 2) * 0.05, at[1] + 0.16 + i * 0.3, at[2]], undefined, 8);
  }
}
export function lamp(p: Pile, at: V3, tall: number, pole: Tint, light: Tint): void {
  p.tube(0.06, 0.1, tall, pole, [at[0], tall / 2, at[2]], undefined, 6);
  p.tube(0.2, 0.26, 0.24, pole, [at[0], 0.12, at[2]], undefined, 6);
  p.ball([0.24, 0.28, 0.24], light, [at[0], tall + 0.15, at[2]]);
  p.tube(0.05, 0.3, 0.16, pole, [at[0], tall + 0.42, at[2]], undefined, 6);
}

/** Glowing outlines for signs without words. Each fits in a circle of radius 1 and faces +Z. */
export function neon(p: Pile, kind: 'fish' | 'cup' | 'star' | 'moon' | 'kebab' | 'flower' | 'shoe', at: V3, size: number, first: string, second: string): void {
  const [a, b]: Tint[] = [[first, 1], [second, 1]];
  const path = (spots: [number, number][], tint: Tint, close = true) => spots.forEach(([x, y], i) => {
    const next = spots[(i + 1) % spots.length];
    if (close || i < spots.length - 1) p.rod([x, y, 0], [next[0], next[1], 0], 0.075, tint, 4);
  });
  p.at(at, 0, size, () => {
    if (kind === 'fish') { path([[-0.4, 0], [0, 0.42], [0.55, 0.3], [0.9, 0], [0.55, -0.3], [0, -0.42]], a); path([[-0.4, 0], [-0.9, 0.42], [-0.75, 0], [-0.9, -0.42]], b); p.bead(0.1, b, [0.55, 0.1, 0]); }
    if (kind === 'cup') { path([[-0.6, 0.25], [0.45, 0.25], [0.3, -0.6], [-0.45, -0.6]], a); path([[0.45, 0.15], [0.85, 0.05], [0.75, -0.3], [0.38, -0.3]], a, false); for (const x of [-0.35, 0, 0.3]) path([[x, 0.4], [x + 0.12, 0.62], [x, 0.85]], b, false); }
    if (kind === 'star') path(Array.from({ length: 10 }, (_, i): [number, number] => [Math.sin(i * 0.628) * (i % 2 ? 0.4 : 0.95), Math.cos(i * 0.628) * (i % 2 ? 0.4 : 0.95)]), a);
    if (kind === 'moon') { path([[0.3, 0.85], [-0.4, 0.75], [-0.8, 0.1], [-0.5, -0.6], [0.3, -0.8], [-0.15, -0.2], [-0.15, 0.35]], a); p.bead(0.18, b, [0.55, 0.15, 0]); }
    if (kind === 'kebab') { p.rod([-0.9, -0.9, 0], [0.9, 0.9, 0], 0.05, b, 4); for (const u of [-0.45, 0, 0.45]) p.ball([0.26, 0.26, 0.12], a, [u, u, 0], 0); }
    if (kind === 'flower') { for (let i = 0; i < 6; i += 1) p.hoop(0.26, 0.06, a, [Math.cos(i * 1.047) * 0.58, Math.sin(i * 1.047) * 0.58, 0], undefined, Math.PI * 2, 7); p.ball([0.24, 0.24, 0.1], b, [0, 0, 0], 0); }
    if (kind === 'shoe') { path([[-0.9, 0.5], [-0.4, 0.5], [0, 0.05], [0.7, -0.05], [0.95, 0.3], [0.9, -0.45], [-0.9, -0.45]], a); path([[-0.5, 0.2], [-0.2, -0.1]], b, false); }
  });
}

/** Straight lines of rain that never stop falling. */
export function rain(d: Diorama, count: number): void {
  const spots: number[] = [];
  for (let i = 0; i < count; i += 1) {
    const [x, y, z] = [(d.random() - 0.5) * 72, d.random() * 14, (d.random() - 0.5) * 42 - 3];
    spots.push(x, y, z, 0, x, y, z, 1);
  }
  const shape = d.own(new THREE.BufferGeometry());
  shape.setAttribute('position', new THREE.BufferAttribute(new Float32Array(spots.length / 4 * 3), 3));
  shape.setAttribute('aDrop', new THREE.BufferAttribute(new Float32Array(spots), 4));
  const look = d.own(new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uTime: d.time },
    vertexShader: 'attribute vec4 aDrop; uniform float uTime; varying float vEnd; void main() { vEnd = aDrop.w; float y = mod(aDrop.y - uTime * 11.0, 14.0) + aDrop.w * 0.85; gl_Position = projectionMatrix * modelViewMatrix * vec4(aDrop.x + y * 0.09, y, aDrop.z, 1.0); }',
    fragmentShader: 'varying float vEnd; void main() { gl_FragColor = vec4(0.78, 0.9, 1.0, 0.42 * (1.0 - vEnd * 0.8)); }',
  }));
  const lines = new THREE.LineSegments(shape, look);
  lines.frustumCulled = false;
  lines.raycast = () => {};
  d.root.add(lines);
}

/** The front edge of the road for every x, smoothed, so a coast can follow it. */
export function frontLine(road: Road): (x: number) => number {
  const spots = Array.from({ length: 400 }, (_, i) => road.at(i / 400));
  const wide = Math.max(...spots.map((s) => Math.abs(s.x))) - 1.5;
  const raw = Array.from({ length: 81 }, (_, i) => {
    const x = Math.min(wide, Math.max(-wide, i - 40));
    return Math.max(...spots.filter((s) => Math.abs(s.x - x) < 1.2).map((s) => s.z));
  });
  const soft = raw.map((_, i) => [-2, -1, 0, 1, 2].reduce((sum, k) => sum + raw[Math.min(80, Math.max(0, i + k))], 0) / 5);
  return (x) => {
    const u = Math.min(79.99, Math.max(0, x + 40));
    const i = Math.floor(u);
    return soft[i] + (soft[i + 1] - soft[i]) * (u - i);
  };
}
/** How far a point is from anything the board part draws. Less than 0 is on the road or under a building. */
export function gap(road: Road, beside: Pad[], x: number, z: number, room = 0.1): number {
  let near = road.clearance(x, z) - road.half;
  for (const pad of beside) near = Math.min(near, Math.hypot(pad.x - x, pad.z - z) - pad.r - room);
  return near;
}
