import * as THREE from 'three';
import { isPlaceTile, CITY_TILES, type Road } from '../../content/road';
import type { Look, Scenery } from '../contract';

/**
 * Toolbox for the Lahore and Faisalabad boards.
 * Every solid goes into a few big meshes with colours in the vertices, and small movements run in the vertex shader,
 * so a crowded board still costs about twenty draw calls.
 */
export type V3 = [number, number, number];
export type XZ = [x: number, z: number];
export const TABLE: { wide: number; deep: number } = { wide: 50, deep: 32 };
/** The overview camera. Used to keep tall things from hiding the road. */
const EYE = { y: 34, z: 30 };

export const INK = '#1b1420';
export const CREAM = '#fff3da';
export const MARIGOLD = '#f7a81b';
export const VERMILION = '#e4382b';
export const PARROT = '#1fa35a';
export const COBALT = '#2a5bd7';
export const RANI = '#e5408b';
export const TEAL = '#12a5a0';
export const SKY = '#4cc4f0';
export const LEMON = '#ffdf4d';
export const VIOLET = '#8b4fd8';
export const WOOD = '#c0703a';
export const STEEL = '#c3ccd4';
export const BRIGHTS: string[] = [VERMILION, MARIGOLD, PARROT, COBALT, RANI, TEAL, LEMON, VIOLET];
const SKIN = ['#c98a5b', '#b87848', '#d9a070', '#a86a40'];

export type Rand = () => number;
/** The same board always looks the same. */
export function dice(seed: number): Rand {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const pick = <T,>(rand: Rand, list: readonly T[]): T => list[Math.floor(rand() * list.length) % list.length];
export const mix = (a: string, b: string, t: number): string => `#${new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString()}`;

const inks = new Map<string, THREE.Color>();
const ink = (color: string): THREE.Color => {
  let made = inks.get(color);
  if (!made) inks.set(color, (made = new THREE.Color(color)));
  return made;
};

/** How a part moves. Without `mode` it swings, spins and slides for ever. */
export interface Motion {
  pivot?: V3;
  axis?: V3;
  /** Radians per second. */
  spin?: number;
  /** Radians to each side. With a mode: total turn in one trip. */
  swing?: number;
  speed?: number;
  phase?: number;
  slide?: V3;
  /** Height of the hops. */
  lift?: number;
  /** 'ride' travels along `slide` once per 1 / speed seconds and starts again. 'puff' does the same but grows and shrinks. */
  mode?: 'ride' | 'puff';
}
const STILL = [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

/** Collects coloured solids into one mesh. Boxes, tubes and cones STAND on the point they are given. */
export class Clay {
  private p: number[] = [];
  private c: number[] = [];
  private i: number[] = [];
  private f: number[] = [];
  private m = new THREE.Matrix4();
  private flow = STILL;
  /** Parts just above this height are drawn a little darker, as if in contact shadow. */
  foot: number | null = 0;
  /** Rounds things off with fewer sides, for phones and weak TVs. */
  plain = false;

  constructor(readonly live = false) {}

  get triangles(): number {
    return this.i.length / 3;
  }

  at(spot: V3, turn: number | V3, size: number | V3, draw: () => void): void {
    const before = this.m.clone();
    const [rx, ry, rz] = typeof turn === 'number' ? [0, turn, 0] : turn;
    const scale = typeof size === 'number' ? new THREE.Vector3(size, size, size) : new THREE.Vector3(...size);
    this.m.multiply(new THREE.Matrix4().compose(new THREE.Vector3(...spot), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), scale));
    draw();
    this.m.copy(before);
  }

  /** Everything made inside `draw` moves this way. Points and directions are in the current frame. */
  moving(motion: Motion, draw: () => void): void {
    const before = this.flow;
    const pivot = new THREE.Vector3(...(motion.pivot ?? [0, 0, 0])).applyMatrix4(this.m);
    const turnOnly = new THREE.Matrix3().setFromMatrix4(this.m);
    const axis = new THREE.Vector3(...(motion.axis ?? [0, 1, 0])).applyMatrix3(turnOnly).normalize();
    const slide = new THREE.Vector3(...(motion.slide ?? [0, 0, 0])).applyMatrix3(turnOnly);
    const mode = motion.mode === 'ride' ? 1 : motion.mode === 'puff' ? 2 : 0;
    this.flow = [...pivot, ...axis, motion.spin ?? 0, motion.swing ?? 0, motion.speed ?? 1, motion.phase ?? 0, ...slide, motion.lift ?? 0, mode];
    draw();
    this.flow = before;
  }

  /** @param sway 0 to 1, how much of the current `slide` reaches this point, and how late it arrives */
  private point(x: number, y: number, z: number, color: THREE.Color, sway?: [number, number]): number {
    const e = this.m.elements;
    const wy = e[1] * x + e[5] * y + e[9] * z + e[13];
    this.p.push(e[0] * x + e[4] * y + e[8] * z + e[12], wy, e[2] * x + e[6] * y + e[10] * z + e[14]);
    const shade = this.foot === null ? 1 : 0.7 + 0.3 * Math.min(1, Math.max(0, (wy - this.foot) / 1.1));
    this.c.push(color.r * shade, color.g * shade, color.b * shade);
    if (this.live) {
      const f = this.flow;
      if (sway) this.f.push(...f.slice(0, 9), f[9] - sway[1], f[10] * sway[0], f[11] * sway[0], f[12] * sway[0], f[13], f[14]);
      else this.f.push(...f);
    }
    return this.p.length / 3 - 1;
  }

  face(points: V3[], color: string): void {
    const tone = ink(color);
    const first = points.map((q) => this.point(...q, tone))[0];
    for (let k = 2; k < points.length; k += 1) this.i.push(first, first + k - 1, first + k);
  }

  /** `top` paints the upper side another colour. */
  box([w, h, d]: V3, color: string, at: V3 = [0, 0, 0], turn: number | V3 = 0, top = color): void {
    this.at(at, turn, 1, () => {
      const [x, z] = [w / 2, d / 2];
      this.face([[-x, 0, z], [x, 0, z], [x, h, z], [-x, h, z]], color);
      this.face([[x, 0, z], [x, 0, -z], [x, h, -z], [x, h, z]], color);
      this.face([[x, 0, -z], [-x, 0, -z], [-x, h, -z], [x, h, -z]], color);
      this.face([[-x, 0, -z], [-x, 0, z], [-x, h, z], [-x, h, -z]], color);
      this.face([[-x, h, z], [x, h, z], [x, h, -z], [-x, h, -z]], top);
    });
  }

  /** Stands on `at`. A top radius of 0 makes a cone. */
  tube(top: number, bottom: number, height: number, color: string, at: V3 = [0, 0, 0], sides = 8, turn: number | V3 = 0, lid = color): void {
    if (this.plain && sides > 6) sides = 6 + Math.floor((sides - 6) / 3);
    this.at(at, turn, 1, () => {
      const tone = ink(color);
      const rim = (r: number, y: number, c: THREE.Color): number => {
        const first = this.p.length / 3;
        for (let k = 0; k < sides; k += 1) this.point(Math.sin((k / sides) * Math.PI * 2) * r, y, Math.cos((k / sides) * Math.PI * 2) * r, c);
        return first;
      };
      const [a, b] = [rim(bottom, 0, tone), rim(top, height, tone)];
      for (let k = 0; k < sides; k += 1) {
        const n = (k + 1) % sides;
        this.i.push(a + k, a + n, b + n);
        if (top > 0) this.i.push(a + k, b + n, b + k);
      }
      if (top > 0) {
        const cap = rim(top, height, ink(lid));
        for (let k = 2; k < sides; k += 1) this.i.push(cap, cap + k - 1, cap + k);
      }
    });
  }

  /** Centred on `at`. */
  ball(radius: number | V3, color: string, at: V3 = [0, 0, 0], sides = 7, rings = 5, turn: number | V3 = 0): void {
    if (this.plain) [sides, rings] = [Math.min(sides, 6), Math.min(rings, 4)];
    this.at(at, turn, radius, () => {
      const tone = ink(color);
      const rows: number[][] = [];
      for (let j = 0; j <= rings; j += 1) {
        const a = (j / rings) * Math.PI;
        const count = j === 0 || j === rings ? 1 : sides;
        rows.push(Array.from({ length: count }, (_, k) => this.point(Math.sin(a) * Math.sin(((k + (j % 2) * 0.5) / sides) * Math.PI * 2), Math.cos(a), Math.sin(a) * Math.cos(((k + (j % 2) * 0.5) / sides) * Math.PI * 2), tone)));
      }
      for (let j = 0; j < rings; j += 1) {
        const [up, low] = [rows[j], rows[j + 1]];
        for (let k = 0; k < sides; k += 1) {
          const n = (k + 1) % sides;
          if (up.length === 1) this.i.push(up[0], low[k], low[n]);
          else if (low.length === 1) this.i.push(up[k], low[0], up[n]);
          else if (j % 2) this.i.push(up[k], low[n], up[n], up[k], low[k], low[n]);
          else this.i.push(up[k], low[k], up[n], up[n], low[k], low[n]);
        }
      }
    });
  }

  /** A straight pole or beam between two points. */
  rod(from: V3, to: V3, radius: number, color: string, sides = 5, end = radius): void {
    const [a, b] = [new THREE.Vector3(...from), new THREE.Vector3(...to)];
    const way = b.clone().sub(a);
    const turn = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), way.clone().normalize()));
    this.tube(end, radius, way.length(), color, from, sides, [turn.x, turn.y, turn.z]);
  }

  /** Turned on a potter's wheel: [radius, height] pairs from bottom to top. */
  lathe(profile: XZ[], color: string | string[], at: V3 = [0, 0, 0], sides = 10, turn: number | V3 = 0): void {
    this.at(at, turn, 1, () => {
      for (let j = 1; j < profile.length; j += 1) {
        const tone = ink(typeof color === 'string' ? color : color[(j - 1) % color.length]);
        const rows = [profile[j - 1], profile[j]].map(([r, y]) => Array.from({ length: sides }, (_, k) => this.point(Math.sin((k / sides) * Math.PI * 2) * r, y, Math.cos((k / sides) * Math.PI * 2) * r, tone)));
        for (let k = 0; k < sides; k += 1) {
          const n = (k + 1) % sides;
          if (profile[j - 1][0] > 0) this.i.push(rows[0][k], rows[0][n], rows[1][n]);
          if (profile[j][0] > 0) this.i.push(rows[0][k], rows[1][n], rows[1][k]);
        }
      }
    });
  }

  /** A flat outline [x, y] given thickness along Z, like a cut-out toy. */
  cut(outline: XZ[], depth: number, color: string, at: V3 = [0, 0, 0], turn: number | V3 = 0, side = color): void {
    this.at(at, turn, 1, () => {
      const shape = outline.map(([x, y]) => new THREE.Vector2(x, y));
      if (THREE.ShapeUtils.isClockWise(shape)) shape.reverse();
      const faces = THREE.ShapeUtils.triangulateShape(shape, []);
      const half = depth / 2;
      for (const z of depth ? [half, -half] : [0]) {
        const first = this.p.length / 3;
        shape.forEach((q) => this.point(q.x, q.y, z, ink(color)));
        faces.forEach(([a, b, c]) => (z >= 0 ? this.i.push(first + a, first + b, first + c) : this.i.push(first + a, first + c, first + b)));
      }
      if (depth) shape.forEach((q, k) => {
        const n = shape[(k + 1) % shape.length];
        this.face([[q.x, q.y, half], [q.x, q.y, -half], [n.x, n.y, -half], [n.x, n.y, half]], side);
      });
    });
  }

  /** A thin surface, such as cloth. `sway` gives how much of the current `slide` reaches each part, and how late. */
  sheet(nu: number, nv: number, spot: (u: number, v: number) => V3, color: string | ((u: number, v: number) => string), sway?: (u: number, v: number) => [number, number]): void {
    const flat = typeof color === 'string';
    for (let a = 0; a < nu; a += 1) {
      for (let b = 0; b < nv; b += 1) {
        const tone = ink(flat ? color : color((a + 0.5) / nu, (b + 0.5) / nv));
        const four = ([[a, b], [a + 1, b], [a + 1, b + 1], [a, b + 1]] as XZ[]).map(([i, j]) => this.point(...spot(i / nu, j / nv), tone, sway?.(i / nu, j / nv)));
        this.i.push(four[0], four[1], four[2], four[0], four[2], four[3]);
      }
    }
  }

  mesh(material: THREE.Material): THREE.Mesh {
    const shape = new THREE.BufferGeometry();
    shape.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    shape.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    shape.setIndex(this.i);
    if (this.live) {
      const flow = new THREE.InterleavedBuffer(new Float32Array(this.f), STILL.length);
      const part = (name: string, size: number, from: number) => shape.setAttribute(name, new THREE.InterleavedBufferAttribute(flow, size, from));
      part('pivot', 3, 0);
      part('axis', 3, 3);
      part('beat', 4, 6);
      part('slide', 4, 10);
      part('mode', 1, 14);
    }
    const mesh = new THREE.Mesh(shape, material);
    mesh.frustumCulled = !this.live;
    return mesh;
  }
}

const MOVE = /* glsl */ `
  attribute vec3 pivot;
  attribute vec3 axis;
  attribute vec4 beat;
  attribute vec4 slide;
  attribute float mode;
  uniform float time;
  vec3 turned(vec3 p, vec3 k, float a) { return p * cos(a) + cross(k, p) * sin(a) + k * dot(k, p) * (1.0 - cos(a)); }
  vec3 moved(vec3 p) {
    float at = time * beat.z + beat.w;
    if (mode < 0.5) {
      float go = sin(at);
      return pivot + turned(p - pivot, axis, beat.x * time + beat.y * go) + slide.xyz * go + vec3(0.0, slide.w * abs(go), 0.0);
    }
    float f = fract(at);
    float size = mode < 1.5 ? smoothstep(0.0, 0.05, f) * (1.0 - smoothstep(0.95, 1.0, f)) : sin(3.1416 * f);
    return pivot + turned((p - pivot) * size, axis, beat.x * time + beat.y * f) + slide.xyz * f + vec3(0.0, slide.w * 4.0 * f * (1.0 - f), 0.0);
  }`;
export interface Clock {
  value: number;
}
/** Lets a material play the movements stored by `Clay.moving`. */
function animate<T extends THREE.Material>(material: T, time: Clock): T {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.time = time;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>\n${MOVE}`).replace('#include <begin_vertex>', 'vec3 transformed = moved(position);');
  };
  material.customProgramCacheKey = () => 'scenery-moves';
  return material;
}

/** Glowing dots: bulbs, stars, sparks, glints. All in one draw call. */
class Bulbs {
  private p: number[] = [];
  private c: number[] = [];
  private s: number[] = [];
  readonly material = new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, tall: { value: 720 } },
    vertexShader: /* glsl */ `
      attribute vec3 tint; attribute vec2 look; uniform float time; uniform float tall; varying vec3 vTint;
      void main() {
        vec4 seen = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * seen;
        vTint = tint * (0.82 + 0.18 * sin(time * 1.7 + look.y));
        gl_PointSize = max(2.0, look.x * projectionMatrix[1][1] * tall / gl_Position.w);
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vTint;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float halo = pow(max(0.0, 1.0 - d), 2.2) * 0.75;
        float core = 1.0 - smoothstep(0.16, 0.26, d);
        gl_FragColor = vec4(mix(vTint, vec3(1.0, 0.97, 0.88), core * 0.6), halo + core);
        #include <colorspace_fragment>
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  add(at: V3, color: string, size = 0.5): void {
    this.p.push(...at);
    this.c.push(...ink(color).toArray());
    this.s.push(size, this.p.length * 1.7);
  }
  get empty(): boolean {
    return !this.p.length;
  }
  points(): THREE.Points {
    const shape = new THREE.BufferGeometry();
    shape.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    shape.setAttribute('tint', new THREE.Float32BufferAttribute(this.c, 3));
    shape.setAttribute('look', new THREE.Float32BufferAttribute(this.s, 2));
    const points = new THREE.Points(shape, this.material);
    const size = new THREE.Vector2();
    points.onBeforeRender = (renderer) => (this.material.uniforms.tall.value = renderer.getDrawingBufferSize(size).y / 2);
    points.renderOrder = 3;
    return points;
  }
}

type Paint = (pen: CanvasRenderingContext2D, wide: number, tall: number) => void;
/** Painted boards. All share one picture. */
class Signs {
  private p: number[] = [];
  private uv: number[] = [];
  private i: number[] = [];
  private cells: Paint[] = [];
  private known = new Map<string, number>();
  private readonly canvas = document.createElement('canvas');
  readonly texture = new THREE.CanvasTexture(this.canvas);
  static readonly COLS = 4;
  static readonly ROWS = 8;
  constructor() {
    this.canvas.width = 1024;
    this.canvas.height = 1024;
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 4;
  }
  get empty(): boolean {
    return !this.p.length;
  }
  /** Signs with the same key share one painting. The picture is twice as wide as it is tall. */
  add(key: string, paint: Paint, [w, h]: XZ, at: V3, turn: number | V3 = 0): void {
    let cell = this.known.get(key);
    if (cell === undefined) {
      cell = this.cells.length % (Signs.COLS * Signs.ROWS);
      this.known.set(key, cell);
      this.cells.push(paint);
    }
    const [rx, ry, rz] = typeof turn === 'number' ? [0, turn, 0] : turn;
    const spin = new THREE.Euler(rx, ry, rz);
    const first = this.p.length / 3;
    const [col, row] = [cell % Signs.COLS, Math.floor(cell / Signs.COLS)];
    for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const q = new THREE.Vector3((x * w) / 2, (y * h) / 2, 0).applyEuler(spin);
      this.p.push(at[0] + q.x, at[1] + q.y, at[2] + q.z);
      this.uv.push((col + 0.5 + x * 0.49) / Signs.COLS, 1 - (row + 0.5 - y * 0.49) / Signs.ROWS);
    }
    this.i.push(first, first + 1, first + 2, first, first + 2, first + 3);
  }
  draw(): void {
    const pen = this.canvas.getContext('2d')!;
    const [w, h] = [1024 / Signs.COLS, 1024 / Signs.ROWS];
    pen.clearRect(0, 0, 1024, 1024);
    this.cells.forEach((paint, k) => {
      pen.save();
      pen.translate((k % Signs.COLS) * w, Math.floor(k / Signs.COLS) * h);
      pen.beginPath();
      pen.rect(0, 0, w, h);
      pen.clip();
      paint(pen, w, h);
      pen.restore();
    });
    this.texture.needsUpdate = true;
  }
  mesh(): THREE.Mesh {
    const shape = new THREE.BufferGeometry();
    shape.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    shape.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    shape.setIndex(this.i);
    return new THREE.Mesh(shape, new THREE.MeshBasicMaterial({ map: this.texture, side: THREE.DoubleSide, alphaTest: 0.4, toneMapped: false }));
  }
}

/** Knows where there is still room beside the road. */
export class Spots {
  private taken: [number, number, number][] = [];
  private grid: { x: number; z: number; room: number; tall: number }[] = [];
  private static readonly STEP = 0.5;
  /** Distance to the road at every half unit. Asking the Road each time is far too slow for this many questions. */
  private readonly far: Float32Array;
  private readonly cols = TABLE.wide / Spots.STEP + 1;
  private readonly rows = TABLE.deep / Spots.STEP + 1;

  constructor(readonly road: Road) {
    const line = Array.from({ length: 400 }, (_, k) => road.at(k / 400));
    this.far = new Float32Array(this.cols * this.rows);
    for (let r = 0; r < this.rows; r += 1) for (let c = 0; c < this.cols; c += 1) {
      const [x, z] = [c * Spots.STEP - TABLE.wide / 2, r * Spots.STEP - TABLE.deep / 2];
      let best = Infinity;
      for (const spot of line) best = Math.min(best, (spot.x - x) ** 2 + (spot.z - z) ** 2);
      this.far[r * this.cols + c] = Math.sqrt(best);
    }
    road.tiles.forEach((tile, i) => {
      // The arch at a city gate and the model beside a special tile are drawn by the board.
      if (i % CITY_TILES === 0) for (const side of [-1, 1]) this.taken.push([tile.x + Math.sin(tile.heading) * 1.75 * side, tile.z + Math.cos(tile.heading) * 1.75 * side, 0.6]);
      else this.taken.push([road.plots[i].x, road.plots[i].z, isPlaceTile(i) ? 1.35 : 1.2]);
    });
    for (let x = -TABLE.wide / 2 + 1; x <= TABLE.wide / 2 - 1; x += Spots.STEP) for (let z = -TABLE.deep / 2 + 1; z <= TABLE.deep / 2 - 1; z += Spots.STEP) this.grid.push({ x, z, room: this.room(x, z), tall: -1 });
  }

  /** Distance to the middle of the road. */
  clearance(x: number, z: number): number {
    const c = Math.min(this.cols - 1.001, Math.max(0, (x + TABLE.wide / 2) / Spots.STEP));
    const r = Math.min(this.rows - 1.001, Math.max(0, (z + TABLE.deep / 2) / Spots.STEP));
    const [c0, r0] = [Math.floor(c), Math.floor(r)];
    const [u, v, k] = [c - c0, r - r0, r0 * this.cols + c0];
    return (this.far[k] * (1 - u) + this.far[k + 1] * u) * (1 - v) + (this.far[k + this.cols] * (1 - u) + this.far[k + this.cols + 1] * u) * v;
  }
  /** The biggest circle that still fits here. Below zero when something already stands here. */
  room(x: number, z: number): number {
    let room = Math.min(TABLE.wide / 2 - 0.6 - Math.abs(x), TABLE.deep / 2 - 0.6 - Math.abs(z), this.clearance(x, z) - this.road.half - 0.3);
    for (const [tx, tz, r] of this.taken) room = Math.min(room, Math.sqrt((tx - x) ** 2 + (tz - z) ** 2) - r);
    return room;
  }
  take(x: number, z: number, radius: number): void {
    this.taken.push([x, z, radius]);
    for (const spot of this.grid) spot.room = Math.min(spot.room, Math.sqrt((spot.x - x) ** 2 + (spot.z - z) ** 2) - radius);
  }
  /** The free place with the highest score. It is taken at once. `tall` is how high something may stand there. */
  find(radius: number, score: (x: number, z: number, room: number, tall: number) => number): XZ | null {
    let best: XZ | null = null;
    let top = -Infinity;
    for (const spot of this.grid) {
      if (spot.room < radius) continue;
      if (spot.tall < 0) spot.tall = this.tallest(spot.x, spot.z, 1.1);
      const value = score(spot.x, spot.z, spot.room, spot.tall);
      if (value > top) [top, best] = [value, [spot.x, spot.z]];
    }
    if (best) this.take(best[0], best[1], radius);
    return best;
  }
  /** As `find`, but gives up size before it gives up a place. */
  must(radius: number, score: (x: number, z: number, room: number, tall: number) => number, least = radius * 0.6): { x: number; z: number; r: number } {
    for (let r = radius; r >= least; r -= 0.1) {
      const spot = this.find(r, score);
      if (spot) return { x: spot[0], z: spot[1], r };
    }
    const widest = this.grid.reduce((a, b) => (b.room > a.room ? b : a));
    this.take(widest.x, widest.z, Math.max(0.3, widest.room));
    return { x: widest.x, z: widest.z, r: Math.max(least * 0.8, widest.room) };
  }
  scatter(count: number, radius: number, rand: Rand, where: (x: number, z: number, tall: number) => boolean = () => true): XZ[] {
    const made: XZ[] = [];
    for (let k = 0; k < count; k += 1) {
      const open = this.grid.filter((spot) => {
        if (spot.room < radius) return false;
        if (spot.tall < 0) spot.tall = this.tallest(spot.x, spot.z, 1.1);
        return where(spot.x, spot.z, spot.tall);
      });
      if (!open.length) break;
      const { x, z } = pick(rand, open);
      this.take(x, z, radius);
      made.push([x, z]);
    }
    return made;
  }
  /** The widest empty circles, biggest first. They stay free. Good for painting the ground. */
  open(count: number, least: number, most: number): { x: number; z: number; r: number }[] {
    const made: { x: number; z: number; r: number }[] = [];
    while (made.length < count) {
      let best = { x: 0, z: 0, r: 0 };
      for (const { x, z, room } of this.grid) {
        const r = made.reduce((left, other) => Math.min(left, Math.sqrt((other.x - x) ** 2 + (other.z - z) ** 2) - other.r - 0.2), Math.min(room, most));
        if (r > best.r) best = { x, z, r };
      }
      if (best.r < least) break;
      made.push(best);
    }
    return made;
  }
  /** A box stands clear when all of its outline does. */
  fits(x: number, z: number, w: number, d: number): boolean {
    for (const a of [-0.5, -0.25, 0, 0.25, 0.5]) for (const b of [-0.5, 0, 0.5]) if (this.room(x + a * w, z + b * d) < 0.02) return false;
    return true;
  }
  takeBox(x: number, z: number, w: number, d: number): void {
    const r = Math.min(w, d) / 2;
    const [nx, nz] = [Math.max(1, Math.ceil((w - r) / r)), Math.max(1, Math.ceil((d - r) / r))];
    for (let a = 0; a < nx; a += 1) for (let b = 0; b < nz; b += 1) this.take(x - w / 2 + r + ((w - 2 * r) * (nx > 1 ? a / (nx - 1) : 0.5)), z - d / 2 + r + ((d - 2 * r) * (nz > 1 ? b / (nz - 1) : 0.5)), r);
  }
  /** How tall something here may be before the overview camera loses sight of the road behind it. */
  tallest(x: number, z: number, radius: number, most = 9): number {
    const far = Math.sqrt(x * x + (z - EYE.z) ** 2);
    const [ux, uz] = [x / far, (z - EYE.z) / far];
    // Three lines of sight: over the middle and over both shoulders.
    for (let s = radius; s < 9; s += 0.4) for (const side of [0, -radius * 0.8, radius * 0.8]) {
      const [px, pz] = [x + ux * s - uz * side, z + uz * s + ux * side];
      if (Math.abs(pz) > TABLE.deep / 2 || Math.abs(px) > TABLE.wide / 2) continue;
      if (this.clearance(px, pz) < 1 || this.road.plots.some((plot, i) => isPlaceTile(i) && (plot.x - px) ** 2 + (plot.z - pz) ** 2 < 0.7)) return Math.min(most, Math.max(0.6, ((s - radius) * EYE.y) / far));
    }
    return most;
  }
}

export interface Sky {
  top: string;
  horizon: string;
  /** Seen around and below the table. */
  low: string;
  stars?: boolean;
  clouds: string;
}

export interface PersonStyle {
  turn?: number;
  size?: number;
  shirt?: string;
  lower?: string;
  head?: 'hair' | 'cap' | 'scarf' | 'turban' | 'helmet';
  headColor?: string;
  arms?: 'down' | 'up' | 'wave' | 'front' | 'one';
  sit?: boolean;
  phase?: number;
  /** Height of the hops, and hops per second in radians. */
  hop?: number;
  speed?: number;
  /** Walks in a circle of this radius around the spot. */
  walk?: number;
}

/** Holds everything one board is made of. */
export class Diorama {
  readonly root = new THREE.Group();
  readonly solid = new Clay();
  readonly live = new Clay(true);
  /** Same as the two above, but these light themselves: windows, neon, flames. */
  readonly lit = new Clay();
  readonly livelit = new Clay(true);
  readonly bulbs = new Bulbs();
  readonly signs = new Signs();
  readonly spots: Spots;
  readonly rand: Rand;
  readonly clock: Clock = { value: 0 };
  readonly pen: CanvasRenderingContext2D;
  private readonly canvas = document.createElement('canvas');
  private wires: number[] = [];
  private wireTints: number[] = [];
  private hooks: ((t: number, dt: number) => void)[] = [];
  private frees: { dispose(): void }[] = [];
  private touch: Record<string, THREE.Object3D> = {};
  private gone = false;
  private readonly calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  readonly matte: THREE.Material;
  private readonly bright: THREE.Material;

  constructor(readonly road: Road, readonly low: boolean, seed: number) {
    this.rand = dice(seed);
    this.spots = new Spots(road);
    this.lit.foot = this.livelit.foot = null;
    for (const clay of [this.solid, this.live, this.lit, this.livelit]) clay.plain = low;
    this.matte = this.own(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide, shadowSide: THREE.BackSide }));
    this.bright = this.own(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, toneMapped: false }));
    const px = low ? 20.48 : 40.96;
    this.canvas.width = Math.round(TABLE.wide * px);
    this.canvas.height = Math.round(TABLE.deep * px);
    this.pen = this.canvas.getContext('2d')!;
    this.pen.setTransform(px, 0, 0, px, (px * TABLE.wide) / 2, (px * TABLE.deep) / 2);
  }

  /** Frees this together with the board. */
  own<T extends { dispose(): void }>(item: T): T {
    this.frees.push(item);
    return item;
  }
  every(run: (t: number, dt: number) => void): void {
    this.hooks.push(run);
  }

  // --- Ground painting, in board units ---
  fill(color: string): void {
    this.pen.fillStyle = color;
    this.pen.fillRect(-TABLE.wide / 2, -TABLE.deep / 2, TABLE.wide, TABLE.deep);
  }
  /** A band along the whole road. */
  verge(half: number, color: string, dash: number[] = []): void {
    this.pen.strokeStyle = color;
    this.pen.lineWidth = half * 2;
    this.pen.lineJoin = this.pen.lineCap = 'round';
    this.pen.setLineDash(dash);
    this.pen.beginPath();
    for (let k = 0; k <= 240; k += 1) {
      const { x, z } = this.road.at(k / 240);
      this.pen[k ? 'lineTo' : 'moveTo'](x, z);
    }
    this.pen.stroke();
    this.pen.setLineDash([]);
  }
  disc(x: number, z: number, r: number, color: string): void {
    this.pen.fillStyle = color;
    this.pen.beginPath();
    this.pen.arc(x, z, r, 0, Math.PI * 2);
    this.pen.fill();
  }
  /** A paved round under every building plot. */
  plots(color: string, ring: string): void {
    this.road.plots.forEach((plot, i) => {
      if (i % CITY_TILES === 0) return;
      this.disc(plot.x, plot.z, 1.55, ring);
      this.disc(plot.x, plot.z, 1.38, color);
    });
  }
  /** A soft shadow or a pool of light. */
  soft(x: number, z: number, r: number, color = 'rgba(50,14,60,0.34)', squash = 1): void {
    this.pen.save();
    this.pen.translate(x, z);
    this.pen.scale(1, squash);
    const fade = this.pen.createRadialGradient(0, 0, r * 0.25, 0, 0, r);
    fade.addColorStop(0, color);
    fade.addColorStop(1, color.replace(/[\d.]+\)$/, '0)'));
    this.pen.fillStyle = fade;
    this.pen.fillRect(-r, -r, r * 2, r * 2);
    this.pen.restore();
  }
  softBox(x: number, z: number, w: number, d: number, color = 'rgba(50,14,60,0.38)', blur = 0.7): void {
    this.pen.save();
    this.pen.shadowColor = color;
    this.pen.shadowBlur = (blur * this.canvas.width) / TABLE.wide;
    this.pen.shadowOffsetX = this.canvas.width * 2;
    this.pen.fillStyle = '#000';
    this.pen.fillRect(x - w / 2 - TABLE.wide * 2, z - d / 2, w, d);
    this.pen.restore();
  }

  /** The table top with its painted edge. */
  table(lip: string, trim: Paint, outlines: XZ[][] = [rounded(TABLE.wide, TABLE.deep, 3.2)]): void {
    const picture = this.own(new THREE.CanvasTexture(this.canvas));
    picture.colorSpace = THREE.SRGBColorSpace;
    picture.anisotropy = this.low ? 2 : 8;
    const edge = document.createElement('canvas');
    edge.width = 512;
    edge.height = 128;
    trim(edge.getContext('2d')!, 512, 128);
    const band = this.own(new THREE.CanvasTexture(edge));
    band.colorSpace = THREE.SRGBColorSpace;
    band.wrapS = THREE.RepeatWrapping;
    band.anisotropy = 4;
    const tops = { p: [] as number[], uv: [] as number[], i: [] as number[] };
    const sides = { p: [] as number[], uv: [] as number[], i: [] as number[] };
    for (const outline of outlines) {
      const faces = THREE.ShapeUtils.triangulateShape(outline.map(([x, z]) => new THREE.Vector2(x, z)), []);
      const first = tops.p.length / 3;
      outline.forEach(([x, z]) => {
        tops.p.push(x, -0.03, z);
        tops.uv.push(x / TABLE.wide + 0.5, 0.5 - z / TABLE.deep);
      });
      faces.forEach(([a, b, c]) => tops.i.push(first + a, first + c, first + b));
      let run = 0;
      outline.forEach(([x, z], k) => {
        const [nx, nz] = outline[(k + 1) % outline.length];
        const at = sides.p.length / 3;
        const next = run + Math.hypot(nx - x, nz - z) / 5;
        sides.p.push(x, -0.03, z, nx, -0.03, nz, nx, -1.4, nz, x, -1.4, z);
        sides.uv.push(run, 1, next, 1, next, 0, run, 0);
        sides.i.push(at, at + 1, at + 2, at, at + 2, at + 3);
        run = next;
        // The lip only follows the outside of the table.
        if (Math.max(Math.abs(x) / TABLE.wide, Math.abs(z) / TABLE.deep) > 0.44 && Math.max(Math.abs(nx) / TABLE.wide, Math.abs(nz) / TABLE.deep) > 0.44) {
          this.solid.foot = null;
          this.solid.rod([x, -0.02, z], [nx, -0.02, nz], 0.2, lip, 6);
          this.solid.foot = 0;
        }
      });
    }
    for (const [part, map] of [[tops, picture], [sides, band]] as const) {
      const shape = new THREE.BufferGeometry();
      shape.setAttribute('position', new THREE.Float32BufferAttribute(part.p, 3));
      shape.setAttribute('uv', new THREE.Float32BufferAttribute(part.uv, 2));
      shape.setIndex(part.i);
      shape.computeVertexNormals();
      const mesh = new THREE.Mesh(shape, this.own(new THREE.MeshLambertMaterial({ map, side: THREE.DoubleSide })));
      mesh.receiveShadow = part === tops;
      this.root.add(mesh);
    }
  }

  /** The surroundings: a painted sky all the way round, and slow clouds beside the table. */
  sky(sky: Sky): void {
    const paint = this.own(
      new THREE.ShaderMaterial({
        uniforms: { top: { value: ink(sky.top) }, horizon: { value: ink(sky.horizon) }, low: { value: ink(sky.low) } },
        vertexShader: 'varying vec3 way; void main() { way = position; vec4 p = projectionMatrix * vec4(mat3(modelViewMatrix) * position, 1.0); gl_Position = p.xyww; }',
        fragmentShader: /* glsl */ `
          uniform vec3 top; uniform vec3 horizon; uniform vec3 low; varying vec3 way;
          void main() {
            vec3 d = normalize(way);
            vec3 color = d.y > 0.0 ? mix(horizon, top, pow(d.y, 0.6)) : mix(horizon, low, smoothstep(0.0, 0.55, -d.y));
            float ray = smoothstep(-0.08, 0.08, sin(atan(d.x, d.z) * 24.0));
            color *= 1.0 + 0.07 * (ray - 0.5) * smoothstep(0.02, 0.3, abs(d.y));
            gl_FragColor = vec4(color, 1.0);
            #include <colorspace_fragment>
          }`,
        side: THREE.BackSide,
        depthWrite: false,
      }),
    );
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1, this.low ? 12 : 20, this.low ? 8 : 12), paint);
    dome.frustumCulled = false;
    dome.renderOrder = -10;
    this.root.add(dome);
    const { live, rand } = this;
    live.foot = null;
    const homes: XZ[] = [[-32, -11], [33, -14], [-22, -24], [20, -25], [0, -26], [-34, 3], [35, 0], [-40, -22], [41, -24], [-31, 13], [31, 14]];
    homes.slice(0, this.low ? 7 : 11).forEach(([x, z], k) => {
      live.at([x, -3.4 - rand(), z], rand() * 6, 1, () =>
        live.moving({ slide: [1.1, 0.15, 0.5], speed: 0.22, phase: k * 1.9 }, () => {
          for (let j = 0; j < (this.low ? 3 : 5); j += 1) live.ball([1.3 + rand() * 1.5, 0.8 + rand() * 0.5, 1.1 + rand()], sky.clouds, [(j - 2) * 1.5, rand() * 0.5, (rand() - 0.5) * 1.6], this.low ? 6 : 8, this.low ? 4 : 5, rand() * 3);
        }),
      );
    });
    live.foot = 0;
    if (sky.stars) for (let k = 0; k < (this.low ? 40 : 110); k += 1) {
      const a = rand() * Math.PI * 2;
      const r = 30 + rand() * 34;
      this.bulbs.add([Math.cos(a) * r, k % 3 ? -6 : 12 + rand() * 24, Math.sin(a) * r - 6], pick(rand, ['#ffe9b0', '#bfe0ff', '#ffc4e4']), 0.35 + rand() * 0.5);
    }
  }

  // --- Things used on many boards ---
  wire(a: V3, b: V3, color = '#8a4a5a'): void {
    this.wires.push(...a, ...b);
    const c = ink(color);
    this.wireTints.push(c.r, c.g, c.b, c.r, c.g, c.b);
  }
  /** A hanging string with something at every step along it. */
  hang(a: V3, b: V3, sag: number, count: number, each: (at: V3, k: number, turn: number) => void, color?: string): void {
    const spot = (t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t];
    for (let k = 0; k < count; k += 1) {
      this.wire(spot(k / count), spot((k + 1) / count), color);
      each(spot((k + 0.5) / count), k, Math.atan2(-(b[2] - a[2]), b[0] - a[0]));
    }
  }
  lights(a: V3, b: V3, sag = 0.8, colors: string[] = ['#ffcf6b'], gap = 0.7, size = 0.95): void {
    const count = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / (this.low ? gap * 1.6 : gap)));
    this.hang(a, b, sag, count, (at, k) => this.bulbs.add([at[0], at[1] - 0.08, at[2]], colors[k % colors.length], size));
  }
  bunting(a: V3, b: V3, sag = 0.8, colors: string[] = BRIGHTS, size = 0.42): void {
    const count = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / (size * (this.low ? 1.9 : 1.25))));
    this.live.foot = null;
    this.hang(a, b, sag, count, (at, k, turn) =>
      this.live.at(at, turn, 1, () =>
        this.live.moving({ axis: [1, 0, 0], swing: 0.45, speed: 2.4, phase: k * 0.5 }, () => this.live.face([[-size / 2, 0, 0], [size / 2, 0, 0], [0, -size * 1.25, 0]], colors[k % colors.length])),
      ), '#7a5a6a');
    this.live.foot = 0;
  }
  /** Puffs of smoke, steam or spray that rise, grow and vanish. */
  puffs(at: V3, color: string, size: number, rise: V3 = [0.4, 2, 0], count = 5, speed = 0.35, lit = false): void {
    const clay = lit ? this.livelit : this.live;
    const foot = clay.foot;
    clay.foot = null;
    for (let k = 0; k < (this.low ? Math.ceil(count * 0.6) : count); k += 1) {
      const side = (this.rand() - 0.5) * size * 1.6;
      clay.at([at[0] + side, at[1], at[2] + side * 0.6], 0, 1, () =>
        clay.moving({ mode: 'puff', slide: rise, speed, phase: k / count, axis: [0.4, 1, 0.2], swing: 2 }, () => clay.ball(size * (0.75 + this.rand() * 0.5), color, [0, 0, 0], this.low ? 5 : 6, this.low ? 3 : 4)),
      );
    }
    clay.foot = foot;
  }

  /** About one unit tall. People stand still in `solid` and move in `live`. */
  person(at: V3, style: PersonStyle = {}, into: { solid: Clay; live: Clay } = this): void {
    const { rand } = this;
    const { turn = 0, size = 1.3, shirt = pick(rand, BRIGHTS), arms = 'down', sit = false, phase = rand() * 6, hop = 0, speed = 5, walk = 0 } = style;
    const lower = style.lower ?? pick(rand, [CREAM, '#ffffff', mix(shirt, '#ffffff', 0.45), mix(shirt, INK, 0.45)]);
    const head = style.head ?? pick(rand, ['hair', 'hair', 'scarf', 'cap', 'turban'] as const);
    const skin = pick(rand, SKIN);
    const lively = hop > 0 || walk > 0 || arms === 'wave';
    const clay = lively ? into.live : into.solid;
    const foot = clay.foot;
    clay.foot = at[1] - 0.25;
    const motion: Motion = walk ? { spin: 0.55 / walk, speed, phase, lift: hop || 0.09 } : { speed, phase, lift: hop };
    const body = (draw: () => void) => (lively ? clay.moving(motion, draw) : draw());
    const round = this.low ? 4 : 6;
    clay.at(at, turn, 1, () => {
      const place = (draw: () => void) => clay.at(walk ? [walk, 0, 0] : [0, 0, 0], walk ? 0 : 0, size, draw);
      const down = sit ? -0.26 : 0;
      body(() =>
        place(() => {
          if (sit) clay.box([0.34, 0.14, 0.4], lower, [0, 0.02, 0.14]);
          else if (this.low) clay.tube(0.15, 0.13, 0.3, lower, [0, 0, 0], 4);
          else for (const x of [-0.08, 0.08]) clay.tube(0.075, 0.06, 0.32, lower, [x, 0, 0], 4);
          clay.tube(0.12, 0.22, 0.42, shirt, [0, 0.26 + down, 0], round);
          clay.ball([0.155, 0.175, 0.155], skin, [0, 0.83 + down, 0], this.low ? 5 : 6, this.low ? 3 : 4);
          if (!this.low) for (const x of [-0.062, 0.062]) clay.face([[x - 0.022, 0.8 + down, 0.158], [x + 0.022, 0.8 + down, 0.158], [x + 0.022, 0.875 + down, 0.15], [x - 0.022, 0.875 + down, 0.15]], INK);
          if (head === 'hair') clay.ball([0.17, 0.13, 0.17], INK, [0, 0.92 + down, -0.03], round, 3);
          else if (head === 'cap') clay.tube(0.13, 0.155, 0.1, style.headColor ?? CREAM, [0, 0.93 + down, 0], round);
          else if (head === 'helmet') clay.ball([0.2, 0.15, 0.2], style.headColor ?? MARIGOLD, [0, 0.93 + down, 0], round, 3);
          else if (head === 'turban') clay.tube(0.13, 0.2, 0.15, style.headColor ?? pick(rand, BRIGHTS), [0, 0.9 + down, 0], round);
          else clay.tube(0.05, 0.23, 0.46, style.headColor ?? pick(rand, BRIGHTS), [0, 0.6 + down, -0.05], round);
          if (arms !== 'wave' && arms !== 'one' && !(this.low && arms === 'down')) for (const x of [-1, 1]) {
            const hand: V3 = arms === 'up' ? [x * 0.24, 1.02 + down, 0.06] : arms === 'front' ? [x * 0.12, 0.5 + down, 0.3] : [x * 0.25, 0.32 + down, 0.04];
            clay.rod([x * 0.12, 0.62 + down, 0], hand, 0.05, shirt, 4, 0.045);
          }
        }),
      );
      if (arms === 'wave' || arms === 'one') for (const x of arms === 'one' ? [1] : [-1, 1]) {
        const shoulder: V3 = [(walk + x * 0.12) * (walk ? 1 : size), 0.62 * size + down * size, 0];
        clay.moving({ ...motion, pivot: walk ? [0, 0, 0] : shoulder, axis: [0, 0, 1], swing: walk ? 0 : 0.5, lift: hop }, () => clay.rod(shoulder, [shoulder[0] + x * 0.2, shoulder[1] + 0.36, 0.05], 0.055, shirt, 4, 0.05));
      }
    });
    clay.foot = foot;
  }

  /** A part of the scenery players can tap. It has its own clock so that a tap can make it go wild. */
  touchable(name: string, at: V3, turn: number, size: number, reach: number, middle: number, draw: (still: Clay, moves: Clay, lit: Clay) => void): { group: THREE.Group; clock: Clock; excite: () => number } {
    const group = new THREE.Group();
    group.position.set(...at);
    group.rotation.y = turn;
    group.scale.setScalar(size);
    const [still, moves, lit] = [new Clay(), new Clay(true), new Clay(true)];
    lit.foot = null;
    still.plain = moves.plain = lit.plain = this.low;
    draw(still, moves, lit);
    const clock: Clock = { value: 0 };
    const parts: [Clay, THREE.Material][] = [[still, this.matte], [moves, this.own(animate(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide }), clock))], [lit, this.own(animate(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, toneMapped: false }), clock))]];
    for (const [clay, material] of parts) {
      if (!clay.triangles) continue;
      const mesh = clay.mesh(material);
      mesh.castShadow = clay === still && !this.low;
      group.add(mesh);
    }
    // Bigger than it looks, so that fingers find it. A hidden material is still found by a Raycaster.
    const hit = new THREE.Mesh(new THREE.SphereGeometry(reach, 8, 6), this.own(new THREE.MeshBasicMaterial({ visible: false })));
    hit.position.y = middle;
    group.add(hit);
    this.root.add(group);
    this.touch[name] = group;
    let wild = 0;
    group.userData.poke = () => (wild = Math.min(1.6, wild + 0.8));
    this.every((_, dt) => {
      wild = Math.max(0, wild - dt * 0.9);
      const go = Math.min(1, wild);
      clock.value += dt * (1 + go * 7) * (this.calm ? 0.25 : 1);
      const bump = Math.sin(clock.value * 3) * 0.05 * go;
      group.scale.set(size * (1 - bump), size * (1 + bump), size * (1 - bump));
    });
    return { group, clock, excite: () => wild };
  }

  finish(look: Look): Scenery {
    const { root, clock } = this;
    const put = (clay: Clay, material: THREE.Material, shadow: boolean) => {
      if (!clay.triangles) return;
      const mesh = clay.mesh(material);
      mesh.castShadow = shadow && !this.low;
      mesh.receiveShadow = shadow;
      root.add(mesh);
    };
    put(this.solid, this.matte, true);
    put(this.lit, this.bright, false);
    put(this.live, this.own(animate(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide }), clock)), false);
    put(this.livelit, this.own(animate(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, toneMapped: false }), clock)), false);
    if (this.wires.length) {
      const shape = new THREE.BufferGeometry();
      shape.setAttribute('position', new THREE.Float32BufferAttribute(this.wires, 3));
      shape.setAttribute('color', new THREE.Float32BufferAttribute(this.wireTints, 3));
      root.add(new THREE.LineSegments(shape, this.own(new THREE.LineBasicMaterial({ vertexColors: true }))));
    }
    if (!this.bulbs.empty) root.add(this.bulbs.points());
    if (!this.signs.empty) {
      this.signs.draw();
      const mesh = this.signs.mesh();
      this.own(mesh.material as THREE.Material);
      root.add(mesh);
      // Canvas text needs the font in memory. The first drawing may have used a fallback.
      void document.fonts?.load('40px "Bowlby One"').then(() => !this.gone && this.signs.draw(), () => {});
    }
    this.own(this.bulbs.material);
    this.own(this.signs.texture);
    const pace = this.calm ? 0.25 : 1;
    const update = (t: number, dt: number) => {
      clock.value = t * pace;
      this.bulbs.material.uniforms.time.value = t * pace;
      for (const run of this.hooks) run(t * pace, dt);
    };
    update(0, 0);
    return {
      root,
      look,
      touch: this.touch,
      update,
      dispose: () => {
        this.gone = true;
        root.traverse((item) => (item as Partial<THREE.Mesh>).geometry?.dispose());
        this.frees.forEach((item) => item.dispose());
        root.removeFromParent();
      },
    };
  }
}

export function rounded(wide: number, deep: number, round: number, steps = 5): XZ[] {
  const [w, d] = [wide / 2 - round, deep / 2 - round];
  return ([[w, d, 0], [-w, d, 1], [-w, -d, 2], [w, -d, 3]] as const).flatMap(([x, z, q]) =>
    Array.from({ length: steps + 1 }, (_, k): XZ => {
      const a = ((q + k / steps) * Math.PI) / 2;
      return [x + Math.cos(a) * round, z + Math.sin(a) * round];
    }),
  );
}

/** The reflective tape pattern seen along truck bodies, with a painted flower in every field. */
export const truckTrim = (base: string, a: string, b: string, petal: string): Paint => (pen, w, h) => {
  pen.fillStyle = base;
  pen.fillRect(0, 0, w, h);
  const teeth = 16;
  for (let k = 0; k < teeth; k += 1) {
    const [x, s] = [(k * w) / teeth, w / teeth];
    pen.fillStyle = k % 2 ? a : b;
    pen.beginPath();
    pen.moveTo(x, 0);
    pen.lineTo(x + s, 0);
    pen.lineTo(x + s / 2, h * 0.24);
    pen.fill();
    pen.fillStyle = k % 2 ? b : a;
    pen.beginPath();
    pen.moveTo(x, h);
    pen.lineTo(x + s, h);
    pen.lineTo(x + s / 2, h * 0.78);
    pen.fill();
  }
  for (let k = 0; k < 4; k += 1) flower(pen, (k + 0.5) * (w / 4), h / 2, h * 0.2, k % 2 ? petal : CREAM, a);
};
export function flower(pen: CanvasRenderingContext2D, x: number, y: number, r: number, petal: string, heart: string, count = 7): void {
  pen.fillStyle = petal;
  for (let k = 0; k < count; k += 1) {
    const a = (k / count) * Math.PI * 2;
    pen.beginPath();
    pen.arc(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.42, 0, Math.PI * 2);
    pen.fill();
  }
  pen.fillStyle = heart;
  pen.beginPath();
  pen.arc(x, y, r * 0.38, 0, Math.PI * 2);
  pen.fill();
}
/** A round tile floor, as laid in old courtyards. The ring colours go from the outside in. */
export function rosette(pen: CanvasRenderingContext2D, x: number, y: number, r: number, colors: string[], points = 12): void {
  const disc = (radius: number, color: string) => {
    pen.fillStyle = color;
    pen.beginPath();
    pen.arc(x, y, radius, 0, Math.PI * 2);
    pen.fill();
  };
  const star = (outer: number, inner: number, color: string, turn = 0) => {
    pen.fillStyle = color;
    pen.beginPath();
    for (let k = 0; k < points * 2; k += 1) {
      const [a, q] = [(k / points) * Math.PI + turn, k % 2 ? inner : outer];
      pen.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
    }
    pen.fill();
  };
  disc(r, colors[0]);
  disc(r * 0.94, colors[1 % colors.length]);
  star(r * 0.9, r * 0.6, colors[2 % colors.length]);
  star(r * 0.66, r * 0.42, colors[3 % colors.length], Math.PI / points);
  disc(r * 0.42, colors[0]);
  star(r * 0.38, r * 0.2, colors[1 % colors.length]);
  disc(r * 0.13, colors[2 % colors.length]);
}
/** A short word in fat letters on a painted or glowing board. */
export const board = (word: string, face: string, letters: string, frame: string): Paint => (pen, w, h) => {
  pen.fillStyle = frame;
  pen.beginPath();
  pen.roundRect(2, 2, w - 4, h - 4, 20);
  pen.fill();
  pen.fillStyle = face;
  pen.beginPath();
  pen.roundRect(11, 11, w - 22, h - 22, 13);
  pen.fill();
  pen.fillStyle = letters;
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  let size = 78;
  do pen.font = `${(size -= 2)}px "Bowlby One", system-ui, sans-serif`;
  while (pen.measureText(word).width > w - 46 && size > 20);
  pen.fillText(word, w / 2, h / 2 + size * 0.04);
};
