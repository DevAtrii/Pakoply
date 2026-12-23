import * as THREE from 'three';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/** One side of a die: which way it faces, and which way its picture points up. Opposite sides add up to 7. */
export interface Side {
  value: number;
  n: THREE.Vector3;
  up: THREE.Vector3;
  right: THREE.Vector3;
}
const side = (value: number, n: [number, number, number], up: [number, number, number]): Side => {
  const [facing, above] = [new THREE.Vector3(...n), new THREE.Vector3(...up)];
  return { value, n: facing, up: above, right: above.clone().cross(facing) };
};
export const SIDES: Side[] = [
  side(1, [0, 1, 0], [0, 0, -1]),
  side(2, [0, 0, 1], [0, 1, 0]),
  side(3, [1, 0, 0], [0, 1, 0]),
  side(4, [-1, 0, 0], [0, 1, 0]),
  side(5, [0, 0, -1], [0, 1, 0]),
  side(6, [0, -1, 0], [0, 0, 1]),
];

/** The turn that puts a value on top, with its picture upright for someone looking from +Z. */
export function showing(value: number): THREE.Quaternion {
  const { n, up, right } = SIDES[value - 1];
  const m = new THREE.Matrix4().set(right.x, right.y, right.z, 0, n.x, n.y, n.z, 0, -up.x, -up.y, -up.z, 0, 0, 0, 0, 1);
  return new THREE.Quaternion().setFromRotationMatrix(m);
}
export function topValue(turn: THREE.Quaternion): number {
  const height = SIDES.map(({ n }) => n.clone().applyQuaternion(turn).y);
  return height.indexOf(Math.max(...height)) + 1;
}

/** Atlas layout: three pictures across, two down. */
export const COLUMNS = 3;
export const ROWS = 2;

/** Moves one point of a cube of half size 1. `u` and `v` run from -1 to 1 across the side. */
export type Sculpt = (p: THREE.Vector3, side: Side, u: number, v: number) => THREE.Vector3;

export interface BodyPlan {
  sculpt: Sculpt;
  /** Where the lines of the mesh run across a side, from -1 to 1. */
  grid: number[];
  gridUp?: number[];
  /** Edges sharper than this many radians stay sharp. */
  crease: number;
  /** Lays the picture along the mesh instead of projecting it straight on. */
  flatPicture?: boolean;
}

const clamp = (v: number, most: number): number => Math.max(-most, Math.min(most, v));

/** Lines spread evenly over the middle and packed close at the rounded edge. */
export function lines(radius: number, middle = 6, edge = 4): number[] {
  const half: number[] = [];
  for (let i = 1; i <= middle; i += 1) half.push((i / middle) * (1 - radius));
  for (let i = 1; i <= edge; i += 1) half.push(1 - radius + (i / edge) * radius);
  return [...half.map((v) => -v).reverse(), 0, ...half];
}
export const mirror = (half: number[]): number[] => [...half.map((v) => -v).reverse(), 0, ...half];

export function rounded(p: THREE.Vector3, radius: number): THREE.Vector3 {
  const inner = new THREE.Vector3(clamp(p.x, 1 - radius), clamp(p.y, 1 - radius), clamp(p.z, 1 - radius));
  const out = p.clone().sub(inner);
  // Straight lines on a cube corner bunch up on a round one, so spread them first.
  for (const axis of ['x', 'y', 'z'] as const) out[axis] = Math.tan((out[axis] / radius) * (Math.PI / 4)) * radius;
  return inner.add(out.normalize().multiplyScalar(radius));
}
/** Pushes the middle of a side out, or in when negative. */
export const swell = (p: THREE.Vector3, { n }: Side, u: number, v: number, amount: number): THREE.Vector3 => p.addScaledVector(n, amount * (1 - u * u) * (1 - v * v));
/** Turns the square rings of the mesh into round ones, fully round up to `until` and square again at the edge. */
export function disc({ right, up }: Side, u: number, v: number, until: number): { ring: number; across: THREE.Vector3 } {
  const ring = Math.max(Math.abs(u), Math.abs(v));
  const long = Math.hypot(u, v) || 1;
  const keep = ring <= until ? 1 : 1 - (ring - until) / (1 - until);
  const [x, y] = [u * (1 - keep) + (u / long) * ring * keep, v * (1 - keep) + (v / long) * ring * keep];
  return { ring, across: right.clone().multiplyScalar(x).addScaledVector(up, y) };
}

export function makeBody({ sculpt, grid, gridUp = grid, crease, flatPicture }: BodyPlan): THREE.BufferGeometry {
  const position: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  for (const face of SIDES) {
    const first = position.length / 3;
    const column = (face.value - 1) % COLUMNS;
    const row = Math.floor((face.value - 1) / COLUMNS);
    for (const v of gridUp) for (const u of grid) {
      const p = sculpt(face.n.clone().addScaledVector(face.right, u).addScaledVector(face.up, v), face, u, v);
      position.push(p.x, p.y, p.z);
      // The picture is projected straight on, so pips stay round whatever the body does.
      const flat = (axis: THREE.Vector3, own: number): number => 0.5 + clamp(flatPicture ? own : p.dot(axis), 1) * 0.494;
      uv.push((column + flat(face.right, u)) / COLUMNS, 1 - (row + 1 - flat(face.up, v)) / ROWS);
    }
    const wide = grid.length;
    for (let j = 0; j < gridUp.length - 1; j += 1) for (let i = 0; i < wide - 1; i += 1) {
      const a = first + j * wide + i;
      index.push(a, a + 1, a + wide + 1, a, a + wide + 1, a + wide);
    }
  }
  const raw = new THREE.BufferGeometry();
  raw.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  raw.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  raw.setIndex(index);
  const made = toCreasedNormals(raw, crease);
  raw.dispose();
  return made;
}

/** The points of a body that can touch the floor. */
export function outline(shapes: THREE.BufferGeometry[]): THREE.Vector3[] {
  const seen = new Map<string, THREE.Vector3>();
  for (const shape of shapes) {
    const at = shape.getAttribute('position');
    for (let i = 0; i < at.count; i += 1) {
      const p = new THREE.Vector3().fromBufferAttribute(at, i);
      if (p.lengthSq() > 0.7) seen.set(`${p.x.toFixed(2)},${p.y.toFixed(2)},${p.z.toFixed(2)}`, p);
    }
  }
  return [...seen.values()];
}
/** How far the lowest point hangs below the middle when turned this way. */
export function reach(points: THREE.Vector3[], { x, y, z, w }: THREE.Quaternion): number {
  const [a, b, c] = [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)];
  let most = 0;
  for (const p of points) most = Math.max(most, -(a * p.x + b * p.y + c * p.z));
  return most;
}
