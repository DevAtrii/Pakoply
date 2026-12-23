import { isPlaceTile, CITY_TILES, type Road } from '../../content/road';
import type { MakeScenery } from '../contract';
import { BRIGHTS, COBALT, CREAM, Diorama, LEMON, MARIGOLD, PARROT, pick, RANI, SKY, STEEL, TEAL, truckTrim, VERMILION, VIOLET, WOOD, type V3 } from './lahore-kit';
import { arch, bigKite, house, neon, nihari, smallKite, thela, umbrella } from './lahore-props';

const FIRE = ['#ffdf4d', '#ff9a2e', '#ff5a2a'];

/** Holds up every raised piece of road and every raised plot: glowing arches below, a flat deck where another road passes under. */
function supports(d: Diorama, road: Road): void {
  const { solid, lit } = d;
  const steps = d.low ? 75 : 100;
  const wide = road.half + 0.2;
  const line = Array.from({ length: steps + 1 }, (_, k) => road.at(k / steps));
  const crossed = line.map((spot) => spot.y > 2 && line.some((other) => other.y < spot.y - 2 && Math.hypot(other.x - spot.x, other.z - spot.z) < wide + 1.5));
  solid.foot = null;
  for (let k = 0; k < steps; k += 1) {
    const [a, b] = [line[k], line[k + 1]];
    if (Math.max(a.y, b.y) < 0.12) continue;
    const over = crossed[k] || crossed[k + 1];
    const side = (spot: typeof a, s: number, y: number): V3 => [spot.x + Math.sin(spot.heading) * wide * s, y, spot.z + Math.cos(spot.heading) * wide * s];
    const [ya, yb] = [a.y - 0.03, b.y - 0.03];
    solid.face([side(a, 1, ya), side(b, 1, yb), side(b, -1, yb), side(a, -1, ya)], '#ff8a5c');
    for (const s of [1, -1]) {
      const [la, lb] = over ? [ya - 0.45, yb - 0.45] : [-0.03, -0.03];
      solid.face([side(a, s, ya), side(b, s, yb), side(b, s, lb), side(a, s, la)], k % 2 ? '#e2407c' : '#f25a8e');
      solid.rod(side(a, s, ya + 0.03), side(b, s, yb + 0.03), 0.09, LEMON, 4);
      if (!over && k % 3 === 1 && Math.min(ya, yb) > 0.75) {
        // An arch with light behind it, set into the wall.
        const h = Math.min(ya, yb) * 0.78;
        const [p, q] = [side(a, s * 1.02, 0), side(b, s * 1.02, 0)];
        const turn = Math.atan2(-(q[2] - p[2]), q[0] - p[0]);
        const w = Math.hypot(q[0] - p[0], q[2] - p[2]) * 1.5;
        const at: V3 = [(p[0] + q[0]) / 2, 0.02, (p[2] + q[2]) / 2];
        solid.cut(arch(w * 1.2, h * 1.1), 0, CREAM, at, turn);
        lit.cut(arch(w * 0.92, h), 0, ['#ffc04d', '#ff7ab8', '#58e0f0'][Math.floor(k / 3) % 3], [at[0] + Math.sin(turn) * 0.02 * s, 0.02, at[2] + Math.cos(turn) * 0.02 * s], turn);
      }
    }
    if (over) solid.face([side(a, 1, ya - 0.45), side(b, 1, yb - 0.45), side(b, -1, yb - 0.45), side(a, -1, ya - 0.45)], '#8a2f7a');
  }
  // Two pairs of pillars where the bridge begins.
  line.forEach((spot, k) => {
    if (!crossed[k] || (crossed[k - 1] && crossed[k + 1])) return;
    for (const s of [-1, 1]) solid.tube(0.24, 0.32, spot.y - 0.45, TEAL, [spot.x + Math.sin(spot.heading) * s, 0, spot.z + Math.cos(spot.heading) * s], 8);
  });
  road.plots.forEach((plot, i) => {
    if (i % CITY_TILES === 0) {
      const tile = road.tiles[i];
      if (tile.y > 0.15) for (const s of [-1, 1]) solid.tube(0.5, 0.56, tile.y - 0.02, '#f25a8e', [tile.x + Math.sin(tile.heading) * 1.75 * s, -0.02, tile.z + Math.cos(tile.heading) * 1.75 * s], 8, 0, '#ff8a5c');
      return;
    }
    if (plot.y < 0.12) return;
    solid.tube(1.5, 1.62, plot.y - 0.01, k3(i), [plot.x, -0.02, plot.z], 14, 0, isPlaceTile(i) ? '#ffcf8f' : '#ffb0d0');
    for (let k = 0; k < (d.low ? 7 : 12); k += 1) d.bulbs.add([plot.x + Math.cos(k * 0.5236 * (d.low ? 1.7143 : 1)) * 1.52, plot.y - 0.08, plot.z + Math.sin(k * 0.5236 * (d.low ? 1.7143 : 1)) * 1.52], LEMON, 0.45);
  });
  solid.foot = 0;
}
const k3 = (i: number): string => ['#8a49d8', '#2f7be0', '#14a59a'][i % 3];

/** The showpiece: a wok as wide as a room, bubbling over a brick fire. */
function karahi(d: Diorama, x: number, z: number, r: number): void {
  const { solid, live, lit, livelit, rand, low } = d;
  d.soft(x, z, r * 2.1, 'rgba(255,150,50,0.85)');
  const s = r / 2.4;
  const sides = low ? 14 : 22;
  solid.at([x, 0, z], 0, s, () => {
    for (let k = 0; k < 14; k += 1) {
      const a = (k / 14) * Math.PI * 2;
      solid.box([0.86, 0.52, 0.5], k % 2 ? '#ff7a4a' : '#ffa05c', [Math.sin(a) * 1.85, 0, Math.cos(a) * 1.85], a);
    }
    solid.lathe([[0.9, 0.55], [1.7, 0.95], [2.25, 1.6], [2.4, 1.72], [2.2, 1.74], [2, 1.45]], ['#4b3f86', '#5d50a0', '#7a6cc4', '#a99cf0', '#4b3f86'], [0, 0, 0], sides);
    for (const q of [-1, 1]) {
      solid.rod([q * 2.3, 1.62, -0.45], [q * 2.85, 1.95, -0.3], 0.11, MARIGOLD, 6);
      solid.rod([q * 2.3, 1.62, 0.45], [q * 2.85, 1.95, 0.3], 0.11, MARIGOLD, 6);
      solid.rod([q * 2.85, 1.95, -0.34], [q * 2.85, 1.95, 0.34], 0.11, MARIGOLD, 6);
    }
  });
  lit.at([x, 0, z], 0, s, () => {
    lit.tube(2.06, 2, 0.05, '#ff5a1f', [0, 1.45, 0], sides, 0, '#ff6a24');
    for (let k = 0; k < 9; k += 1) {
      const [a, q] = [rand() * 6.3, 0.4 + rand() * 1.3];
      lit.tube(0.16 + rand() * 0.12, 0.2, 0.02, k % 2 ? '#ffa13a' : '#ffc14d', [Math.cos(a) * q, 1.5, Math.sin(a) * q], 7);
    }
  });
  solid.at([x, 0, z], 0, s, () => {
    solid.foot = null;
    for (let k = 0; k < (low ? 8 : 15); k += 1) {
      const [a, q] = [k * 2.4, 0.35 + ((k * 0.37) % 1.35)];
      const kind = k % 5;
      const at: V3 = [Math.cos(a) * q, 1.55, Math.sin(a) * q];
      if (kind < 2) solid.ball([0.3, 0.17, 0.22], '#d9722f', at, 6, 4, a);
      else if (kind === 2) solid.tube(0.2, 0.2, 0.1, '#f0322a', [at[0], 1.48, at[2]], 8, 0, '#ff6b57');
      else if (kind === 3) solid.rod([at[0] - 0.25, 1.56, at[2]], [at[0] + 0.25, 1.58, at[2] + 0.12], 0.07, '#35c24a', 5, 0.02);
      else solid.ball([0.1, 0.05, 0.16], '#7be05a', at, 5, 3, a);
    }
    solid.foot = 0;
  });
  live.foot = null;
  live.at([x, 0, z], 0, s, () => {
    live.moving({ pivot: [0, 1.5, 0], spin: 0.55 }, () => {
      live.rod([1.15, 1.5, 0.2], [2.5, 4.1, 0.7], 0.09, STEEL, 6);
      live.ball([0.5, 0.2, 0.42], STEEL, [1.1, 1.58, 0.16], 9, 5);
      live.rod([2.42, 3.95, 0.67], [2.72, 4.5, 0.78], 0.13, VERMILION, 6);
    });
  });
  livelit.at([x, 0, z], 0, s, () => {
    for (let k = 0; k < (low ? 8 : 16); k += 1) {
      const a = (k / (low ? 8 : 16)) * Math.PI * 2;
      const at: V3 = [Math.sin(a) * 1.5, 0.45, Math.cos(a) * 1.5];
      livelit.moving({ pivot: at, axis: [Math.cos(a), 0, -Math.sin(a)], swing: 0.3, speed: 5 + (k % 3), phase: k * 1.9 }, () => livelit.tube(0, 0.24, 0.75 + (k % 3) * 0.16, FIRE[k % 3], at, 4));
    }
    for (let k = 0; k < (low ? 5 : 10); k += 1) {
      const [a, q] = [k * 2.1, 0.3 + ((k * 0.53) % 1.4)];
      livelit.moving({ mode: 'puff', slide: [0, 0.2, 0], speed: 0.8, phase: k * 0.31 }, () => livelit.ball(0.2, '#ffb13d', [Math.cos(a) * q, 1.45, Math.sin(a) * q], 6, 4));
    }
  });
  live.foot = 0;
  d.puffs([x, 1.8 * s, z], '#ffd9ec', 0.42 * s, [0.8, 3.6, -0.5], 8, 0.2);
  d.puffs([x, 1.2 * s, z + 1.2], '#ffb03a', 0.06, [0.5, 3, 0.4], 9, 0.45, true);
}

/** A long charcoal grill with skewers, smoke, sparks, and a cook who fans it. */
function grill(d: Diorama, x: number, z: number, turn: number, word: number): void {
  const { solid, lit, live } = d;
  const signs = [neon('TIKKA', 'tikka', '#ff4f7d', LEMON), neon('KABAB', 'tikka', '#39e0ff', '#ff9ad0'), neon('MACHLI', 'machli', '#5dff9b', '#ffe36b')];
  d.soft(x, z, 2.6, 'rgba(255,140,60,0.75)');
  solid.at([x, 0, z], turn, 1, () => {
    solid.box([2.1, 0.62, 0.7], VERMILION, [0, 0, 0], 0, '#4a2a5a');
    for (let k = 0; k < 4; k += 1) solid.tube(0.16, 0.16, 0.03, k % 2 ? LEMON : CREAM, [(k - 1.5) * 0.5, 0.32, 0.35], 6, [Math.PI / 2, 0, 0]);
    solid.foot = null;
    for (let k = 0; k < 7; k += 1) {
      const sx = (k - 3) * 0.29;
      solid.rod([sx, 0.76, -0.46], [sx, 0.76, 0.56], 0.02, STEEL, 3);
      for (let j = d.low ? 1 : 0; j < 3; j += 1) solid.ball([0.095, 0.085, 0.12], j % 3 === 1 ? ['#4fd05a', '#ff5a3a'][k % 2] : '#e8893a', [sx, 0.78, -0.22 + j * 0.23], 4, 3);
    }
    solid.foot = 0;
    for (const s of [-1.05, 1.05]) solid.rod([s, 0, -0.95], [s, 2.35, -0.95], 0.05, TEAL, 5);
  });
  lit.at([x, 0, z], turn, 1, () => {
    lit.box([1.96, 0.05, 0.56], '#ff5a1f', [0, 0.62, 0]);
    for (let k = 0; k < 8; k += 1) lit.ball([0.12, 0.06, 0.1], k % 2 ? '#ffb13d' : '#ff7a2a', [(k - 3.5) * 0.24, 0.67, (k % 3) * 0.17 - 0.17], 5, 3);
  });
  const put = (lx: number, y: number, lz: number): V3 => [x + Math.cos(turn) * lx + Math.sin(turn) * lz, y, z - Math.sin(turn) * lx + Math.cos(turn) * lz];
  d.signs.add(`grill${word}`, signs[word], [2.3, 1.05], put(0, 2.35, -0.95), [-0.4, turn, 0]);
  d.person(put(0.3, 0, -0.62), { turn, shirt: CREAM, head: 'cap', headColor: VERMILION, arms: 'front', hop: 0.05, speed: 4 });
  const fan = put(-0.35, 1, -0.4);
  live.moving({ pivot: fan, axis: [0, 0, 1], swing: 0.7, speed: 8 }, () => live.cut([[-0.2, 0], [0.2, 0], [0.26, 0.4], [-0.26, 0.4]], 0.03, LEMON, fan, turn));
  d.puffs(put(-0.3, 0.95, 0), '#d9b8f5', 0.2, [0.7, 2.6, -0.4], 5, 0.28);
  d.puffs(put(0.2, 0.75, 0), '#ffc04d', 0.045, [0.5, 1.9, 0.3], 6, 0.6, true);
}

/** Table with a checked cloth, food, and hungry guests on stools. */
function diners(d: Diorama, x: number, z: number, tone: string): void {
  const { solid, rand, low } = d;
  d.soft(x, z, 1.7, 'rgba(255,190,110,0.5)');
  solid.box([0.16, 0.5, 0.16], WOOD, [x, 0, z]);
  solid.sheet(low ? 3 : 5, 3, (u, v) => [x + (u - 0.5) * 1.6, 0.56, z + (v - 0.5) * 0.96], (u, v) => ((Math.floor(u * 5) + Math.floor(v * 3)) % 2 ? tone : CREAM));
  for (const s of [-1, 1]) solid.face([[x - 0.8, 0.56, z + s * 0.48], [x + 0.8, 0.56, z + s * 0.48], [x + 0.8, 0.36, z + s * 0.52], [x - 0.8, 0.36, z + s * 0.52]], tone);
  solid.tube(0.24, 0.13, 0.13, '#5d50a0', [x, 0.57, z], 8, 0, '#ff7a2a');
  for (let k = 0; k < 4; k += 1) {
    const [sx, sz] = [k % 2 ? 0.42 : -0.42, k < 2 ? -1 : 1];
    solid.tube(0.13, 0.13, 0.03, '#ffe0a0', [x + sx, 0.57, z + sz * 0.28], 6);
    solid.tube(0.17, 0.14, 0.34, pick(rand, BRIGHTS), [x + sx, 0, z + sz * 0.82], 6);
    d.person([x + sx, 0.36, z + sz * 0.8], { sit: true, turn: sz > 0 ? Math.PI : 0, arms: rand() < 0.25 ? 'wave' : 'front', size: 1.2 });
  }
}

/** A dessert as tall as a house: a glass of falooda with a spoon in it. */
function falooda(d: Diorama, x: number, z: number, size: number): void {
  const { solid, lit } = d;
  d.soft(x, z, 2.4 * size, 'rgba(255,120,200,0.7)');
  solid.at([x, 0, z], 0, size, () => {
    solid.tube(1.1, 1.25, 0.3, COBALT, [0, 0, 0], 12, 0, SKY);
    solid.tube(0.24, 0.62, 0.3, CREAM, [0, 0.3, 0], 10);
    solid.foot = null;
    solid.ball([0.44, 0.38, 0.44], '#fff0f6', [-0.2, 2.62, 0.05], 8, 5);
    solid.ball([0.4, 0.36, 0.4], '#ffb3d4', [0.28, 2.6, 0.1], 8, 5);
    solid.ball(0.15, VERMILION, [-0.16, 3.06, 0.08], 6, 4);
    solid.rod([0.2, 2.2, -0.2], [0.85, 3.8, -0.4], 0.055, STEEL, 5);
    solid.foot = 0;
  });
  lit.at([x, 0, z], 0, size, () => lit.lathe([[0.36, 0.6], [0.52, 1], [0.62, 1.35], [0.7, 1.75], [0.76, 2.1], [0.8, 2.45]], ['#ff4f9a', '#ffd84d', '#7bea7f', '#ffb3d4', '#fff3da'], [0, 0, 0], 12));
}

/** Food Street Raat: warm neon night around a figure-eight road with one bridge. */
export const foodstreet: MakeScenery = (road, { low }) => {
  const d = new Diorama(road, low, 37);
  const { pen, rand, spots, solid, lit } = d;

  d.fill('#54278c');
  for (let z = -16, row = 0; z < 16; z += 0.62, row += 1) for (let x = -25.4 + (row % 2) * 0.4; x < 25; x += 0.8) {
    pen.fillStyle = pick(rand, ['#6b36a8', '#7a3fb8', '#5f2f9c', '#8347bd', '#7238a4']);
    pen.beginPath();
    pen.roundRect(x, z, 0.74, 0.56, 0.16);
    pen.fill();
  }
  for (const { x, z, r } of spots.open(low ? 8 : 16, 1, 3.4)) d.soft(x, z, r * 1.5, pick(rand, ['rgba(255,120,60,0.55)', 'rgba(255,70,160,0.5)', 'rgba(60,190,255,0.42)', 'rgba(255,200,70,0.5)']));
  d.verge(1.85, '#ff5fa8');
  d.verge(1.72, '#3b1c78');
  d.verge(1.72, '#ffd35c', [0.3, 0.5]);
  d.plots('#8f55d6', '#ffd35c');
  supports(d, road);

  const nihariAt = spots.must(2, (x, z, _room, tall) => -Math.hypot(x, (z - 11) * 1.1) - (tall < 2.4 ? 12 : 0));
  nihari(d, nihariAt.x, nihariAt.z, 0, Math.min(1.1, nihariAt.r / 1.75));
  d.soft(nihariAt.x, nihariAt.z, 3, 'rgba(255,170,60,0.6)');
  const pot = spots.must(3.2, (x, z, _room, tall) => -Math.hypot(x, z) * 0.4 - (tall < 2 ? 8 : 0), 1.5);
  karahi(d, pot.x, pot.z, Math.min(2.9, pot.r * 0.92));
  const glass = spots.must(1.6, (x, z, _room, tall) => (tall < 3.4 ? -9 : 0) - Math.hypot(x + pot.x, z - 1) * 0.3, 1);
  falooda(d, glass.x, glass.z, Math.min(1.15, glass.r / 1.3));

  // Tall colourful fronts, every one with a sign.
  const words: [string, Parameters<typeof neon>[1], string, string][] = [
    ['KARAHI', 'karahi', '#ff7a2a', LEMON], ['LASSI', 'lassi', '#39e0ff', '#ffffff'], ['JALEBI', 'jalebi', '#ffb52e', '#ff7ac0'], ['CHAI', 'chai', '#5dff9b', LEMON],
    ['PAAN', 'paan', '#6cff7a', '#ff8ad0'], ['KULFI', 'kulfi', '#ff6fc4', '#9ff0ff'], ['MACHLI', 'machli', '#3fd0ff', '#ffd84d'], ['TIKKA', 'tikka', '#ff4f6a', '#ffe36b'],
  ];
  const walls = ['#ff4f8f', '#2f8fff', '#ff8a2e', '#12b8a8', '#a55cf5', '#ffc02e', '#f2485a', '#35c46a'];
  const woods = ['#ffd84d', '#ff5f9e', '#2fd0c8', '#5a6cff', '#ff7a3a'];
  const anchors: V3[] = [];
  let made = 0;
  const front = (x: number, z: number, w: number, floors: number) => {
    const deep = 1.9;
    const [word, icon, tube, letters] = words[made % words.length];
    const roof = house(d, x, z, { w, deep, floors, wall: walls[(made * 3) % 8], wood: woods[(made * 2) % 5], trim: made % 2 ? CREAM : '#ffd7f0', shop: [walls[(made * 3 + 3) % 8], LEMON, RANI, PARROT], glass: ['#ffe27a', '#ffb84d', '#ff8fc8', '#8ff0ff'], roof: made % 3 === 0 ? 'plants' : made % 3 === 1 ? 'tank' : 'none' });
    d.signs.add(word, neon(word, icon, tube, letters), [Math.min(w * 0.98, 2.5), 1.02], [x, 1.62, z + deep / 2 + 0.62], [-0.45, 0, 0]);
    if (made % 3 === 2) d.signs.add(word, neon(word, icon, tube, letters), [2.2, 1.1], [x, roof + 0.85, z + 0.3], [-0.45, 0, 0]);
    for (let k = 0; k < (low ? 4 : 7); k += 1) d.bulbs.add([x - w / 2 + (k * w) / (low ? 3 : 6), roof + 0.34, z + deep / 2 + 0.05], made % 2 ? '#ff8ad0' : '#ffd35c', 0.75);
    d.soft(x, z + 2, 1.9, `rgba(255,${120 + (made % 3) * 45},${made % 2 ? 160 : 70},0.55)`);
    anchors.push([x, roof + 0.2, z + deep / 2]);
    made += 1;
  };
  for (let x = -23.4; x < 23; ) {
    const w = (low ? 2.9 : 2.25) + rand() * 0.7;
    if (spots.fits(x + w / 2, -14.5, w, 1.5)) {
      front(x + w / 2, -14.5, w, 2 + Math.floor(rand() * 2.6));
      spots.takeBox(x + w / 2, -14.4, w, 2.4);
    }
    x += w + 0.06;
  }
  for (const s of [-1, 1]) for (let z = -10.6; z < 11; z += 2.9) {
    if (!spots.fits(s * 23.2, z, 2, 2)) continue;
    front(s * 23.2, z, 2.3, z < -3 ? 3 : z < 5 ? 2 : 1);
    spots.takeBox(s * 23.2, z + 0.3, 2.3, 2.5);
  }

  const lampAt: V3[] = [];
  for (const [x, z] of spots.scatter(low ? 6 : 11, 0.35, rand, (x, z) => spots.clearance(x, z) < 3 && z < 12)) {
    d.soft(x, z, 2, 'rgba(255,190,90,0.6)');
    solid.tube(0.06, 0.09, 3, MARIGOLD, [x, 0, z], 6);
    lit.ball([0.26, 0.32, 0.26], pick(rand, ['#ff7ac0', '#ffd35c', '#6fe8ff']), [x, 3.15, z], 8, 5);
    d.bulbs.add([x, 3.15, z], '#ffcf6b', 1.8);
    lampAt.push([x, 3, z]);
  }
  // Strings of round paper lanterns and bulbs from lamp to lamp and roof to roof.
  const lanterns = (a: V3, b: V3) => {
    const far = Math.hypot(a[0] - b[0], a[2] - b[2]);
    d.hang(a, b, 0.4 + far * 0.06, Math.max(2, Math.round(far / (low ? 1.7 : 1.05))), (at, k) => {
      const tone = ['#ff5f9e', '#ffd35c', '#4fe0ff', '#7bea7f', '#ff8a3a'][k % 5];
      lit.ball([0.19, 0.24, 0.19], tone, [at[0], at[1] - 0.26, at[2]], 5, 3);
      d.bulbs.add([at[0], at[1] - 0.26, at[2]], tone, 0.85);
    }, '#c06ad0');
  };
  const all = [...anchors, ...lampAt];
  const used = new Set<string>();
  all.forEach((a, i) => {
    const near = all.map((b, j) => ({ b, j, far: Math.hypot(a[0] - b[0], a[2] - b[2]) })).filter(({ j, far }) => j !== i && far > 3.2 && far < 10).sort((p, q) => p.far - q.far);
    for (const { b, j, far } of near.slice(0, i < anchors.length ? 1 : 2)) {
      const key = [Math.min(i, j), Math.max(i, j)].join();
      if (used.has(key)) continue;
      used.add(key);
      if (used.size % 2) lanterns(a, b);
      else d.lights(a, b, 0.3 + far * 0.06, ['#ffcf6b', '#ff8ad0', '#8ff0ff', '#a8ff8a'], 0.6, 0.9);
    }
  });

  let word = 0;
  for (const [x, z] of spots.scatter(low ? 2 : 4, 1.55, rand, (_x, _z, tall) => tall > 2)) grill(d, x, z, (rand() - 0.5) * 0.5, word++ % 3);
  for (const [x, z] of spots.scatter(low ? 2 : 7, 1.35, rand)) diners(d, x, z, BRIGHTS[Math.floor(rand() * 8)]);
  for (const [x, z] of spots.scatter(low ? 1 : 3, 1, rand)) thela(d, x, z, rand() - 0.5, pick(rand, [['#ffd9ec', RANI, CREAM], [PARROT, '#8fe05a', LEMON], [MARIGOLD, '#ff7a1f']]), pick(rand, [[RANI, LEMON], [SKY, CREAM], [VERMILION, CREAM]]));
  for (const [x, z] of spots.scatter(low ? 1 : 4, 0.95, rand)) {
    solid.tube(0.04, 0.04, 1.8, CREAM, [x, 0, z], 4);
    umbrella(solid, [x, 1.7, z], 1.05, [pick(rand, BRIGHTS), CREAM]);
    d.lights([x - 1, 1.62, z], [x + 1, 1.62, z], -0.1, ['#ffcf6b'], 0.4, 0.6);
    solid.box([0.9, 0.7, 0.5], VIOLET, [x, 0, z + 0.25], 0, LEMON);
    for (let k = 0; k < 4; k += 1) solid.tube(0.08, 0.05, 0.24, ['#ff8fc8', '#fff3da', '#8be36b', '#ffb84d'][k], [x - 0.3 + k * 0.2, 0.7, z + 0.25], 6);
    d.person([x, 0, z - 0.25], { arms: 'front', shirt: CREAM });
  }
  for (const [x, z] of spots.scatter(low ? 2 : 5, 0.95, rand)) d.person([x, 0, z], { walk: 0.7, speed: 6, turn: rand() * 6 });
  for (const [x, z] of spots.scatter(low ? 5 : 22, 0.36, rand)) d.person([x, 0, z], { turn: rand() * 6, arms: pick(rand, ['down', 'wave', 'front', 'one'] as const), hop: rand() < 0.3 ? 0.13 : 0 });

  // The big sign over the back row.
  for (const s of [-1, 1]) solid.rod([s * 3, 4, -15.2], [s * 3, 7, -15.2], 0.12, STEEL, 5);
  d.signs.add('street', neon('FOOD STREET', 'karahi', '#ff4fa0', '#ffe36b', '#1c0a4a'), [8.4, 3], [0, 7, -15], [-0.5, 0, 0]);
  for (let k = 0; k < 26; k += 1) {
    const u = k / 26;
    const [px, py] = u < 0.38 ? [(u / 0.38 - 0.5) * 8.6, 1.6] : u < 0.5 ? [4.3, 1.6 - ((u - 0.38) / 0.12) * 3.2] : u < 0.88 ? [(0.5 - (u - 0.5) / 0.38) * 8.6, -1.6] : [-4.3, -1.6 + ((u - 0.88) / 0.12) * 3.2];
    d.bulbs.add([px, 7 + py * 0.88, -15 - py * 0.48], k % 2 ? '#ffd35c' : '#6fe8ff', 0.9);
  }

  const flyer = anchors.reduce((best, at) => (Math.abs(at[0] - 13) < Math.abs(best[0] - 13) ? at : best), anchors[0] ?? [13, 3, -14]);
  d.person([flyer[0], flyer[1] - 0.2, flyer[2] - 0.7], { arms: 'up', shirt: LEMON });
  bigKite(d, [9.5, 9, -9.5], [flyer[0], flyer[1] + 1.2, flyer[2] - 0.7]);
  smallKite(d, [-14, 9, -12], RANI, LEMON, 0.7);
  smallKite(d, [-21, 7.6, -7], SKY, CREAM, 0.6);

  d.table('#ff4fa0', truckTrim('#3a1a8a', LEMON, '#ff4fa0', '#4fe0ff'));
  d.sky({ top: '#150b45', horizon: '#6a249a', low: '#2b1470', stars: true, clouds: '#7a45c8' });
  return d.finish({
    sky: '#2b1470',
    fog: { color: '#4a1f8a', near: 60, far: 150 },
    sun: { color: '#ffc4e0', power: 1.5, at: [-10, 16, 10] },
    ambient: { sky: '#e0c8ff', ground: '#ff8a5a', power: 2.1 },
    road: { surface: '#262a68', edge: '#ff5fa8', line: '#ffd84d' },
  });
};
