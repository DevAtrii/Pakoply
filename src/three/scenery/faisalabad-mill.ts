import type { MakeScenery } from '../contract';
import { COBALT, CREAM, Diorama, INK, LEMON, MARIGOLD, mix, PARROT, pick, RANI, SKY, STEEL, TABLE, TEAL, truckTrim, VERMILION, VIOLET, WOOD, type V3 } from './lahore-kit';
import { beast, flowers, wheel } from './lahore-props';
import { bigLoom, clockTower, clothRoll, dyedLine, folded, gear, loom, RAINBOW } from './faisalabad-props';

/** A moving belt that carries rolls of cloth from left to right, or back. */
function belt(d: Diorama, x0: number, x1: number, z: number, tone: string, way: 1 | -1): void {
  const { solid, live, low } = d;
  const [long, mid] = [x1 - x0, (x0 + x1) / 2];
  d.softBox(mid, z, long, 1.3);
  solid.box([long, 0.2, 1.24], tone, [mid, 0.42, z], 0, '#4a3f8c');
  for (const s of [-1, 1]) solid.box([long + 0.1, 0.12, 0.12], LEMON, [mid, 0.62, z + s * 0.6]);
  for (let x = x0 + 0.4; x < x1; x += 1.7) for (const s of [-1, 1]) solid.box([0.18, 0.42, 0.14], mix(tone, INK, 0.25), [x, 0, z + s * 0.5]);
  for (const x of [x0, x1]) solid.tube(0.24, 0.24, 1.36, VERMILION, [x, 0.44, z - 0.68], 9, [Math.PI / 2, 0, 0], CREAM);
  // Marks on the belt show that it runs.
  const speed = 0.9 / long;
  const start = way > 0 ? x0 + 0.25 : x1 - 0.25;
  const trip = (long - 0.5) * way;
  const marks = Math.round(long / (low ? 1.6 : 0.8));
  live.foot = null;
  for (let k = 0; k < marks; k += 1) live.moving({ pivot: [start, 0.63, z], mode: 'ride', slide: [trip, 0, 0], speed, phase: k / marks }, () => live.face([[start - 0.08, 0.632, z - 0.5], [start + 0.08, 0.632, z - 0.5], [start + 0.08, 0.632, z + 0.5], [start - 0.08, 0.632, z + 0.5]], '#8d7fe0'));
  const loads = Math.max(2, Math.floor(long / 1.75));
  for (let k = 0; k < loads; k += 1) live.moving({ pivot: [start, 0.63, z], mode: 'ride', slide: [trip, 0, 0], speed, phase: (k + 0.5) / loads }, () => {
    if (k % 3 === 2) for (let j = 0; j < 3; j += 1) live.box([0.8, 0.17, 0.72], RAINBOW[(k + j * 2) % 8], [start, 0.63 + j * 0.18, z], 0, mix(RAINBOW[(k + j * 2) % 8], '#ffffff', 0.25));
    else clothRoll(live, [start, 0.63, z], Math.PI / 2, 0.95, 0.31, RAINBOW[(k * 3 + 1) % 8]);
  });
  live.foot = 0;
}

/** Striped chimney with a band of bulbs and coloured puffs. */
function chimney(d: Diorama, x: number, z: number, h: number, r: number, a: string, b: string, puff: string, base = 0): void {
  const rings = 6;
  for (let k = 0; k < rings; k += 1) {
    const [lo, hi] = [r * (1 - k * 0.055), r * (1 - (k + 1) * 0.055)];
    d.solid.tube(hi, lo, h / rings, k % 2 ? b : a, [x, base + (k * h) / rings, z], 10);
  }
  d.solid.tube(r * 0.84, r * 0.7, 0.25, LEMON, [x, base + h, z], 10, 0, '#5a3f8c');
  d.puffs([x, base + h + 0.3, z], puff, 0.62, [1.6, 3.4, -0.4], 6, 0.17);
}

/** Open tank of bright dye with a paddle going round and a worker beside it. */
function vat(d: Diorama, x: number, z: number, r: number, tone: string): void {
  const { solid, lit, live } = d;
  d.soft(x, z, r * 1.5);
  solid.tube(r, r * 0.94, 0.85, '#ffe9c4', [x, 0, z], 14, 0, CREAM);
  solid.tube(r * 1.03, r * 1.03, 0.14, tone, [x, 0.3, z], 14);
  lit.tube(r * 0.86, r * 0.86, 0.02, tone, [x, 0.85, z], 14, 0, tone);
  for (let k = 0; k < 3; k += 1) lit.tube(r * (0.12 + k * 0.05), r * (0.12 + k * 0.05), 0.01, mix(tone, '#ffffff', 0.45), [x + Math.cos(k * 2.1) * r * 0.5, 0.875, z + Math.sin(k * 2.1) * r * 0.5], 7);
  live.foot = null;
  live.moving({ pivot: [x, 0, z], spin: 1.1 }, () => {
    live.rod([x, 0.8, z], [x, 1.9, z], 0.07, WOOD, 5);
    for (const s of [-1, 1]) live.box([r * 0.66, 0.16, 0.1], MARIGOLD, [x + s * r * 0.36, 0.82, z]);
  });
  live.foot = 0;
  d.puffs([x, 1, z], mix(tone, '#ffffff', 0.6), 0.16, [0.3, 1.5, 0], 3, 0.3);
}

/** Mill Shift: a cheerful toy factory where everything turns, slides or puffs. */
export const mill: MakeScenery = (road, { low }) => {
  const d = new Diorama(road, low, 71);
  const { pen, rand, spots, solid, live, lit } = d;

  // Painted factory floor: big tiles, coloured work zones, striped safety edges.
  d.fill('#7fdcc4');
  for (let x = -25; x < 25; x += 2) for (let z = -16; z < 16; z += 2) {
    pen.fillStyle = (x + z + 41) % 4 < 2 ? '#8ee6cf' : '#74d4bb';
    pen.fillRect(x + 0.03, z + 0.03, 1.94, 1.94);
    d.disc(x + 0.14, z + 0.14, 0.05, '#5fbfa6');
  }
  const zones = ['#ffcf5a', '#ff9db8', '#a9b8ff', '#ffb27a', '#c9f07a'];
  spots.open(low ? 7 : 12, 1.4, 3.4).forEach(({ x, z, r }, k) => {
    const s = r * 0.9;
    pen.save();
    pen.beginPath();
    pen.roundRect(x - s, z - s * 0.8, s * 2, s * 1.6, 0.4);
    pen.clip();
    pen.fillStyle = '#ffd23f';
    pen.fillRect(x - s, z - s, s * 2, s * 2);
    pen.fillStyle = '#4a3f8c';
    for (let q = -s * 4; q < s * 4; q += 0.6) {
      pen.beginPath();
      pen.moveTo(x + q, z - s);
      pen.lineTo(x + q + 0.3, z - s);
      pen.lineTo(x + q + 0.3 - s * 2, z + s);
      pen.lineTo(x + q - s * 2, z + s);
      pen.fill();
    }
    pen.restore();
    pen.fillStyle = zones[k % 5];
    pen.beginPath();
    pen.roundRect(x - s + 0.2, z - s * 0.8 + 0.2, s * 2 - 0.4, s * 1.6 - 0.4, 0.3);
    pen.fill();
  });
  d.verge(1.85, '#ffd23f');
  d.verge(1.85, '#5a4aa8', [0.4, 0.6]);
  d.verge(1.6, '#ffd23f');
  d.plots('#fff6dc', VERMILION);

  // --- The mill itself along the back: saw-tooth roofs, windows, gears and chimneys. ---
  const bays = ['#f25548', '#1fa6dd', '#ffb01f', '#7a5cf0', '#2fbf73', '#f55fa0'];
  let bay = 0;
  for (let x = -23.6; x < 21.6; ) {
    const w = 3.5;
    let deep = 0;
    for (const want of [2.6, 1.9]) if (!deep && spots.fits(x + w / 2, -15.3 + want / 2, w, want)) deep = want;
    if (!deep) {
      x += 0.5;
      continue;
    }
    const [mx, z, tone] = [x + w / 2, -15.3 + deep / 2, bays[bay % 6]];
    const [h, front] = [2.7, z + deep / 2];
    d.softBox(mx, z + 0.3, w, deep);
    solid.box([w, h, deep], tone, [mx, 0, z]);
    solid.box([w + 0.04, 0.22, deep + 0.1], CREAM, [mx, h - 0.1, z]);
    // One slope faces the sky, the steep side is glass.
    solid.cut([[-w / 2, 0], [w / 2, 0], [w / 2, 1.5]], deep, mix(tone, '#ffffff', 0.12), [mx, h + 0.1, z], 0, mix(tone, '#ffffff', 0.3));
    lit.face([[mx - w * 0.42, 0.95, front + 0.02], [mx + w * 0.42, 0.95, front + 0.02], [mx + w * 0.42, 2.15, front + 0.02], [mx - w * 0.42, 2.15, front + 0.02]], bay % 2 ? '#8ff0ff' : '#ffe27a');
    for (let k = 0; k < 4; k += 1) solid.box([0.1, 1.3, 0.08], CREAM, [mx - w * 0.42 + k * w * 0.28, 0.9, front + 0.03]);
    solid.box([w * 0.88, 0.1, 0.1], CREAM, [mx, 1.5, front + 0.03]);
    if (bay % 2 === 0) for (const [gx, gy, r, spin, a] of [[-0.55, 3.15, 0.95, 0.8, VERMILION], [0.86, 3.65, 0.62, -1.22, COBALT]] as const) {
      live.foot = null;
      live.moving({ pivot: [mx + gx, gy, front + 0.2], axis: [0, 0, 1], spin }, () => gear(live, r, r > 0.8 ? 12 : 8, 0.2, a, LEMON, [mx + gx, gy, front + 0.2]));
      live.foot = 0;
    } else chimney(d, mx - 0.6, z - 0.2, 3.6, 0.52, [VERMILION, COBALT, RANI][Math.floor(bay / 2) % 3], CREAM, ['#ffffff', '#ffd3ea', '#d3e6ff'][Math.floor(bay / 2) % 3], h - 0.2);
    spots.takeBox(mx, z, w, deep);
    bay += 1;
    x += w + 0.04;
  }
  // Silos at both ends, joined by fat pipes.
  for (const s of [-1, 1]) for (let k = 0; k < 4; k += 1) {
    const [x, z] = [s * 23.1, -10.4 + k * 3.1];
    if (spots.room(x, z) < 0.95) continue;
    const [r, h, tone] = [Math.min(1.25, spots.room(x, z)), 4.2 - k * 0.7, bays[(k + (s > 0 ? 3 : 1)) % 6]];
    d.soft(x, z, r * 1.6);
    solid.tube(r, r, h, tone, [x, 0, z], 12);
    for (let q = 1; q < 4; q += 1) solid.tube(r * 1.05, r * 1.05, 0.13, CREAM, [x, (h * q) / 4, z], 12);
    solid.tube(r * 0.25, r * 1.05, 0.75, mix(tone, '#ffffff', 0.35), [x, h, z], 12, 0, LEMON);
    solid.rod([x - s * r * 0.6, h * 0.7, z], [x - s * r * 1.35, h * 0.7, z], 0.17, LEMON, 6);
    solid.rod([x - s * r * 1.35, h * 0.72, z], [x - s * r * 1.35, 0, z], 0.17, LEMON, 6);
    spots.take(x, z, r + 0.35);
  }

  // --- Showpieces ---
  const tower = spots.must(1.7, (x, z, room, tall) => (tall < 4 ? -30 + tall * 4 : 0) - Math.hypot(x, z) * 0.35 + room * 0.3, 1.1);
  clockTower(d, tower.x, tower.z, Math.min(0.72, tower.r / 2.35, Math.max(0.5, (spots.tallest(tower.x, tower.z, 1) + 1) / 8.4)), ['#ff7d5a', '#ffc23d', CREAM]);
  const big = spots.must(2.6, (x, z, _room, tall) => -Math.hypot(x + 3, z - 5) - (tall < 2 ? 5 : 0), 1.7);
  bigLoom(d, big.x, big.z, 0.12, Math.min(1.45, big.r / 1.65));

  // Belts take the longest free strips. Reserve the widest first.
  const depth = 0.95;
  for (let made = 0; made < (low ? 3 : 6); made += 1) {
    let best = { long: 0, x: 0, z: 0 };
    for (let z = -11.5; z <= 13.5; z += 0.5) for (let x = -23, run = 0; x <= 23.5; x += 0.5) {
      const open = x < 23.4 && spots.room(x, z) > depth;
      run = open ? run + 0.5 : 0;
      const long = Math.min(run, 11);
      if (long > best.long + (z > 10 ? 1.5 : 0)) best = { long, x: x - long + 0.5, z };
    }
    if (best.long < 3) break;
    const x1 = best.x + best.long - 0.5;
    belt(d, best.x, x1, best.z, [TEAL, COBALT, RANI, VIOLET, VERMILION, PARROT][made % 6], made % 2 ? -1 : 1);
    for (let x = best.x; x <= x1; x += 0.8) spots.take(x, best.z, 1);
    // Someone at each end loads and checks.
    for (const [px, turn] of [[best.x + 1, 0], [x1 - 1, 0.3]] as const) d.person([px, 0, best.z - 1.05], { turn, head: 'helmet', headColor: pick(rand, [LEMON, CREAM, SKY]), arms: 'front', shirt: pick(rand, [COBALT, VERMILION, PARROT]), hop: 0.05, speed: 5 });
  }
  let looms = 0;
  for (const [x, z] of spots.scatter(low ? 2 : 4, 1.75, rand, (_x, _z, tall) => tall > 1.4)) {
    loom(d, x, z, (rand() - 0.5) * 0.4, 0.95, [VERMILION, TEAL, VIOLET, PARROT][looms++ % 4]);
    d.person([x, 0, z - 1.65], { arms: 'front', head: 'helmet', headColor: LEMON, shirt: COBALT });
  }
  let dyes = 0;
  for (const [x, z] of spots.scatter(low ? 2 : 7, 1.3, rand, (_x, _z, tall) => tall > 1)) {
    vat(d, x, z, 1.12, RAINBOW[(dyes * 3) % 8]);
    if (dyes++ % 2 === 0) d.person([x + 1.1, 0, z - 0.7], { turn: -1, arms: 'front', head: 'helmet', headColor: CREAM });
  }
  // Dyed cloth drying in the sun, wherever there is a gap.
  let lines = 0;
  for (let z = -11.6; z < 13.4 && lines < (low ? 4 : 8); z += 1.1) for (let x = -22.6; x < 20 && lines < (low ? 4 : 8); x += 1) {
    const long = 3.6;
    if (![0, 0.25, 0.5, 0.75, 1].every((t) => spots.room(x + long * t, z) > 0.42) || spots.tallest(x + long / 2, z, 0.6) < 2.1) continue;
    dyedLine(d, [x, 0, z], [x + long, 0, z], 2.5, 1.75, lines * 3);
    for (const t of [0, 0.25, 0.5, 0.75, 1]) spots.take(x + long * t, z, 0.75);
    lines += 1;
  }

  // Gears lying on the floor, turning into each other.
  for (const [x, z] of spots.scatter(low ? 2 : 4, 1.25, rand)) {
    d.soft(x, z, 1.5);
    solid.tube(1.12, 1.2, 0.14, CREAM, [x, 0, z], 14, 0, '#fff6dc');
    live.foot = null;
    const [a, b] = [pick(rand, [VERMILION, COBALT, RANI]), pick(rand, [TEAL, MARIGOLD, VIOLET])];
    live.moving({ pivot: [x - 0.3, 0, z], spin: 0.7 }, () => gear(live, 0.72, 10, 0.22, a, LEMON, [x - 0.3, 0.3, z], [-Math.PI / 2, 0, 0]));
    live.moving({ pivot: [x + 0.72, 0, z + 0.32], spin: -1.18 }, () => gear(live, 0.44, 6, 0.22, b, CREAM, [x + 0.72, 0.3, z + 0.32], [-Math.PI / 2, 0, 0]));
    live.foot = 0;
  }
  for (const [x, z] of spots.scatter(low ? 2 : 5, 1, rand)) {
    d.soft(x, z, 1.2);
    if (rand() < 0.5) folded(solid, [x, 0, z], rand() - 0.5, 1.4, 1, 5, 0.24, [pick(rand, RAINBOW), pick(rand, RAINBOW), CREAM, pick(rand, RAINBOW)], rand);
    else for (let k = 0; k < 6; k += 1) clothRoll(solid, [x, k < 3 ? 0 : k < 5 ? 0.42 : 0.84, z + (k < 3 ? k - 1 : k < 5 ? k - 3.5 : 0) * 0.5], 0, 1.5, 0.25, RAINBOW[(k * 3) % 8]);
  }
  // Fork-lifts with a load held up.
  for (const [x, z] of spots.scatter(low ? 1 : 3, 1.15, rand)) {
    const [turn, tone] = [rand() * 0.8 - 0.4 + (rand() < 0.5 ? Math.PI : 0), pick(rand, [MARIGOLD, VERMILION, SKY])];
    d.soft(x, z, 1.4);
    solid.at([x, 0, z], turn, 1, () => {
      solid.box([1, 0.5, 0.8], tone, [-0.3, 0.2, 0]);
      solid.box([0.4, 0.34, 0.8], mix(tone, INK, 0.25), [-0.62, 0.7, 0]);
      for (const sx of [-0.7, 0.12]) for (const s of [-1, 1]) {
        wheel(solid, [sx, 0.24, s * 0.44], 0.24, CREAM);
        solid.rod([sx + 0.05, 0.6, s * 0.36], [sx + 0.08, 1.75, s * 0.36], 0.04, CREAM, 4);
      }
      solid.box([1, 0.08, 0.9], LEMON, [-0.24, 1.72, 0]);
      for (const s of [-0.25, 0.25]) solid.box([0.09, 1.7, 0.09], STEEL, [0.34, 0.1, s]);
      solid.box([0.8, 0.07, 0.8], WOOD, [0.82, 0.62, 0]);
      for (let k = 0; k < 3; k += 1) solid.box([0.7, 0.2, 0.7], RAINBOW[(k * 2 + 1) % 8], [0.82, 0.7 + k * 0.21, 0]);
      d.person([-0.25, 0.42, 0], { sit: true, turn: Math.PI / 2, arms: 'front', head: 'helmet', headColor: LEMON, size: 1.1 }, { solid, live });
    });
  }
  for (const [x, z] of spots.scatter(low ? 1 : 4, 0.95, rand)) d.person([x, 0, z], { walk: 0.7, turn: rand() * 6, head: 'helmet', headColor: pick(rand, [LEMON, VERMILION, CREAM]) });
  for (const [x, z] of spots.scatter(low ? 5 : 22, 0.36, rand)) {
    d.soft(x, z, 0.45);
    d.person([x, 0, z], { turn: rand() * 6, head: rand() < 0.75 ? 'helmet' : undefined, headColor: pick(rand, [LEMON, VERMILION, CREAM, SKY]), arms: pick(rand, ['down', 'wave', 'front', 'one'] as const), hop: rand() < 0.3 ? 0.13 : 0 });
  }
  for (const [x, z] of spots.scatter(low ? 2 : 5, 0.7, rand)) flowers(d, x, z, 0.65, [RANI, LEMON, '#ffffff'], 9);
  for (const [x, z] of spots.scatter(2, 0.4, rand)) beast(solid, [x, 0, z], rand() * 6, 0.95, '#ff9d3c', 'cat');

  // Bulbs along the ridge of the mill.
  const ridge: V3[] = [[-TABLE.wide / 2 + 2, 4.6, -13], [-8, 4.9, -13], [8, 4.9, -13], [TABLE.wide / 2 - 2, 4.6, -13]];
  for (let k = 1; k < ridge.length; k += 1) d.lights(ridge[k - 1], ridge[k], 0.5, ['#fff0a0', '#ffb3d4', '#a8f0ff'], 0.8, 0.7);

  d.table(RANI, truckTrim('#5a4aa8', LEMON, '#ff7d6b', '#8ee6cf'));
  d.sky({ top: '#ff9f5a', horizon: '#ffe9a8', low: '#ffd24a', clouds: '#ffffff' });
  return d.finish({
    sky: '#ffd24a',
    fog: { color: '#ffe3a0', near: 60, far: 160 },
    sun: { color: '#fff0c8', power: 2.6, at: [-9, 18, 11] },
    ambient: { sky: '#fff4e0', ground: '#8fe0cc', power: 1.9 },
    road: { surface: '#5a4aa8', edge: '#ffffff', line: '#ffd23f' },
  });
};
