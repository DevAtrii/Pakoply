import * as THREE from 'three';
import { play } from '../audio/mixer';
import type { DiceSkinId } from '../content/dice';
import { Pile } from './building-kit';
import type { DiceThrow } from './contract';
import { makeBody, outline, reach, showing, topValue } from './dice-body';
import { paintSides } from './dice-brush';
import { HALF, bestTurn, matrix, simulate, type Pose, type Roll } from './dice-physics';
import { SKINS, type Skin } from './dice-skins';

/**
 * Throws that were picked by hand-written rules out of 70,000: they knock together, come to rest side by side and
 * nearly square, and the last die hangs on its edge before it falls. tools/lab/dice.ts?find=2 looks for new ones.
 * If the numbers at the top of dice-physics.ts change, these must be found again.
 */
export const GOOD_THROWS: Record<1 | 2, number[]> = {
  1: [385, 381, 661, 200, 184, 237, 794, 1467, 328, 290, 386, 469, 1438, 1465],
  2: [13382, 25142, 32819, 17231, 23404, 30601, 39253, 50730, 68233, 45998, 42368, 58212, 1971, 26790],
};

/** Time slows down for this long, in seconds, on both sides of the moment the last die balances on its edge. */
const HANG_WIDTH = 0.17;
/** What that adds to the throw for each step of slowness, from the area under (1 - x²)². */
const HANG_AREA = HANG_WIDTH * (16 / 15);
/** The dice come into view at this distance from where they stop. */
const ENTER = 5.4;
/** They are shaken in the air first, so everybody looks up. Seconds, and how long the hand takes to swing back. */
const SHAKE = 0.75;
const SWING = 0.3;
/** Afterwards they come to the middle and lean towards the viewers. */
const PRESENT = 0.38;
const LEAN = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.5);

interface Look {
  skin: Skin;
  body: THREE.BufferGeometry;
  paint: THREE.MeshStandardMaterial;
  trim: THREE.BufferGeometry | null;
  trimPaint: THREE.MeshStandardMaterial | null;
  textures: THREE.Texture[];
  points: THREE.Vector3[];
}
interface Track {
  /** One entry per simulation step. */
  p: THREE.Vector3[];
  q: THREE.Quaternion[];
  end: { p: THREE.Vector3; q: THREE.Quaternion };
}
interface Moment {
  at: number;
  run(): void;
}
interface Show {
  time: number;
  /** clock[k] is when step k is on screen. */
  clock: number[];
  step: number;
  tracks: Track[];
  moments: Moment[];
  look: Look;
  done(): void;
}

const canDraw = typeof document !== 'undefined';
const calm = (): boolean => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const smooth = (t: number): number => t * t * (3 - 2 * t);
const UP = new THREE.Vector3(0, 1, 0);

/** A tiny painted room of lamps for the shiny dice to mirror. The same in every board, so chrome never turns black. */
function mirrorRoom(): THREE.Texture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const wash = ctx.createLinearGradient(0, 0, 0, 128);
  [[0, '#e8f6ff'], [0.42, '#7cc4d8'], [0.5, '#fff0c8'], [0.56, '#c06a3a'], [1, '#3a2448']].forEach(([at, color]) => wash.addColorStop(at as number, color as string));
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = '#ffffff';
  for (const [x, y, w, h] of [[20, 14, 50, 22], [120, 8, 36, 30], [200, 18, 34, 18]]) ctx.fillRect(x, y, w, h);
  ['#ff5a3c', '#f7a81b', '#e5408b', '#35c46a', '#2f7bff', '#ffd166'].forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.fillRect(8 + i * 42, 60, 26, 9);
  });
  const texture = new THREE.CanvasTexture(canvas);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function softDot(): THREE.Texture {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const wash = ctx.createRadialGradient(32, 32, 4, 32, 32, 31);
  wash.addColorStop(0, 'rgba(255,255,255,1)');
  wash.addColorStop(0.55, 'rgba(255,255,255,0.7)');
  wash.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

/** Vertex colours cannot light themselves in three.js, so let the trim shine a little like the painted body does. */
function addGlow(paint: THREE.Material, power: number): void {
  paint.onBeforeCompile = (shader) => {
    shader.uniforms.uGlow = { value: power };
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uGlow;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb * uGlow;');
  };
}

function makeLook(skin: Skin, room: THREE.Texture | null): Look {
  const body = makeBody(skin.body);
  const paint = new THREE.MeshStandardMaterial({ envMap: room, envMapIntensity: skin.mirror ?? 0.16 });
  // Half the light comes from the board and half from the die itself, so night boards do not swallow the numbers.
  if ((skin.mirror ?? 0) < 0.8) paint.color.set('#dcdcdc');
  const textures: THREE.Texture[] = [];
  if (canDraw) {
    const { color, height, shine } = paintSides(skin.paint);
    const wrap = (canvas: HTMLCanvasElement, picture: boolean): THREE.Texture => {
      const texture = new THREE.CanvasTexture(canvas);
      texture.anisotropy = 4;
      if (picture) texture.colorSpace = THREE.SRGBColorSpace;
      textures.push(texture);
      return texture;
    };
    const map = wrap(color, true);
    const gloss = wrap(shine, false);
    Object.assign(paint, {
      map, bumpMap: wrap(height, false), bumpScale: skin.bump, roughnessMap: gloss, metalnessMap: gloss,
      roughness: 1, metalness: 1, emissive: new THREE.Color('#ffffff'), emissiveMap: map, emissiveIntensity: skin.lit * 1.35,
    });
  }
  if (skin.clear) paint.transparent = true;
  let trim: THREE.BufferGeometry | null = null;
  let trimPaint: THREE.MeshStandardMaterial | null = null;
  if (skin.trim) {
    const pile = Pile.empty();
    skin.trim(pile);
    trim = pile.geometry();
    const metal = skin.trimMetal ?? 0;
    trimPaint = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide, metalness: metal, roughness: metal ? 0.22 : 0.6, envMap: room, envMapIntensity: metal ? 0.9 : 0.2 });
    addGlow(trimPaint, skin.clear ? 1 : skin.lit);
  }
  // Glass keeps its fish inside, so only the outside can touch the floor.
  const points = outline(trim && !skin.clear ? [body, trim] : [body]);
  return { skin, body, paint, trim, trimPaint, textures, points };
}

/** Turns a finished simulation so it suits the viewer, and paints the numbers on so the asked ones end on top. */
function direct(roll: Roll, values: number[]): { tracks: Track[]; order: number[] } {
  const last = roll.frames[roll.frames.length - 1];
  const middle = new THREE.Vector3();
  last.forEach(({ p }) => middle.add(new THREE.Vector3(p[0], 0, p[2]).divideScalar(last.length)));
  const flip = Math.random() < 0.5;
  const start = roll.frames[0];
  // Of the ways to turn it, take one that comes in from the side or from behind, never past the viewer's nose.
  const base = (bestTurn(last).turn * Math.PI) / 180;
  const options = (last.length === 1 ? [0, 1, 2, 3] : [0, 2]).map((quarter) => {
    const angle = base + (quarter * Math.PI) / 2;
    const from = start.map(({ p }) => new THREE.Vector3(p[0], 0, p[2]).sub(middle).applyAxisAngle(UP, angle));
    return { angle, cost: Math.max(...from.map(({ z }) => (z > 0 ? z * 2.5 : -z))) };
  });
  const { angle } = options.reduce((best, option) => (option.cost < best.cost ? option : best));
  const swing = new THREE.Quaternion().setFromAxisAngle(UP, angle);
  const place = ({ p, q }: Pose): { p: THREE.Vector3; q: THREE.Quaternion } => {
    const at = new THREE.Vector3(p[0] - middle.x, p[1], p[2] - middle.z).applyAxisAngle(UP, angle);
    const turn = swing.clone().multiply(new THREE.Quaternion(q[0], q[1], q[2], q[3]));
    // Seen in a mirror, a fair throw is still a fair throw, and it doubles the variety.
    return flip ? { p: at.setX(-at.x), q: turn.set(turn.x, -turn.y, -turn.z, turn.w) } : { p: at, q: turn };
  };
  const ends = last.map(place);
  // The first value belongs to the die on the left.
  const order = ends.map((_, i) => i).sort((a, b) => ends[a].p.x - ends[b].p.x);
  const tracks = order.map((die, k) => {
    const settled = flatten(ends[die].q);
    const relabel = squareTurn(settled.clone().invert().multiply(showing(values[k])));
    const p: THREE.Vector3[] = [];
    const q: THREE.Quaternion[] = [];
    for (const frame of roll.frames) {
      const pose = place(frame[die]);
      p.push(pose.p);
      q.push(pose.q.multiply(relabel));
    }
    return { p, q, end: { p: ends[die].p.setY(0), q: settled.multiply(relabel) } };
  });
  return { tracks, order };
}

/** The nearest pose that lies perfectly flat. */
function flatten(q: THREE.Quaternion): THREE.Quaternion {
  const m = matrix([q.x, q.y, q.z, q.w]);
  const axis = [0, 1, 2].reduce((best, k) => (Math.abs(m[1][k]) > Math.abs(m[1][best]) ? k : best));
  const lean = new THREE.Vector3(m[0][axis], m[1][axis], m[2][axis]);
  return new THREE.Quaternion().setFromUnitVectors(lean.normalize(), new THREE.Vector3(0, Math.sign(lean.y), 0)).multiply(q);
}
/** The nearest of the 24 turns that map a cube onto itself. */
function squareTurn(q: THREE.Quaternion): THREE.Quaternion {
  const m = matrix([q.x, q.y, q.z, q.w]);
  const r = m.map((row) => row.map(Math.round));
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().set(r[0][0], r[0][1], r[0][2], 0, r[1][0], r[1][1], r[1][2], 0, r[2][0], r[2][1], r[2][2], 0, 0, 0, 0, 1));
}

/** The nearest turn that shows the same number upright and leaning towards the camera. */
function facing(q: THREE.Quaternion): THREE.Quaternion {
  const upright = showing(topValue(q));
  const turns = [0, 1, 2, 3].map((k) => LEAN.clone().multiply(new THREE.Quaternion().setFromAxisAngle(UP, (k * Math.PI) / 2)).multiply(upright));
  return turns.reduce((best, one) => (Math.abs(one.dot(q)) > Math.abs(best.dot(q)) ? one : best));
}

const BITS = 22;

export function makeDice(): DiceThrow & {
  /** Builds a look ahead of time, so the first throw of a game does not stutter. */
  prepare(skin: DiceSkinId): void;
} {
  const root = new THREE.Group();
  root.visible = false;
  const room = canDraw ? mirrorRoom() : null;
  const dot = canDraw ? softDot() : null;
  const looks = new Map<DiceSkinId, Look>();
  const shadowShape = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const ringShape = new THREE.RingGeometry(0.88, 1, 56).rotateX(-Math.PI / 2);
  const bitShape = new THREE.TetrahedronGeometry(0.16);
  const shadowPaint = new THREE.MeshBasicMaterial({ color: '#0a0a18', map: dot, transparent: true, opacity: 0.5, depthWrite: false });

  const dice = [0, 1].map(() => {
    const holder = new THREE.Group();
    const body = new THREE.Mesh();
    const trim = new THREE.Mesh();
    body.scale.setScalar(HALF);
    trim.scale.setScalar(HALF);
    body.castShadow = trim.castShadow = true;
    holder.add(body, trim);
    const shadow = new THREE.Mesh(shadowShape, shadowPaint.clone());
    shadow.renderOrder = -1;
    const rings = [0, 1].map(() => {
      const ring = new THREE.Mesh(ringShape, new THREE.MeshBasicMaterial({ color: '#fff3da', transparent: true, depthWrite: false, side: THREE.DoubleSide }));
      ring.visible = false;
      ring.position.y = 0.03;
      return ring;
    });
    root.add(holder, shadow, ...rings);
    return { holder, body, trim, shadow, rings, y: 0, age: 9, size: 0, pop: 9 };
  });
  const bits = new THREE.InstancedMesh(bitShape, new THREE.MeshBasicMaterial(), BITS);
  bits.frustumCulled = false;
  bits.visible = false;
  root.add(bits);
  let bitAge = 9;
  const flight = Array.from({ length: BITS }, () => ({ from: new THREE.Vector3(), push: new THREE.Vector3() }));

  let show: Show | null = null;
  let lastHit = -1;
  let ends: { from: THREE.Vector3; turn: THREE.Quaternion; to: THREE.Vector3; face: THREE.Quaternion }[] = [];
  let since = 0;

  const lookOf = (id: DiceSkinId): Look => {
    let look = looks.get(id);
    if (!look) looks.set(id, (look = makeLook(SKINS[id], room)));
    return look;
  };

  function dress(look: Look, count: number): void {
    bitAge = 9;
    dice.forEach((die, i) => {
      const { holder, body, trim, shadow, rings } = die;
      die.pop = die.age = 9;
      holder.visible = shadow.visible = i < count;
      rings.forEach((ring) => (ring.visible = false));
      body.geometry = look.body;
      body.material = look.paint;
      trim.visible = look.trim !== null;
      if (look.trim && look.trimPaint) {
        trim.geometry = look.trim;
        trim.material = look.trimPaint;
      }
    });
  }

  /** Puts a die on screen. `y` is the height of a plain cube. The real body is lifted or lowered so it touches the floor. */
  function pose(i: number, look: Look, p: THREE.Vector3, q: THREE.Quaternion): void {
    const die = dice[i];
    const hang = reach(look.points, q) * HALF;
    const m = matrix([q.x, q.y, q.z, q.w]);
    const cube = HALF * (Math.abs(m[1][0]) + Math.abs(m[1][1]) + Math.abs(m[1][2]));
    const gap = Math.max(0, p.y - cube);
    const near = Math.max(0, 1 - gap / 1.1);
    const y = p.y - (cube - hang) * smooth(near);
    die.y = y;
    die.holder.position.set(p.x, y, p.z);
    die.holder.scale.setScalar(1);
    die.holder.quaternion.copy(q);
    const spread = 2.5 + gap * 0.5;
    die.shadow.position.set(p.x, 0.01, p.z);
    die.shadow.scale.set(spread, 1, spread);
    (die.shadow.material as THREE.MeshBasicMaterial).opacity = 0.5 / (1 + gap * 0.9);
  }

  function knock(look: Look, gain: number, pitch: number): void {
    const { id, pitch: own, gain: loud } = look.skin.sound;
    play(id, { gain: Math.min(1, gain * loud), pitch: own * pitch });
  }

  /** The wave that runs out over the floor when a die comes down. */
  function wave(i: number, size: number): void {
    dice[i].age = 0;
    dice[i].size = size;
  }
  function burst(look: Look): void {
    bitAge = 0;
    const colors = look.skin.bits.map((color) => new THREE.Color(color));
    const count = dice.filter(({ holder }) => holder.visible).length;
    flight.forEach(({ from, push }, k) => {
      const { holder } = dice[k % count];
      const angle = k * 2.4;
      from.set(holder.position.x + Math.cos(angle) * 0.8, 0.1, holder.position.z + Math.sin(angle) * 0.8);
      push.set(Math.cos(angle) * (1.4 + (k % 4) * 0.5), 2.2 + (k % 5) * 0.55, Math.sin(angle) * (1.4 + (k % 4) * 0.5));
      bits.setColorAt(k, colors[k % 2]);
    });
    if (bits.instanceColor) bits.instanceColor.needsUpdate = true;
  }
  function landed(look: Look): void {
    play('land');
    dice.forEach((die, i) => {
      if (!die.holder.visible) return;
      wave(i, 1);
      die.pop = 0;
    });
    burst(look);
  }

  function finish(): void {
    const ended = show;
    show = null;
    if (!ended) return;
    ended.tracks.forEach(({ end }, i) => pose(i, ended.look, end.p.clone().setY(HALF), end.q));
    since = 0;
    ends = ended.tracks.map(({ end }, i) => ({
      from: dice[i].holder.position.clone(), turn: end.q.clone(),
      to: new THREE.Vector3(ended.tracks.length === 1 ? 0 : i ? 1.32 : -1.32, 1.75, 0.5), face: facing(end.q),
    }));
    ended.done();
  }

  /** Both side by side in the middle, larger and leaning back, so the numbers can be read from the sofa. */
  function present(dt: number): void {
    since += dt;
    // The swell of the landing comes first.
    const t = Math.min(1, Math.max(0, (since - 0.12) / PRESENT));
    if (!t) return;
    const k = smooth(t);
    ends.forEach(({ from, turn, to, face }, i) => {
      const { holder, shadow } = dice[i];
      dice[i].pop = 9;
      holder.position.lerpVectors(from, to, k);
      holder.position.y += Math.sin(t * Math.PI) * 0.5 + (t < 1 ? 0 : Math.sin((since - PRESENT) * 3) * 0.05);
      holder.quaternion.slerpQuaternions(turn, face, k);
      holder.scale.setScalar(1 + k * 0.16);
      shadow.position.set(holder.position.x, 0.01, holder.position.z);
      (shadow.material as THREE.MeshBasicMaterial).opacity = 0.5 - k * 0.2;
    });
  }

  /** The full throw. */
  function plan(values: number[], look: Look): Omit<Show, 'done'> {
    const count = values.length as 1 | 2;
    const seeds = GOOD_THROWS[count];
    let roll: Roll | null = null;
    const first = Math.floor(Math.random() * seeds.length);
    for (let i = 0; !roll; i += 1) roll = simulate(i < seeds.length ? seeds[(first + i) % seeds.length] : first + i, count);
    const { step, frames, hits, rest, tip } = roll;
    const { tracks, order } = direct(roll, values);

    // Ease the last hair's breadth of wobble into a perfectly flat pose.
    const settle = 0.16;
    tracks.forEach((track, k) => {
      const stop = rest[order[k]];
      track.p.forEach((p, f) => {
        const t = Math.min(1, Math.max(0, (f * step - (stop - settle)) / settle));
        if (t === 0) return;
        const flat = track.end.p.clone().setY(HALF);
        p.lerp(flat, smooth(t));
        track.q[f].slerp(track.end.q, smooth(t));
      });
    });

    // Skip the part of the flight that is too far away to see.
    let begin = 0;
    while (begin < frames.length - 1 && tracks.some(({ p }) => Math.hypot(p[begin].x, p[begin].z) > ENTER)) begin += 1;
    // Time runs normally, then stretches while the last die decides which way to fall.
    const balance = Math.max(...tip) - 0.04;
    const plain = (frames.length - begin) * step;
    // A quick throw hangs longer, so every throw lasts about as long and none plays in a floaty slow motion.
    const hang = Math.min(4.6, Math.max(1.8, (1.8 - plain) / HANG_AREA));
    const clock: number[] = [];
    let now = 0;
    for (let f = 0; f < frames.length; f += 1) {
      const off = Math.abs(f * step - balance) / HANG_WIDTH;
      clock.push(now);
      if (f >= begin) now += step * (1 + hang * Math.max(0, 1 - off * off) ** 2);
    }
    const stretch = Math.min(2.15, Math.max(1.7, now)) / now;
    // Shaking first, then the flight from where it comes into view.
    const wind = Math.round(SHAKE * 60);
    const times = [...Array.from({ length: wind }, (_, f) => f / 60), ...clock.slice(begin).map((at) => SHAKE + at * stretch)];
    const shown = (time: number): number => {
      const f = Math.min(clock.length - 1, Math.round(time / step)) - begin;
      return f > 0 ? times[wind + f] : 0;
    };
    const moving = tracks.map((track, i): Track => {
      const shaken = shake(track.p[begin], track.q[begin], i, wind);
      return { p: [...shaken.p, ...track.p.slice(begin)], q: [...shaken.q, ...track.q.slice(begin)], end: track.end };
    });

    const moments: Moment[] = [0, 1, 2, 3, 4].map((n) => ({ at: 0.06 + n * 0.11, run: () => knock(look, 0.22 + n * 0.07, 1.25 + (n % 2) * 0.12) }));
    moments.push({ at: SHAKE - SWING * 0.4, run: () => play('throw') });
    let loudest = 1;
    const lastTip = Math.max(...tip);
    const slap = hits.find(({ time, die, knock: both }) => !both && time > lastTip && tip[die] === lastTip)?.time ?? Math.max(...rest) - 0.05;
    for (const hit of hits) {
      const screen = hit.time < slap && shown(hit.time);
      if (!screen) continue;
      const spot = order.indexOf(hit.die);
      moments.push({
        at: screen,
        run: () => {
          if (show && show.time - lastHit < 0.05) return;
          lastHit = show?.time ?? 0;
          const force = Math.min(1, hit.force / 13);
          if (hit.knock) return knock(look, 0.35 + force * 0.5, 1.25);
          const gain = Math.min(loudest, 0.2 + force * 0.8);
          loudest = Math.max(0.2, gain * 0.88);
          knock(look, gain, 0.94 + Math.random() * 0.12);
          if (force > 0.3) wave(spot, 0.3 + force * 0.25);
        },
      });
    }
    moments.push({ at: shown(slap), run: () => landed(look) });
    moments.sort((a, b) => a.at - b.at);
    return { time: 0, clock: times, step, tracks: moving, moments, look };
  }

  /** As if held in a hand above the table. Ends exactly where the flight begins. */
  function shake(to: THREE.Vector3, turn: THREE.Quaternion, i: number, frames: number): { p: THREE.Vector3[]; q: THREE.Quaternion[] } {
    const hand = new THREE.Vector3(to.x * 0.34, 2.3, to.z * 0.34 + 1.2);
    const axis = new THREE.Vector3(i ? 1 : -0.6, 0.5, i ? -0.4 : 1).normalize();
    const p: THREE.Vector3[] = [];
    const q: THREE.Quaternion[] = [];
    for (let f = 0; f < frames; f += 1) {
      const t = (f / 60) * Math.PI * 2;
      const back = Math.max(0, (f / 60 - (SHAKE - SWING)) / SWING) ** 2;
      const rattle = new THREE.Vector3(Math.sin(t * 4.6 + i * 2.6) * 0.34, Math.cos(t * 4.6 + i * 1.7) * 0.42, Math.sin(t * 2.3 + i) * 0.2);
      p.push(hand.clone().add(rattle).lerp(to, back));
      q.push(turn.clone().multiply(new THREE.Quaternion().setFromAxisAngle(axis, ((f - frames) / 60) * 7)));
    }
    return { p, q };
  }

  /** For people who asked for less motion: a short straight drop with the answer already on top. */
  function drop(values: number[], look: Look): Omit<Show, 'done'> {
    const step = 1 / 60;
    const steps = 30;
    const tracks = values.map((value, i): Track => {
      const at = new THREE.Vector3(values.length === 1 ? 0 : i ? 1.25 : -1.25, 0, 0);
      const q = new THREE.Quaternion().setFromAxisAngle(UP, i ? -0.1 : 0.1).multiply(showing(value));
      return {
        p: Array.from({ length: steps }, (_, f) => {
          const t = f / (steps - 1);
          const high = t < 0.6 ? 1.2 * (1 - (t / 0.6) ** 2) : 0.07 * Math.sin(((t - 0.6) / 0.4) * Math.PI);
          return at.clone().setY(HALF + high);
        }),
        q: Array.from({ length: steps }, () => q.clone()),
        end: { p: at, q },
      };
    });
    return { time: 0, step, clock: Array.from({ length: steps }, (_, f) => f * step), tracks, look, moments: [{ at: 0.3, run: () => landed(look) }] };
  }

  function draw(current: Show): void {
    const { clock, tracks, time, look } = current;
    let [low, high] = [0, clock.length - 1];
    while (low < high) {
      const mid = (low + high + 1) >> 1;
      if (clock[mid] <= time) low = mid;
      else high = mid - 1;
    }
    const next = Math.min(clock.length - 1, low + 1);
    const t = next === low ? 0 : (time - clock[low]) / (clock[next] - clock[low]);
    tracks.forEach(({ p, q }, i) => {
      pose(i, look, p[low].clone().lerp(p[next], t), q[low].clone().slerp(q[next], t));
      dice[i].holder.scale.setScalar(Math.min(1, 0.25 + time * 6));
    });
  }

  const matrixOf = new THREE.Matrix4();
  const spin = new THREE.Quaternion();
  function effects(dt: number): void {
    dice.forEach((die) => {
      die.age += dt;
      die.pop += dt;
      die.rings.forEach((ring, k) => {
        const t = (die.age - k * 0.08) / (0.32 + die.size * 0.26);
        ring.visible = die.holder.visible && t > 0 && t < 1 && (k === 0 || die.size > 0.9);
        if (!ring.visible) return;
        const out = 1 - (1 - t) ** 3;
        const size = 0.9 + out * (0.5 + die.size * 1.35);
        ring.scale.set(size, 1, size);
        ring.position.x = die.holder.position.x;
        ring.position.z = die.holder.position.z;
        (ring.material as THREE.MeshBasicMaterial).opacity = (1 - t) * (k ? 0.45 : 0.85) * (0.4 + die.size * 0.6);
      });
      // A small proud swell as the number is decided, growing from the floor.
      if (die.pop > 0.5) return;
      const grow = 1 + 0.09 * Math.sin(Math.min(1, die.pop / 0.34) * Math.PI);
      die.holder.scale.setScalar(grow);
      die.holder.position.y = die.y * grow;
    });
    bitAge += dt;
    bits.visible = bitAge < 0.75;
    if (!bits.visible) return;
    flight.forEach(({ from, push }, k) => {
      const y = Math.max(0.05, from.y + push.y * bitAge - 6.5 * bitAge * bitAge);
      spin.setFromAxisAngle(UP, bitAge * 9 + k);
      matrixOf.compose(new THREE.Vector3(from.x + push.x * bitAge, y, from.z + push.z * bitAge), spin, new THREE.Vector3().setScalar(Math.max(0, 1 - bitAge / 0.75) * 1.3));
      bits.setMatrixAt(k, matrixOf);
    });
    bits.instanceMatrix.needsUpdate = true;
  }

  return {
    root,
    prepare: (skin) => void lookOf(skin),
    throw(values, skin) {
      finish();
      const look = lookOf(skin);
      const wanted = values.slice(0, 2).map((value) => Math.min(6, Math.max(1, Math.round(value))));
      dress(look, wanted.length);
      const quiet = calm();
      const made = quiet ? drop(wanted, look) : plan(wanted, look);
      lastHit = -1;
      root.visible = true;
      ends = [];
      if (quiet) play('throw');
      return new Promise<void>((resolve) => {
        // A hidden browser tab stops drawing. The game must not wait for it.
        const late = setTimeout(finish, 5000);
        show = {
          ...made,
          done() {
            clearTimeout(late);
            resolve();
          },
        };
        draw(show);
      });
    },
    lay(values, skin) {
      finish();
      const look = lookOf(skin);
      const made = drop(values.slice(0, 2), look);
      dress(look, made.tracks.length);
      root.visible = true;
      show = { ...made, done() {} };
      finish();
      present(9);
    },
    update(_t, dt) {
      if (!root.visible) return;
      if (show) {
        show.time += Math.min(dt, 0.1);
        while (show.moments.length && show.moments[0].at <= show.time) show.moments.shift()!.run();
        if (show.time >= show.clock[show.clock.length - 1]) finish();
        else draw(show);
      }
      effects(dt);
      if (!show) present(dt);
    },
    hide() {
      finish();
      root.visible = false;
    },
    dispose() {
      finish();
      root.removeFromParent();
      for (const { body, paint, trim, trimPaint, textures } of looks.values()) {
        body.dispose();
        paint.dispose();
        trim?.dispose();
        trimPaint?.dispose();
        textures.forEach((texture) => texture.dispose());
      }
      looks.clear();
      for (const { shadow, rings } of dice) [shadow, ...rings].forEach((mesh) => (mesh.material as THREE.Material).dispose());
      [shadowShape, ringShape, bitShape, shadowPaint, bits.material as THREE.Material].forEach((item) => item.dispose());
      bits.dispose();
      room?.dispose();
      dot?.dispose();
    },
  };
}
