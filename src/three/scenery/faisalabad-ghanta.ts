import type { MakeScenery } from '../contract';
import { BRIGHTS, CREAM, Diorama, flower, LEMON, MARIGOLD, mix, PARROT, pick, RANI, rosette, SKY, TABLE, TEAL, truckTrim, VERMILION, type V3 } from './lahore-kit';
import { beast, cricket, flock, flowers, house, ludo, pigeon, thela, tree } from './lahore-props';
import { BAZAARS, bigLoom, clockTower, clothRoll, clothStall, RAINBOW } from './faisalabad-props';

/** Ghanta Ghar: bright midday, eight bazaars running out from the clock like the spokes of a wheel. */
export const ghanta: MakeScenery = (road, { low }) => {
  const d = new Diorama(road, low, 53);
  const { pen, rand, spots, solid, live } = d;
  const middle = spots.must(3, (x, z) => -Math.hypot(x, z - 0.6), 2.2);
  const [cx, cz] = [middle.x, middle.z];

  // Eight wedges, one tone per bazaar, with a paved lane down each.
  const spoke = (k: number): [number, number] => {
    const a = ((k + 0.5) / 8) * Math.PI * 2;
    const far = Math.hypot(Math.sin(a) * 1.5, Math.cos(a));
    return [(Math.sin(a) * 1.5) / far, Math.cos(a) / far];
  };
  d.fill('#ffe39a');
  for (let k = 0; k < 8; k += 1) {
    const [ax, az] = spoke(k);
    const [bx, bz] = spoke(k + 1);
    pen.fillStyle = mix(BAZAARS[k], '#ffffff', 0.5);
    pen.beginPath();
    pen.moveTo(cx, cz);
    pen.lineTo(cx + ax * 60, cz + az * 60);
    pen.lineTo(cx + bx * 60, cz + bz * 60);
    pen.fill();
  }
  for (let k = 0; k < 420; k += 1) {
    const [x, z] = [(rand() - 0.5) * TABLE.wide, (rand() - 0.5) * TABLE.deep];
    pen.fillStyle = 'rgba(255,255,255,0.35)';
    pen.fillRect(x, z, 0.5 + rand() * 0.6, 0.12);
  }
  for (let k = 0; k < 8; k += 1) {
    const [x, z] = spoke(k);
    pen.save();
    pen.translate(cx, cz);
    pen.rotate(Math.atan2(z, x));
    pen.fillStyle = BAZAARS[k];
    pen.fillRect(0, -0.95, 44, 1.9);
    pen.fillStyle = '#fff3d2';
    pen.fillRect(0, -0.78, 44, 1.56);
    pen.fillStyle = mix(BAZAARS[k], '#fff3d2', 0.45);
    for (let q = 2; q < 44; q += 0.8) {
      pen.beginPath();
      pen.moveTo(q, 0);
      pen.lineTo(q + 0.3, -0.42);
      pen.lineTo(q + 0.6, 0);
      pen.lineTo(q + 0.3, 0.42);
      pen.fill();
    }
    pen.restore();
  }
  rosette(pen, cx, cz, Math.min(4.2, middle.r + 1), [TEAL, CREAM, RANI, LEMON], 16);
  d.verge(1.9, '#fff3d2');
  d.verge(1.9, TEAL, [0.45, 0.45]);
  d.verge(1.64, '#fff3d2');
  d.plots('#fffbe8', VERMILION);

  const tall = spots.tallest(cx, cz, 1);
  const size = Math.min(1.02, Math.max(0.8, (tall + 1.6) / 8), (middle.r + 0.1) / 2.4);
  clockTower(d, cx, cz, size);
  for (let k = 0; k < (low ? 8 : 16); k += 1) {
    const a = (k / (low ? 8 : 16)) * Math.PI * 2;
    const r = 2.7 * size;
    const at: V3 = [cx + Math.sin(a) * r, 0, cz + Math.cos(a) * r];
    if (k % 2) pigeon(solid, at, rand() * 6);
    else {
      solid.tube(0.24, 0.18, 0.26, BAZAARS[(k / 2) % 8], at, 6);
      solid.ball(0.26, PARROT, [at[0], 0.4, at[2]], 6, 4);
      solid.ball(0.1, LEMON, [at[0] + 0.1, 0.6, at[2] + 0.12], 5, 3);
    }
  }

  const loomAt = spots.must(2, (x, z, _room, high) => -Math.hypot(x + 9, (z - 8) * 0.9) - (high < 1.6 ? 6 : 0), 1.4);
  bigLoom(d, loomAt.x, loomAt.z, 0.25, Math.min(1.15, loomAt.r / 1.65));

  // Strings from the clock to a pole on each lane, then on to the edge of the table.
  for (let k = 0; k < 8; k += 1) {
    const [x, z] = spoke(k);
    let last: V3 = [cx + x * 1.1 * size, 6.3 * size, cz + z * 1.1 * size];
    let hung = 0;
    for (let q = 5; q < 34 && hung < (low ? 1 : 2); q += 0.4) {
      const [px, pz] = [cx + x * q, cz + z * q];
      const far = Math.hypot(px - last[0], pz - last[2]);
      if (far < 4.4 || far > 12.5 || spots.room(px, pz) < 0.3) continue;
      const h = hung ? 2.2 : 3;
      solid.tube(0.06, 0.09, h, BAZAARS[k], [px, 0, pz], 5);
      solid.ball(0.17, LEMON, [px, h + 0.05, pz], 6, 4);
      const top: V3 = [px, h, pz];
      d.bunting(last, top, 0.5, [BAZAARS[k], CREAM, mix(BAZAARS[k], '#ffffff', 0.4)], 0.5);
      spots.take(px, pz, 0.25);
      last = top;
      hung += 1;
    }
  }

  // Cloth stalls line both sides of every lane, in the colour of that bazaar.
  let stalls = 0;
  for (let q = 4.2; q < 27; q += 0.7) for (let k = 0; k < 8; k += 1) for (const s of [-1, 1]) {
    if (stalls >= (low ? 7 : 16)) break;
    const [x, z] = spoke(k);
    const [px, pz] = [cx + x * q - z * s * 2, cz + z * q + x * s * 2];
    if (pz < -12.4 || spots.tallest(px, pz, 0.8) < 1.7 || !spots.fits(px, pz, 2.3, 1.6)) continue;
    clothStall(d, px, pz, Math.max(-0.5, Math.min(0.5, -x * s * 0.3)), BAZAARS[k]);
    spots.takeBox(px, pz, 2.5, 1.9);
    stalls += 1;
  }

  const walls = ['#ff9f7a', '#8fdcd0', '#ffd66b', '#f79ac0', '#9cc8ff', '#c3a6ff', '#ffb35c', '#a6e58a'];
  let made = 0;
  const shop = (x: number, z: number, w: number, floors: number) => {
    d.softBox(x + 0.2, z + 0.2, w + 0.4, 2.2);
    house(d, x, z, { w, deep: 1.9, floors, wall: walls[(made * 3) % 8], wood: BAZAARS[(made * 5) % 8], trim: '#fffbe8', shop: [BAZAARS[(made * 3 + 1) % 8], LEMON, RANI, SKY], glass: ['#7fe0ff', '#fff0a0', '#ffb3d4', '#a8f0c0'], roof: (['tank', 'laundry', 'plants', 'charpai', 'pigeons'] as const)[made % 5] });
    made += 1;
  };
  for (let x = -23.4; x < 23; ) {
    const w = (low ? 2.8 : 2.1) + rand() * 0.8;
    if (spots.fits(x + w / 2, -14.5, w, 1.5)) {
      shop(x + w / 2, -14.5, w, 2 + Math.floor(rand() * 2.5));
      spots.takeBox(x + w / 2, -14.4, w, 2.2);
    }
    x += w + 0.06;
  }
  for (const s of [-1, 1]) for (let z = -11; z < 9; z += 2.8) {
    if (!spots.fits(s * 23.3, z, 1.9, 2)) continue;
    shop(s * 23.3, z, 2.2, z < -3 ? 3 : 2);
    spots.takeBox(s * 23.3, z, 2.2, 2.2);
  }

  const pitch = spots.must(2.2, (x, z) => (z > 9 ? 0 : -20) - Math.abs(x - 12) * 0.3, 1.3);
  cricket(d, pitch.x, pitch.z, pitch.r, -0.12);
  for (const [x, z] of spots.scatter(low ? 1 : 2, 1.35, rand, (_x, z) => z > 7)) ludo(d, x, z, 0.95);

  // Carts piled with rolls of cloth, pulled by donkeys.
  for (const [x, z] of spots.scatter(low ? 2 : 4, 1.35, rand, (_x, _z, high) => high > 1)) {
    const turn = (rand() - 0.5) * 0.9 + (rand() < 0.5 ? Math.PI : 0);
    d.soft(x, z, 1.6);
    solid.at([x, 0, z], turn, 1, () => {
      solid.box([1.4, 0.14, 0.95], VERMILION, [-0.4, 0.45, 0], 0, MARIGOLD);
      for (const s of [-1, 1]) solid.tube(0.36, 0.36, 0.1, LEMON, [-0.4, 0.38, s * 0.52 - 0.05], 10, [Math.PI / 2, 0, 0], TEAL);
      for (let k = 0; k < 5; k += 1) clothRoll(solid, [-0.4 + (k < 3 ? 0 : 0.05), 0.58 + (k > 2 ? 0.27 : 0), k < 3 ? (k - 1) * 0.3 : (k - 3.5) * 0.3], 0, 1.25, 0.15, RAINBOW[(k * 3 + stalls) % 8]);
      solid.rod([0.3, 0.5, 0.25], [1, 0.55, 0.2], 0.03, CREAM, 4);
      solid.rod([0.3, 0.5, -0.25], [1, 0.55, -0.2], 0.03, CREAM, 4);
      beast(solid, [1.05, 0, 0], 0, 1.15, '#a79ac8', 'goat', '#cfc6e8');
    });
  }
  for (const [x, z] of spots.scatter(low ? 1 : 3, 1, rand)) thela(d, x, z, rand() - 0.5, pick(rand, [[PARROT, '#8fe05a'], [MARIGOLD, VERMILION], [RANI, '#ffb3d4']]), pick(rand, [[VERMILION, CREAM], [SKY, LEMON]]));
  for (const [x, z] of spots.scatter(low ? 2 : 5, 0.85, rand, (_x, _z, high) => high > 2)) tree(d, x, z, 1 + rand() * 0.2, ['#3fc25c', '#79e05e', '#2aa866']);
  for (const [x, z] of spots.scatter(low ? 2 : 6, 0.7, rand)) flowers(d, x, z, 0.7, [RANI, MARIGOLD, '#ffffff'], 10);
  for (const [x, z] of spots.scatter(low ? 1 : 4, 0.95, rand)) d.person([x, 0, z], { walk: 0.7, turn: rand() * 6 });
  for (const [x, z] of spots.scatter(low ? 7 : 24, 0.36, rand)) {
    d.soft(x, z, 0.45);
    const shirt = pick(rand, BRIGHTS);
    const turn = rand() * 6;
    d.person([x, 0, z], { turn, shirt, arms: pick(rand, ['down', 'wave', 'front', 'up'] as const), hop: rand() < 0.25 ? 0.13 : 0 });
    // Porters carry bales on their heads.
    if (rand() < 0.2) clothRoll(live, [x, 1.36, z], turn, 0.9, 0.14, pick(rand, RAINBOW));
  }
  for (const [x, z] of spots.scatter(low ? 2 : 5, 0.5, rand)) {
    flower(pen, x, z, 0.5, '#ffffff', MARIGOLD, 8);
    for (let k = 0; k < 4; k += 1) pigeon(solid, [x + Math.cos(k * 1.9) * 0.3, 0, z + Math.sin(k * 1.9) * 0.3], rand() * 6);
  }
  flock(d, [cx, 7.2 * size, cz], 5.6, low ? 5 : 9, '#ffffff', 0.5);

  d.table(VERMILION, truckTrim('#1b8fb0', LEMON, VERMILION, '#ffb3d4'));
  d.sky({ top: '#1f9cf0', horizon: '#d6f6ff', low: '#3fb8ee', clouds: '#ffffff' });
  return d.finish({
    sky: '#3fb8ee',
    fog: { color: '#c4efff', near: 60, far: 160 },
    sun: { color: '#fff6d8', power: 2.7, at: [6, 20, 9] },
    ambient: { sky: '#eaf8ff', ground: '#ffd9a0', power: 1.85 },
    road: { surface: '#22708f', edge: '#ffffff', line: '#ffd23f' },
  });
};
