import type { P3 } from '../../content/road';

/** Camera distance and aim that show all `points` inside a view cone. */
export interface Aim {
  target: P3;
  far: number;
}
/** Unit vectors of a camera that looks down at the table. `yaw` 0 looks from the front. */
export function axes(yaw: number, pitch: number): { right: P3; up: P3; back: P3 } {
  const [sy, cy, sp, cp] = [Math.sin(yaw), Math.cos(yaw), Math.sin(pitch), Math.cos(pitch)];
  return { right: [cy, 0, -sy], up: [-sy * sp, cp, -cy * sp], back: [sy * cp, sp, cy * cp] };
}
const dot = (a: P3, b: P3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** @param wide,high Half the view angle as a tangent, sideways and upwards. */
export function aim(points: P3[], yaw: number, pitch: number, wide: number, high: number): Aim {
  const { right, up, back } = axes(yaw, pitch);
  // Each side of the view is a plane. The four tightest planes give the camera position directly.
  const seen = points.map((point) => [dot(point, right), dot(point, up), dot(point, back)]);
  const most = (value: (p: number[]) => number) => Math.max(...seen.map(value));
  const [r, l] = [most(([x, , z]) => x + z * wide), most(([x, , z]) => -x + z * wide)];
  const [t, b] = [most(([, y, z]) => y + z * high), most(([, y, z]) => -y + z * high)];
  const [x, y, z] = [(r - l) / 2, (t - b) / 2, Math.max((r + l) / (2 * wide), (t + b) / (2 * high))];
  const eye = [0, 1, 2].map((axis) => right[axis] * x + up[axis] * y + back[axis] * z) as P3;
  // Aim at the point on the table in the middle of the view.
  const far = Math.max(1, eye[1] / (back[1] || 1));
  return { target: [eye[0] - back[0] * far, 0, eye[2] - back[2] * far], far };
}

/** A value that follows its goal like a stiff spring: quick, smooth and a touch lively. */
export class Spring {
  value: number;
  goal: number;
  speed = 0;
  constructor(value: number) {
    this.value = this.goal = value;
  }
  set(value: number): void {
    this.value = this.goal = value;
    this.speed = 0;
  }
  /** @param quick Higher arrives sooner. 1 / quick is roughly a fifth of the travel time. */
  update(dt: number, quick: number, damp = 0.88): void {
    const steps = Math.max(1, Math.ceil(dt * 120));
    const h = dt / steps;
    for (let i = 0; i < steps; i += 1) {
      this.speed += (quick * quick * (this.goal - this.value) - 2 * damp * quick * this.speed) * h;
      this.value += this.speed * h;
    }
  }
}
