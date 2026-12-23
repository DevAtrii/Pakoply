import type { MakeScenery } from '../contract';
import {
  backdrop, BRIGHTS, COBALT, CREAM, DARKWOOD, Diorama, FAR_X, FAR_Z, hall, lines, MARIGOLD, paintedFloor, PARROT, pick, Pile, RANI, Room, sea, stands, STEEL, street, terrain, TURQUOISE, VERMILION, VIOLET, WOOD,
  type Loop, type Tint, type V3,
} from './karachi-multan-kit';
import { anyone, bush, camel, cart, charpai, cloud, crab, goat, heap, palm, parasol, person, pot, sleeper, tuft } from './karachi-multan-life';
import { buffalo, CLAY, crate, dish, donkey, fan, flagpole, GLAZE, haveli, heroMango, kiln, mangoTree, parrot, potter, sun, sunSeats, tower, vase, waterStand } from './multan-things';

/** The whole table is one round plate of blue pottery on a patchwork quilt, in soft morning light. */
const mitti: MakeScenery = (road, { low }) => {
  const d = new Diorama(low, 5);
  const p = d.pile;
  // The plate grows until every building stands on it.
  const need = Math.max(1, ...stands(road).filter((plot) => plot.r > 1).map((plot) => Math.hypot((Math.abs(plot.x) + 0.9) / 25, (Math.abs(plot.z) + 0.9) / 15.3)));
  const [wide, deep] = [25 * Math.min(1.1, need), 15.3 * Math.min(1.1, need)];
  const heart = new Room(road).heart();
  const room = new Room(road, (x, z, r) => Math.hypot(x / (wide - r), z / (deep - r)) < 0.98);
  const cloth = new Room(road, (x, z, r) => Math.hypot(x / (wide + 2.2 + r), z / (deep + 1.4 + r)) > 1);

  paintedFloor(d, wide * 2, deep * 2, -0.03, (pen) => {
    const [x0, z0] = [heart.x, heart.z];
    const oval = (x: number, z: number, rx: number, rz: number, color: string) => { pen.fillStyle = color; pen.beginPath(); pen.ellipse(x, z, rx, rz, 0, 0, 7); pen.fill(); };
    const ring = (x: number, z: number, rx: number, rz: number, color: string, thick: number) => { pen.strokeStyle = color; pen.lineWidth = thick; pen.beginPath(); pen.ellipse(x, z, rx, rz, 0, 0, 7); pen.stroke(); };
    /** A brush stroke that swells in the middle and ends in a point. */
    const petal = (x: number, z: number, angle: number, long: number, fat: number, color: string) => {
      pen.save();
      pen.translate(x, z);
      pen.rotate(angle);
      pen.fillStyle = color;
      pen.beginPath();
      pen.moveTo(0, 0);
      pen.bezierCurveTo(long * 0.3, -fat, long * 0.75, -fat, long, 0);
      pen.bezierCurveTo(long * 0.75, fat, long * 0.3, fat, 0, 0);
      pen.fill();
      pen.restore();
    };
    const bloom = (x: number, z: number, size: number, first: string, second: string, count = 8) => {
      for (let i = 0; i < count; i += 1) petal(x, z, (i / count) * Math.PI * 2, size, size * 0.3, first);
      for (let i = 0; i < count; i += 1) petal(x, z, ((i + 0.5) / count) * Math.PI * 2, size * 0.66, size * 0.16, second);
      oval(x, z, size * 0.27, size * 0.27, MARIGOLD);
      oval(x, z, size * 0.13, size * 0.13, VERMILION);
    };
    const around = (count: number, rx: number, rz: number, draw: (x: number, z: number, out: number, i: number) => void, cx = 0, cz = 0) => {
      for (let i = 0; i < count; i += 1) { const a = (i / count) * Math.PI * 2; draw(cx + Math.cos(a) * rx, cz + Math.sin(a) * rz, Math.atan2(Math.sin(a) / rz, Math.cos(a) / rx), i); }
    };
    pen.fillStyle = GLAZE;
    pen.fillRect(-wide, -deep, wide * 2, deep * 2);
    // Outer band: arches and flowers.
    ring(0, 0, wide - 0.9, deep - 0.9, COBALT, 1.9);
    around(low ? 44 : 60, wide - 0.95, deep - 0.95, (x, z, out, i) => { petal(x - Math.cos(out) * 0.62, z - Math.sin(out) * 0.62, out, 1.3, 0.42, i % 2 ? TURQUOISE : GLAZE); oval(x, z, 0.12, 0.12, i % 2 ? GLAZE : COBALT); });
    ring(0, 0, wide - 2.05, deep - 2.05, TURQUOISE, 0.22);
    ring(0, 0, wide - 2.4, deep - 2.4, COBALT, 0.09);
    // A flowering vine between the band and the road, and another inside the road.
    for (const [rx, rz, count, size] of [[wide - 3.9, deep - 3.6, 22, 0.95], [13.9, 6.9, 14, 0.95]]) {
      pen.strokeStyle = TURQUOISE;
      pen.lineWidth = 0.16;
      pen.beginPath();
      for (let i = 0; i <= 240; i += 1) { const a = (i / 240) * Math.PI * 2; const k = Math.sin(a * count) * 0.5; pen.lineTo(Math.cos(a) * (rx + k), Math.sin(a) * (rz + k)); }
      pen.stroke();
      around(count * 2, rx, rz, (x, z, out, i) => {
        if (i % 2 === 0) bloom(x, z, size, i % 4 ? COBALT : TURQUOISE, i % 4 ? '#8fdcf5' : COBALT);
        else for (const side of [1, -1]) petal(x, z, out + side * 1.1, 0.85, 0.24, side > 0 ? COBALT : TURQUOISE);
      });
    }
    // The great flower in the middle.
    const [rx, rz] = [Math.min(10.4, heart.r * 1.7), Math.min(5.3, heart.r * 0.9)];
    pen.save();
    pen.translate(x0, z0);
    pen.scale(rx, rz);
    oval(0, 0, 1, 1, COBALT);
    oval(0, 0, 0.95, 0.95, GLAZE);
    for (let i = 0; i < 16; i += 1) petal(0, 0, (i / 16) * Math.PI * 2, 0.93, 0.15, TURQUOISE);
    for (let i = 0; i < 16; i += 1) petal(0, 0, ((i + 0.5) / 16) * Math.PI * 2, 0.8, 0.1, COBALT);
    for (let i = 0; i < 16; i += 1) petal(0, 0, (i / 16) * Math.PI * 2, 0.62, 0.07, GLAZE);
    oval(0, 0, 0.4, 0.4, COBALT);
    for (let i = 0; i < 12; i += 1) petal(0, 0, (i / 12) * Math.PI * 2, 0.36, 0.07, MARIGOLD);
    pen.restore();
  }, { round: true });

  // The raised rim, painted in blocks.
  const parts = low ? 36 : 72;
  const profile: [number, number][] = [[-0.12, -0.05], [0.55, 0.42], [0.95, 0.5], [1.05, 0.36], [-0.2, -0.95]];
  for (let i = 0; i < parts; i += 1) {
    const spot = (k: number, [out, y]: [number, number]): V3 => { const a = (k / parts) * Math.PI * 2; return [Math.cos(a) * (wide + out), y, Math.sin(a) * (deep + out)]; };
    for (let j = 0; j < 4; j += 1) {
      const [a, b, c, e] = [spot(i, profile[j]), spot(i + 1, profile[j]), spot(i + 1, profile[j + 1]), spot(i, profile[j + 1])];
      const tint = j === 0 ? (Math.floor(i / 2) % 2 ? GLAZE : '#d8f3f7') : j === 3 ? COBALT : Math.floor(i / 2) % 2 ? COBALT : TURQUOISE;
      p.face(a, b, c, tint);
      p.face(a, c, e, tint);
    }
  }
  // The patchwork quilt.
  const patches = ['#ffb55a', '#ff8f6b', '#ffe3b3', '#f774a0', '#ffd074', '#fff0d2'];
  const [qx, qz] = [lines(-32.4, 32.4, 2.7, [-64, -52, -42, 42, 52, 64]), lines(-21.6, 21.6, 2.7, [-30, 30, 42, 60])];
  terrain(p, qx, qz, () => -0.8, (x, z) => {
    if (Math.hypot(x / (wide - 2), z / (deep - 2)) < 1) return null;
    const [i, j] = [Math.floor(x / 2.7), Math.floor(z / 2.7)];
    const half = x / 2.7 - i > z / 2.7 - j ? 1 : 0;
    return pick(patches, i * 2 + j * 3 + half * 2 + ((i * j) % 2 ? 1 : 0) + 60);
  });
  backdrop(d, [[-1, '#ffe6c4'], [2.4, '#ffd9b8'], [5, '#c9ecf5'], [9, '#a5def2'], [30, '#93d4ee']]);
  const seats = sunSeats(road, 0.82);
  const uncle = sun(d, seats, 0.82);
  for (const { x, z, r } of [seats.back, seats.side]) { room.block(x, z, r); cloth.block(x, z, r + 0.6); }
  for (let i = 0; i < 4; i += 1) cloud(p, [[-25, 5.2], [-11, 5.9], [11.5, 6], [25, 5.1]][i].concat(-21.6) as V3, 1.4, ['#fffaf0', 0.35]);

  // The mango tree stands in a glazed tub.
  const tub = room.claim(-13.5, 0.5, 1.7, 9, 4.2, 1.3) ?? room.claim(-13.5, 0.5, 1.7, 9) ?? { x: -29, z: -9, r: 1.7 };
  vaseTub(p, [tub.x, 0, tub.z]);
  const mango = heroMango(d, tub, 1.02, 0.75, false);

  // The workshop in the middle of the plate.
  room.place(heart.x, heart.z - 0.2, 2.1, (at) => potter(p, at, 0, 1), 4);
  room.place(heart.x + 7.2, heart.z - 2.6, 1.5, (at) => kiln(p, at), 7);
  room.place(heart.x - 7, heart.z - 2.2, 1.4, ([x, , z]) => {
    // A drying rack full of plates.
    for (const dx of [-1.15, 1.15]) { p.rod([x + dx, 0, z - 0.3], [x + dx, 1.9, z - 0.3], 0.07, WOOD); p.rod([x + dx, 0, z + 0.5], [x + dx, 1.5, z - 0.25], 0.06, WOOD); }
    for (const y of [0.45, 1.25]) { p.box([2.5, 0.08, 0.5], WOOD, [x, y, z]); for (let i = 0; i < 4; i += 1) dish(p, [x - 0.87 + i * 0.58, y + 0.33, z + 0.02], 0.29, [-0.25, 0, 0], i + (y > 1 ? 1 : 0)); }
  }, 6);
  room.place(heart.x + 4.4, heart.z + 2.2, 1.2, ([x, , z]) => {
    // A painter and a vase taller than she is.
    vase(p, [x + 0.45, 0, z], 1.05, 0);
    person(p, [x - 0.6, 0, z + 0.1], Math.PI / 2, { shirt: RANI, hat: 'dupatta', hatColor: MARIGOLD, pose: 'work', scale: 1.25 });
    p.tube(0.16, 0.12, 0.2, COBALT, [x - 0.4, 0.1, z + 0.75], undefined, 7);
    p.tube(0.16, 0.12, 0.2, TURQUOISE, [x, 0.1, z + 0.85], undefined, 7);
  }, 6);
  room.place(heart.x - 4.6, heart.z + 2.2, 1.2, (at) => { for (let i = 0; i < (low ? 4 : 7); i += 1) pot(p, [at[0] + Math.cos(i * 1.05) * (i ? 0.72 : 0), 0, at[2] + Math.sin(i * 1.05) * (i ? 0.72 : 0)], 0.62 + (i % 3) * 0.12); }, 6);

  // Vases line the plate.
  const spots: [number, number][] = [[-19.5, 7.5], [19.5, 7.5], [21.8, 0], [-15.5, -10.2], [15.5, -10.2], [-9, 12.6], [9, 12.6], [22, -4], [-22, 4], [0, 13.2], [-5, -13.2], [5, -13.2]];
  spots.slice(0, low ? 6 : 12).forEach(([x, z], i) => room.place(x, z, 0.8, (at) => vase(p, at, z > 10 ? 0.62 : 0.92, i), 4));
  // Two giant vases and the houses of the potters on the quilt behind it.
  for (const [i, x] of [-7.4, 7.4].entries()) cloth.place(x, -18.6, 1.4, ([px, , pz]) => vase(p, [px, -0.8, pz], 2.1, i * 2), 2);
  for (let i = 0; i < (low ? 4 : 6); i += 1) {
    const side = i % 2 ? 1 : -1;
    const x = side * (15 + Math.floor(i / 2) * 6.6);
    cloth.place(x, -17.6 + Math.floor(i / 2) * 1.6, 2, ([px, , pz]) => haveli(p, [px, -0.8, pz], -px * 0.02, [4.8, 3.7 - Math.floor(i / 2) * 0.3, 2.6], pick(['#ffa07a', '#ffc56b', '#ff9fb0'], Math.floor(i / 2)), pick([RANI, TURQUOISE, PARROT], Math.floor(i / 2)), i), 3);
  }
  // Stacks of tiles, donkeys, cats and helpers.
  for (let i = 0; i < (low ? 3 : 9); i += 1) room.place((d.random() - 0.5) * 42, (d.random() - 0.5) * 22, 0.65, ([x, , z]) => { for (let k = 0; k < 4 + (i % 3); k += 1) p.box([0.86, 0.13, 0.86], k % 2 ? GLAZE : pick([COBALT, TURQUOISE], i), [x, 0.07 + k * 0.135, z], [0, Math.sin(k * 3 + i) * 0.16, 0]); p.flower(0.32, COBALT, MARIGOLD, [x, 0.15 + (4 + (i % 3)) * 0.135, z], [-Math.PI / 2, 0, 0]); }, 6);
  const pots = (q: Pile) => { for (const z of [0.46, -0.46]) { pot(q, [-0.12, 1, z], 0.42); pot(q, [0.18, 1, z * 1.05], 0.34); } };
  room.place(18.5, 9, 1.1, (at) => { donkey(p, at, 2.7, pots); anyone(p, [at[0] - 1.35, 0, at[2] - 0.2], 1, 4, 'wave', 1.2); }, 8);
  room.place(-13, 12.4, 1.1, (at) => donkey(p, at, 0.3, pots), 7);
  for (let i = 0; i < (low ? 3 : 10); i += 1) room.place(-20 + i * 4.6, (i % 2 ? 1 : -1) * (5 + (i % 3) * 3), 0.9, ([x, , z]) => { for (let k = 0; k < 4; k += 1) pot(p, [x + Math.cos(k * 1.57 + i) * 0.46, 0, z + Math.sin(k * 1.57 + i) * 0.46], 0.55 + (k % 3) * 0.12, (k + i) % 3 ? [CLAY, '#ef8a4b', '#e27a3c'] : [COBALT, GLAZE, TURQUOISE, GLAZE, COBALT]); }, 6);
  for (let i = 0; i < (low ? 6 : 20); i += 1) room.place((d.random() - 0.5) * 44, (d.random() - 0.5) * 25, 0.52, (at) => anyone(p, at, (d.random() - 0.5) * 2, i + 2, undefined, 1.2), 6);
  for (let i = 0; i < (low ? 2 : 4); i += 1) parrot(p, [-15 + i * 10, 0, -4 + (i % 2) * 6], 0, 3 + (i % 2), 3.6, i * 1.6);
  for (let i = 0; i < (low ? 0 : 5); i += 1) room.place((d.random() - 0.5) * 40, (d.random() - 0.5) * 22, 0.6, (at) => dish(p, [at[0], 0.4, at[2]], 0.6, [-0.95, i, 0], i), 6);

  return d.done(
    {
      sky: '#93d4ee', fog: { color: '#ffe3c2', near: 80, far: 210 },
      sun: { color: '#ffe3b8', power: 2.5, at: [-10, 16, 8] }, ambient: { sky: '#eaf6ff', ground: '#ffd2a0', power: 1.75 },
      road: { surface: '#2c4f9e', edge: '#ffb01f', line: '#fff3da' },
    },
    { sun: uncle, mango },
  );
};
/** A glazed tub with earth inside. */
function vaseTub(p: Pile, at: V3): void {
  p.lathe([[1.05, 0], [1.35, 0.4], [1.42, 0.85], [1.55, 0.95], [1.3, 0.95]], [COBALT, GLAZE, TURQUOISE, COBALT], at, 14);
  p.disc(1.35, DARKWOOD, [at[0], 0.82, at[2]], [-Math.PI / 2, 0, 0], 12);
  for (let i = 0; i < 7; i += 1) p.flower(0.24, i % 2 ? COBALT : TURQUOISE, MARIGOLD, [at[0] + Math.sin(i * 0.9) * 1.42, 0.62, at[2] + Math.cos(i * 0.9) * 1.42], [0.1, i * 0.9, 0]);
}

/** A sunny mango orchard with a tube well to jump into. */
const bagh: MakeScenery = (road, { low }) => {
  const d = new Diorama(low, 77);
  const p = d.pile;
  const plots = stands(road);
  const heart = new Room(road).heart();
  const big = hall(road);
  const [px, pz, prx, prz] = [heart.x + (big ? 0 : 0.2), heart.z + 0.5, big ? 5.6 : Math.min(3.3, heart.r - 0.6), big ? 3 : Math.min(2.5, heart.r - 0.9)];
  // The pool, and a small stream along the front of the orchard.
  const stream = (x: number): number => 14.6 + Math.sin(x * 0.28) * 0.9;
  const shore = (x: number, z: number): number => {
    const pool = (1 - Math.hypot((x - px) / prx, (z - pz) / prz)) * Math.min(prx, prz);
    let near = Infinity;
    if (z > 11) { near = road.clearance(x, z) - 1.8; for (const plot of plots) near = Math.min(near, Math.hypot(plot.x - x, plot.z - z) - plot.r - 0.45); }
    return Math.max(pool, Math.min(1 - Math.abs(z - stream(x)), near));
  };
  const room = new Room(road, (x, z, r) => shore(x, z) < -r * 0.9);

  const step = low ? 1.8 : 1.05;
  const hills = (x: number, z: number): number => Math.max(0, Math.sin(x * 0.23 + 1) * 0.5 + 0.9) * Math.min(1, Math.max(0, (-z - 15) / 5)) * 1.8;
  terrain(p, lines(-27, 27, step, FAR_X), [...lines(-20.5, 11, step, FAR_Z.filter((v) => v < 0)).filter((v) => v < 11.4), ...lines(11.9, 17.5, low ? 0.8 : 0.93, FAR_Z.filter((v) => v > 0))], (x, z) => {
    const s = shore(x, z);
    return s > -1.2 ? Math.max(-0.7, Math.min(-0.03, -0.2 - s * 0.55)) : -0.03 + hills(x, z);
  }, (x, z, y) => {
    if (y < -0.55) return null;
    if (y < -0.1) return '#e2b567';
    const n = Math.sin(x * 0.9 + Math.sin(z * 0.7) * 1.8) + Math.sin(z * 1.3 + x * 0.3);
    return n > 0.85 ? '#a8e05a' : n < -0.95 ? '#74c94a' : Math.floor((x + z * 0.35) / 2.3) % 2 ? '#92d850' : '#86d04b';
  });
  const water = sea(d, { shore, xs: lines(-27, 27, low ? 1.4 : 0.7, FAR_X), zs: low ? [...lines(-6, 6, 1.2, []), ...lines(11.9, 17.5, 0.8, [])] : lines(-7, 18, 0.7, [24]), shallow: '#7cf0ea', deep: '#22b6e6', wave: 0.05, level: -0.2, lace: 0.4 });
  water.name = 'pool';
  backdrop(d, [[-1, '#d9f7c4'], [2.2, '#c8f1e6'], [5, '#8fe0fa'], [30, '#62cdf7']]);
  const seats = sunSeats(road, 0.85, 6);
  const uncle = sun(d, seats, 0.85);
  for (const { x, z, r } of [seats.back, seats.side]) room.block(x, z, r + 0.3);
  for (let i = 0; i < 4; i += 1) cloud(p, [-27 + i * 15, 5.8 + (i % 2) * 0.5, -21.5], 1.6);

  // The tree full of the best mangoes.
  const best = room.claim(big ? -9.6 : -19.5, big ? 0.4 : -9, 2.3, 9, 4.6, 1.4) ?? room.claim(big ? -9.6 : -19.5, big ? 0.4 : -9, 2.3, 9) ?? { x: -27, z: -6, r: 2.3 };
  const mango = heroMango(d, best, 1.3);

  // The tube well: a tank, a fat jet of water, and children who would not be anywhere else.
  p.at([px, 0, pz - prz - 0.2], 0, 1, () => {
    p.box([2.5, 1.5, 1.2], '#ff9d6b', [0, 0.7, -0.35]);
    p.box([2.7, 0.18, 1.4], CREAM, [0, 1.5, -0.35]);
    for (let i = 0; i < 5; i += 1) p.disc(0.17, pick([COBALT, TURQUOISE], i), [-0.96 + i * 0.48, 1.12, 0.27], undefined, 8);
    p.tube(0.26, 0.26, 1.1, COBALT, [0, 0.98, 0.45], [Math.PI / 2, 0, 0], 9);
    p.tube(0.32, 0.32, 0.14, MARIGOLD, [0, 0.98, 1], [Math.PI / 2, 0, 0], 9);
    for (let i = 0; i < 4; i += 1) p.rod([0, 0.98 - i * i * 0.085, 1 + i * 0.34], [0, 0.98 - (i + 1) ** 2 * 0.085, 1 + (i + 1) * 0.34], 0.2, ['#d9fbff', 0.35], 7);
    p.puffs([0, -0.15, 2.35], [0, 0.85, 0.2], 0.22, ['#ffffff', 0.35], 9, 1.1, 0.42);
  });
  room.block(px, pz - prz - 0.4, 1.5);
  const swimmers = low ? 3 : big ? 7 : 5;
  for (let i = 0; i < swimmers; i += 1) {
    const a = 0.35 + (i / (swimmers - 1)) * 2.5;
    const [x, z] = [px + Math.cos(a) * prx * 0.62, pz + Math.sin(a) * prz * 0.62];
    person(p, [x, -0.62, z], Math.PI + Math.atan2(x - px, z - pz), { shirt: pick(BRIGHTS, i), skin: pick(['#c98a5b', '#a86a42', '#dba274'], i), pose: i % 2 ? 'cheer' : 'wave', scale: 1.15 });
    p.puffs([x, -0.15, z], [0, 0.5, 0], 0.13, ['#ffffff', 0.35], 3, 0.8, 0.5);
  }

  // Buffaloes, ducks and lotus flowers in the stream.
  for (const [i, x] of [-17, 13, 21].entries()) if (shore(x, stream(x)) > 0.7 && !(low && i)) buffalo(p, [x, -0.2, stream(x)], i ? 2.9 : 0.15, i === 0);
  for (let i = 0; i < (low ? 5 : 12); i += 1) {
    const x = -26 + i * (low ? 11 : 4.7);
    const z = stream(x) + (i % 2 ? 0.45 : -0.35);
    if (shore(x, z) < 0.35 || Math.abs(x + 17) < 1.8 || Math.abs(x - 13) < 1.8 || Math.abs(x - 21) < 1.8) continue;
    if (i % 3 === 1) p.move({ axis: [0, 1, 0], by: 0.5, speed: 0.8, phase: i, hop: -0.04 }, [x, 0, z], () => { p.ball([0.3, 0.17, 0.2], '#ffffff', [x, -0.02, z], 0); p.ball(0.14, '#ffffff', [x + 0.24, 0.24, z], 0); p.box([0.14, 0.05, 0.1], '#ff8a1f', [x + 0.4, 0.22, z]); });
    else { p.disc(0.34, '#3fb04a', [x, -0.08, z], [-Math.PI / 2, 0, 0], 8); p.flower(0.2, i % 2 ? RANI : '#ffd0e4', MARIGOLD, [x, 0.02, z], [-1.2, 0, 0]); }
  }

  // Tall trees at the back and sides, small ones in front, all in loose rows.
  const rows: [number, number, number][] = [];
  for (let i = 0; i < 9; i += 1) rows.push([-30 + i * 7.5, -15.6 - (i % 2) * 1.6, 1.02]);
  rows.push([-26, -8, 1], [26.5, -9, 1], [-25, -2, 0.95], [25.5, -2.5, 0.95], [-26, 4, 0.9], [26, 4, 0.9], [-25, 10, 0.8], [25, 10.5, 0.8], [0, -8, 0.9], [-9, 0, 0.8], [9, 0, 0.8], [-14, -12.8, 0.9], [14, -12.8, 0.9], [-30, 0, 1], [31, 0, 1]);
  if (big) rows.push([-13, 4.2, 0.72], [13, 4.2, 0.72], [12.6, -4.6, 0.8], [-5.6, -4.8, 0.72], [6, -4.8, 0.72]);
  const trees = low ? rows.filter((_, i) => i % 2 === 0) : rows;
  trees.forEach(([x, z, size], i) => {
    if (Math.hypot(x - uncle.position.x, z + 16) < 3.4) return;
    room.place(x, z, 1.75 * size, (at) => mangoTree(p, [at[0], hills(at[0], at[2]), at[2]], size, i + 2, i > 8 ? 12 : 8), 4, 3.3 * size, 1.1 * size);
  });

  // The guard sleeps, the goats know it.
  room.place(big ? 9.8 : heart.x + 5, big ? 1.6 : heart.z + 3, 1.35, (at) => {
    charpai(p, at, 0.25);
    sleeper(p, at, 0.25);
    p.rod([at[0] + 1.25, 0, at[2] - 0.5], [at[0] + 1.05, 1.5, at[2] - 0.7], 0.045, DARKWOOD, 4);
    // Everything he hears is snoring.
    for (let i = 0; i < 3; i += 1) p.move({ kind: 'rise', axis: [-0.4, 1.7, 0], speed: 0.35, phase: i / 3 }, [at[0] - 0.7, 1.1, at[2] + 0.2], () => p.at([at[0] - 0.7, 1.1, at[2] + 0.2], [-0.5, 0, 0], 0.32 + i * 0.07, () => { p.box([0.9, 0.2, 0.1], CREAM, [0, 0.5, 0]); p.box([0.9, 0.2, 0.1], CREAM, [0, -0.5, 0]); p.box([1.2, 0.2, 0.1], CREAM, [0, 0, 0], [0, 0, 0.85]); }));
  }, 9);
  for (let i = 0; i < (low ? 3 : 6); i += 1) room.place(i < 3 ? best.x + 3 : (d.random() - 0.5) * 48, i < 3 ? best.z + 2 - i : (d.random() - 0.5) * 24, 0.65, (at) => goat(p, at, d.random() * 6.3, pick([CREAM, '#c98552', '#ffffff'], i), pick([DARKWOOD, CREAM, '#4a3a5e'], i), 1.25), 7);
  // Harvest: a cart, crates, pickers with ladders, a fruit seller.
  room.place(-10, 12.2, 1.3, (at) => { cart(p, at, 0.2, [RANI, MARIGOLD, TURQUOISE], () => heap(p, [0, 0.84, 0], 0.6, 0.18, ['#ffd21f', '#ffbf1f', '#ffa92e'])); person(p, [at[0] + 1.15, 0, at[2] + 0.1], 0.2, { shirt: COBALT, hat: 'pagri', hatColor: RANI, pose: 'wave' }); }, 9);
  room.place(16.5, 11.8, 1.5, (at) => {
    donkey(p, [at[0] + 0.3, 0, at[2] - 0.3], 2.9, (q) => { for (const z of [0.46, -0.46]) heap(q, [-0.02, 0.98, z], 0.2, 0.13, ['#ffd21f', '#ffa92e'], 2); });
    crate(p, [at[0] - 0.9, 0, at[2] + 0.9], 0.3);
  }, 9);
  for (let i = 0; i < (low ? 4 : 8); i += 1) room.place((d.random() - 0.5) * 46, (d.random() - 0.5) * 24, 0.75, (at) => { crate(p, at, d.random() * 3); if (i % 3 === 0) crate(p, [at[0] + 0.05, 0.46, at[2]], d.random() * 3, 0.85); }, 6);
  for (let i = 0; i < (low ? 5 : 11); i += 1) room.place((d.random() - 0.5) * 48, (d.random() - 0.5) * 24, 0.5, (at) => {
    anyone(p, at, (d.random() - 0.5) * 2, i + 1);
    if (i % 4 === 1) { p.tube(0.36, 0.26, 0.22, WOOD, [at[0], 1.62, at[2]], undefined, 8); heap(p, [at[0], 1.68, at[2]], 0.2, 0.13, ['#ffd21f', '#ffa92e'], 2); }
  }, 6);
  for (let i = 0; i < (low ? 2 : 6); i += 1) parrot(p, [-20 + i * 8, 0, -5 + (i % 3) * 4], 0, 2.6 + (i % 3), 3.6 + (i % 2) * 0.8, i * 1.4);
  for (let i = 0; i < (low ? 10 : 34); i += 1) room.place((d.random() - 0.5) * 56, (d.random() - 0.5) * 32, 0.4, (at) => (i % 3 ? tuft(p, at, 0.34, '#4fb83a') : bush(p, at, 0.36, '#3fb04a', pick([RANI, '#ffffff', VERMILION, VIOLET], i / 3))), 4);
  // Flowers in the grass, thick enough to see from the sky.
  for (let i = 0; i < (low ? 60 : 190); i += 1) {
    const [x, z] = [(d.random() - 0.5) * 60, (d.random() - 0.5) * 34];
    if (road.clearance(x, z) < 1.7 || shore(x, z) > -1.4 || z < -15) continue;
    const tint = pick(['#ffffff', RANI, '#ffe14a', VIOLET, VERMILION], Math.floor(x / 5) + Math.floor(z / 4) + 40);
    p.disc(0.13 + (i % 3) * 0.05, tint, [x, 0.03, z], [-Math.PI / 2, 0, i], 5);
    p.disc(0.12, tint, [x + 0.34, 0.03, z + 0.2], [-Math.PI / 2, 0, i], 5);
  }
  // Bunting for the harvest between two poles at the back.
  for (const x of [-20, -6, 8]) { p.rod([x, 0, -14.4], [x, 3, -14.4], 0.06, CREAM, 5); if (x < 8) p.garland([x, 3, -14.4], [x + 14, 3, -14.4], 1, BRIGHTS, 'flags', 0.75); }

  return d.done(
    {
      sky: '#62cdf7', fog: { color: '#c8f1e6', near: 80, far: 210 },
      sun: { color: '#fff0bd', power: 2.8, at: [9, 17, 8] }, ambient: { sky: '#e2f8ff', ground: '#c9e87a', power: 1.6 },
      road: { surface: '#b9683a', edge: '#fff3da', line: '#ffd23f' },
    },
    { sun: uncle, mango },
  );
};

/** A fort on a hill in the hottest hour of the year. Its walls carry the climbing road. */
const qila: MakeScenery = (road, { low }) => {
  const d = new Diorama(low, 50);
  const p = d.pile;
  const plots = stands(road);
  const heart = new Room(road).heart();
  const samples = Array.from({ length: 300 }, (_, i) => road.at(i / 300));
  const flat = samples.every((s) => s.y < 0.3);
  const level = 1.25;
  /** Terraces: level under the road and the buildings, then down to the desert in tall steps. */
  const height = (x: number, z: number): number => {
    if (flat) {
      const far = Math.hypot((x - heart.x) / 9.6, (z - heart.z + 0.4) / 4.9);
      return far < 0.36 ? 3.6 : far < 0.68 ? 2.4 : far < 1 ? 1.2 : 0;
    }
    let [near, y, best] = [Infinity, 0, 0];
    for (const s of samples) {
      const far = Math.hypot(s.x - x, s.z - z);
      if (far < near) [near, y] = [far, s.y];
      best = Math.max(best, s.y - level * Math.ceil(Math.max(0, far - 1.7) / 1.5));
    }
    if (near < 1.75) return y;
    for (const plot of plots) if (Math.hypot(plot.x - x, plot.z - z) < plot.r + 0.25) return plot.y;
    return Math.max(0, best);
  };
  const steady = (x: number, z: number, r: number): boolean => { const y = height(x, z); return [0, 1, 2, 3, 4, 5].every((i) => Math.abs(height(x + Math.cos(i * 1.047) * r, z + Math.sin(i * 1.047) * r) - y) < 0.3); };
  const room = new Room(road, (x, z, r) => steady(x, z, r * 0.8));
  const on = (at: V3): V3 => [at[0], height(at[0], at[2]), at[2]];

  // Fine squares only where the ground is not flat, or the hill would cost too much.
  const step = low ? 1.1 : 0.55;
  const wideStep = step * 3;
  const level0 = new Map<string, boolean>();
  const plain = (x: number, z: number): boolean => {
    const [i, j] = [Math.floor(x / wideStep + 0.5), Math.floor(z / wideStep + 0.5)];
    const key = `${i}/${j}`;
    let answer = level0.get(key);
    if (answer === undefined) {
      answer = [0, 1, 2, 3].every((a) => [0, 1, 2, 3].every((b) => height((i - 0.5) * wideStep + a * step, (j - 0.5) * wideStep + b * step) < 0.02));
      level0.set(key, answer);
    }
    return answer;
  };
  const [endX, endZ] = low ? [8.5 * wideStep, 4.5 * wideStep] : [17.5 * wideStep, 9.5 * wideStep];
  const sands = ['#ffc46a', '#ffb95a', '#ffcf7d'];
  const sand = (x: number, z: number): Tint => pick(sands, Math.floor(Math.sin(x * 0.8 + Math.sin(z * 0.9) * 2) * 1.5 + 4));
  const outside = (limit: number, far: number[]): number[] => far.filter((v) => Math.abs(v) > limit + 0.5);
  terrain(p, lines(-endX, endX, wideStep, outside(endX, FAR_X)), lines(-endZ, endZ, wideStep, outside(endZ, [-30, -21.5, -18.5, 18.5, 21.5, 26, 34, 44, 60])), () => -0.04, (x, z) => (Math.abs(x) < endX && Math.abs(z) < endZ && !plain(x, z) ? null : sand(x, z)));
  terrain(p, lines(-endX, endX, step, []), lines(-endZ, endZ, step, []), (x, z) => height(x, z) - 0.04, (x, z, y, steep) => {
    if (plain(x, z)) return null;
    if (steep > 0.55) return (Math.floor(x * 0.9) + Math.floor(z * 0.9)) % 2 ? '#f0703f' : '#e85f3f';
    if (steep > 0.22) return '#ff9a55';
    if (y > 0.4) return pick(['#ffd99a', '#ffd08a'], Math.floor(x) + Math.floor(z) + 80);
    return sand(x, z);
  });
  // Toothed walls run along the open side of the climbing road.
  const centre: [number, number] = [0, 0];
  if (!flat) {
    const count = Math.round(road.length / (low ? 1.3 : 0.72));
    for (let i = 0; i < count; i += 1) {
      const s = road.at(i / count);
      if (s.y < 0.25) continue;
      const [nx, nz] = [Math.sin(s.heading), Math.cos(s.heading)];
      const side = nx * (s.x - centre[0]) / 3 + nz * (s.z - centre[1]) > 0 ? 1 : -1;
      const [x, z] = [s.x + nx * 1.62 * side, s.z + nz * 1.62 * side];
      if (road.clearance(x, z) < 1.5 || plots.some((plot) => Math.hypot(plot.x - x, plot.z - z) < plot.r + 0.2)) continue;
      p.box([low ? 0.7 : 0.42, i % 2 ? 0.62 : 0.4, 0.26], i % 2 ? CREAM : ['#ffb27a', 0], [x, s.y + (i % 2 ? 0.27 : 0.16), z], [0, s.heading, 0]);
      if (i % 2 && !low) p.disc(0.11, pick([COBALT, TURQUOISE], (i - 1) / 2), [x + nx * 0.14 * side, s.y + 0.3, z + nz * 0.14 * side], [0, Math.atan2(nx * side, nz * side), 0], 6);
    }
  } else {
    // The flat road gets a small fort in the middle, with a crown of towers.
    for (const [k, y] of [[1, 1.2], [0.68, 2.4], [0.36, 3.6]]) {
      const teeth = Math.round((low ? 20 : 40) * k + 4);
      for (let i = 0; i < teeth; i += 1) {
        const a = (i / teeth) * Math.PI * 2;
        const [x, z] = [heart.x + Math.cos(a) * 9.6 * (k - 0.035), heart.z - 0.4 + Math.sin(a) * 4.9 * (k - 0.06)];
        p.box([0.5, 0.5, 0.3], i % 2 ? CREAM : '#ffb27a', [x, y + 0.2, z], [0, Math.atan2(Math.cos(a) / 9.6, Math.sin(a) / 4.9), 0]);
      }
    }
    tower(p, [heart.x, 3.5, heart.z - 0.4], 1.05, 1.9, '#ff9a55', VERMILION, RANI, 0.4);
    for (const [dx, dz, i] of [[-7.6, 0.4, 0], [7.6, 0.4, 1], [-4.6, -2.6, 2], [4.6, -2.6, 3]]) tower(p, [heart.x + dx, height(heart.x + dx, heart.z + dz) - 0.1, heart.z + dz], 0.85, 1.7, '#ff8a4f', pick([TURQUOISE, MARIGOLD], i), pick([MARIGOLD, PARROT, VERMILION, COBALT], i), 1);
    for (const [dx, dz] of [[-7.6, 0.4], [7.6, 0.4], [-4.6, -2.6], [4.6, -2.6], [0, -0.4]]) room.block(heart.x + dx, heart.z + dz, 1);
  }
  backdrop(d, [[-1, '#ffb066'], [2.4, '#ff9460'], [5, '#ff7d86'], [9, '#ff83a8'], [30, '#ff8fb5']]);
  d.shimmer(0.055);
  const seats = sunSeats(road, 0.85, -6);
  const uncle = sun(d, seats, 0.85, '#ff5a4a', height);
  for (const { x, z, r } of [seats.back, seats.side]) room.block(x, z, r + 0.3);

  // A caravan goes around the hill, or past the back of the flat road.
  let walk: Loop | null = room.track(0, 0, 27.5, 15.4, 0.8);
  if (!walk && flat) {
    walk = street([-33, 0, -13.7], [33, 0, -13.7]);
    for (let x = -33; x <= 33; x += 1.2) room.block(x, -13.7, 0.7);
  }

  // The mango tree gives the only real shade.
  const shade = room.claim(Math.max(-23, Math.min(...plots.map((plot) => plot.x)) - 4), -5, 1.9, 9, 4.2, 1.3) ?? room.claim(Math.max(-23, Math.min(...plots.map((plot) => plot.x)) - 4), -5, 1.9, 9) ?? { x: -29, z: 0, r: 2 };
  const mango = heroMango(d, shade, 1.18, height(shade.x, shade.z));
  // The old town behind the fort: far walls and towers that wobble in the heat.
  for (let i = 0; i < (low ? 5 : 8); i += 1) {
    const x = -30 + i * (low ? 15 : 8.6);
    if (Math.abs(x - seats.back.x) < 4) continue;
    room.place(x, -17.2, 1.7, (at) => (i % 2 ? tower(p, at, 1.35, 3.1, '#ff8a5c', pick([TURQUOISE, COBALT], i >> 1), pick([RANI, MARIGOLD, PARROT], i)) : haveli(p, at, -x * 0.014, [4.6, 3, 2.4], pick(['#ff9a6b', '#ffb56b', '#ff8a94'], i >> 1), pick([TURQUOISE, RANI, COBALT], i >> 1), i >> 1)), 2);
  }
  // Corner towers of the outer wall.
  if (!flat) ([[-21.5, 9.5, COBALT], [21.5, 10, RANI], [22.5, -9, PARROT], [-15, -11.5, MARIGOLD]] as const).forEach(([x, z, tint], i) => { if (low && i > 1) return; room.place(x, z, 1.15, (at) => tower(p, on(at), 0.95, z > 5 ? 1.7 : 2.6, '#ff8a4f', pick([TURQUOISE, MARIGOLD], i), tint, 0.3), 6); });

  // Ways to stay cool: fans, water pots, a guard who gave up, ice with syrup, umbrellas.
  const cool: [number, number][] = [[-24.5, 3.5], [24.5, 3], [13, 12.8], [-13, 12.8], [26, -5], [heart.x + 5.5, heart.z + 6], [heart.x - 5.5, heart.z + 6]];
  cool.slice(0, low ? 3 : 7).forEach(([x, z], i) => room.place(x, z, 1.5, (at) => {
    const [ax, y, az] = on(at);
    if (i % 3 === 0) { charpai(p, [ax + 0.3, y, az], 0, [TURQUOISE, CREAM]); sleeper(p, [ax + 0.3, y, az], 0, RANI); fan(p, [ax - 1.2, y, az - 0.5], 1.4, TURQUOISE, 1.05); } else if (i % 3 === 1) { waterStand(p, [ax, y, az], 0.1); person(p, [ax + 1.25, y, az + 0.3], -0.8, { shirt: VERMILION, hat: 'pagri', hatColor: CREAM, pose: 'wave', scale: 1.2 }); } else if (i === 5) {
      parasol(p, [ax, y, az - 0.2], [COBALT, CREAM], 1.35, 2.1);
      for (const side of [1, -1]) person(p, [ax + side * 0.75, y, az + 0.3], -side * 1.1, { shirt: side > 0 ? PARROT : VERMILION, hat: 'pagri', hatColor: side > 0 ? MARIGOLD : RANI, pose: 'sit', scale: 1.2 });
      pot(p, [ax, y, az + 0.45], 0.55);
    } else { fan(p, [ax - 0.7, y, az], 0.3, RANI, 1.15); fan(p, [ax + 0.8, y, az + 0.2], -0.3, COBALT, 1.05); }
  }, 8, i === 5 ? 2.2 : 1.5, 0.9));
  room.place(6, 13, 1.35, (at) => { cart(p, on(at), 0.1, [RANI, TURQUOISE, MARIGOLD], () => { for (let i = 0; i < 5; i += 1) { p.tube(0.09, 0.05, 0.22, CREAM, [-0.6 + i * 0.3, 0.95, 0.2], undefined, 6); p.ball(0.16, pick([RANI, MARIGOLD, TURQUOISE, PARROT, VERMILION], i), [-0.6 + i * 0.3, 1.14, 0.2]); } p.box([0.8, 0.34, 0.4], ['#e8fbff', 0.3], [0, 1.02, -0.22]); }); person(p, [at[0] - 1.2, height(at[0], at[2]), at[2] - 0.2], 0.3, { shirt: PARROT, hat: 'cap', pose: 'wave', scale: 1.2 }); }, 9);

  if (walk) {
    const herd = new Pile(low);
    camel(herd, [0, 0, 0], 0, 0.95, 3.2, [MARIGOLD, RANI, COBALT, VERMILION]);
    d.parade(herd, low ? 2 : 4, walk, 0.7, (t, i) => Math.abs(Math.sin(t * 3.2 + i * 1.7)) * 0.05);
  }
  const rest: [number, number, number][] = [[-20, 12.5, 0.4], [19, 13, 2.7], [25, -8.5, 2.6], [-12, 6.6, 0.3], [12, 6.6, 2.8]];
  rest.slice(0, low ? 1 : 5).forEach(([x, z, turn], i) => room.place(x, z, 1.15, (at) => camel(p, on(at), turn, 1, 0, pick([[RANI, MARIGOLD, TURQUOISE, VERMILION], [COBALT, CREAM, RANI, MARIGOLD]], i)), 6));
  for (let i = 0; i < (low ? 3 : 7); i += 1) room.place(-24 + i * 8, i % 2 ? 11 : -12.5, 0.6, (at) => palm(p, on(at), 2.6 + (i % 3) * 0.3, 0.5, i * 1.7), 5, 2.9, 0.6);
  for (let i = 0; i < (low ? 5 : 10); i += 1) room.place((d.random() - 0.5) * 50, (d.random() - 0.5) * 26, 0.6, (at) => { const [x, y, z] = on(at); for (let k = 0; k < 3; k += 1) pot(p, [x + Math.cos(k * 2.1 + i) * 0.34, y, z + Math.sin(k * 2.1 + i) * 0.34], 0.5 + k * 0.09, k % 2 ? [CLAY, '#ef8a4b'] : [COBALT, GLAZE, TURQUOISE, GLAZE, COBALT]); }, 6);
  for (let i = 0; i < (low ? 6 : 13); i += 1) room.place((d.random() - 0.5) * 50, (d.random() - 0.5) * 27, 0.52, (at) => {
    const [x, y, z] = on(at);
    anyone(p, [x, y, z], (d.random() - 0.5) * 2, i + 3, undefined, 1.2);
    if (i % 3 === 0) parasol(p, [x + 0.3, y, z - 0.1], pick([[RANI, CREAM], [TURQUOISE, MARIGOLD], [COBALT, CREAM]] as Tint[][], i / 3), 0.85, 2, 0.08);
  }, 6, i % 3 ? 1.2 : 2.1, 0.5);
  for (let i = 0; i < (low ? 3 : 9); i += 1) room.place((d.random() - 0.5) * 46, (d.random() - 0.5) * 22, 0.35, (at) => flagpole(p, on(at), 2.3, pick(BRIGHTS, i), i), 6);
  room.place(20, 7, 0.6, (at) => goat(p, on(at), 0.4, CREAM, DARKWOOD, 1.25), 7);
  // Eggs fry on the ground by themselves.
  for (let i = 0; i < (low ? 1 : 3); i += 1) room.place(-4 + i * 7, 13.5, 0.75, (at) => { const [x, y, z] = on(at); p.tube(0.62, 0.5, 0.12, STEEL, [x, y + 0.06, z], undefined, 10); p.rod([x + 0.5, y + 0.08, z], [x + 1.15, y + 0.16, z], 0.06, WOOD, 5); p.disc([0.42, 0.36], '#ffffff', [x, y + 0.14, z], [-Math.PI / 2, 0, 0], 9); p.ball([0.15, 0.1, 0.15], ['#ffc21f', 0.3], [x, y + 0.15, z], 1); p.puffs([x, y + 0.2, z], [0.1, 1, 0], 0.11, '#fff3da', 4, 0.5, 0.15); }, 6);
  for (let i = 0; i < (low ? 1 : 3); i += 1) parrot(p, [-12 + i * 12, 0, -2], 0, 4 + i, 7.2, i * 2);
  room.place(-3, 14, 0.5, (at) => crab(p, on(at), 0.4, '#ff5a3c', 1.1), 6);

  return d.done(
    {
      sky: '#ff8fb5', fog: { color: '#ffb27a', near: 80, far: 210 },
      sun: { color: '#ffd49a', power: 2.9, at: [-11, 15, 9] }, ambient: { sky: '#ffe3ea', ground: '#ff9a55', power: 1.6 },
      road: { surface: '#8a3f6b', edge: '#ffd23f', line: '#fff3da' },
    },
    { sun: uncle, mango },
  );
};

/** Keyed by board id. */
export const multan: Record<string, MakeScenery> = {
  'multan-mitti': mitti,
  'multan-bagh': bagh,
  'multan-qila': qila,
};
