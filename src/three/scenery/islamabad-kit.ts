import * as THREE from 'three';

/**
 * Builds a whole scene as very few meshes. Every shape is baked, painted, into one mesh,
 * and everything that moves hangs on joints of one second mesh. So a crowd costs one draw call.
 */
export type V3 = [number, number, number];
/** One colour, or one for the top that runs into another at the bottom. */
export type Paint = string | [top: string, bottom: string];
export interface Extra {
  /** 1 shines steadily, 2 twinkles. */
  glow?: number;
  /** How far the wind moves it. Below 0 flutters fast, like cloth. */
  sway?: number;
}

export const INK = '#14110f';
export const CREAM = '#fff3da';
export const WHITE = '#ffffff';
export const MARIGOLD = '#f7a81b';
export const VERMILION = '#e4382b';
export const PARROT = '#1fa35a';
export const COBALT = '#2a5bd7';
export const RANI = '#e5408b';
export const TEAL = '#17a3b8';
export const WOOD = '#b8733f';
export const DARKWOOD = '#6a3a1e';
export const STEEL = '#c3ccd4';
export const BULB = '#ffd866';

export const TAU = Math.PI * 2;
export const calm = (): boolean => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const smooth = (from: number, to: number, value: number): number => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};
export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
/** Repeatable random numbers, so a board looks the same every time. */
export function chance(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let n = Math.imul(state ^ (state >>> 15), 1 | state);
    n = (n + Math.imul(n ^ (n >>> 7), 61 | n)) ^ n;
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
  };
}

/** Shared by every living material. Whoever updates last sets the time. */
export const clock = { value: 0 };

function living<T extends THREE.Material>(material: T): T {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uClock = clock;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 fx;\nuniform float uClock;\nvarying float vGlow;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        float gust = fx.y < 0. ? sin(uClock * 5. - position.x * 2.6 - position.y * 1.7 - position.z * 2.2) : sin(uClock * 1.3 + position.x * .35 + position.z * .5);
        transformed.x += gust * abs(fx.y);
        transformed.z += gust * abs(fx.y) * .6;
        vGlow = fx.x > 1. ? (fx.x - 1.) * (.72 + .28 * sin(uClock * 2.2 + position.x * 5. + position.z * 7. + position.y * 3.)) : fx.x;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vGlow;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb * vGlow;');
  };
  return material;
}
const FINE = living(new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.68 }));
const PLAIN = living(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));

class Bin {
  at: number[] = [];
  normal: number[] = [];
  color: number[] = [];
  fx: number[] = [];
  joint: number[] = [];
  index: number[] = [];

  geometry(jointed: boolean): THREE.BufferGeometry {
    const made = new THREE.BufferGeometry();
    made.setAttribute('position', new THREE.Float32BufferAttribute(this.at, 3));
    made.setAttribute('normal', new THREE.Float32BufferAttribute(this.normal, 3));
    made.setAttribute('color', new THREE.Float32BufferAttribute(this.color, 3));
    made.setAttribute('fx', new THREE.Float32BufferAttribute(this.fx, 2));
    if (jointed) {
      made.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(this.joint.flatMap((joint) => [joint, 0, 0, 0]), 4));
      made.setAttribute('skinWeight', new THREE.Uint8BufferAttribute(this.joint.flatMap(() => [255, 0, 0, 0]), 4, true));
    }
    made.setIndex(this.index);
    return made;
  }
}

const place = new THREE.Matrix4();
const bend = new THREE.Matrix3();
const spin = new THREE.Euler();
const point = new THREE.Vector3();
const tone = new THREE.Color();
const tone2 = new THREE.Color();
function matrix(at: V3, turn: V3, size: number | V3, into = new THREE.Matrix4()): THREE.Matrix4 {
  const scale = typeof size === 'number' ? ([size, size, size] as V3) : size;
  return into.compose(new THREE.Vector3(...at), new THREE.Quaternion().setFromEuler(spin.set(...turn)), new THREE.Vector3(...scale));
}

export class Kit {
  readonly root = new THREE.Group();
  private still = new Bin();
  private moving = new Bin();
  private joints: THREE.Bone[] = [];
  private here = new THREE.Matrix4();
  private parent: THREE.Object3D = this.root;
  private index = -1;
  private spare: { dispose(): void }[] = [];

  /** @param whole puts even the parts that never move into the one jointed mesh, to save a draw call on small models. */
  constructor(readonly low = false, whole = false) {
    if (whole) this.enter(new THREE.Bone(), this.root);
  }

  private enter(bone: THREE.Bone, parent: THREE.Object3D): void {
    parent.add(bone);
    this.parent = bone;
    this.index = this.joints.push(bone) - 1;
    this.here = new THREE.Matrix4();
  }

  /** Everything drawn inside is moved, turned and sized together. */
  at(at: V3, turn: number | V3, draw: () => void, size: number | V3 = 1): void {
    const before = this.here;
    this.here = before.clone().multiply(matrix(at, typeof turn === 'number' ? [0, turn, 0] : turn, size));
    draw();
    this.here = before;
  }

  /** A part that can move by itself. Turn and move the returned object in `update`. */
  joint(at: V3, draw: (joint: THREE.Bone) => void): THREE.Bone {
    const before = { parent: this.parent, index: this.index, here: this.here };
    const mount = new THREE.Object3D();
    mount.matrix.copy(this.here);
    mount.matrixAutoUpdate = false;
    mount.matrixWorldNeedsUpdate = true;
    this.parent.add(mount);
    const bone = new THREE.Bone();
    bone.position.set(...at);
    this.enter(bone, mount);
    draw(bone);
    Object.assign(this, before);
    return bone;
  }

  /** Draws it again upside down below y = 0, to be seen through water. */
  reflect(draw: () => void): void {
    draw();
    if (!this.low) this.at([0, 0, 0], 0, draw, [1, -1, 1]);
  }

  add(shape: THREE.BufferGeometry, paint: Paint, at: V3 = [0, 0, 0], turn: V3 = [0, 0, 0], size: number | V3 = 1, extra: Extra = {}): void {
    const bin = this.index < 0 ? this.still : this.moving;
    matrix(at, turn, size, place).premultiply(this.here);
    bend.getNormalMatrix(place);
    const { position, normal, color, fx } = shape.attributes;
    const start = bin.at.length / 3;
    tone.set(typeof paint === 'string' ? paint : paint[0]);
    let low = 0;
    let tall = 0;
    if (typeof paint !== 'string') {
      tone2.set(paint[1]);
      shape.computeBoundingBox();
      low = shape.boundingBox!.min.y;
      tall = shape.boundingBox!.max.y - low || 1;
    }
    for (let i = 0; i < position.count; i += 1) {
      point.fromBufferAttribute(position, i);
      const t = tall ? 1 - (point.y - low) / tall : 0;
      point.applyMatrix4(place);
      bin.at.push(point.x, point.y, point.z);
      point.fromBufferAttribute(normal, i).applyMatrix3(bend).normalize();
      bin.normal.push(point.x, point.y, point.z);
      if (color) bin.color.push(color.getX(i), color.getY(i), color.getZ(i));
      else if (tall) bin.color.push(mix(tone.r, tone2.r, t), mix(tone.g, tone2.g, t), mix(tone.b, tone2.b, t));
      else bin.color.push(tone.r, tone.g, tone.b);
      if (fx) bin.fx.push(fx.getX(i), fx.getY(i));
      else bin.fx.push(extra.glow ?? 0, extra.sway ?? 0);
      bin.joint.push(Math.max(0, this.index));
    }
    const flip = place.determinant() < 0;
    const count = shape.index ? shape.index.count : position.count;
    for (let i = 0; i < count; i += 3) {
      const [a, b, c] = [0, 1, 2].map((k) => start + (shape.index ? shape.index.getX(i + k) : i + k));
      bin.index.push(a, flip ? c : b, flip ? b : c);
    }
    shape.dispose();
  }

  box(size: V3, paint: Paint, at: V3, turn?: V3, extra?: Extra): void {
    const shape = new THREE.BoxGeometry(...size);
    // Nobody sees the underside of things that stand still, so it is left out.
    if (this.index < 0 && !turn?.[0] && !turn?.[2]) {
      const faces = Array.from(shape.index!.array);
      faces.splice(18, 6);
      shape.setIndex(faces);
    }
    this.add(shape, paint, at, turn, 1, extra);
  }
  /** `open` leaves out the flat ends when nobody can see them. */
  tube(top: number, bottom: number, height: number, paint: Paint, at: V3, turn?: V3, sides = 8, extra?: Extra, open = false): void {
    this.add(new THREE.CylinderGeometry(top, bottom, height, sides, 1, open), paint, at, turn, 1, extra);
  }
  cone(radius: number, height: number, paint: Paint, at: V3, turn?: V3, sides = 6, extra?: Extra): void {
    this.add(new THREE.ConeGeometry(radius, height, sides, 1, false), paint, at, turn, 1, extra);
  }
  /** Rough little stone at detail 0, a proper ball at 1 and 2. */
  ball(radius: number, paint: Paint, at: V3, size: number | V3 = 1, detail = 1, turn?: V3, extra?: Extra): void {
    this.add(new THREE.IcosahedronGeometry(radius, this.low ? Math.max(0, detail - 1) : detail), paint, at, turn, size, extra);
  }
  ring(radius: number, thick: number, paint: Paint, at: V3, turn?: V3, sides = 16, arc = TAU, extra?: Extra): void {
    this.add(new THREE.TorusGeometry(radius, thick, 5, sides, arc), paint, at, turn, 1, extra);
  }
  /** Flat round patch lying on the ground. */
  disc(radius: number, paint: Paint, at: V3, sides = 16, size: number | V3 = 1): void {
    this.add(new THREE.CircleGeometry(radius, sides).rotateX(-Math.PI / 2), paint, at, undefined, size);
  }
  cut(outline: [number, number][], depth: number, paint: Paint, at: V3 = [0, 0, 0], turn?: V3, extra?: Extra): void {
    const solid = new THREE.ExtrudeGeometry(new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y))), { depth, bevelEnabled: false });
    this.add(solid.translate(0, 0, -depth / 2), paint, at, turn, 1, extra);
  }
  lathe(profile: [number, number][], paint: Paint, at: V3 = [0, 0, 0], sides = 14, turn?: V3, size: number | V3 = 1): void {
    this.add(new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), this.low ? Math.ceil(sides * 0.6) : sides), paint, at, turn, size);
  }
  /** Cloth fixed along its left edge, seen from both sides. */
  flag(wide: number, high: number, paint: Paint, at: V3, turn?: V3, flutter = 0.12): void {
    const sheet = new THREE.PlaneGeometry(wide, high, 5, 1).translate(wide / 2, 0, 0);
    const { position } = sheet.attributes;
    sheet.setAttribute('fx', new THREE.Float32BufferAttribute(Array.from({ length: position.count }, (_, i) => [0, (-flutter * position.getX(i)) / wide]).flat(), 2));
    this.add(sheet.clone(), paint, at, turn);
    this.add(sheet, paint, at, turn, [1, 1, -1]);
  }
  /** A sagging string from one point to another, with something hung along it. */
  string(from: V3, to: V3, sag: number, count: number, hang: (at: V3, index: number) => void, cord = DARKWOOD): void {
    const spot = (t: number): V3 => [mix(from[0], to[0], t), mix(from[1], to[1], t) - Math.sin(t * Math.PI) * sag, mix(from[2], to[2], t)];
    const steps = this.low ? 3 : 6;
    for (let i = 0; i < steps; i += 1) this.rod(spot(i / steps), spot((i + 1) / steps), 0.018, cord);
    for (let i = 0; i < count; i += 1) hang(spot((i + 0.5) / count), i);
  }
  rod(from: V3, to: V3, thick: number, paint: Paint, sides = 3): void {
    const [a, b] = [new THREE.Vector3(...from), new THREE.Vector3(...to)];
    const way = b.clone().sub(a);
    const angle = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), way.clone().normalize()));
    this.tube(thick, thick, way.length(), paint, a.add(b).multiplyScalar(0.5).toArray(), [angle.x, angle.y, angle.z], sides, undefined, true);
  }

  /** Anything else that must be freed together with this kit. */
  own<T extends { dispose(): void }>(item: T): T {
    this.spare.push(item);
    return item;
  }

  /** Call once, after all drawing. */
  build(): THREE.Group {
    const material = this.low ? PLAIN : FINE;
    const finish = (mesh: THREE.Mesh) => {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      // Taps go to the simple hit shapes instead, which is easier for fingers and for the computer.
      mesh.raycast = () => {};
      this.own(mesh.geometry);
      this.root.add(mesh);
    };
    if (this.still.index.length) finish(new THREE.Mesh(this.still.geometry(false), material));
    if (this.moving.index.length) {
      const mesh = new THREE.SkinnedMesh(this.moving.geometry(true), material);
      const skeleton = new THREE.Skeleton(this.joints, this.joints.map(() => new THREE.Matrix4()));
      mesh.bind(skeleton, new THREE.Matrix4());
      this.own(skeleton);
      finish(mesh);
    }
    this.still = new Bin();
    this.moving = new Bin();
    return this.root;
  }

  /** An unseen block that catches taps. */
  hit(size: V3, at: V3): void {
    const block = new THREE.Mesh(this.own(new THREE.BoxGeometry(...size)), PLAIN);
    block.position.set(...at);
    block.visible = false;
    this.root.add(block);
  }

  dispose(): void {
    for (const item of this.spare) item.dispose();
    this.spare = [];
    this.root.removeFromParent();
  }
}

export interface SignSpec {
  text: string;
  /** Size of the board in units. */
  size: [number, number];
  at: V3;
  turn?: V3;
  board: string;
  ink: string;
  shade?: string;
  /** Border colour. */
  trim?: string;
}
/** Painted name boards. All of them share one picture, so any number costs one draw call. */
export function signs(kit: Kit, specs: SignSpec[], glow = 0.35): THREE.Mesh {
  const [wide, high] = [512, 128];
  const canvas = document.createElement('canvas');
  canvas.width = wide;
  canvas.height = high * specs.length;
  const pen = canvas.getContext('2d')!;
  const texture = kit.own(new THREE.CanvasTexture(canvas));
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const draw = () => {
    specs.forEach(({ text, size, board, ink, shade = INK, trim = MARIGOLD }, row) => {
      // Letters are drawn as if on the real board, then squeezed to fit the strip.
      const real = (high * size[0]) / size[1];
      pen.save();
      pen.translate(0, row * high);
      pen.scale(wide / real, 1);
      pen.fillStyle = trim;
      pen.fillRect(0, 0, real, high);
      pen.fillStyle = board;
      pen.fillRect(9, 9, real - 18, high - 18);
      pen.font = '400 84px "Bowlby One", "Arial Black", sans-serif';
      pen.textAlign = 'center';
      pen.textBaseline = 'middle';
      const fit = Math.min(1, (real - 44) / pen.measureText(text).width);
      pen.translate(real / 2, high / 2 + 4);
      pen.scale(fit, Math.min(1, fit * 1.25));
      pen.lineJoin = 'round';
      pen.lineWidth = 14;
      pen.strokeStyle = shade;
      pen.fillStyle = shade;
      pen.strokeText(text, 0, 0);
      pen.fillText(text, 5, 7);
      pen.fillStyle = ink;
      pen.fillText(text, 0, 0);
      pen.restore();
    });
    texture.needsUpdate = true;
  };
  draw();
  document.fonts?.load('400 84px "Bowlby One"').then(draw, () => {});
  const at: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  specs.forEach(({ size, at: where, turn = [0, 0, 0] }, row) => {
    const start = at.length / 3;
    matrix(where, turn, 1, place);
    for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      point.set((x * size[0]) / 2, (y * size[1]) / 2, 0).applyMatrix4(place);
      at.push(point.x, point.y, point.z);
      uv.push((x + 1) / 2, 1 - (row + (1 - y) / 2) / specs.length);
    }
    index.push(start, start + 1, start + 2, start, start + 2, start + 3);
  });
  const shape = kit.own(new THREE.BufferGeometry());
  shape.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  shape.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  shape.setIndex(index);
  shape.computeVertexNormals();
  const paint = kit.own(new THREE.MeshLambertMaterial({ map: texture, emissiveMap: texture, emissive: WHITE, emissiveIntensity: glow }));
  const mesh = new THREE.Mesh(shape, paint);
  mesh.raycast = () => {};
  return mesh;
}
