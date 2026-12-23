import * as THREE from 'three';
import { CITY_TILES, isPlaceTile, type Road } from '../../content/road';
import type { Look, Scenery } from '../contract';

/**
 * Building tools for the Karachi and Multan boards. Everything that stays in one place is melted into a single
 * mesh with painted corners, and small movements run on the graphics chip, so a full table costs a few draw calls.
 */

export type V3 = [number, number, number];
/** A colour, or a colour that shines by itself with a strength from 0 to 1. */
export type Tint = string | readonly [color: string, glow: number];

export const INK = '#1d1a2b';
export const CREAM = '#fff3da';
export const MARIGOLD = '#ffb01f';
export const VERMILION = '#ee3f2e';
export const PARROT = '#23b35f';
export const COBALT = '#2a5fe0';
export const RANI = '#f0408f';
export const TURQUOISE = '#19c3c0';
export const VIOLET = '#7b4be0';
export const WOOD = '#b8733f';
export const DARKWOOD = '#6b3a1e';
export const STEEL = '#cfd9e2';
export const GLASS = '#bfe9ff';
export const BRIGHTS = [VERMILION, MARIGOLD, PARROT, COBALT, RANI, TURQUOISE] as const;
export const SKINS = ['#c98a5b', '#a86a42', '#dba274', '#8c5535'] as const;

/** The same numbers every time, so a board looks the same on every screen. */
export function seeded(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let v = Math.imul(s ^ (s >>> 15), 1 | s);
    v = (v + Math.imul(v ^ (v >>> 7), 61 | v)) ^ v;
    return ((v ^ (v >>> 14)) >>> 0) / 4294967296;
  };
}
export const pick = <T>(list: readonly T[], at: number): T => list[((Math.floor(at) % list.length) + list.length) % list.length];
const clamp = (v: number, low: number, high: number): number => Math.min(high, Math.max(low, v));

const molds = new Map<string, Float32Array>();
/** Corner points of a plain shape, three per triangle. */
function mold(key: string, make: () => THREE.BufferGeometry): Float32Array {
  let points = molds.get(key);
  if (!points) {
    const made = make();
    const loose = made.index ? made.toNonIndexed() : made;
    points = new Float32Array(loose.getAttribute('position').array);
    molds.set(key, points);
    made.dispose();
    loose.dispose();
  }
  return points;
}
const colors = new Map<string, [number, number, number]>();
export function rgb(color: string): [number, number, number] {
  let made = colors.get(color);
  if (!made) {
    const c = new THREE.Color(color);
    colors.set(color, (made = [c.r, c.g, c.b]));
  }
  return made;
}

export interface Motion {
  /** `swing` rocks around the pivot, `spin` keeps turning, `rise` drifts along `axis` while growing and shrinking, again and again. */
  kind?: 'swing' | 'spin' | 'rise';
  axis?: V3;
  /** Swing in radians. */
  by?: number;
  speed: number;
  phase?: number;
  /** Jumps this high. A negative number floats up and down instead. */
  hop?: number;
}

/** A heap of painted shapes that becomes one mesh. */
export class Pile {
  private position: number[] = [];
  private normal: number[] = [];
  private color: number[] = [];
  private pivot: number[] = [];
  private axis: number[] = [];
  private beat: number[] = [];
  private here = new THREE.Matrix4();
  private nowPivot: V3 = [0, 0, 0];
  private nowAxis: [number, number, number, number] = [0, 0, 0, 0];
  private nowBeat: V3 = [0, 0, 0];
  private count = 0;

  constructor(readonly low = false) {}

  get triangles(): number {
    return this.position.length / 9;
  }

  /** Draws inside a moved, turned and scaled corner of the world. A single number turns around the upright axis. */
  at(place: V3, turn: V3 | number, scale: number | V3, draw: () => void): void {
    const before = this.here;
    const angle = typeof turn === 'number' ? new THREE.Euler(0, turn, 0) : new THREE.Euler(...turn);
    const size = typeof scale === 'number' ? new THREE.Vector3(scale, scale, scale) : new THREE.Vector3(...scale);
    this.here = before.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(...place), new THREE.Quaternion().setFromEuler(angle), size));
    draw();
    this.here = before;
  }

  /** Everything drawn inside moves together around `pivot`. Movements do not stack. */
  move(motion: Motion, pivot: V3, draw: () => void): void {
    const before = [this.nowPivot, this.nowAxis, this.nowBeat] as const;
    const point = new THREE.Vector3(...pivot).applyMatrix4(this.here);
    const kind = motion.kind ?? 'swing';
    const axis = new THREE.Vector3(...(motion.axis ?? [0, 0, 0])).transformDirection(this.here);
    if (kind === 'rise') axis.set(...(motion.axis ?? [0, 1, 0])).applyMatrix3(new THREE.Matrix3().setFromMatrix4(this.here));
    else axis.multiplyScalar(kind === 'spin' ? 1 : (motion.by ?? 0));
    this.nowPivot = [point.x, point.y, point.z];
    this.nowAxis = [axis.x, axis.y, axis.z, kind === 'spin' ? 1 : kind === 'rise' ? 2 : 0];
    this.nowBeat = [motion.speed, motion.phase ?? 0, motion.hop ?? 0];
    draw();
    [this.nowPivot, this.nowAxis, this.nowBeat] = before;
  }

  /** One triangle in the current corner of the world. */
  face(a: V3, b: V3, c: V3, tint: Tint, shade = 1): void {
    const m = this.here.elements;
    const spots = [a, b, c].map(([x, y, z]) => [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]]);
    const [p, q, r] = spots;
    const [ux, uy, uz, vx, vy, vz] = [q[0] - p[0], q[1] - p[1], q[2] - p[2], r[0] - p[0], r[1] - p[1], r[2] - p[2]];
    const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    const size = Math.hypot(n[0], n[1], n[2]);
    if (size < 1e-9) return;
    const [color, glow] = typeof tint === 'string' ? [tint, 0] : tint;
    const [red, green, blue] = rgb(color);
    for (const spot of spots) {
      this.position.push(spot[0], spot[1], spot[2]);
      this.normal.push(n[0] / size, n[1] / size, n[2] / size);
      this.color.push(red * shade, green * shade, blue * shade);
      this.pivot.push(this.nowPivot[0], this.nowPivot[1], this.nowPivot[2], glow);
      this.axis.push(this.nowAxis[0], this.nowAxis[1], this.nowAxis[2], this.nowAxis[3]);
      this.beat.push(this.nowBeat[0], this.nowBeat[1], this.nowBeat[2]);
    }
  }

  private stamp(points: Float32Array, paint: Tint | ((triangle: number) => Tint), place: V3, turn: V3, scale: V3, back = false): void {
    // Tiny differences in brightness make each part look painted by hand.
    const shade = 0.97 + ((this.count++ * 0.618) % 1) * 0.06;
    this.at(place, turn, scale, () => {
      for (let i = 0; i < points.length; i += 9) {
        const tint = typeof paint === 'function' ? paint(i / 9) : paint;
        const [a, b, c] = [0, 3, 6].map((k): V3 => [points[i + k], points[i + k + 1], points[i + k + 2]]);
        this.face(a, b, c, tint, shade);
        if (back) this.face(a, c, b, tint, shade);
      }
    });
  }

  private sides(count: number): number {
    return this.low ? Math.max(4, Math.round(count * 0.6)) : count;
  }

  box(size: V3, tint: Tint, at: V3, turn: V3 = [0, 0, 0]): void {
    this.stamp(mold('box', () => new THREE.BoxGeometry(1, 1, 1)), tint, at, turn, size);
  }
  tube(top: number, bottom: number, height: number, tint: Tint, at: V3, turn: V3 = [0, 0, 0], sides = 8): void {
    const n = this.sides(sides);
    this.stamp(mold(`tube/${top}/${bottom}/${height}/${n}`, () => new THREE.CylinderGeometry(top, bottom, height, n)), tint, at, turn, [1, 1, 1]);
  }
  /** Like `tube`, open at both ends and painted in stripes that run from top to bottom. */
  stripes(top: number, bottom: number, height: number, tints: readonly Tint[], at: V3, turn: V3 = [0, 0, 0], sides = 8, back = false): void {
    const per = top === 0 || bottom === 0 ? 1 : 2;
    this.stamp(mold(`open/${top}/${bottom}/${height}/${sides}`, () => new THREE.CylinderGeometry(top, bottom, height, sides, 1, true)), (i) => pick(tints, i / per), at, turn, [1, 1, 1], back);
  }
  ball(radius: number | V3, tint: Tint, at: V3, detail = 1, turn: V3 = [0, 0, 0]): void {
    const d = this.low ? Math.max(0, detail - 1) : detail;
    this.stamp(mold(`ball/${d}`, () => new THREE.IcosahedronGeometry(1, d)), tint, at, turn, typeof radius === 'number' ? [radius, radius, radius] : radius);
  }
  /** Eight faces: berries, beads and far fruit. */
  bead(radius: number | V3, tint: Tint, at: V3): void {
    this.stamp(mold('bead', () => new THREE.OctahedronGeometry(1, 0)), tint, at, [0, 0.5, 0], typeof radius === 'number' ? [radius, radius, radius] : radius);
  }
  /** A turned pot. `tints` paint the bands from the bottom up. */
  lathe(profile: [number, number][], tints: readonly Tint[], at: V3, sides = 10, turn: V3 = [0, 0, 0], scale: number | V3 = 1): void {
    const n = this.sides(sides);
    const bands = profile.length - 1;
    this.stamp(
      mold(`lathe/${profile.join()}/${n}`, () => new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), n)),
      (i) => pick(tints, Math.floor(i / 2) % bands), at, turn, typeof scale === 'number' ? [scale, scale, scale] : scale, true,
    );
  }
  /** A flat outline with real thickness, like a cut-out toy. */
  cut(outline: [number, number][], depth: number, tint: Tint, at: V3 = [0, 0, 0], turn: V3 = [0, 0, 0]): void {
    const points = mold(`cut/${outline.join()}/${depth}`, () => {
      const solid = new THREE.ExtrudeGeometry(new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y))), { depth, bevelEnabled: false });
      return solid.translate(0, 0, -depth / 2);
    });
    this.stamp(points, tint, at, turn, [1, 1, 1]);
  }
  /** A flat card facing +Z. */
  card(size: [number, number], tint: Tint, at: V3, turn: V3 = [0, 0, 0], back = false): void {
    this.stamp(mold('card', () => new THREE.PlaneGeometry(1, 1)), tint, at, turn, [size[0], size[1], 1], back);
  }
  /** A flat plate facing +Z. */
  disc(radius: number | [number, number], tint: Tint, at: V3, turn: V3 = [0, 0, 0], sides = 8, back = false): void {
    const [rx, ry] = typeof radius === 'number' ? [radius, radius] : radius;
    this.stamp(mold(`disc/${sides}`, () => new THREE.CircleGeometry(1, sides)), tint, at, turn, [rx, ry, 1], back);
  }
  hoop(radius: number, thick: number, tint: Tint, at: V3, turn: V3 = [0, 0, 0], arc = Math.PI * 2, steps = 14): void {
    const n = this.sides(steps);
    this.stamp(mold(`hoop/${radius}/${thick}/${arc}/${n}`, () => new THREE.TorusGeometry(radius, thick, this.low ? 3 : 5, n, arc)), tint, at, turn, [1, 1, 1]);
  }
  /** A straight pole between two points. */
  rod(from: V3, to: V3, thick: number, tint: Tint, sides = 4): void {
    const way = new THREE.Vector3(to[0] - from[0], to[1] - from[1], to[2] - from[2]);
    const long = way.length();
    const turn = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), way.divideScalar(long || 1)));
    this.stamp(
      mold(`rod/${sides}`, () => new THREE.CylinderGeometry(1, 1, 1, sides, 1, true)), tint,
      [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2], [turn.x, turn.y, turn.z], [thick, long, thick],
    );
  }
  /** A painted truck-art flower facing +Z. */
  flower(radius: number, petals: Tint, heart: Tint, at: V3, turn: V3 = [0, 0, 0]): void {
    this.at(at, turn, radius, () => {
      if (this.low) this.disc(1, petals, [0, 0, 0], [0, 0, 0], 6);
      else for (let i = 0; i < 6; i += 1) this.disc([0.4, 0.4], petals, [Math.cos(i * 1.047) * 0.62, Math.sin(i * 1.047) * 0.62, 0], [0, 0, 0], 6);
      this.disc(0.42, heart, [0, 0, 0.03], [0, 0, 0], 6);
    });
  }
  /** Bunting or bulbs hanging between two points, swinging a little. */
  garland(from: V3, to: V3, sag: number, tints: readonly Tint[], style: 'flags' | 'bulbs' | 'marigolds' = 'flags', gap = 0.55): void {
    const long = Math.hypot(to[0] - from[0], to[2] - from[2]);
    const count = Math.max(3, Math.round(long / (this.low ? gap * 1.8 : gap)));
    const spot = (u: number): V3 => [from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u - Math.sin(Math.PI * u) * sag, from[2] + (to[2] - from[2]) * u];
    const turn = Math.atan2(-(to[2] - from[2]), to[0] - from[0]);
    const pieces = this.low ? 2 : 4;
    for (let i = 0; i < pieces; i += 1) this.rod(spot(i / pieces), spot((i + 1) / pieces), 0.018, INK, 3);
    for (let i = 0; i < count; i += 1) {
      const place = spot((i + 0.5) / count);
      const tint = pick(tints, i);
      if (style === 'bulbs') this.bead(0.09, tint, [place[0], place[1] - 0.08, place[2]]);
      else if (style === 'marigolds') this.bead(0.12, tint, place);
      else this.at(place, turn, 1, () => this.move({ axis: [1, 0, 0], by: 0.45, speed: 2.4, phase: i * 0.8 }, [0, 0, 0], () => {
        const [a, b, c]: V3[] = [[-gap * 0.42, 0, 0], [gap * 0.42, 0, 0], [0, -gap * 0.85, 0]];
        this.face(a, c, b, tint);
        this.face(a, b, c, tint);
      }));
    }
  }
  /** Small round puffs that keep rising: steam, smoke, sparks or splashes. */
  puffs(at: V3, drift: V3, size: number, tint: Tint, count = 6, speed = 0.45, spread = 0.2): void {
    const n = this.low ? Math.ceil(count / 2) : count;
    for (let i = 0; i < n; i += 1) {
      const a = i * 2.4;
      const start: V3 = [at[0] + Math.cos(a) * spread, at[1], at[2] + Math.sin(a) * spread];
      const way: V3 = [drift[0] + Math.cos(a) * spread, drift[1], drift[2] + Math.sin(a) * spread];
      this.move({ kind: 'rise', axis: way, speed, phase: i / n }, start, () => this.ball(size * (0.8 + (i % 3) * 0.2), tint, start, 0));
    }
  }

  geometry(): THREE.BufferGeometry {
    const made = new THREE.BufferGeometry();
    const set = (name: string, list: number[], size: number) => made.setAttribute(name, new THREE.BufferAttribute(new Float32Array(list), size));
    set('position', this.position, 3);
    set('normal', this.normal, 3);
    set('color', this.color, 3);
    set('aPivot', this.pivot, 4);
    set('aAxis', this.axis, 4);
    set('aBeat', this.beat, 3);
    return made;
  }
}

const MOVE = /* glsl */ `
attribute vec4 aPivot;
attribute vec4 aAxis;
attribute vec3 aBeat;
uniform float uTime;
uniform float uHeat;
vec3 lively(vec3 p) {
  float wave = uTime * aBeat.x + aBeat.y;
  #ifdef USE_INSTANCING
    wave += float(gl_InstanceID) * 1.7;
  #endif
  if (aAxis.w > 1.5) {
    float age = fract(wave);
    return aPivot.xyz + (p - aPivot.xyz) * sin(3.14159 * age) + aAxis.xyz * age;
  }
  float size = length(aAxis.xyz);
  if (size > 0.0001) {
    float angle = aAxis.w > 0.5 ? wave : sin(wave) * size;
    vec3 k = aAxis.xyz / size;
    vec3 v = p - aPivot.xyz;
    p = aPivot.xyz + v * cos(angle) + cross(k, v) * sin(angle) + k * dot(k, v) * (1.0 - cos(angle));
  }
  p.y += aBeat.z > 0.0 ? abs(sin(wave)) * aBeat.z : sin(wave) * aBeat.z;
  p.x += uHeat * step(p.z, -13.0) * clamp(p.y * 0.4, 0.0, 1.0) * sin(p.y * 2.4 + uTime * 3.0);
  return p;
}`;

/** Holds one board together: its meshes, clock, and everything to free at the end. */
export class Diorama {
  readonly root = new THREE.Group();
  /** Everything that stays in one place. */
  readonly pile: Pile;
  /** Light painted on top of the scene: halos, lamp pools and reflections. */
  readonly shine = new Shine();
  readonly time = { value: 0 };
  readonly random: () => number;
  private heat = { value: 0 };
  private junk = new Set<{ dispose(): void }>();
  private ticks: ((t: number, dt: number) => void)[] = [];
  private paint: THREE.MeshLambertMaterial;
  private shadow: THREE.MeshDepthMaterial;
  /** People who ask for less movement get a slow, quiet board. */
  private pace = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.2 : 1;

  constructor(readonly low: boolean, seed: number) {
    this.pile = new Pile(low);
    this.random = seeded(seed);
    const lively = (material: THREE.Material) => {
      material.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = this.time;
        shader.uniforms.uHeat = this.heat;
        shader.vertexShader = shader.vertexShader
          .replace('#include <common>', `#include <common>\n${MOVE}\nvarying float vGlow;`)
          .replace('#include <begin_vertex>', 'vec3 transformed = lively(position);\nvGlow = aPivot.w;');
        shader.fragmentShader = shader.fragmentShader
          .replace('#include <common>', '#include <common>\nvarying float vGlow;')
          .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vColor.rgb * vGlow;');
      };
      return this.own(material);
    };
    this.paint = lively(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })) as THREE.MeshLambertMaterial;
    this.shadow = lively(new THREE.MeshDepthMaterial({ side: THREE.BackSide })) as THREE.MeshDepthMaterial;
  }

  /** Hot air: far things at the back of the table wobble by this much. */
  shimmer(amount: number): void {
    this.heat.value = this.pace === 1 ? amount : 0;
  }
  own<T extends { dispose(): void }>(item: T): T {
    this.junk.add(item);
    return item;
  }
  tick(run: (t: number, dt: number) => void): void {
    this.ticks.push(run);
  }
  /** Turns a heap into one mesh. It belongs to `parent`, so it can be moved as a whole. */
  mesh(pile: Pile, parent: THREE.Object3D = this.root): THREE.Mesh {
    const made = new THREE.Mesh(this.own(pile.geometry()), this.paint);
    return this.dress(made, parent);
  }
  /** Many copies of one heap that each go their own way. */
  crowd(pile: Pile, count: number): THREE.InstancedMesh {
    const made = new THREE.InstancedMesh(this.own(pile.geometry()), this.paint, count);
    made.frustumCulled = false;
    this.own(made);
    return this.dress(made, this.root);
  }
  private dress<T extends THREE.Mesh>(made: T, parent: THREE.Object3D): T {
    made.customDepthMaterial = this.shadow;
    made.castShadow = true;
    made.receiveShadow = true;
    parent.add(made);
    return made;
  }
  /** Copies walk one behind another along a loop. They face the way they go. */
  parade(pile: Pile, count: number, loop: Loop, speed: number, lift: (t: number, i: number) => number = () => 0): void {
    const herd = this.crowd(pile, count);
    const [spot, one, size] = [new THREE.Object3D(), new THREE.Vector3(1, 1, 1), loop.length];
    this.tick((t) => {
      for (let i = 0; i < count; i += 1) {
        const [x, y, z, heading] = loop.at((t * speed) / size + i / count);
        spot.position.set(x, y + lift(t, i), z);
        spot.rotation.y = heading;
        spot.scale.copy(one);
        spot.updateMatrix();
        herd.setMatrixAt(i, spot.matrix);
      }
      herd.instanceMatrix.needsUpdate = true;
    });
  }

  done(look: Look, touch: Record<string, THREE.Object3D>): Scenery {
    this.mesh(this.pile);
    const light = this.shine.mesh(this.time);
    if (light) {
      this.root.add(light);
      this.own(light.geometry);
      this.own(light.material as THREE.Material);
    }
    const update = (t: number, dt: number): void => {
      this.time.value = t * this.pace;
      for (const run of this.ticks) run(t * this.pace, dt * this.pace);
    };
    update(0, 0);
    return {
      root: this.root, look, touch, update,
      dispose: () => {
        this.junk.forEach((item) => item.dispose());
        this.junk.clear();
        this.root.removeFromParent();
      },
    };
  }
}

/** Soft patches of light, all in one draw call. */
export class Shine {
  private position: number[] = [];
  private uv: number[] = [];
  private color: number[] = [];

  /** @param wobble 0 is still. 1 breaks the light up like a reflection on moving water. */
  add(at: V3, size: [number, number], color: string, power = 1, turn: V3 = [-Math.PI / 2, 0, 0], wobble = 0): void {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...turn)), new THREE.Vector3(size[0], size[1], 1));
    const [r, g, b] = rgb(color);
    for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) {
      const p = new THREE.Vector3(u - 0.5, v - 0.5, 0).applyMatrix4(m);
      this.position.push(p.x, p.y, p.z);
      this.uv.push(u, v);
      this.color.push(r * power, g * power, b * power, wobble);
    }
  }
  mesh(time: { value: number }): THREE.Mesh | null {
    if (!this.position.length) return null;
    const made = new THREE.BufferGeometry();
    made.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.position), 3));
    made.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(this.uv), 2));
    made.setAttribute('aTint', new THREE.BufferAttribute(new Float32Array(this.color), 4));
    const light = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uTime: time },
      vertexShader: 'attribute vec4 aTint; varying vec4 vTint; varying vec2 vUv; varying vec3 vSpot; void main() { vTint = aTint; vUv = uv; vSpot = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform float uTime; varying vec4 vTint; varying vec2 vUv; varying vec3 vSpot;
        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          p.x += vTint.w * (sin((vSpot.z + vSpot.y) * 5.0 + uTime * 2.2) * 0.28 + sin((vSpot.z + vSpot.y) * 11.0 - uTime * 3.1) * 0.14);
          float fade = pow(max(0.0, 1.0 - length(p)), 1.5);
          fade *= 1.0 - vTint.w * 0.55 * step(0.25, sin(vSpot.z * 7.0 + sin(vSpot.x * 2.0) + uTime * 1.6));
          gl_FragColor = vec4(vTint.rgb * fade, fade);
          #include <colorspace_fragment>
        }`,
    });
    const mesh = new THREE.Mesh(made, light);
    mesh.renderOrder = 5;
    // Light must not catch taps that were meant for the things under it.
    mesh.raycast = () => {};
    return mesh;
  }
}

/** A closed path for things that walk, sail or fly. */
export interface Loop {
  length: number;
  at(lap: number): [x: number, y: number, z: number, heading: number];
}
export function oval(x: number, z: number, rx: number, rz: number, y = 0, back = false): Loop {
  const way = back ? -1 : 1;
  return {
    length: Math.PI * 2 * Math.sqrt((rx * rx + rz * rz) / 2),
    at(lap) {
      const a = lap * Math.PI * 2 * way;
      return [x + Math.cos(a) * rx, y, z + Math.sin(a) * rz, Math.atan2(-Math.cos(a) * rz * way, -Math.sin(a) * rx * way)];
    },
  };
}
/** Straight across the table, then again from the start. */
export function street(from: V3, to: V3): Loop {
  const long = Math.hypot(to[0] - from[0], to[2] - from[2]);
  const heading = Math.atan2(-(to[2] - from[2]), to[0] - from[0]);
  return {
    length: long,
    at(lap) {
      const u = ((lap % 1) + 1) % 1;
      return [from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u, from[2] + (to[2] - from[2]) * u, heading];
    },
  };
}

export interface Pad {
  x: number;
  z: number;
  r: number;
}
export interface Stand extends Pad {
  y: number;
}
/** Everything the board part puts beside its road: buildings, the models of special tiles, and both legs of each gate. */
export const stands = (road: Road): Stand[] =>
  road.plots.flatMap((plot, i): Stand[] => {
    if (i % CITY_TILES) return [{ x: plot.x, y: plot.y, z: plot.z, r: isPlaceTile(i) ? 1.25 : 1.15 }];
    const tile = road.tiles[i];
    return [1, -1].map((side) => ({ x: tile.x + Math.sin(tile.heading) * 1.85 * side, y: tile.y, z: tile.z + Math.cos(tile.heading) * 1.85 * side, r: 0.55 }));
  });
/** Keeps track of what already stands where, so nothing ever covers the road, a building or another prop. */
export class Room {
  private taken: Pad[] = [];
  /** @param dry says whether something of this radius may stand here at all, for example not in the sea. */
  constructor(readonly road: Road, private dry: (x: number, z: number, r: number) => boolean = () => true) {
    this.taken.push(...stands(road));
  }

  open(x: number, z: number, r: number): boolean {
    return this.taken.every((pad) => Math.hypot(pad.x - x, pad.z - z) > pad.r + r) && this.dry(x, z, r) && this.road.free(x, z, r);
  }
  block(x: number, z: number, r: number): void {
    this.taken.push({ x, z, r });
  }
  /** True when something this tall and wide would cover the lettering of a tile or a building. The camera sees the ground behind it. */
  covers(x: number, z: number, tall: number, wide = 0): boolean {
    for (let y = Math.min(0.8, tall); y < tall + 0.4; y += 0.4) {
      const back = z - Math.min(y, tall) * 0.85;
      if (this.road.clearance(x, back) < this.road.half + wide * 0.75) return true;
      if (stands(this.road).some((stand) => stand.r > 1 && stand.z < z && Math.hypot(stand.x - x, stand.z - back) < 0.7 + wide * 0.75)) return true;
    }
    return false;
  }
  /** The free spot closest to where you would like it, or null. It is reserved at once. Give `tall` for things that must not cover a tile. */
  claim(x: number, z: number, r: number, reach = 6, tall = 0, wide = r): Pad | null {
    for (let away = 0; away <= reach; away += 0.5) {
      const steps = away === 0 ? 1 : Math.ceil(away * 5);
      for (let i = 0; i < steps; i += 1) {
        const a = (i / steps) * Math.PI * 2 + away;
        const [px, pz] = [x + Math.cos(a) * away, z + Math.sin(a) * away];
        if (Math.abs(px) > 34 || pz < -21 || pz > 15.2 - r || !this.open(px, pz, r) || (tall && this.covers(px, pz, tall, wide))) continue;
        this.block(px, pz, r);
        return { x: px, z: pz, r };
      }
    }
    return null;
  }
  /** Runs `draw` at the closest free spot, or not at all. */
  place(x: number, z: number, r: number, draw: (at: V3, pad: Pad) => void, reach = 6, tall = 0, wide = r): boolean {
    const pad = this.claim(x, z, r, reach, tall, wide);
    if (pad) draw([pad.x, 0, pad.z], pad);
    return !!pad;
  }
  /** The roomiest spot inside the loop of the road. */
  heart(): Pad {
    let best: Pad = { x: 0, z: 0, r: 0 };
    for (let x = -12; x <= 12; x += 1) {
      for (let z = -7; z <= 7; z += 0.5) {
        let r = best.r + 0.01 + Math.abs(x) * 0.12;
        if (!this.road.free(x, z, r)) continue;
        while (this.road.free(x, z, r + 0.25)) r += 0.25;
        r -= Math.abs(x) * 0.12;
        if (r > best.r) best = { x, z, r };
      }
    }
    return { ...best, r: best.r + Math.abs(best.x) * 0.12 };
  }
  /** The biggest oval of this shape around a point that a walker of radius `r` can follow. It is reserved. */
  track(x: number, z: number, rx: number, rz: number, r: number, back = false): Loop | null {
    for (let size = 1; size > 0.45; size -= 0.08) {
      const spots = Array.from({ length: 28 }, (_, i) => [x + Math.cos((i / 28) * Math.PI * 2) * rx * size, z + Math.sin((i / 28) * Math.PI * 2) * rz * size]);
      if (!spots.every(([px, pz]) => this.open(px, pz, r))) continue;
      spots.forEach(([px, pz]) => this.block(px, pz, r));
      return oval(x, z, rx * size, rz * size, 0, back);
    }
    return null;
  }
}

/** True when the road leaves one big open hall in the middle, as the rectangle does. It becomes the showpiece of the board. */
export const hall = (road: Road): boolean => [-8.5, 0, 8.5].every((x) => road.free(x, 0, 4.2));

/** Close lines over the table and wide ones outside it. */
export function lines(from: number, to: number, step: number, outside: number[]): number[] {
  const inner = Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step);
  return [...outside.filter((v) => v < from), ...inner, ...outside.filter((v) => v > to)].sort((a, b) => a - b);
}
export const FAR_X = [-64, -52, -44, -38, -33, 33, 38, 44, 52, 64];
export const FAR_Z = [-30, 24, 32, 44, 60];

/** The floor of the board as a grid of painted triangles. */
export function terrain(pile: Pile, xs: number[], zs: number[], height: (x: number, z: number) => number, color: (x: number, z: number, y: number, steep: number) => Tint | null): void {
  const rows = zs.map((z) => xs.map((x) => height(x, z)));
  for (let j = 0; j < zs.length - 1; j += 1) {
    for (let i = 0; i < xs.length - 1; i += 1) {
      const p = (di: number, dj: number): V3 => [xs[i + di], rows[j + dj][i + di], zs[j + dj]];
      const [a, b, c, d] = [p(0, 0), p(1, 0), p(1, 1), p(0, 1)];
      const paint = (u: V3, v: V3, w: V3) => {
        const low = Math.min(u[1], v[1], w[1]);
        const tint = color((u[0] + v[0] + w[0]) / 3, (u[2] + v[2] + w[2]) / 3, (u[1] + v[1] + w[1]) / 3, Math.max(u[1], v[1], w[1]) - low);
        if (tint) pile.face(u, w, v, tint);
      };
      // Turning every other square hides the grid.
      if ((i + j) % 2) {
        paint(a, b, c);
        paint(a, c, d);
      } else {
        paint(a, b, d);
        paint(b, c, d);
      }
    }
  }
}

/** A painted sky that curves around the back of the table like the backdrop of a small theatre. */
export function backdrop(diorama: Diorama, bands: [height: number, color: string][]): void {
  const steps = diorama.low ? 14 : 26;
  const [position, color]: number[][] = [[], []];
  const corner = (i: number, k: number) => {
    const a = -0.2 + (i / steps) * (Math.PI + 0.4);
    position.push(54 * Math.cos(a), bands[k][0], 11 - 34 * Math.sin(a));
    color.push(...rgb(bands[k][1]));
  };
  for (let i = 0; i < steps; i += 1) {
    for (let k = 0; k < bands.length - 1; k += 1) for (const [di, dk] of [[0, 0], [0, 1], [1, 1], [0, 0], [1, 1], [1, 0]]) corner(i + di, k + dk);
  }
  const shape = diorama.own(new THREE.BufferGeometry());
  shape.setAttribute('position', new THREE.BufferAttribute(new Float32Array(position), 3));
  shape.setAttribute('color', new THREE.BufferAttribute(new Float32Array(color), 3));
  const mesh = new THREE.Mesh(shape, diorama.own(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, toneMapped: false, side: THREE.FrontSide })));
  mesh.renderOrder = -1;
  diorama.root.add(mesh);
}

export interface SeaOptions {
  /** Distance to land: more than 0 is water, less than 0 is dry. */
  shore: (x: number, z: number) => number;
  level?: number;
  xs: number[];
  zs: number[];
  shallow: string;
  deep: string;
  foam?: string;
  /** Height of the waves. */
  wave?: number;
  /** Rings where raindrops land. */
  rain?: boolean;
  glow?: number;
  /** Width of the foam along the shore. 1 suits a sea, less suits a pool. */
  lace?: number;
  /** Cuts the water off exactly at the shore line, for floors that do not slope under it. */
  cut?: boolean;
}
/** Water with waves that roll toward the land, wherever the land is. */
export function sea(diorama: Diorama, options: SeaOptions): THREE.Mesh {
  const { shore, xs, zs, level = -0.2, wave = 0.3 } = options;
  const [position, near]: number[][] = [[], []];
  const far = zs.map((z) => xs.map((x) => shore(x, z)));
  for (let j = 0; j < zs.length - 1; j += 1) {
    for (let i = 0; i < xs.length - 1; i += 1) {
      const square: [number, number][] = [[i, j], [i, j + 1], [i + 1, j + 1], [i, j], [i + 1, j + 1], [i + 1, j]];
      if (square.every(([a, b]) => far[b][a] < -0.5)) continue;
      const split: [number, number][] = (i + j) % 2 ? square : [[i, j], [i, j + 1], [i + 1, j], [i + 1, j], [i, j + 1], [i + 1, j + 1]];
      for (const [a, b] of split) {
        position.push(xs[a], level, zs[b]);
        near.push(clamp(far[b][a], -2, 12));
      }
    }
  }
  const shape = diorama.own(new THREE.BufferGeometry());
  shape.setAttribute('position', new THREE.BufferAttribute(new Float32Array(position), 3));
  shape.setAttribute('aShore', new THREE.BufferAttribute(new Float32Array(near), 1));
  shape.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(position.length).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  const water = diorama.own(new THREE.MeshLambertMaterial({ flatShading: true }));
  water.defines = { ...(options.rain ? { RAIN: '' } : {}), ...(options.cut ? { CUT: '' } : {}) };
  const uniforms = {
    uTime: diorama.time, uWave: { value: wave }, uGlow: { value: options.glow ?? 0.12 }, uLace: { value: options.lace ?? 1 },
    uShallow: { value: new THREE.Color(options.shallow) }, uDeep: { value: new THREE.Color(options.deep) }, uFoam: { value: new THREE.Color(options.foam ?? '#ffffff') },
  };
  water.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aShore; uniform float uTime; uniform float uWave; varying float vShore; varying vec2 vSpot;')
      .replace('#include <begin_vertex>', `vec3 transformed = position;
        vShore = aShore; vSpot = position.xz;
        float swell = smoothstep(0.2, 3.5, aShore) * uWave;
        transformed.y += swell * (sin(aShore * 1.15 + uTime * 1.25) + 0.5 * sin(position.x * 0.7 + uTime * 0.9) + 0.4 * sin(position.z * 1.1 - position.x * 0.4 + uTime * 1.4));`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float uTime; uniform float uGlow; uniform float uLace; uniform vec3 uShallow; uniform vec3 uDeep; uniform vec3 uFoam; varying float vShore; varying vec2 vSpot;
        float drops(vec2 p, float beat) {
          vec2 cell = floor(p);
          vec2 luck = fract(sin(vec2(dot(cell, vec2(127.1, 311.7)), dot(cell, vec2(269.5, 183.3)))) * 43758.5453);
          float age = fract(uTime * beat + luck.x * 7.0);
          float ring = abs(length(p - cell - 0.3 - luck * 0.4) - age * 0.42);
          return smoothstep(0.045, 0.015, ring) * (1.0 - age) * step(0.45, luck.y);
        }`)
      .replace('#include <color_fragment>', `
        #ifdef CUT
          if (vShore < 0.0) discard;
        #endif
        float wobble = sin(vSpot.x * 1.7 + uTime) * 0.22 + sin(vSpot.y * 2.3 - uTime * 0.7) * 0.18 + sin(vSpot.x * 4.1 + vSpot.y * 3.3) * 0.12;
        vec3 water = mix(uShallow, uDeep, smoothstep(0.2, 7.5, vShore + wobble * 1.5));
        float roll = floor((vShore * 1.15 + uTime * 1.25) / 6.2832) * 2.1;
        float along = 0.65 * sin(vSpot.x * 0.61 + sin(vSpot.y * 0.8) * 1.4 + roll) + 0.55 * sin(vSpot.x * 1.07 - roll * 1.7);
        float crest = smoothstep(0.88, 0.94, sin(vShore * 1.15 + uTime * 1.25 + wobble * 0.7)) * smoothstep(-0.45, 0.05, along) * smoothstep(0.7, 1.6, vShore);
        float lace = 1.0 - smoothstep(0.3 * uLace, 0.38 * uLace, vShore - (0.3 * sin(uTime * 1.25) - wobble * 0.5) * uLace);
        float foam = max(crest, lace);
        #ifdef RAIN
          foam = lace * 0.5 + 0.6 * max(drops(vSpot * 0.95, 0.8), drops(vSpot * 1.5 + 4.7, 0.65));
        #endif
        diffuseColor.rgb = mix(water, uFoam, clamp(foam, 0.0, 1.0));`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * uGlow;');
  };
  const mesh = new THREE.Mesh(shape, water);
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  diorama.root.add(mesh);
  return mesh;
}

/** A floor painted on a canvas. `draw` works in board units with 0, 0 in the middle of the table. `left` and `back` cut it off where water begins. */
export function paintedFloor(diorama: Diorama, wide: number, deep: number, y: number, draw: (pen: CanvasRenderingContext2D) => void, options: { round?: boolean; left?: number; back?: number } = {}): THREE.Mesh {
  const dots = diorama.low ? 22 : 40;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(wide * dots);
  canvas.height = Math.round(deep * dots);
  const pen = canvas.getContext('2d')!;
  pen.scale(dots, dots);
  pen.translate(wide / 2, deep / 2);
  draw(pen);
  const picture = diorama.own(new THREE.CanvasTexture(canvas));
  picture.colorSpace = THREE.SRGBColorSpace;
  picture.anisotropy = diorama.low ? 2 : 8;
  const shape = diorama.own(options.round ? new THREE.CircleGeometry(0.5, diorama.low ? 32 : 64) : new THREE.PlaneGeometry(1, 1));
  shape.rotateX(-Math.PI / 2).scale(wide, 1, deep);
  const [spots, uv] = [shape.getAttribute('position'), shape.getAttribute('uv')];
  for (let i = 0; i < spots.count; i += 1) {
    const [x, z] = [Math.max(options.left ?? -wide, spots.getX(i)), Math.max(options.back ?? -deep, spots.getZ(i))];
    spots.setXYZ(i, x, 0, z);
    uv.setXY(i, x / wide + 0.5, 0.5 - z / deep);
  }
  const mesh = new THREE.Mesh(shape, diorama.own(new THREE.MeshLambertMaterial({ map: picture })));
  mesh.position.y = y;
  mesh.receiveShadow = true;
  diorama.root.add(mesh);
  return mesh;
}

/** Holds up raised pieces of road and raised building plots. */
export function flyover(pile: Pile, road: Road, tints: { wall: Tint[]; pier: Tint; band: Tint[] }): void {
  const samples = Array.from({ length: 300 }, (_, i) => road.at(i / 300));
  const under = (x: number, z: number, y: number, r: number) => samples.some((s) => s.y < y - 1.4 && Math.hypot(s.x - x, s.z - z) < road.half + r);
  const steps = Math.round(road.length / 1.1);
  for (let i = 0; i < steps; i += 1) {
    const [here, next] = [road.at(i / steps), road.at((i + 1) / steps)];
    if (here.y > 0.08 && here.y < 1.25) {
      // Low ramps get a solid painted wall down to the ground.
      for (const side of [1, -1]) {
        const foot = (s: typeof here): V3 => [s.x + Math.sin(s.heading) * 1.3 * side, 0, s.z + Math.cos(s.heading) * 1.3 * side];
        const [a, b] = [foot(here), foot(next)];
        const top = (p: V3, y: number): V3 => [p[0], Math.max(0, y - 0.06), p[2]];
        const [c, d] = [top(b, next.y), top(a, here.y)];
        const tint = pick(tints.wall, i);
        if (side > 0) { pile.face(a, b, c, tint); pile.face(a, c, d, tint); } else { pile.face(b, a, c, tint); pile.face(c, a, d, tint); }
      }
    }
    if (here.y >= 1.25 && i % 3 === 0 && !under(here.x, here.z, here.y, 0.5)) {
      const tall = here.y - 0.5;
      pile.at([here.x, 0, here.z], here.heading, 1, () => {
        pile.box([0.5, 0.26, 2.5], tints.pier, [0, here.y - 0.36, 0]);
        pile.tube(0.3, 0.36, tall, tints.pier, [0, tall / 2, 0], undefined, 8);
        pile.tube(0.62, 0.36, 0.42, pick(tints.band, i / 3 + 1), [0, tall - 0.1, 0], undefined, 8);
        pile.tube(0.4, 0.42, 0.34, pick(tints.band, i / 3), [0, tall * 0.42, 0], undefined, 8);
        pile.tube(0.46, 0.56, 0.22, pick(tints.band, i / 3 + 2), [0, 0.11, 0], undefined, 8);
      });
    }
  }
  stands(road).forEach((stand, i) => {
    if (stand.y < 0.12) return;
    const { x, y, z, r } = stand;
    const sides = r < 1 ? 5 : 8;
    const thick = Math.min(0.3, y);
    pile.tube(r + 0.07, r - 0.05, thick, tints.pier, [x, y - thick / 2 - 0.02, z], undefined, sides);
    if (r > 1) pile.tube(r + 0.13, r + 0.13, 0.1, pick(tints.band, i), [x, y - 0.12, z], undefined, sides);
    const tall = y - 0.3;
    if (tall <= 0) return;
    const wide = tall < 1 ? r - 0.1 : r * 0.36;
    if (!under(x, z, y, wide + 0.1)) pile.tube(wide, wide * 1.3, tall, pick(tints.wall, i), [x, tall / 2, z], undefined, sides);
    else {
      const side = road.tiles.reduce((best, tile) => (Math.hypot(tile.x - x, tile.y - y, tile.z - z) < Math.hypot(best.x - x, best.y - y, best.z - z) ? tile : best));
      pile.rod([x, y - 0.35, z], [side.x, y - 0.4, side.z], 0.2, tints.pier, 6);
    }
  });
}
