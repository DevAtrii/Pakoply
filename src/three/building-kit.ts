import * as THREE from 'three';

/**
 * Tools for the buildings. Everything a building does not move is pressed into one mesh with one shared material.
 * Colour, glow, shine, sway and smoke are stored per corner, so a lit, waving, steaming shop is still a single draw call.
 */
export type V3 = [number, number, number];
export type Animate = (t: number, dt: number) => void;

export const INK = '#1d1a24';
export const CREAM = '#fff3da';
export const WHITE = '#ffffff';
export const MARIGOLD = '#f7a81b';
export const VERMILION = '#e4382b';
export const PARROT = '#1fa35a';
export const LEAF = '#4cc25a';
export const COBALT = '#2a5bd7';
export const AQUA = '#22b8cf';
export const RANI = '#e5408b';
export const WOOD = '#b9713f';
export const DARKWOOD = '#6d3a1d';
export const STEEL = '#cfd8e0';
export const SKIN = '#c98a5b';
export const LIT = '#ffd166';

export interface Finish {
  /** 0 to 1. Shines on its own, for bulbs, windows and fire. */
  glow?: number;
  /** 0 to 1. Offset of a slow pulse, so bulbs chase each other. Also where a puff starts in its loop. */
  phase?: number;
  metal?: number;
  /** How far it waves in the wind. */
  sway?: number;
  /** Rises this far while growing and shrinking, over and over: steam, smoke, flames, spray. */
  puff?: number;
}
type Paint = string | ((x: number, y: number, z: number) => string);

const clock = { value: 0 };
let material: THREE.MeshStandardMaterial | null = null;
let users = 0;

function sharedMaterial(): THREE.MeshStandardMaterial {
  if (material) return material;
  material = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide, roughness: 0.66 });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = clock;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 look;\nattribute vec4 puff;\nvarying vec4 vLook;\nuniform float uTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vLook = look;
        if (puff.w != 0.0) {
          float age = fract(uTime * 0.55 + look.y);
          transformed = puff.xyz + (position - puff.xyz) * sin(3.1416 * min(1.0, age + 0.12)) * (0.7 + age * 0.6);
          transformed.y += puff.w * age;
          transformed.x += sin(age * 5.0 + look.y * 9.0) * 0.12 * abs(puff.w) * age;
        }
        float bend = look.w * sin(uTime * 2.1 + position.x * 3.0 + position.y * 2.0 + position.z * 3.0);
        transformed.x += bend * 0.6;
        transformed.z += bend;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec4 vLook;\nuniform float uTime;')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = vLook.z;')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.35, vLook.z);')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float pulse = vLook.y > 0.0 ? 0.72 + 0.28 * sin(uTime * 3.0 - vLook.y * 6.2832) : 1.0;
        totalEmissiveRadiance += vColor.rgb * (0.19 + vLook.x * pulse);`);
  };
  return material;
}

/** Corners waiting to be pressed into one mesh. `at` and `as` return views that write into the same heap. */
export class Pile {
  private constructor(
    private readonly heap: { position: number[]; color: number[]; look: number[]; puff: number[]; index: number[] },
    private readonly frame: THREE.Matrix4,
    private readonly finish: Finish,
  ) {}

  static empty(): Pile {
    return new Pile({ position: [], color: [], look: [], puff: [], index: [] }, new THREE.Matrix4(), {});
  }

  at(where: V3, turn: V3 = [0, 0, 0], scale: number | V3 = 1): Pile {
    return new Pile(this.heap, this.frame.clone().multiply(place(where, turn, scale)), this.finish);
  }
  as(finish: Finish): Pile {
    return new Pile(this.heap, this.frame, { ...this.finish, ...finish });
  }

  /** Adds raw triangles. `centre` is the point a puff grows from. */
  raw(points: V3[], index: number[], color: Paint | string[], frame = this.frame, centre: V3 = [0, 0, 0]): this {
    const { position, color: colors, look, puff, index: order } = this.heap;
    const first = position.length / 3;
    const { glow = 0, phase = 0, metal = 0, sway = 0, puff: rise = 0 } = this.finish;
    const from = new THREE.Vector3(...centre).applyMatrix4(frame);
    points.forEach((point, i) => {
      const p = new THREE.Vector3(...point).applyMatrix4(frame);
      position.push(p.x, p.y, p.z);
      const c = new THREE.Color(Array.isArray(color) ? color[i] : typeof color === 'string' ? color : color(...point));
      colors.push(c.r, c.g, c.b);
      look.push(glow, phase, metal, sway);
      puff.push(from.x, from.y, from.z, rise);
    });
    for (const i of index) order.push(first + i);
    return this;
  }

  add(shape: THREE.BufferGeometry, color: Paint, where: V3 = [0, 0, 0], turn: V3 = [0, 0, 0], scale: number | V3 = 1): this {
    const flat = shape.getAttribute('position');
    const points = Array.from({ length: flat.count }, (_, i) => [flat.getX(i), flat.getY(i), flat.getZ(i)] as V3);
    const index = shape.index ? Array.from(shape.index.array) : points.map((_, i) => i);
    return this.raw(points, index, color, this.frame.clone().multiply(place(where, turn, scale)));
  }

  /** Upright boxes, tubes and cones have no underside, because nobody can ever see it. */
  box(size: V3, color: Paint, where: V3, turn?: V3): this {
    const shape = new THREE.BoxGeometry(...size);
    return this.add(turn ? shape : without(shape, 3), color, where, turn);
  }
  tube(top: number, bottom: number, height: number, color: Paint, where: V3, turn?: V3, sides = 8, open = false): this {
    const shape = new THREE.CylinderGeometry(top, bottom, height, sides, 1, open);
    return this.add(turn || open ? shape : without(shape, 2), color, where, turn);
  }
  cone(radius: number, height: number, color: Paint, where: V3, turn?: V3, sides = 5): this {
    const shape = new THREE.ConeGeometry(radius, height, sides);
    return this.add(turn ? shape : without(shape, 1), color, where, turn);
  }
  ball(radius: number, color: Paint, where: V3, detail = 0, scale: number | V3 = 1): this {
    return this.add(new THREE.IcosahedronGeometry(radius, detail), color, where, [0, 0, 0], scale);
  }
  /** A small glowing bulb, eight triangles. */
  bulb(where: V3, color = LIT, phase = 0.01, radius = 0.032): this {
    this.as({ glow: 1, phase }).add(new THREE.OctahedronGeometry(radius), color, where);
    return this;
  }
  ring(radius: number, thick: number, color: Paint, where: V3, turn?: V3, sides = 12): this {
    return this.add(new THREE.TorusGeometry(radius, thick, 4, sides), color, where, turn);
  }
  lathe(profile: [number, number][], color: Paint, where: V3 = [0, 0, 0], sides = 10): this {
    return this.add(new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), sides), color, where);
  }
  /** A flat cut-out facing +Z. Cheap, so good for windows and painted signs. */
  sheet(outline: [number, number][], color: Paint, where: V3 = [0, 0, 0], turn?: V3): this {
    return this.add(new THREE.ShapeGeometry(new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)))), color, where, turn);
  }
  /** A cut-out with thickness, centred on its own z. */
  cut(outline: [number, number][], depth: number, color: Paint, where: V3 = [0, 0, 0], turn?: V3): this {
    const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
    const solid = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
    solid.translate(0, 0, -depth / 2);
    return this.add(solid, color, where, turn);
  }
  quad(a: V3, b: V3, c: V3, d: V3, color: Paint | string[]): this {
    return this.raw([a, b, c, d], [0, 1, 2, 0, 2, 3], color);
  }
  tri(a: V3, b: V3, c: V3, color: string): this {
    return this.raw([a, b, c], [0, 1, 2], color);
  }

  get triangles(): number {
    return this.heap.index.length / 3;
  }
  geometry(): THREE.BufferGeometry {
    const made = new THREE.BufferGeometry();
    const { position, color, look, puff, index } = this.heap;
    made.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    made.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
    made.setAttribute('look', new THREE.Float32BufferAttribute(look, 4));
    made.setAttribute('puff', new THREE.Float32BufferAttribute(puff, 4));
    made.setIndex(index);
    // Shading is flat and needs no normals, but shadows read them.
    made.computeVertexNormals();
    return made;
  }
}

/** Drops one of a shape's sides. */
function without(shape: THREE.BufferGeometry, side: number): THREE.BufferGeometry {
  const { start, count } = shape.groups[side];
  shape.setIndex(Array.from(shape.index!.array).filter((_, i) => i < start || i >= start + count));
  return shape;
}

function place(where: V3, turn: V3, scale: number | V3): THREE.Matrix4 {
  const size = typeof scale === 'number' ? new THREE.Vector3(scale, scale, scale) : new THREE.Vector3(...scale);
  return new THREE.Matrix4().compose(new THREE.Vector3(...where), new THREE.Quaternion().setFromEuler(new THREE.Euler(...turn)), size);
}

/** What a building draws into: one still heap, and up to two parts that move. */
export interface Site {
  still: Pile;
  mover(at?: V3): { pile: Pile; part: THREE.Group };
}
export type Builder = (site: Site) => Animate;

export function construct(build: Builder, size: V3): { root: THREE.Group; update: Animate; dispose(): void } {
  const root = new THREE.Group();
  // The board is free to scale `root`, so the model's own size lives one step inside.
  const inner = new THREE.Group();
  inner.scale.set(...size);
  root.add(inner);
  const paint = sharedMaterial();
  users += 1;
  const heaps: { pile: Pile; parent: THREE.Object3D }[] = [];
  const still = Pile.empty();
  heaps.push({ pile: still, parent: inner });
  const animate = build({
    still,
    mover(at = [0, 0, 0]) {
      const part = new THREE.Group();
      part.position.set(...at);
      inner.add(part);
      const pile = Pile.empty();
      heaps.push({ pile, parent: part });
      return { pile, part };
    },
  });
  const meshes = heaps.map(({ pile, parent }) => {
    const mesh = new THREE.Mesh(pile.geometry(), paint);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  });
  const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm) clock.value = 1.3;
  animate(1.3, 0);
  let gone = false;
  return {
    root,
    update(t, dt) {
      if (calm) return;
      clock.value = t;
      animate(t, dt);
    },
    dispose() {
      if (gone) return;
      gone = true;
      meshes.forEach((mesh) => mesh.geometry.dispose());
      root.removeFromParent();
      users -= 1;
      if (users > 0) return;
      material?.dispose();
      material = null;
    },
  };
}

// ---------------------------------------------------------------- shared props

/** The painted plate every building stands on, so it reads as one toy on any ground. */
export function base(p: Pile, top: string, rim: string, dots: string): void {
  p.tube(1.04, 1.08, 0.07, rim, [0, 0.035, 0], undefined, 16);
  p.add(new THREE.CircleGeometry(0.93, 16), top, [0, 0.085, 0], [-Math.PI / 2, 0, 0]);
  for (let i = 0; i < 16; i += 1) {
    const a = ((i + 0.5) / 16) * Math.PI * 2;
    p.at([Math.sin(a) * 0.985, 0.073, Math.cos(a) * 0.985], [0, a, 0]).quad([-0.05, 0, 0], [0, 0, 0.035], [0.05, 0, 0], [0, 0, -0.035], dots);
  }
}

/** Points of an arched opening standing on y = 0. */
export function arch(width: number, height: number, tip = 0.35): [number, number][] {
  const w = width / 2;
  const spring = height - width * (0.5 + tip * 0.5);
  return [[-w, 0], [w, 0], [w, spring], [w * 0.72, spring + (height - spring) * 0.6], [0, height], [-w * 0.72, spring + (height - spring) * 0.6], [-w, spring]];
}
export const plate = (width: number, height: number): [number, number][] => [[-width / 2, 0], [width / 2, 0], [width / 2, height], [-width / 2, height]];

/** An arched window: coloured frame, warm light inside, a sill. Faces +Z. */
export function archWindow(p: Pile, where: V3, width: number, height: number, frame: string, light = LIT, turn = 0): void {
  const q = p.at(where, [0, turn, 0]);
  q.sheet(arch(width, height), frame, [0, 0, 0.008]);
  q.as({ glow: 0.75 }).sheet(arch(width * 0.68, height * 0.8), light, [0, height * 0.07, 0.016]);
  q.box([width * 1.15, height * 0.09, 0.05], frame, [0, 0, 0.02]);
}

/** A plain square window with a crossbar. */
export function pane(p: Pile, where: V3, width: number, height: number, frame: string, light = LIT, turn = 0): void {
  const q = p.at(where, [0, turn, 0]);
  q.sheet(plate(width, height), frame, [0, 0, 0.008]);
  const lit = q.as({ glow: 0.75 });
  for (const side of [-1, 1]) lit.sheet(plate(width * 0.36, height * 0.74), light, [side * width * 0.21, height * 0.13, 0.016]);
  q.box([width * 1.15, height * 0.1, 0.05], frame, [0, 0, 0.02]);
}

export function flower(p: Pile, where: V3, radius: number, petals: string, heart: string, turn: V3 = [0, 0, 0]): void {
  const q = p.at(where, turn);
  q.add(new THREE.CircleGeometry(radius, 6), petals);
  q.add(new THREE.CircleGeometry(radius * 0.45, 5), heart, [0, 0, 0.008]);
}

export function wheel(p: Pile, where: V3, radius: number, rim: string, hub: string, sides = 10): void {
  p.tube(radius, radius, 0.06, rim, where, [Math.PI / 2, 0, 0], sides);
  const face = where[2] + Math.sign(where[2] || 1) * 0.034;
  const flip: V3 = [0, where[2] < 0 ? Math.PI : 0, 0];
  p.add(new THREE.CircleGeometry(radius * 0.74, 8), hub, [where[0], where[1], face], flip);
  p.add(new THREE.CircleGeometry(radius * 0.26, 6), rim, [where[0], where[1], face + Math.sign(face) * 0.006], flip);
}

/** Striped umbrella with a scalloped edge. Its handle is not included. */
export function umbrella(p: Pile, where: V3, radius: number, height: number, colors: string[], sides = 10, turn?: V3): void {
  const q = p.at(where, turn);
  for (let i = 0; i < sides; i += 1) {
    const a = (i / sides) * Math.PI * 2;
    const b = ((i + 1) / sides) * Math.PI * 2;
    const m = (a + b) / 2;
    const color = colors[i % colors.length];
    const at = (angle: number, r: number, y: number): V3 => [Math.sin(angle) * r, y, Math.cos(angle) * r];
    q.tri([0, height, 0], at(a, radius * 0.55, height * 0.66), at(b, radius * 0.55, height * 0.66), color);
    q.quad(at(a, radius * 0.55, height * 0.66), at(a, radius, 0), at(b, radius, 0), at(b, radius * 0.55, height * 0.66), color);
    q.tri(at(a, radius, 0), at(m, radius * 1.02, -radius * 0.16), at(b, radius, 0), colors[(i + 1) % colors.length]);
  }
  q.ball(radius * 0.08, colors[1 % colors.length], [0, height, 0]);
}

/** Striped cloth sloping down towards +Z from `where`. */
export function awning(p: Pile, where: V3, width: number, depth: number, drop: number, colors: string[], stripes = 7, turn = 0): void {
  const q = p.at(where, [0, turn, 0]);
  const step = width / stripes;
  for (let i = 0; i < stripes; i += 1) {
    const x = -width / 2 + i * step;
    const color = colors[i % colors.length];
    q.quad([x, 0, 0], [x, -drop, depth], [x + step, -drop, depth], [x + step, 0, 0], color);
    q.tri([x, -drop, depth], [x + step / 2, -drop - step * 0.6, depth], [x + step, -drop, depth], color);
  }
}

/** A sagging string from a to b with flags or bulbs. */
export function string(p: Pile, a: V3, b: V3, count: number, colors: string[], kind: 'flags' | 'bulbs', sag = 0.1): void {
  const at = (u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - Math.sin(u * Math.PI) * sag, a[2] + (b[2] - a[2]) * u];
  const length = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1;
  const [dx, dz] = [((b[0] - a[0]) / length) * 0.055, ((b[2] - a[2]) / length) * 0.055];
  for (let i = 0; i < count; i += 1) {
    const [x, y, z] = at((i + 0.5) / count);
    const color = colors[i % colors.length];
    if (kind === 'bulbs') p.bulb([x, y, z], color, (i % 6) / 6 + 0.02);
    else p.as({ sway: 0.02 }).tri([x - dx, y, z - dz], [x + dx, y, z + dz], [x, y - 0.13, z], color);
  }
  const line = at(0.5);
  p.tri(a, [line[0], line[1] + 0.012, line[2]], line, INK).tri(b, [line[0], line[1] + 0.012, line[2]], line, INK);
}

export interface Who {
  shirt: string;
  hat?: string;
  /** 'pagri' is a turban, 'topi' a flat cap, 'dupatta' a scarf. */
  wears?: 'pagri' | 'topi' | 'dupatta';
  scale?: number;
  turn?: number;
  arms?: boolean;
}
/** A small round person, about half a unit tall. The moustache is not optional for men in turbans. */
export function person(p: Pile, where: V3, { shirt, hat = VERMILION, wears = 'topi', scale = 1, turn = 0, arms = true }: Who): void {
  const q = p.at(where, [0, turn, 0], scale);
  q.tube(0.07, 0.14, 0.3, shirt, [0, 0.15, 0], undefined, 6);
  q.ball(0.095, SKIN, [0, 0.38, 0]);
  if (arms) for (const x of [-0.12, 0.12]) q.box([0.05, 0.05, 0.19], shirt, [x, 0.23, 0.07], [0.35, 0, 0]);
  if (wears === 'pagri') {
    q.tube(0.1, 0.11, 0.08, hat, [0, 0.46, 0], undefined, 6);
    q.sheet([[0, 0], [0.07, 0.13], [-0.03, 0.12]], hat, [0, 0.49, 0]);
    q.box([0.12, 0.03, 0.03], INK, [0, 0.35, 0.09]);
  } else if (wears === 'topi') q.tube(0.08, 0.09, 0.05, hat, [0, 0.455, 0], undefined, 6);
  else q.cone(0.13, 0.3, hat, [0, 0.36, -0.03], [-0.12, 0, 0], 6);
}

/** A little open roof room with a sloping tiled roof. Never a dome: these are homes, not shrines. */
export function chhatri(p: Pile, where: V3, size: number, posts: string, roof: string, tip = MARIGOLD): void {
  const q = p.at(where, [0, 0, 0], size);
  q.box([1, 0.12, 1], posts, [0, 0.06, 0]);
  for (const x of [-0.36, 0.36]) for (const z of [-0.36, 0.36]) q.tube(0.07, 0.07, 0.6, posts, [x, 0.4, z], undefined, 4, true);
  q.box([1.16, 0.08, 1.16], tip, [0, 0.72, 0]);
  // The bowed ridge of an old Punjab bungalow roof.
  const bow: [number, number][] = [[-0.6, 0.72], [0.6, 0.72], [0.34, 1.02], [0, 1.14], [-0.34, 1.02]];
  q.cut(bow, 1.0, roof);
  q.box([0.1, 0.14, 0.1], tip, [0, 1.2, 0]);
}

export function palm(p: Pile, where: V3, height: number, lean = 0.1): void {
  const q = p.at(where);
  q.tube(0.03, 0.05, height, WOOD, [lean / 2, height / 2, 0], [0, 0, -lean / height], 5, true);
  const top = q.as({ sway: 0.025 });
  for (let i = 0; i < 7; i += 1) {
    const a = (i / 7) * Math.PI * 2;
    const [s, c] = [Math.sin(a), Math.cos(a)];
    top.tri([lean, height + 0.04, 0], [lean + s * 0.17 - c * 0.06, height + 0.08, c * 0.17 + s * 0.06], [lean + s * 0.34, height - 0.08, c * 0.34], PARROT);
    top.tri([lean, height + 0.04, 0], [lean + s * 0.34, height - 0.08, c * 0.34], [lean + s * 0.17 + c * 0.06, height + 0.02, c * 0.17 - s * 0.06], LEAF);
  }
}

export function bush(p: Pile, where: V3, radius: number, color = PARROT, blooms?: string): void {
  p.as({ sway: 0.01 }).ball(radius, color, where, 0, [1.15, 0.9, 1.15]);
  if (blooms) for (let i = 0; i < 4; i += 1) p.add(new THREE.OctahedronGeometry(radius * 0.22), blooms, [where[0] + Math.sin(i * 1.7) * radius, where[1] + radius * 0.5, where[2] + Math.cos(i * 1.7) * radius]);
}

export function steam(p: Pile, where: V3, size: number, rise: number, color = WHITE, count = 3): void {
  for (let i = 0; i < count; i += 1) p.as({ puff: rise, phase: (i + 0.3) / count, glow: 0.25 }).ball(size, color, [where[0], where[1], where[2]]);
}
/** Licking flames, brighter in the middle. */
export function fire(p: Pile, where: V3, size: number, count = 4): void {
  for (let i = 0; i < count; i += 1) {
    const color = ['#ff5a1f', '#ffb51f', '#ff7a1f', '#ffe07a'][i % 4];
    p.as({ puff: size * 1.6, phase: (i + 0.4) / count, glow: 0.95 }).cone(size * 0.55, size * 1.7, color, [where[0] + Math.sin(i * 2.4) * size * 0.45, where[1] + size * 0.5, where[2] + Math.cos(i * 2.4) * size * 0.45], undefined, 4);
  }
}
