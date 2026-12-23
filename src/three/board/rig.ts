import * as THREE from 'three';
import type { P3 } from '../../content/road';
import { clamp, mix } from './moves';
import { Spring, aim, type Aim } from './view';

export interface Insets {
  top: number;
  right: number;
  bottom: number;
  left: number;
}
/** Smallest size, in pixels per board unit, at which place names can still be read. */
const READABLE = 21;

/** The camera and how it moves. Everything goes through springs, so it never jumps and never gets lost. */
export class Rig {
  readonly eye = new THREE.PerspectiveCamera(32, 1, 1, 420);
  /** Quarter turn for upright screens, so the long side of the board runs up the screen. */
  turn = 0;
  scale = 1;
  calm = false;
  private springs = { x: new Spring(0), y: new Spring(0), z: new Spring(0), far: new Spring(Math.log(50)), yaw: new Spring(0), pitch: new Spring(0.9) };
  private points: P3[] = [];
  private box = { x0: -20, x1: 20, z0: -12, z1: 12 };
  private wide = 1;
  private high = 1;
  private size = { w: 1, h: 1 };
  private fitted: Aim = { target: [0, 0, 0], far: 50 };
  private pitch = 0.9;
  private rattle = 0;
  private fresh = true;
  /** What the host chose to look at. The camera comes back here after every ride. */
  private held: { x: number; z: number; far: number } | null = null;

  /** @param points Everything the overview must show. */
  board(points: P3[]): void {
    this.points = points;
    const [xs, zs] = [points.map((p) => p[0]), points.map((p) => p[2])];
    this.box = { x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) };
    this.fit();
    this.fresh = true;
  }

  /** @returns true when the board was turned and the lettering has to follow. */
  screen(w: number, h: number, insets: Insets): boolean {
    this.size = { w, h };
    const free = { w: Math.max(w * 0.3, w - insets.left - insets.right), h: Math.max(h * 0.3, h - insets.top - insets.bottom) };
    const shape = free.w / free.h;
    const turn = shape < 0.95 ? Math.PI / 2 : 0;
    const turned = turn !== this.turn;
    this.turn = turn;
    // Upright screens need a wider lens, or the camera would stand very far away.
    this.eye.fov = mix(46, 32, clamp((w / h - 0.45) / 0.9, 0, 1));
    this.eye.aspect = w / h;
    this.eye.setViewOffset(w, h, (insets.right - insets.left) / 2, (insets.bottom - insets.top) / 2, w, h);
    const slope = Math.tan((this.eye.fov * Math.PI) / 360);
    this.high = (slope * free.h) / h;
    this.wide = (slope * free.w) / h;
    this.pitch = turn ? 1.08 : mix(1.0, 0.86, clamp((shape - 1.3) / 0.9, 0, 1));
    this.fit();
    if (turned) this.fresh = true;
    return turned;
  }

  private fit(): void {
    if (this.points.length) this.fitted = aim(this.points, this.turn, this.pitch, this.wide, this.high);
  }

  /** Pixels per board unit in the middle of the view. */
  get detail(): number {
    return this.size.h / (2 * Math.exp(this.springs.far.value) * Math.tan((this.eye.fov * Math.PI) / 360));
  }
  private farFor(pixels: number): number {
    return this.size.h / (2 * pixels * Math.tan((this.eye.fov * Math.PI) / 360));
  }

  private go(x: number, y: number, z: number, far: number, yaw: number, pitch: number): void {
    const goals = { x, y, z, far: Math.log(clamp(far, 7, this.fitted.far * 1.7)), yaw, pitch };
    for (const [key, spring] of Object.entries(this.springs) as [keyof typeof goals, Spring][]) {
      if (this.fresh) spring.set(goals[key]);
      else spring.goal = goals[key];
    }
    this.fresh = false;
  }

  hold(): void {
    const { x, z, far } = this.springs;
    this.held = { x: x.goal, z: z.goal, far: Math.exp(far.goal) };
  }
  release(): void {
    this.held = null;
  }

  /** The whole board, or on small screens the readable part around `near`. */
  home(near: THREE.Vector3 | null, all = false): void {
    const { target, far: whole } = this.fitted;
    if (this.held && !all) return this.go(this.held.x, target[1], this.held.z, this.held.far, this.turn, this.pitch);
    const far = (all ? whole : Math.min(whole, this.farFor(READABLE))) / (all ? 1 : this.scale);
    let [x, z] = [target[0], target[2]];
    if (far < whole * 0.97 && near) {
      // Never show more empty table than board.
      const [across, along] = [far * this.wide, (far * this.high) / Math.sin(this.pitch)];
      const [rx, rz] = this.turn ? [along, across] : [across, along];
      const hold = (value: number, low: number, high: number, room: number) => (high - low < room * 2 ? (low + high) / 2 : clamp(value, low + room, high - room));
      x = hold(near.x, this.box.x0 - 1, this.box.x1 + 1, rx);
      z = hold(near.z, this.box.z0 - 1, this.box.z1 + 1, rz);
    }
    this.go(x, target[1], z, far, this.turn, this.pitch);
  }

  /** Close on one point. @param across How many board units fit across the view. */
  watch(at: THREE.Vector3, across: number, pitch = 0.84, yaw = 0): void {
    const far = Math.max(across / 2 / this.wide, (across * 0.3) / this.high);
    this.go(at.x, at.y, at.z, Math.min(far, this.fitted.far), this.turn + yaw, pitch);
  }

  /** Moves the view by screen pixels, like pushing a map. */
  pan(dx: number, dy: number): void {
    const { x, z, yaw, pitch } = this.springs;
    const [side, ahead] = [-dx / this.detail, -dy / this.detail / Math.sin(pitch.value)];
    const [s, c] = [Math.sin(yaw.value), Math.cos(yaw.value)];
    x.goal = clamp(x.goal + side * c + ahead * s, this.box.x0, this.box.x1);
    z.goal = clamp(z.goal - side * s + ahead * c, this.box.z0, this.box.z1);
  }

  /** @param by Above 1 moves closer. @param at Screen point that stays in place. */
  zoom(by: number, at?: { x: number; y: number }): void {
    const { far } = this.springs;
    const before = far.goal;
    far.goal = clamp(far.goal - Math.log(by), Math.log(7), Math.log(this.fitted.far * 1.15));
    if (!at) return;
    const k = 1 - Math.exp(far.goal - before);
    const middle = { x: this.size.w / 2 - (this.eye.view?.offsetX ?? 0), y: this.size.h / 2 - (this.eye.view?.offsetY ?? 0) };
    this.pan(-(at.x - middle.x) * k, -(at.y - middle.y) * k);
  }

  shake(strong: number): void {
    if (!this.calm) this.rattle = Math.min(1, this.rattle + strong);
  }

  /** @param quick Spring strength: about 4 for calm moves and 9 for following a drive. */
  update(t: number, dt: number, quick: number): void {
    for (const spring of Object.values(this.springs)) spring.update(dt, quick, this.calm ? 1 : 0.88);
    const { x, y, z, far, yaw, pitch } = this.springs;
    this.rattle = Math.max(0, this.rattle - dt * 1.9);
    const jolt = this.rattle ** 2;
    const away = Math.exp(far.value);
    const [sp, cp] = [Math.sin(pitch.value), Math.cos(pitch.value)];
    this.eye.position.set(x.value + Math.sin(yaw.value) * cp * away, y.value + sp * away, z.value + Math.cos(yaw.value) * cp * away);
    this.eye.rotation.set(-pitch.value + Math.sin(t * 41) * jolt * 0.016, yaw.value + Math.sin(t * 53 + 1) * jolt * 0.016, Math.sin(t * 37 + 2) * jolt * 0.02, 'YXZ');
    this.eye.updateMatrixWorld();
  }

  get away(): number {
    return Math.exp(this.springs.far.value);
  }
}
