import type { MakeScenery } from '../contract';
import { BRIGHTS, COBALT, CREAM, Diorama, flower, LEMON, MARIGOLD, PARROT, pick, RANI, rosette, SKY, TEAL, truckTrim, VERMILION, VIOLET, type V3 } from './lahore-kit';
import { beast, bigKite, chaiStall, charpai, cricket, flock, house, laundry, lampPost, ludo, mat, nihari, pigeon, smallKite, thela, tree, type HouseStyle } from './lahore-props';

const WALLS = ['#ff8f6b', '#ffc25e', '#f56f8e', '#6fd0c4', '#ffa07a', '#f7dc8a', '#9b8cf0', '#ff7d5a', '#7fc8f2', '#f59ac0'];
const WOODS = ['#1c8f86', '#2f6fd0', '#1f9a52', '#b8345f', '#8a4fc0', '#d8502c'];

/** Androon Gali: old-city lanes at golden dusk. */
export const gali: MakeScenery = (road, { low }) => {
  const d = new Diorama(road, low, 11);
  const { pen, rand, spots, solid } = d;

  // Brick paving in a woven pattern, with tiled rosettes.
  d.fill('#f0906a');
  for (let x = -25; x < 25; x += 0.5) for (let z = -16; z < 16; z += 0.5) {
    const odd = (Math.floor(x) + Math.floor(z)) % 2 === 0;
    pen.fillStyle = pick(rand, ['#f7a67c', '#ee8562', '#f29a70', '#f9b288', '#ea7a62']);
    if (odd) pen.fillRect(x + 0.03, z + 0.03, 0.94, 0.44);
    else pen.fillRect(x + 0.03, z + 0.03, 0.44, 0.94);
  }
  d.verge(1.95, '#ffd9a0');
  d.verge(1.72, '#d9566a');
  d.verge(1.72, '#ffd9a0', [0.5, 0.5]);
  d.plots('#ffe3b5', TEAL);

  const pitch = spots.must(2.1, (x, z) => (z > 9.5 ? 0 : -20) - Math.abs(x - 13) * 0.3);
  const floors = [[TEAL, CREAM, '#2f86c9', LEMON], ['#b93a6b', '#ffe3b0', '#e4594a', CREAM], ['#3a5cc0', CREAM, MARIGOLD, '#ffe9c0'], ['#1f8f6a', '#ffeec2', '#e5608b', LEMON]];
  spots.open(low ? 8 : 14, 1.1, 2.6).forEach(({ x, z, r }, k) => rosette(pen, x, z, r * 0.94, floors[k % 4], r > 1.8 ? 16 : 10));

  const nihariAt = spots.must(2, (x, z, _, tall) => -Math.hypot(x + 1, (z - 7) * 1.1) - (tall < 2.6 ? 8 : 0));
  nihari(d, nihariAt.x, nihariAt.z, 0.1, Math.min(1.05, nihariAt.r / 1.75));
  const chaiAt = spots.must(1.8, (x, z, _, tall) => -Math.hypot(x - 8, z - 1) - (tall < 1.8 ? 6 : 0));
  chaiStall(d, chaiAt.x, chaiAt.z, -0.15);

  cricket(d, pitch.x, pitch.z, pitch.r, 0.12);

  const anchors: V3[] = [];
  let made = 0;
  const build = (x: number, z: number, w: number, deep: number, floors: number, more: Partial<HouseStyle> = {}) => {
    const roofs = ['charpai', 'flyer', 'pigeons', 'laundry', 'tank', 'plants'] as const;
    d.softBox(x + 0.2, z + 0.25, w + 0.5, deep + 0.6);
    const roof = house(d, x, z, { w, deep, floors, wall: WALLS[(made * 3) % WALLS.length], wood: WOODS[(made * 5) % WOODS.length], trim: made % 3 ? CREAM : '#ffe0a8', roof: roofs[(made * 5 + 1) % 6], shop: made % 3 === 1 ? [pick(rand, BRIGHTS), pick(rand, BRIGHTS)] : undefined, ...more });
    anchors.push([x, roof + 0.3, z + deep / 2]);
    made += 1;
    return roof;
  };

  // A wall of tall houses along the back, then the sides, then whatever fits between the lanes.
  const flyers: V3[] = [];
  for (let x = -23.4; x < 23; ) {
    const w = (low ? 2.6 : 1.9) + rand() * 0.9;
    const z = -14.5 + rand() * 0.2;
    if (spots.fits(x + w / 2, z, w, 1.5)) {
      const deep = 1.9;
      const roof = build(x + w / 2, z, w, deep, 3 + Math.floor(rand() * 2.6));
      if (flyers.length < 1 && x > -2) flyers.push([x + w / 2, roof, z]);
      spots.takeBox(x + w / 2, z, w, deep);
    }
    x += w + 0.06;
  }
  for (const side of [-1, 1]) for (let z = -11; z < 11; z += 2.6) {
    const x = side * 23.3;
    if (!spots.fits(x, z, 2, 2)) continue;
    build(x, z, 2.2, 2.1, z < -3 ? 3 : z < 5 ? 2 : 1);
    spots.takeBox(x, z, 2.2, 2.1);
  }
  for (let k = 0; k < (low ? 4 : 13); k += 1) {
    const spot = spots.find(1.45, (x, z, room, tall) => (tall > 1.5 ? 5 : -9) - z * 0.25 - Math.abs(room - 1.5) + (z > 9 ? -6 : 0));
    if (!spot) break;
    const tall = spots.tallest(spot[0], spot[1], 1.1);
    if (tall < 1.6) continue;
    build(spot[0], spot[1], 2, 1.8, Math.max(1, Math.min(4, Math.floor((tall - 0.3) / 1.32))));
  }

  // Lamps at the lanes carry the strings of lights.
  for (const [x, z] of spots.scatter(low ? 6 : 10, 0.35, rand, (x, z) => spots.clearance(x, z) < 2.6 && z < 11)) anchors.push(lampPost(d, x, z, 3, COBALT, '#ffcf6b'));
  const used = new Set<string>();
  let strings = 0;
  anchors.forEach((a, i) => {
    const near = anchors.map((b, j) => ({ b, j, far: Math.hypot(a[0] - b[0], a[2] - b[2]) })).filter(({ j, far }) => j !== i && far > 2.8 && far < 9).sort((p, q) => p.far - q.far);
    for (const { b, j, far } of near.slice(0, low ? 1 : 2)) {
      const key = [Math.min(i, j), Math.max(i, j)].join();
      if (used.has(key)) continue;
      used.add(key);
      if (strings % 5 < 3) d.lights(a, b, 0.3 + far * 0.07, ['#ffcf6b', '#ffb03a', '#ffe9a8']);
      else d.bunting(a, b, 0.3 + far * 0.07);
      strings += 1;
    }
  });

  for (const [x, z] of spots.scatter(low ? 1 : 2, 1.35, rand, (_x, z) => z > 3)) ludo(d, x, z, 0.95);
  for (const [x, z] of spots.scatter(low ? 2 : 5, 1, rand, (_x, z) => z > 2)) mat(d, x, z, pick(rand, [RANI, COBALT, TEAL, VIOLET]), [VERMILION, LEMON, SKY, PARROT]);
  for (const [x, z] of spots.scatter(low ? 2 : 4, 0.6, rand)) beast(solid, [x, 0, z], rand() * 6, 1.1, pick(rand, [CREAM, '#e8a060', '#ffffff']), 'goat', '#c8703a');
  for (const [x, z] of spots.scatter(low ? 1 : 3, 0.4, rand)) beast(solid, [x, 0, z], rand() * 6, 0.95, pick(rand, ['#ff9d3c', '#4a4468', CREAM]), 'cat');
  for (const [x, z] of spots.scatter(low ? 1 : 3, 1, rand, (_x, _z, tall) => tall > 1.2)) thela(d, x, z, rand() * 1.4 - 0.7, pick(rand, [[MARIGOLD, '#ff7a1f'], [PARROT, '#8fe05a'], [VERMILION, '#ff8a7a']]), pick(rand, [[RANI, CREAM], [TEAL, LEMON], [COBALT, CREAM]]));
  for (const [x, z] of spots.scatter(low ? 2 : 4, 0.95, rand)) {
    d.soft(x, z, 1.1);
    charpai(solid, [x, 0, z], rand() * 3, pick(rand, BRIGHTS));
    d.person([x, 0.4, z], { sit: true, turn: rand() - 0.5, arms: 'front' });
  }
  for (const [x, z] of spots.scatter(low ? 3 : 5, 0.8, rand, (_x, _z, tall) => tall > 2)) tree(d, x, z, 0.95 + rand() * 0.25, ['#3fbf5a', '#7ed957', '#28a06a']);
  for (const [x, z] of spots.scatter(low ? 1 : 3, 1, rand)) laundry(d, [x - 0.95, 0, z], [x + 0.95, 0, z + 0.2], 1.2, BRIGHTS, 0.7);
  for (const [x, z] of spots.scatter(low ? 2 : 4, 0.85, rand)) d.person([x, 0, z], { walk: 0.55, head: 'hair', size: 0.85, hop: 0.16, speed: 7, turn: rand() * 6 });
  for (const [x, z] of spots.scatter(low ? 10 : 44, 0.34, rand)) {
    if (rand() < 0.18) {
      flower(pen, x, z, 0.55, CREAM, TEAL, 8);
      for (let k = 0; k < 4; k += 1) pigeon(solid, [x + Math.cos(k * 1.9) * 0.3, 0, z + Math.sin(k * 1.9) * 0.3], rand() * 6);
    } else {
      d.soft(x, z, 0.45);
      d.person([x, 0, z], { turn: rand() * 6, arms: pick(rand, ['down', 'down', 'wave', 'front', 'up'] as const), hop: rand() < 0.3 ? 0.14 : 0 });
    }
  }

  const hold: V3 = flyers[0] ? [flyers[0][0], flyers[0][1] + 1.3, flyers[0][2]] : [0, 4, -14];
  d.person([hold[0], hold[1] - 1.3, hold[2] + 0.3], { arms: 'up', shirt: LEMON });
  bigKite(d, [5.5, 8.4, -8.5], hold);
  const pairs: [string, string][] = [[RANI, LEMON], [SKY, CREAM], [PARROT, MARIGOLD], [VIOLET, LEMON], [VERMILION, SKY]];
  ([[-15, 8.5, -11], [-8, 10, -13], [14.5, 9.5, -12], [20.5, 7.5, -8], [-21, 7, -5]] as V3[]).slice(0, low ? 3 : 5).forEach((at, k) => smallKite(d, at, ...pairs[k], 0.7));
  flock(d, [-7, 6.6, -9], 4.4, low ? 6 : 11);
  flock(d, [17, 5.4, -6], 2.4, low ? 4 : 8, '#dfe8ff', -0.8);

  d.table(MARIGOLD, truckTrim('#c22f5a', MARIGOLD, TEAL, LEMON));
  d.sky({ top: '#5a48b8', horizon: '#ffb26b', low: '#7b4fd0', clouds: '#ffb59a' });
  return d.finish({
    sky: '#7b4fd0',
    fog: { color: '#ff9a7c', near: 60, far: 150 },
    sun: { color: '#ffb45e', power: 3, at: [-14, 13, 9] },
    ambient: { sky: '#ffd9e6', ground: '#c96a8a', power: 1.9 },
    road: { surface: '#4a4796', edge: '#ffc23d', line: '#fff3da' },
  });
};
