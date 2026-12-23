import type { MakeScenery } from '../contract';
import { BRIGHTS, COBALT, CREAM, Diorama, flower, LEMON, MARIGOLD, mix, PARROT, pick, RANI, SKY, STEEL, TABLE, TEAL, VERMILION, VIOLET, WOOD, type V3, type XZ } from './lahore-kit';
import { flock, thela } from './lahore-props';
import { bigLoom, button, canopy, clockTower, clothRoll, clothStall, dyedLine, folded, needle, RAINBOW, spool } from './faisalabad-props';

const PATCHES: [ground: string, print: string, second: string][] = [
  ['#ffd9e8', RANI, '#ffffff'], ['#c9f2ee', TEAL, LEMON], ['#fff0bd', MARIGOLD, VERMILION], ['#d9d2ff', VIOLET, '#ffffff'],
  ['#d3f5c8', PARROT, RANI], ['#cfe4ff', COBALT, LEMON], ['#ffd8c2', VERMILION, '#ffffff'], ['#f56fa8', '#ffffff', LEMON], ['#34bdb4', CREAM, LEMON], ['#ffc545', '#ffffff', VERMILION], ['#8f7cf0', '#ffffff', '#ffc545'],
];
/** One square of the patchwork, each with a print of its own. */
function patch(pen: CanvasRenderingContext2D, x: number, z: number, s: number, kind: number, [ground, print, second]: [string, string, string]): void {
  pen.save();
  pen.beginPath();
  pen.rect(x, z, s, s);
  pen.clip();
  pen.fillStyle = ground;
  pen.fillRect(x, z, s, s);
  pen.fillStyle = pen.strokeStyle = print;
  const cells = 5;
  const c = s / cells;
  const each = (draw: (cx: number, cz: number, odd: boolean) => void) => {
    for (let a = 0; a < cells; a += 1) for (let b = 0; b < cells; b += 1) draw(x + (a + 0.5) * c, z + (b + 0.5) * c, (a + b) % 2 === 1);
  };
  if (kind === 0) each((cx, cz, odd) => {
    pen.fillStyle = odd ? print : second;
    pen.beginPath();
    pen.arc(cx, cz, c * 0.26, 0, 7);
    pen.fill();
  });
  else if (kind === 1) for (let k = 0; k < cells; k += 1) {
    pen.fillRect(x, z + k * c, s, c * 0.45);
    pen.fillStyle = second;
    pen.fillRect(x, z + k * c + c * 0.6, s, c * 0.12);
    pen.fillStyle = print;
  } else if (kind === 2) each((cx, cz, odd) => odd && pen.fillRect(cx - c / 2, cz - c / 2, c, c));
  else if (kind === 3) each((cx, cz, odd) => odd && flower(pen, cx, cz, c * 0.62, print, second, 6));
  else if (kind === 4) {
    pen.lineWidth = c * 0.32;
    pen.lineJoin = 'miter';
    for (let k = -1; k <= cells; k += 1) {
      pen.strokeStyle = k % 2 ? print : second;
      pen.beginPath();
      for (let q = 0; q <= cells * 2; q += 1) pen.lineTo(x + (q * c) / 2, z + k * c + (q % 2 ? c * 0.5 : 0) + c * 0.5);
      pen.stroke();
    }
  } else if (kind === 5) {
    // A ralli star.
    const [mx, mz] = [x + s / 2, z + s / 2];
    for (let k = 0; k < 8; k += 1) {
      const a = (k * Math.PI) / 4;
      pen.fillStyle = k % 2 ? print : second;
      pen.beginPath();
      pen.moveTo(mx, mz);
      pen.lineTo(mx + Math.cos(a) * s * 0.46, mz + Math.sin(a) * s * 0.46);
      pen.lineTo(mx + Math.cos(a + 0.785) * s * 0.3, mz + Math.sin(a + 0.785) * s * 0.3);
      pen.fill();
    }
    pen.fillStyle = ground;
    pen.beginPath();
    pen.arc(mx, mz, s * 0.1, 0, 7);
    pen.fill();
  } else {
    // Paisley drops.
    each((cx, cz, odd) => {
      if (!odd) return;
      pen.fillStyle = print;
      pen.beginPath();
      pen.arc(cx, cz + c * 0.1, c * 0.34, 0, 7);
      pen.fill();
      pen.beginPath();
      pen.moveTo(cx - c * 0.34, cz + c * 0.1);
      pen.quadraticCurveTo(cx - c * 0.2, cz - c * 0.5, cx + c * 0.34, cz - c * 0.55);
      pen.quadraticCurveTo(cx + c * 0.1, cz - c * 0.2, cx + c * 0.34, cz + c * 0.1);
      pen.fill();
      pen.fillStyle = second;
      pen.beginPath();
      pen.arc(cx, cz + c * 0.1, c * 0.14, 0, 7);
      pen.fill();
    });
  }
  pen.restore();
}

/** An old sewing machine as big as a house, painted with flowers, sewing all day. */
function machine(d: Diorama, x: number, z: number, size: number): void {
  const { solid, live, low } = d;
  const body = '#157f8c';
  const gold = '#ffd23f';
  d.softBox(x, z, 6.4 * size, 3 * size);
  solid.at([x, 0, z], 0, size, () => {
    solid.box([6, 0.55, 2.4], '#e2574c', [0, 0, 0], 0, '#ffb35c');
    solid.box([5.6, 0.22, 2.1], body, [0, 0.55, 0], 0, '#1f9fae');
    // Pillar, arm and head, cut from one outline.
    solid.cut([[2.5, 0], [2.6, 2.7], [2.2, 3.25], [1.6, 3.4], [-1.5, 3.3], [-2.2, 3.15], [-2.4, 2.7], [-2.35, 1.25], [-1.5, 1.25], [-1.35, 2.3], [-0.9, 2.55], [0.9, 2.45], [1.35, 1.9], [1.3, 0]], 1.05, body, [0, 0.77, 0], 0, '#2ab0bd');
    for (const [fx, fy, r, tone] of [[1.95, 1.3, 0.42, RANI], [1.95, 2.3, 0.3, MARIGOLD], [0.6, 2.88, 0.3, VERMILION], [-0.35, 2.92, 0.26, '#ffffff'], [-1.85, 2.4, 0.3, RANI]] as const) {
      for (let k = 0; k < 6; k += 1) solid.tube(r * 0.42, r * 0.42, 0.04, tone, [fx + Math.cos(k * 1.047) * r * 0.62, 0.77 + fy + Math.sin(k * 1.047) * r * 0.62, 0.53], 6, [Math.PI / 2, 0, 0]);
      solid.tube(r * 0.36, r * 0.36, 0.07, gold, [fx, 0.77 + fy, 0.53], 7, [Math.PI / 2, 0, 0]);
    }
    for (const fy of [0.35, 3.05]) solid.box([fy < 1 ? 1.05 : 3.2, 0.07, 0.04], gold, [fy < 1 ? 1.93 : 0.1, 0.77 + fy, 0.54]);
    solid.box([1, 0.1, 0.8], STEEL, [-1.92, 0.78, 0]);
  });
  solid.foot = null;
  spool(solid, [x - 0.7 * size, 4.12 * size, z], 0.42 * size, 0.95 * size, RANI, 9);
  spool(solid, [x + 0.7 * size, 4.12 * size, z], 0.36 * size, 0.8 * size, LEMON, 9);
  solid.foot = 0;
  live.foot = null;
  live.at([x, 0, z], 0, size, () => {
    live.moving({ slide: [0, 0.34, 0], speed: 7 }, () => {
      live.box([0.34, 0.7, 0.34], STEEL, [-1.92, 1.72, 0]);
      live.tube(0.07, 0.01, 0.85, '#f2f6ff', [-1.92, 0.95, 0], 5);
    });
    live.moving({ pivot: [2.85, 3.2, 0], axis: [1, 0, 0], spin: 4 }, () => {
      live.tube(0.8, 0.8, 0.26, VERMILION, [2.68, 3.2, 0], 12, [0, 0, -Math.PI / 2], gold);
      for (let k = 0; k < 5; k += 1) live.tube(0.13, 0.13, 0.06, CREAM, [2.92, 3.2 + Math.cos(k * 1.257) * 0.5, Math.sin(k * 1.257) * 0.5], 6, [0, 0, -Math.PI / 2]);
    });
    // Cloth runs under the needle and falls off the front.
    live.moving({ slide: [0, 0.06, 0], speed: 6 }, () => live.sheet(4, low ? 6 : 11, (u, v) => [-3.1 + u * 2.2, v < 0.6 ? 0.92 + Math.sin(v * 16 + u * 2) * 0.07 : 0.92 - ((v - 0.6) / 0.4) * 0.86, -1.5 + v * 4], (u, v) => ((Math.floor(u * 4) + Math.floor(v * 11)) % 2 ? RANI : '#fff3da'), (_u, v) => [1, v * 6]));
  });
  live.foot = 0;
}

/** A hill made of draped cloth. */
function drape(d: Diorama, x: number, z: number, w: number, deep: number, h: number, tones: string[], seed: number): void {
  const { solid, low } = d;
  const [nu, nv] = low ? [10, 5] : [16, 7];
  d.softBox(x, z, w * 0.9, deep * 0.9);
  solid.sheet(nu, nv, (u, v) => {
    const a = u * Math.PI * 2;
    const r = 1 - v;
    const fold = 1 + Math.sin(a * 5 + seed) * 0.1 * r + Math.sin(a * 3 + seed * 2) * 0.07 * r;
    return [x + Math.cos(a) * (w / 2) * r * fold, h * (1 - r ** 1.7) + Math.sin(a * 5 + seed) * 0.12 * r * (1 - r) * 4, z + Math.sin(a) * (deep / 2) * r * fold];
  }, (_, v) => tones[Math.floor(v * nv) % tones.length]);
}

const lace = (pen: CanvasRenderingContext2D, w: number, h: number): void => {
  pen.fillStyle = '#f56fa8';
  pen.fillRect(0, 0, w, h);
  pen.fillStyle = CREAM;
  for (let k = 0; k < 12; k += 1) {
    pen.beginPath();
    pen.arc(((k + 0.5) * w) / 12, h * 0.1, w / 24 + 1, 0, Math.PI);
    pen.fill();
  }
  pen.fillStyle = '#f56fa8';
  for (let k = 0; k < 12; k += 1) {
    pen.beginPath();
    pen.arc(((k + 0.5) * w) / 12, h * 0.17, 6, 0, 7);
    pen.fill();
  }
  pen.strokeStyle = LEMON;
  pen.lineWidth = 8;
  pen.setLineDash([26, 16.67]);
  pen.beginPath();
  pen.moveTo(0, h * 0.68);
  pen.lineTo(w, h * 0.68);
  pen.stroke();
};

/** Kapra Market: a whole town made of cloth, in warm late light. */
export const kapra: MakeScenery = (road, { low }) => {
  const d = new Diorama(road, low, 97);
  const { pen, rand, spots, solid } = d;

  // The ground is a ralli quilt with a running stitch along every seam.
  const s = 2.5;
  let last = -1;
  for (let a = 0; a < TABLE.wide / s; a += 1) for (let b = 0; b < Math.ceil(TABLE.deep / s); b += 1) {
    let tone = Math.floor(rand() * PATCHES.length);
    if (tone === last) tone = (tone + 4) % PATCHES.length;
    last = tone;
    patch(pen, a * s - TABLE.wide / 2, b * s - TABLE.deep / 2, s, (a * 3 + b * 5 + Math.floor(rand() * 2)) % 7, PATCHES[tone]);
  }
  // Prints stay quiet, so that the road and the people stand out.
  pen.fillStyle = 'rgba(255,240,220,0.4)';
  pen.fillRect(-25, -16, 50, 32);
  pen.strokeStyle = '#ffffff';
  pen.lineWidth = 0.09;
  pen.setLineDash([0.3, 0.17]);
  for (let x = -25; x <= 25; x += s) for (const off of [-0.12, 0.12]) {
    pen.beginPath();
    pen.moveTo(x + off, -16);
    pen.lineTo(x + off, 16);
    pen.stroke();
  }
  for (let z = -16; z <= 16; z += s) for (const off of [-0.12, 0.12]) {
    pen.beginPath();
    pen.moveTo(-25, z + off);
    pen.lineTo(25, z + off);
    pen.stroke();
  }
  pen.setLineDash([]);
  d.verge(1.95, '#fff3da');
  d.verge(1.95, RANI, [0.12, 0.42]);
  d.verge(1.72, '#fff3da');
  d.verge(1.5, COBALT, [0.36, 0.24]);
  d.plots('#fff8e6', VIOLET);
  road.plots.forEach((plot, i) => {
    if (i % 6 === 0) return;
    pen.strokeStyle = RANI;
    pen.lineWidth = 0.08;
    pen.setLineDash([0.24, 0.16]);
    pen.beginPath();
    pen.arc(plot.x, plot.z, 1.26, 0, 7);
    pen.stroke();
    pen.setLineDash([]);
  });

  // --- Landmarks ---
  const sew = spots.must(3.1, (x, z, _room, tall) => (tall < 3.6 ? -20 : 0) - Math.abs(x) * 0.12 - z * 0.2, 1.9);
  machine(d, sew.x, sew.z, Math.min(1.12, sew.r / 2.75));
  const tower = spots.must(1.7, (x, z, room, tall) => (tall < 3.6 ? -24 + tall * 3 : 0) - Math.abs(Math.abs(x) - 15) * 0.4 - Math.abs(z) * 0.1 + room * 0.3, 1);
  clockTower(d, tower.x, tower.z, Math.min(0.78, tower.r / 2.3), ['#f0609a', '#ffc545', '#fff3da']);
  const big = spots.must(2.1, (x, z, _room, tall) => -Math.hypot((x + 11) * 0.8, z - 11) - (tall < 2 ? 5 : 0), 1.6);
  bigLoom(d, big.x, big.z, 0.2, Math.min(1.35, big.r / 1.6));

  // --- Mountains of folded cloth, reels and rolls along the back and the sides ---
  let made = 0;
  const pileTones = [[RANI, '#ffb3d4', CREAM, VERMILION], [COBALT, SKY, CREAM, TEAL], [MARIGOLD, LEMON, VERMILION, CREAM], [PARROT, '#a8f08a', LEMON, TEAL], [VIOLET, '#d3b8ff', RANI, CREAM]];
  const tallThing = (x: number, z: number, w: number, tall: number) => {
    d.soft(x, z, w * 0.8);
    const kind = made % 4;
    if (kind === 0 || kind === 2) folded(solid, [x, 0, z], (rand() - 0.5) * 0.12, w, Math.min(2, w), Math.max(2, Math.round(tall / 0.5)), 0.46, pileTones[made % 5], rand);
    else if (kind === 1) spool(solid, [x, 0, z], w * 0.46, Math.min(tall, w * 1.35), RAINBOW[(made * 3) % 8], low ? 9 : 14);
    else for (let k = 0; k < 5; k += 1) {
      // Rolls of cloth standing like a pan pipe.
      const [rx, rz] = [x + (k - 2) * w * 0.19, z + (k % 2 ? 0.35 : -0.15)];
      const h = tall * (0.72 + rand() * 0.3);
      const tone = RAINBOW[(k * 3 + made) % 8];
      solid.tube(w * 0.13, w * 0.13, h, tone, [rx, 0, rz], 8, 0, mix(tone, '#ffffff', 0.6));
      solid.tube(w * 0.05, w * 0.05, 0.14, WOOD, [rx, h, rz], 5);
    }
    made += 1;
  };
  for (let x = -23.4; x < 23; ) {
    const w = 2.3 + rand() * 0.8;
    if (spots.fits(x + w / 2, -14.4, w, 1.7)) {
      tallThing(x + w / 2, -14.4, w, 2.6 + rand() * 2.6);
      spots.takeBox(x + w / 2, -14.4, w, 2.2);
    }
    x += w + 0.1;
  }
  for (const side of [-1, 1]) for (let z = -10.8; z < 11; z += 2.9) {
    if (!spots.fits(side * 23.1, z, 2.2, 2.2)) continue;
    tallThing(side * 23.1, z, 2.4, z < -3 ? 3.4 : z < 5 ? 2.4 : 1.4);
    spots.takeBox(side * 23.1, z, 2.4, 2.4);
  }
  for (const [x, z] of spots.scatter(low ? 2 : 4, 2, rand, (_x, _z, tall) => tall > 1.6)) {
    const r = Math.min(3, 2 + Math.max(0, spots.room(x, z)));
    drape(d, x, z, r * 1.95, r * 1.7, Math.min(2.4, spots.tallest(x, z, 1.2)), pileTones[made % 5], made);
    if (made % 2) for (const q of [-0.5, 0.5]) d.person([x + q, Math.min(2.4, spots.tallest(x, z, 1.2)) * 0.96, z], { hop: 0.25, speed: 4.5, phase: q * 4, arms: 'wave', size: 1.15 });
    made += 1;
  }
  for (const [x, z] of spots.scatter(low ? 2 : 4, 1.7, rand, (_x, _z, tall) => tall > 2.3)) canopy(d, x, z, 2.7, 2.1, 2.1, [[RANI, CREAM], [TEAL, LEMON], [VIOLET, '#ffb3d4'], [VERMILION, MARIGOLD]][made++ % 4]);

  // --- The sewing box spilled over the quilt ---
  for (const [x, z] of spots.scatter(low ? 2 : 4, 1.2, rand, (_x, _z, tall) => tall > 1.3)) {
    d.soft(x, z, 1.4);
    spool(solid, [x, 0, z], 0.92, 1.5, RAINBOW[made++ % 8], low ? 9 : 12);
    needle(d, [x + 0.95, 0, z + 0.7], [x + 0.62, 3, z - 0.1], RAINBOW[(made + 2) % 8]);
  }
  for (const [x, z] of spots.scatter(low ? 1 : 2, 1.25, rand)) {
    // A tomato pin cushion.
    d.soft(x, z, 1.5);
    solid.ball([1.05, 0.68, 1.05], '#f0382e', [x, 0.6, z], low ? 8 : 12, 6);
    for (let k = 0; k < 5; k += 1) solid.rod([x, 1.24, z], [x + Math.cos(k * 1.257) * 0.62, 1.16, z + Math.sin(k * 1.257) * 0.62], 0.1, PARROT, 4, 0.03);
    for (let k = 0; k < (low ? 5 : 9); k += 1) {
      const a = k * 2.4;
      const q = 0.42 + (k % 3) * 0.18;
      const base: V3 = [x + Math.cos(a) * q, 1.02, z + Math.sin(a) * q];
      const top: V3 = [x + Math.cos(a) * q * 1.7, 1.95 + (k % 2) * 0.25, z + Math.sin(a) * q * 1.7];
      solid.rod(base, top, 0.03, STEEL, 4);
      solid.ball(0.13, BRIGHTS[(k * 3 + 1) % 8], top, 6, 4);
    }
  }
  for (const [x, z] of spots.scatter(low ? 1 : 2, 1.6, rand, (_x, z) => z > 3)) {
    // Scissors lying open.
    d.soft(x, z, 1.8);
    for (const q of [-1, 1]) solid.at([x, 0.1 + (q > 0 ? 0.09 : 0), z], [-Math.PI / 2, 0, q * 0.3], 1, () => {
      solid.cut([[-0.15, -0.1], [0.15, -0.1], [0.05, 1.45], [-0.02, 1.5]], 0.08, '#e3ecf7');
      const loop: XZ[] = Array.from({ length: 9 }, (_, k): XZ => [q * -0.32 + Math.cos(k * 0.698) * 0.4, -0.95 + Math.sin(k * 0.698) * 0.5]);
      for (let k = 0; k < 9; k += 1) solid.rod([loop[k][0], loop[k][1], 0], [loop[(k + 1) % 9][0], loop[(k + 1) % 9][1], 0], 0.11, q > 0 ? VERMILION : MARIGOLD, 5);
      solid.rod([0, 0, 0], [q * -0.16, -0.5, 0], 0.11, q > 0 ? VERMILION : MARIGOLD, 5);
    });
    solid.tube(0.12, 0.12, 0.3, LEMON, [x, 0.05, z], 7);
  }
  let tapes = 0;
  for (const [x, z] of spots.scatter(low ? 1 : 3, 1.15, rand)) {
    // Measuring tape: a coil with its tongue out.
    d.soft(x, z, 1.4);
    solid.tube(0.7, 0.7, 0.42, tapes++ % 2 ? RANI : TEAL, [x - 0.2, 0, z - 0.15], 12, 0, LEMON);
    solid.tube(0.34, 0.34, 0.03, CREAM, [x - 0.2, 0.42, z - 0.15], 9);
    for (let k = 0; k < 7; k += 1) solid.box([0.3, 0.05, 0.36], k % 2 ? '#fff6c9' : LEMON, [x - 0.1 + k * 0.29, 0.02 + Math.max(0, 0.16 - k * 0.05), z + 0.42], 0);
  }
  for (const [x, z] of spots.scatter(low ? 6 : 14, 0.62, rand)) {
    d.soft(x, z, 0.8);
    const tone = pick(rand, BRIGHTS);
    button(solid, [x, 0, z], 0.55, tone);
    if (rand() < 0.5) button(solid, [x + 0.22, 0.17, z - 0.1], 0.42, pick(rand, BRIGHTS), 0.6);
  }

  // --- The market ---
  for (const [x, z] of spots.scatter(low ? 3 : 7, 1.45, rand, (_x, _z, tall) => tall > 1.6)) clothStall(d, x, z, (rand() - 0.5) * 0.5, BRIGHTS[made++ % 8]);
  for (const [x, z] of spots.scatter(low ? 1 : 3, 1.5, rand, (_x, _z, tall) => tall > 1.9)) dyedLine(d, [x - 1.4, 0, z], [x + 1.4, 0, z], 2.3, 1.5, made++);
  for (const [x, z] of spots.scatter(low ? 1 : 3, 1, rand)) for (let k = 0; k < 6; k += 1) clothRoll(solid, [x, k < 3 ? 0 : k < 5 ? 0.42 : 0.84, z + (k < 3 ? k - 1 : k < 5 ? k - 3.5 : 0) * 0.5], 0, 1.6, 0.25, RAINBOW[(k * 3 + made) % 8]);
  for (const [x, z] of spots.scatter(low ? 1 : 2, 1, rand)) thela(d, x, z, rand() - 0.5, [RANI, SKY, LEMON, VERMILION], [VIOLET, CREAM]);
  for (const [x, z] of spots.scatter(low ? 1 : 4, 0.95, rand)) d.person([x, 0, z], { walk: 0.7, turn: rand() * 6 });
  for (const [x, z] of spots.scatter(low ? 8 : 28, 0.36, rand)) {
    d.soft(x, z, 0.45);
    d.person([x, 0, z], { turn: rand() * 6, arms: pick(rand, ['down', 'wave', 'front', 'up'] as const), hop: rand() < 0.3 ? 0.13 : 0 });
  }
  flock(d, [4, 6, -10], 5, low ? 4 : 7);

  // Pom-poms hang from the hem.
  solid.foot = null;
  for (let x = -21.4; x <= 21.5; x += low ? 1.4 : 0.78) solid.ball(0.27, BRIGHTS[Math.abs(Math.round(x / 0.78)) % 8], [x, -0.32, 16.16], 6, 4);
  solid.foot = 0;
  d.table('#fff3da', lace);
  d.sky({ top: '#ff9a6b', horizon: '#ffe0ae', low: '#b78cf2', clouds: '#fff1f6' });
  return d.finish({
    sky: '#b78cf2',
    fog: { color: '#ffd9c4', near: 60, far: 160 },
    sun: { color: '#ffd08a', power: 2.8, at: [15, 14, 8] },
    ambient: { sky: '#fff0f4', ground: '#f2a0c0', power: 1.8 },
    road: { surface: '#a82f74', edge: '#ffc545', line: '#fff3da' },
  });
};
