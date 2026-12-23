/**
 * A small rigid-body simulation of one or two cubes thrown onto a floor at y = 0.
 *
 * A whole throw is worked out before it is shown. The dice are only then painted so that the asked numbers end up on
 * top, which is why every roll is a real roll and nothing has to snap into place at the end.
 *
 * Only + - * / and sqrt are used. Those give the same bits in every browser, so a seed always means the same throw.
 */
export const HALF = 0.8;
const STEP = 1 / 240;
const GRAVITY = 34;
const BOUNCE = 0.42;
const GRIP = 0.42;
const INERTIA = (2 / 3) * HALF * HALF;
const LONGEST = 2.6;

export interface Pose {
  /** x, y, z */
  p: number[];
  /** x, y, z, w */
  q: number[];
}
export interface Hit {
  time: number;
  die: number;
  /** Speed into the surface. */
  force: number;
  /** True when two dice knock together. */
  knock: boolean;
}
export interface Roll {
  step: number;
  /** frames[k][die] is the pose at k * step. */
  frames: Pose[][];
  hits: Hit[];
  /** Time each die stops. */
  rest: number[];
  /** Time each die last balanced on an edge, just before its final face went down. */
  tip: number[];
}

interface Body extends Pose {
  v: number[];
  w: number[];
}

function random(seed: number): () => number {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const cross = (a: number[], b: number[]): number[] => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: number[], b: number[]): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const length = (a: number[]): number => Math.sqrt(dot(a, a));

/** Rotation matrix, row by row. */
export function matrix([x, y, z, w]: number[]): number[][] {
  return [
    [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
    [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
    [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)],
  ];
}
const turn = (m: number[][], v: number[]): number[] => [dot(m[0], v), dot(m[1], v), dot(m[2], v)];
const unturn = (m: number[][], v: number[]): number[] => [0, 1, 2].map((k) => m[0][k] * v[0] + m[1][k] * v[1] + m[2][k] * v[2]);

/** How upright the most upright side is. 1 is flat, 0.707 is balanced on an edge, 0.577 on a corner. */
const flatness = (m: number[][]): number => Math.max(Math.abs(m[1][0]), Math.abs(m[1][1]), Math.abs(m[1][2]));

const CORNERS: number[][] = [];
const EDGES: number[][] = [];
for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) for (const z of [-1, 0, 1]) {
  const zeros = [x, y, z].filter((v) => v === 0).length;
  if (zeros === 0) CORNERS.push([x * HALF, y * HALF, z * HALF]);
  if (zeros === 1) EDGES.push([x * HALF, y * HALF, z * HALF]);
}
const PROBES = [...CORNERS, ...EDGES];

const apart = (a: Body, b: Body): number => length([a.p[0] - b.p[0], a.p[1] - b.p[1], a.p[2] - b.p[2]]);

function push(body: Body, arm: number[], impulse: number[], sign: number): void {
  const spin = cross(arm, impulse);
  for (let k = 0; k < 3; k += 1) {
    body.v[k] += sign * impulse[k];
    body.w[k] += (sign * spin[k]) / INERTIA;
  }
}
const speedAt = (body: Body, arm: number[]): number[] => {
  const s = cross(body.w, arm);
  return [body.v[0] + s[0], body.v[1] + s[1], body.v[2] + s[2]];
};

/** Bounce plus friction at one point. `b` is null for the floor. Returns the speed of the hit. */
function collide(a: Body, armA: number[], b: Body | null, armB: number[], n: number[], bounce: number, grip: number): number {
  const va = speedAt(a, armA);
  const vb = b ? speedAt(b, armB) : [0, 0, 0];
  const rel = [va[0] - vb[0], va[1] - vb[1], va[2] - vb[2]];
  const into = dot(rel, n);
  if (into >= 0) return 0;
  const weight = (dir: number[]): number => {
    const [ca, cb] = [cross(armA, dir), cross(armB, dir)];
    return 1 + dot(ca, ca) / INERTIA + (b ? 1 + dot(cb, cb) / INERTIA : 0);
  };
  const jn = (-(1 + (into < -1.2 ? bounce : 0)) * into) / weight(n);
  const slide = [rel[0] - into * n[0], rel[1] - into * n[1], rel[2] - into * n[2]];
  const pace = length(slide);
  const impulse = [n[0] * jn, n[1] * jn, n[2] * jn];
  if (pace > 1e-6) {
    const t = [slide[0] / pace, slide[1] / pace, slide[2] / pace];
    const jt = Math.min(pace / weight(t), grip * jn);
    for (let k = 0; k < 3; k += 1) impulse[k] -= t[k] * jt;
  }
  push(a, armA, impulse, 1);
  if (b) push(b, armB, impulse, -1);
  return -into;
}

export function simulate(seed: number, count: number): Roll | null {
  const rand = random(seed + count * 7919);
  const between = (a: number, b: number): number => a + (b - a) * rand();
  const bodies: Body[] = Array.from({ length: count }, (_, i) => {
    const q = [between(-1, 1), between(-1, 1), between(-1, 1), between(-1, 1)];
    const size = Math.sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2] + q[3] * q[3]);
    return {
      // From a hand at the near right, one die a little behind the other.
      p: [6.2 + i * between(0.4, 1.4), 3.6 + i * between(1.4, 2.2), 2.6 - i * between(0.6, 2.2)],
      q: q.map((v) => v / size),
      v: [between(-9.5, -6.5) - i * 0.6, between(-3, 2), between(-4, -1)],
      w: [between(-9, 2), between(-5, 5), between(6, 15)],
    };
  });
  const frames: Pose[][] = [];
  const hits: Hit[] = [];
  const rest = bodies.map(() => -1);
  const tip = bodies.map(() => 0);
  const calm = bodies.map(() => 0);
  const save = (): void => void frames.push(bodies.map(({ p, q }) => ({ p: [...p], q: [...q] })));
  save();

  for (let time = STEP; time < LONGEST; time += STEP) {
    for (const body of bodies) body.v[1] -= GRAVITY * STEP;
    const turns = bodies.map(({ q }) => matrix(q));
    const floorHit = bodies.map(() => 0);
    let knock = 0;
    for (let round = 0; round < 6; round += 1) {
      bodies.forEach((body, i) => {
        for (const corner of CORNERS) {
          const arm = turn(turns[i], corner);
          if (body.p[1] + arm[1] > 0) continue;
          const force = collide(body, arm, null, [0, 0, 0], [0, 1, 0], BOUNCE, GRIP);
          if (round === 0) floorHit[i] = Math.max(floorHit[i], force);
        }
      });
      if (count < 2 || apart(bodies[0], bodies[1]) > 2.8) continue;
      for (const [i, j] of [[0, 1], [1, 0]]) {
        const [a, b] = [bodies[i], bodies[j]];
        for (const probe of PROBES) {
          const arm = turn(turns[i], probe);
          const local = unturn(turns[j], [a.p[0] + arm[0] - b.p[0], a.p[1] + arm[1] - b.p[1], a.p[2] + arm[2] - b.p[2]]);
          const deep = local.map((v) => HALF - Math.abs(v));
          if (deep[0] < 0 || deep[1] < 0 || deep[2] < 0) continue;
          const axis = deep[0] < deep[1] ? (deep[0] < deep[2] ? 0 : 2) : deep[1] < deep[2] ? 1 : 2;
          const side = local[axis] < 0 ? -1 : 1;
          const n = [turns[j][0][axis] * side, turns[j][1][axis] * side, turns[j][2][axis] * side];
          const armB = [a.p[0] + arm[0] - b.p[0], a.p[1] + arm[1] - b.p[1], a.p[2] + arm[2] - b.p[2]];
          const force = collide(a, arm, b, armB, n, 0.35, 0.2);
          if (round === 0) knock = Math.max(knock, force);
          if (round === 5) for (let k = 0; k < 3; k += 1) {
            a.p[k] += n[k] * deep[axis] * 0.25;
            b.p[k] -= n[k] * deep[axis] * 0.25;
          }
        }
      }
    }
    bodies.forEach((body, i) => {
      const { p, q, v, w } = body;
      for (let k = 0; k < 3; k += 1) p[k] += v[k] * STEP;
      const [x, y, z, s] = q;
      const h = STEP / 2;
      q[0] += h * (w[0] * s + w[1] * z - w[2] * y);
      q[1] += h * (w[1] * s + w[2] * x - w[0] * z);
      q[2] += h * (w[2] * s + w[0] * y - w[1] * x);
      q[3] += h * (-w[0] * x - w[1] * y - w[2] * z);
      const size = Math.sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2] + q[3] * q[3]);
      for (let k = 0; k < 4; k += 1) q[k] /= size;
      const m = matrix(q);
      const low = p[1] - CORNERS.reduce((most, corner) => Math.max(most, -dot(m[1], corner)), 0);
      if (low < 0) p[1] -= low * 0.6;
      const flat = flatness(m);
      // A die that has already fallen flat should stop, not rattle.
      if (low < 0.02) {
        const drag = 1 - (flat > 0.98 ? 11 : 0.9) * STEP;
        for (let k = 0; k < 3; k += 1) w[k] *= drag;
        if (flat > 0.98) v[0] *= drag, v[2] *= drag;
      }
      if (flat < 0.74) tip[i] = time;
      if (floorHit[i] > 1.6) hits.push({ time, die: i, force: floorHit[i], knock: false });
      const still = low < 0.02 && flat > 0.9995 && length(v) < 0.5 && length(w) < 0.6;
      calm[i] = still ? calm[i] + 1 : 0;
      if (!still) rest[i] = -1;
      else if (rest[i] < 0 && calm[i] > 6) rest[i] = time;
    });
    if (knock > 0.8) hits.push({ time, die: 0, force: knock, knock: true });
    save();
    if (rest.every((value) => value > 0)) return { step: STEP, frames, hits, rest, tip };
  }
  return null;
}

/** Degrees between a settled die and square to the viewer, from -45 to 45. */
function skew(m: number[][]): number {
  const k = [0, 1, 2].find((axis) => Math.abs(m[1][axis]) < 0.5)!;
  const angle = (Math.atan2(m[2][k], m[0][k]) * 180) / Math.PI;
  return angle - Math.round(angle / 90) * 90;
}

/**
 * The floor looks the same from every side, so a finished throw may be turned as a whole.
 * This finds the angle, in degrees, that puts two dice side by side and all dice nearly square to the viewer.
 */
export function bestTurn(last: Pose[]): { turn: number; skew: number } {
  const lean = last.map(({ q }) => skew(matrix(q)));
  if (last.length === 1) return { turn: lean[0] - 7, skew: 7 };
  const line = (Math.atan2(last[1].p[2] - last[0].p[2], last[1].p[0] - last[0].p[0]) * 180) / Math.PI;
  let best = { turn: line, skew: 99 };
  for (let extra = -16; extra <= 16; extra += 2) {
    const turn = line + extra;
    const worst = Math.max(...lean.map((value) => Math.abs(value - turn - Math.round((value - turn) / 90) * 90))) + Math.abs(extra) * 0.2;
    if (worst < best.skew) best = { turn, skew: worst };
  }
  return best;
}
