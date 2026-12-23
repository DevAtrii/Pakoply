import type { MakeScenery } from '../contract';
import { bus, BUS_PAINTS } from './karachi-bus';
import {
  backdrop, BRIGHTS, COBALT, CREAM, DARKWOOD, Diorama, FAR_X, FAR_Z, flyover, hall, INK, lines, MARIGOLD, paintedFloor, PARROT, pick, Pile, RANI, Room, sea, stands, STEEL, street, terrain,
  TURQUOISE, VERMILION, VIOLET, WOOD, type Tint, type V3,
} from './karachi-multan-kit';
import { anyone, balloonSeller, camel, cart, cloud, crab, deckchair, flats, goat, gull, heap, horse, kite, palm, parasol, person, sleeper } from './karachi-multan-life';
import { boat, booth, frontLine, gap, heroBus, lamp, neon, rain, rickshaw, tyres } from './karachi-things';

/** Sunny day at the beach. The road is the coast road, and the bay lies in front of it. */
const sahil: MakeScenery = (road, { low }) => {
  const d = new Diorama(low, 11);
  const p = d.pile;
  const plots = stands(road);
  const front = frontLine(road);
  const heart = new Room(road).heart();
  const lagoon = hall(road);
  const shore = (x: number, z: number): number => {
    const near = gap(road, plots, x, z);
    const bay = Math.min(near - 1.7, z - front(x) - 2.9);
    const pool = lagoon ? Math.min(near - 1.4, (1 - Math.hypot(x / 9.8, z / 3.5)) * 3.5) : -9;
    return Math.max(bay, pool);
  };
  const room = new Room(road, (x, z, r) => shore(x, z) < -r * 0.75);

  const step = low ? 2.1 : 0.9;
  const xs = lines(-27, 27, step, FAR_X);
  terrain(p, xs, lines(-20.7, 18, step, FAR_Z), (x, z) => Math.min(-0.03, Math.max(-1.1, -0.2 - shore(x, z) * 0.26)), (x, z, y) => {
    if (y < -0.75) return null;
    if (z < -13.4) return (Math.floor(x / 1.8) + Math.floor(z / 1.8)) % 2 ? '#ffc9b5' : '#ffe3cf';
    if (y < -0.12) return '#e9bd7c';
    const n = Math.sin(x * 1.3 + Math.sin(z * 0.9) * 2) + Math.sin(z * 1.7);
    return n > 0.9 ? '#ffe7ae' : n < -0.9 ? '#ffd488' : '#ffde9b';
  });
  const water = sea(d, { shore, xs: lines(-27, 27, low ? 2 : 0.85, FAR_X), zs: lines(lagoon ? -6 : 2, 18.4, low ? 1.5 : 0.7, [23, 30, 40, 60]), shallow: '#4fe6d8', deep: '#0b9fd6', wave: 0.2, level: -0.2 });
  backdrop(d, [[-1, '#c9f3ff'], [2.5, '#a6e9ff'], [6, '#74d6fb'], [30, '#55c5f5']]);

  const pad = room.claim(-15.5, -10.2, 3, 9) ?? { x: -26, z: -10, r: 3 };
  const hero = heroBus(d, pad, 0.32, BUS_PAINTS[0]);

  // Flats along the back, from edge to edge.
  const walls = ['#ff9fb2', '#ffe08a', '#8fe0cf', '#ffb27d', '#b7c4ff', '#ffd0e4', '#a8e6a1'];
  for (let i = 0; i < (low ? 9 : 13); i += 1) {
    const x = low ? -30 + i * 7.5 : -33 + i * 5.5;
    const tall = 3.1 + ((i * 7) % 5) * 0.62;
    room.place(x, -18.2, 1.9, (at) => flats(p, at, -x * 0.012, [3.9, tall, 2.6], pick(walls, i), pick([CREAM, RANI, TURQUOISE, MARIGOLD, COBALT], i * 2), false, i), 1.5);
  }
  for (let i = 0; i < 5; i += 1) cloud(p, [-28 + i * 13, 5.3 + (i % 2) * 0.8, -21.4], 1.5 + (i % 3) * 0.3);

  // Camels and a horse walk the sand.
  const walk = lagoon ? room.track(0, 0, 11.6, 4.75, 0.7) : (room.track(heart.x, heart.z, heart.r + 2.4, heart.r * 0.42, 1) ?? room.track(heart.x, heart.z, heart.r * 0.7, heart.r * 0.3, 0.9));
  if (walk) {
    const herd = new Pile(low);
    camel(herd, [0, 0, 0], 0, 1, 3.4);
    person(herd, [-0.05, 1.75, 0], Math.PI / 2, { shirt: COBALT, hat: 'pagri', hatColor: RANI, pose: 'sit', scale: 0.85 });
    d.parade(herd, low ? 1 : 2, walk, 0.75, (t, i) => Math.abs(Math.sin(t * 3.4 + i * 1.7)) * 0.05);
  }
  room.place(17, -9.5, 1.3, (at) => camel(p, at, -2.5, 1.05, 0, [TURQUOISE, RANI, MARIGOLD, VERMILION]), 8);
  if (!low) room.place(20, 11, 1.2, (at) => camel(p, at, 2.6, 0.95), 7);
  room.place(-21, 11, 1.2, (at) => horse(p, at, 0.5), 7);
  if (!low) room.place(-2, -13.6, 1.1, (at) => horse(p, at, 0.2, 1, 0, '#c98552'), 5);

  // Stalls with their sellers.
  const stalls: [number, number, readonly Tint[], () => void][] = [
    [lagoon ? -12.5 : 5.5, lagoon ? 5.8 : -4, [MARIGOLD, PARROT, CREAM], () => {
      p.box([1.2, 0.12, 0.7], INK, [0, 0.9, 0]);
      for (let i = 0; i < 6; i += 1) p.ball([0.24, 0.08, 0.08], i % 2 ? '#ffd23f' : '#ffb01f', [-0.48 + i * 0.19, 1.02, (i % 2) * 0.24 - 0.1], 0, [0, 1.2, 0]);
      p.puffs([0, 1, 0], [0.1, 1.1, 0], 0.12, '#fff7e8', 5, 0.4, 0.3);
    }],
    [lagoon ? 12.5 : -5.5, lagoon ? 5.8 : -4, [PARROT, CREAM, RANI], () => heap(p, [0, 0.84, 0], 0.55, 0.23, [PARROT, '#5ccb3c', '#2f9e4b'])],
    [21.5, -7.5, [RANI, TURQUOISE, MARIGOLD], () => { for (let i = 0; i < 6; i += 1) p.tube(0.09, 0.09, 0.36, pick(BRIGHTS, i), [-0.6 + i * 0.24, 1.02, -0.2], undefined, 6); for (let i = 0; i < 3; i += 1) p.ball([0.18, 0.2, 0.18], pick([RANI, MARIGOLD, TURQUOISE], i), [-0.4 + i * 0.4, 1.1, 0.25], 0); }],
  ];
  for (const [x, z, tints, load] of low ? stalls.slice(0, 2) : stalls) room.place(x, z, 1.35, (at) => { cart(p, at, 0.15, tints, load); person(p, [at[0] - 1.05, 0, at[2] - 0.35], 0.4, { shirt: tints[2], hat: 'cap', hatColor: VERMILION, pose: 'wave' }); }, 7, 1.9, 0.9);

  // Beach umbrellas, everywhere there is dry sand.
  const pairs: [Tint, Tint][] = [[VERMILION, CREAM], [COBALT, CREAM], [RANI, MARIGOLD], [TURQUOISE, CREAM], [PARROT, MARIGOLD], [VIOLET, CREAM]];
  const shade: [number, number][] = [[0, -3], [-9.5, -5.8], [9.5, -5.8], [-24.5, 2], [24.5, 2.5], [-23, 7], [12.5, 13], [-12.5, 13], [24, 8.5], [-17, 13.5]];
  shade.slice(0, low ? 5 : 10).forEach(([x, z], i) => room.place(x, z, 1.35, (at) => {
    parasol(p, at, pick(pairs, i), 1.25, 1.95, 0.12);
    deckchair(p, [at[0] - 0.2, 0, at[2] + 0.75], i % 2 ? 0.3 : 2.8, pick(pairs, i + 1));
  }, 5, 1.95, 1));

  // Children with kites, a cricket match, a balloon seller.
  ([[-24.5, -4.5, 4.4, 1.5], [24.5, -3, 4.8, -1.8], [13, -12.8, 4.2, 1.5]] as const).forEach(([x, z, high, drift], i) => room.place(x, z, 0.6, (at) => {
    person(p, at, 0.4, { shirt: pick(BRIGHTS, i + 2), scale: 0.95, pose: 'wave' });
    kite(p, at, high, drift, pick([[VERMILION, MARIGOLD], [RANI, PARROT], [COBALT, CREAM]] as [Tint, Tint][], i), i * 2);
  }, 7));
  room.place(-10.5, -12.6, 0.8, (at) => balloonSeller(p, at, 0), 7);
  const cricket = room.claim(lagoon ? 9 : 10.5, lagoon ? -5.6 : -6.6, 1.7, 9);
  if (cricket) {
    const { x, z } = cricket;
    for (let i = 0; i < 3; i += 1) p.rod([x - 1.35, 0, z - 0.14 + i * 0.14], [x - 1.35, 0.7, z - 0.14 + i * 0.14], 0.035, WOOD, 4);
    person(p, [x - 0.95, 0, z], Math.PI / 2, { shirt: TURQUOISE, hat: 'cap', hatColor: VERMILION, pose: 'work' });
    p.move({ axis: [0, 1, 0], by: 0.8, speed: 2.2 }, [x - 0.85, 0.6, z + 0.1], () => p.box([0.12, 0.62, 0.2], '#f2cf8b', [x - 0.6, 0.35, z + 0.3], [0, 0, 0.4]));
    person(p, [x + 1.2, 0, z], -Math.PI / 2, { shirt: RANI, pose: 'cheer' });
    p.move({ speed: 2.2, hop: 1.1 }, [0, 0, 0], () => p.ball(0.11, VERMILION, [x + 0.2, 0.15, z], 0));
  }

  // The water's edge.
  for (let i = 0; i < (low ? 6 : 14); i += 1) {
    const a = i * 2.4;
    const [x, z] = lagoon && i % 2 ? [Math.cos(a) * 10.4, Math.sin(a) * 4] : [-19 + ((i * 11) % 38), front(-19 + ((i * 11) % 38)) + 2.6];
    if (shore(x, z) > 0.3 || gap(road, plots, x, z) < 0.45) continue;
    if (i % 3 === 0) crab(p, [x, 0, z], a, i % 2 ? VERMILION : '#ff7a2f', 1.25);
    else if (i % 3 === 1) { p.ball([0.14, 0.09, 0.17], RANI, [x, 0.03, z], 0); p.ball([0.13, 0.08, 0.11], CREAM, [x + 0.4, 0.03, z + 0.2], 0); }
    else p.ball(0.24, pick([MARIGOLD, TURQUOISE], i), [x, 0.22, z]);
  }
  // Boats, swimmers and a dolphin.
  const far = lagoon ? [0, 0] : [0, front(0) + 7.6];
  boat(p, [far[0] - (lagoon ? 3.6 : 5), -0.15, far[1] + (lagoon ? 0.4 : 1.4)], 0.25, [VERMILION, MARIGOLD, TURQUOISE], 0.95);
  if (!lagoon && !low) boat(p, [far[0] + 6.5, -0.15, far[1] + 2.3], 2.8, [COBALT, CREAM, RANI], 0.8);
  if (lagoon) room.block(0, 0, 4);
  p.move({ kind: 'spin', axis: [0, 0, -1], speed: 1.15 }, [far[0] + 1.6, -0.9, far[1] - 0.6], () => {
    const [x, y, z] = [far[0] + 1.6, 0.75, far[1] - 0.6];
    p.ball([0.8, 0.26, 0.24], '#5aa9e6', [x, y, z], 1, [0, 0, -0.06]);
    p.ball([0.55, 0.16, 0.2], CREAM, [x + 0.1, y - 0.12, z], 1);
    p.ball([0.26, 0.09, 0.1], '#5aa9e6', [x + 0.82, y - 0.06, z], 0);
    p.cut([[-0.25, 0], [0.2, 0], [-0.25, 0.42]], 0.06, '#3f8fd0', [x, y + 0.2, z]);
    p.box([0.24, 0.06, 0.62], '#3f8fd0', [x - 0.85, y - 0.05, z], [0, 0, 0.3]);
  });
  ([[-1.6, 0.6, RANI], [3.4, -1, MARIGOLD], [5.2, 1.2, PARROT]] as const).forEach(([dx, dz, tint], i) => {
    const [x, z] = [far[0] + dx * (lagoon ? 1.1 : 1), far[1] + dz * (lagoon ? 0.9 : 1.5) - (lagoon ? 0 : 1.6)];
    if (shore(x, z) < 0.8) return;
    p.move({ speed: 1.3, phase: i, hop: -0.12 }, [0, 0, 0], () => {
      p.hoop(0.42, 0.16, tint, [x, -0.02, z], [Math.PI / 2, 0, 0], Math.PI * 2, 10);
      p.ball(0.2, '#c98a5b', [x, 0.52, z]);
      p.ball([0.21, 0.15, 0.21], INK, [x, 0.62, z - 0.04], 0);
      p.tube(0.16, 0.2, 0.36, pick(BRIGHTS, i + 3), [x, 0.2, z], undefined, 6);
    });
  });

  // Palms, promenade lamps with bunting, strollers.
  const trees: [number, number][] = [[-22.5, -12.6], [22.5, -12.6], [-7, -13.8], [6.5, -13.8], [-26, -8], [26.5, -9], [-26.5, 5], [27, 5.5], [-24.5, 12], [25, 12], [0, -13.8], [16, -13.8]];
  trees.slice(0, low ? 6 : 12).forEach(([x, z], i) => room.place(x, z, 0.75, (at) => palm(p, at, 3 + (i % 3) * 0.5, 0.7, i * 1.9), 3, 3.3, 0.6));
  let last: V3 | null = null;
  for (let x = -27; x <= 27; x += low ? 9 : 6.75) {
    const at: V3 = [x, 0, -15.3];
    if (!room.open(x, at[2], 0.25)) { last = null; continue; }
    lamp(p, at, 2.7, COBALT, ['#fff2c0', 0.5]);
    if (last) p.garland([last[0], 2.6, last[2]], [x, 2.6, at[2]], 0.6, BRIGHTS, 'flags', 0.62);
    last = at;
  }
  for (let i = 0; i < (low ? 5 : 20); i += 1) room.place((d.random() - 0.5) * 52, i % 3 ? (d.random() - 0.5) * 26 : -14.4, 0.5, (at) => anyone(p, at, (d.random() - 0.5) * 2, i), 6, 1.2, 0.3);
  // A sandcastle.
  if (!low) room.place(lagoon ? -6 : -2.8, lagoon ? 6 : -6, 0.9, ([x, , z]) => {
    p.box([1, 0.36, 1], '#f0b45e', [x, 0.16, z]);
    for (const [dx, dz] of [[0.5, 0.5], [-0.5, 0.5], [0.5, -0.5], [-0.5, -0.5], [0, 0]]) { p.tube(0.2, 0.24, dx ? 0.62 : 1, '#ffc873', [x + dx, dx ? 0.3 : 0.5, z + dz], undefined, 7); p.tube(0, 0.24, 0.26, '#f0b45e', [x + dx, dx ? 0.74 : 1.13, z + dz], undefined, 7); }
    p.move({ axis: [0, 1, 0], by: 0.4, speed: 4 }, [x, 1.4, z], () => p.box([0.36, 0.2, 0.03], RANI, [x + 0.2, 1.5, z]));
    p.rod([x, 1.2, z], [x, 1.6, z], 0.02, CREAM, 3);
  });
  for (let i = 0; i < (low ? 2 : 5); i += 1) gull(p, [-14 + i * 7, 0, lagoon ? 1 : 6], 3.4 + (i % 3), 3.4 + (i % 2) * 0.9, i * 1.9);

  return d.done(
    {
      sky: '#55c5f5', fog: { color: '#a6e9ff', near: 75, far: 190 },
      sun: { color: '#fff0cc', power: 2.7, at: [-9, 17, 9] }, ambient: { sky: '#dff6ff', ground: '#ffd79a', power: 1.7 },
      road: { surface: '#4d5a7c', edge: '#ffb01f', line: '#fff3da' },
    },
    { sea: water, bus: hero },
  );
};

/** Flyovers cross above a bus station that never sleeps. The harbour lies behind it and to the left. */
const adda: MakeScenery = (road, { low }) => {
  const d = new Diorama(low, 23);
  const p = d.pile;
  const heart = new Room(road).heart();
  const shore = (x: number, z: number): number => Math.max(-16.9 - z, -25.6 - x) + Math.min(0, Math.sin(x * 0.4) * 0.1);
  const room = new Room(road, (x, z, r) => shore(x, z) < -r);

  const ringR = Math.min(4.6, Math.max(2.2, heart.r - 3.1));
  paintedFloor(d, 68, 46, -0.04, (pen) => {
    const plate = (x: number, z: number, r: number, color: string) => { pen.fillStyle = color; pen.beginPath(); pen.arc(x, z, r, 0, 7); pen.fill(); };
    pen.fillStyle = '#ffcf87';
    pen.fillRect(-34, -23, 68, 46);
    for (let x = -34; x < 34; x += 2) for (let z = -24; z < 24; z += 2) {
      pen.fillStyle = (x / 2 + z / 2) % 2 ? '#ffd796' : '#ffc777';
      pen.fillRect(x, z, 1.96, 1.96);
    }
    // The street at the back.
    pen.fillStyle = '#5b5f94';
    pen.fillRect(-26, -16.6, 60, 3);
    pen.fillStyle = CREAM;
    for (let x = -26; x < 34; x += 2) pen.fillRect(x, -15.2, 1.1, 0.16);
    // A roundabout painted like the back of a truck.
    plate(heart.x, heart.z, ringR + 2.5, '#5b5f94');
    pen.strokeStyle = CREAM;
    pen.lineWidth = 0.14;
    pen.setLineDash([0.7, 0.6]);
    pen.beginPath();
    pen.arc(heart.x, heart.z, ringR + 1.25, 0, 7);
    pen.stroke();
    pen.setLineDash([]);
    [CREAM, RANI, MARIGOLD, COBALT].forEach((color, i) => plate(heart.x, heart.z, ringR * (1 - i * 0.1), color));
    for (let i = 0; i < 12; i += 1) plate(heart.x + Math.cos(i * 0.5236) * ringR * 0.58, heart.z + Math.sin(i * 0.5236) * ringR * 0.58, ringR * 0.15, i % 2 ? CREAM : MARIGOLD);
    // Zebra stripes and arrows around the yard.
    for (const [x, z] of [[-23, -1], [22, 1]]) for (let i = 0; i < 7; i += 1) { pen.fillStyle = i % 2 ? CREAM : RANI; pen.fillRect(x, z + i * 0.55, 2.6, 0.55); }
    for (let i = 0; i < 26; i += 1) {
      const [x, z] = [Math.sin(i * 7.7) * 30, Math.cos(i * 5.3) * 14];
      if (!road.free(x, z, 0.8)) continue;
      const tint = pick(BRIGHTS, i);
      for (let k = 0; k < 6; k += 1) plate(x + Math.cos(k * 1.047) * 0.42, z + Math.sin(k * 1.047) * 0.42, 0.3, tint);
      plate(x, z, 0.3, CREAM);
    }
    // A painted border along the front, like the tailboard of a truck.
    pen.fillStyle = COBALT;
    pen.fillRect(-26, 13.7, 60, 3);
    pen.fillStyle = MARIGOLD;
    pen.fillRect(-26, 13.7, 60, 0.18);
    pen.fillRect(-26, 16.5, 60, 0.18);
    for (let i = 0; i < 24; i += 1) {
      const x = -25 + i * 2.5;
      for (let k = 0; k < 8; k += 1) plate(x + Math.cos(k * 0.785) * 0.56, 15.1 + Math.sin(k * 0.785) * 0.56, 0.32, i % 2 ? RANI : CREAM);
      plate(x, 15.1, 0.42, i % 2 ? CREAM : VERMILION);
      plate(x, 15.1, 0.2, MARIGOLD);
      pen.fillStyle = PARROT;
      for (const dz of [-0.5, 0.5]) { pen.beginPath(); pen.ellipse(x + 1.25, 15.1 + dz, 0.2, 0.46, 0, 0, 7); pen.fill(); }
    }
    // Parking bays.
    pen.strokeStyle = CREAM;
    pen.lineWidth = 0.16;
    for (let i = 0; i < 8; i += 1) pen.strokeRect(-24 + i * 6.6, 9.8, 6.6, 3.4);
  }, { left: -25.5, back: -16.9 });
  terrain(p, [34, 44, 64], [-23, 23], () => -0.06, () => '#ffcf87');
  terrain(p, [-25.5, 0, 34, 64], [23, 60], () => -0.06, () => '#ffcf87');
  const water = sea(d, { shore, xs: lines(-46, 46, low ? 3.2 : 1.3, [-64, 64]), zs: lines(-24, 20, low ? 2.6 : 1.2, [32, 60]), shallow: '#37d9d0', deep: '#1279d0', wave: 0.14, level: -0.02, cut: true });
  backdrop(d, [[-1, '#ffe9b8'], [2, '#ffd99a'], [5, '#8fdcf2'], [30, '#5cc3ee']]);
  // The quay wall is a row of painted blocks.
  const block = low ? 3 : 1.5;
  for (let i = 0; i < 59 / block; i += 1) p.box([block - 0.06, 0.42, 0.42], pick([VERMILION, CREAM, COBALT, CREAM], i), [-25 + i * block, 0.2, -16.9]);
  for (let i = 0; i < 34 / block; i += 1) p.box([0.42, 0.42, block - 0.06], pick([VERMILION, CREAM, COBALT, CREAM], i), [-25.5, 0.2, -16 + i * block]);

  flyover(p, road, { wall: [RANI, MARIGOLD, TURQUOISE, CREAM], pier: '#ffe9c4', band: [VERMILION, COBALT, PARROT, RANI, MARIGOLD] });

  // The roundabout: buses chase each other around a policeman on a drum.
  const circle = room.track(heart.x, heart.z, ringR + 1.25, ringR + 1.25, 0.95);
  room.block(heart.x, heart.z, ringR);
  p.tube(ringR * 0.55, ringR * 0.62, 0.3, CREAM, [heart.x, 0.15, heart.z], undefined, 12);
  p.stripes(0.62, 0.68, 0.9, [VERMILION, CREAM], [heart.x, 0.7, heart.z], undefined, 10);
  p.disc(0.62, MARIGOLD, [heart.x, 1.15, heart.z], [-Math.PI / 2, 0, 0], 10);
  person(p, [heart.x, 1.15, heart.z], 0, { shirt: ['#ffffff', 0.1], trouser: COBALT, hat: 'cap', hatColor: VERMILION, pose: 'cheer', scale: 1.25 });
  for (let i = 0; i < 8; i += 1) {
    const [x, z] = [heart.x + Math.cos(i * 0.785) * ringR * 0.52, heart.z + Math.sin(i * 0.785) * ringR * 0.52];
    p.tube(0.24, 0.18, 0.3, pick([COBALT, RANI], i), [x, 0.42, z], undefined, 7);
    p.ball(0.3, PARROT, [x, 0.7, z], 0);
    p.bead(0.14, pick([MARIGOLD, VERMILION, CREAM], i), [x, 0.95, z + 0.1]);
  }
  if (circle) {
    const taxi = new Pile(low);
    rickshaw(taxi, [0, 0, 0], 0, [PARROT, MARIGOLD]);
    d.parade(taxi, low ? 2 : 4, circle, 2.1, (t, i) => Math.abs(Math.sin(t * 13 + i)) * 0.03);
  }
  // Traffic on the back street.
  const [east, west] = [new Pile(low), new Pile(low)];
  bus(east, [0, 0, 0], 0, BUS_PAINTS[1], { plain: true, scale: 0.72 });
  bus(west, [0, 0, 0], 0, BUS_PAINTS[3], { plain: true, scale: 0.72 });
  d.parade(east, low ? 1 : 2, street([-23.5, 0, -14.4], [40, 0, -14.4]), 2.6);
  if (!low) d.parade(west, 2, street([40, 0, -15.8], [-23.5, 0, -15.8]), 2);
  for (let x = -24; x < 34; x += 1.4) room.block(x, -15.1, 1.3);

  // The painted bus everybody is waiting for, then the rest of the station.
  const pad = room.claim(0, heart.z > 1 ? -5 : 7.5, 3, 12, 1.9, 1.6) ?? room.claim(0, heart.z > 1 ? -5 : 7.5, 3, 12) ?? { x: 27, z: 0, r: 3 };
  const hero = heroBus(d, pad, 0.2, BUS_PAINTS[0]);
  const bays: [number, number, number][] = [[-15, 0, 1.2], [15, 0, 1.9], [27.5, -7, 1.3], [27.5, 6, 1.75], [-21, -10, 0.2], [21, -10, 2.9], [-20.5, 11, 0.2], [20, 11.5, 2.9]];
  bays.slice(0, low ? 2 : 6).forEach(([x, z, turn], i) => room.place(x, z, 2.5, (at) => bus(p, at, turn, pick(BUS_PAINTS, i + 1), { plain: low || i > 1, scale: 0.95 }), 5, 1.6, 1.4));

  ([[8, 11.6, 'tickets'], [-9, 11.6, 'paan'], [-22.5, 6, 'chai'], [23, -3, 'tickets'], [-15, -11.5, 'chai'], [13, -11.5, 'paan']] as const).forEach(([x, z, sells], i) => {
    if (low && i > 1) return;
    room.place(x, z, 1.3, (at) => booth(p, at, 0, pick([[RANI, TURQUOISE, VERMILION], [PARROT, MARIGOLD, RANI], [COBALT, '#ff9d3c', MARIGOLD]] as [Tint, Tint, Tint][], i), sells), 7, 2, 0.9);
  });
  for (let i = 0; i < (low ? 3 : 7); i += 1) room.place((d.random() - 0.5) * 50, (d.random() - 0.5) * 24, 0.65, (at) => tyres(p, at, 2 + (i % 3), [VERMILION, MARIGOLD, TURQUOISE]), 5);
  room.place(-12, 4, 1.1, (at) => { cart(p, at, 0.3, [MARIGOLD, RANI, CREAM], () => heap(p, [0, 0.84, 0], 0.55, 0.17, ['#ff8a1f', '#ffa62e', MARIGOLD])); }, 9);
  // Luggage mountains.
  for (let i = 0; i < (low ? 2 : 5); i += 1) room.place(-14 + i * 7, 3 * Math.cos(i * 3), 0.8, ([x, , z]) => {
    p.box([0.9, 0.5, 0.6], pick(BRIGHTS, i), [x, 0.25, z]);
    p.box([0.12, 0.54, 0.64], CREAM, [x + 0.2, 0.27, z]);
    p.box([0.7, 0.4, 0.5], pick(BRIGHTS, i + 2), [x - 0.05, 0.7, z], [0, 0.3, 0]);
    p.ball([0.38, 0.3, 0.34], pick(BRIGHTS, i + 4), [x + 0.62, 0.28, z + 0.32], 0);
  }, 8);
  // Lamps and bunting criss-cross the yard.
  const poles: V3[] = [];
  for (const [x, z] of [[-22.5, -12.4], [-9.5, -12.6], [4, -12.8], [22.5, -12.4], [30, -1], [23.5, 12.6], [3, 13.2], [-22.5, 12.8]]) {
    if (low && poles.length > 4) break;
    room.place(x, z, 0.3, (at) => { lamp(p, at, 3.2, VERMILION, ['#fff2c0', 0.5]); poles.push([at[0], 3.1, at[2]]); }, 4, 3.1, 0.15);
  }
  poles.forEach((pole, i) => { const next = poles[(i + 1) % poles.length]; if (Math.hypot(next[0] - pole[0], next[2] - pole[2]) < 21 && (pole[2] < -8 || next[2] < -8)) p.garland(pole, next, 0.8, BRIGHTS, 'flags', 0.7); });
  for (let i = 0; i < (low ? 6 : 21); i += 1) {
    const a = d.random() * 6.3;
    const near = i % 2 ? pad : { x: (d.random() - 0.5) * 50, z: (d.random() - 0.5) * 26 };
    room.place(near.x + Math.cos(a) * 3.6, near.z + Math.sin(a) * 3.6, 0.48, (at) => anyone(p, at, Math.atan2(near.x - at[0], near.z - at[2]) + 0.4, i), 6, 1.2, 0.3);
  }
  room.place(17, 3, 0.7, (at) => goat(p, at, 1), 8);
  room.place(-26, 13, 0.7, (at) => goat(p, at, 2.4, '#c98552', CREAM), 8);

  // Harbour: a ship full of coloured boxes, cranes and fishing boats.
  p.at([14, 0, -20.4], 0, 1, () => {
    p.box([15, 1.3, 1.9], COBALT, [0, 0.55, 0]);
    p.box([15.2, 0.25, 2], CREAM, [0, 1.25, 0]);
    p.box([15, 0.3, 1.92], VERMILION, [0, 0.05, 0]);
    for (let x = 0; x < 8; x += 1) for (let y = 0; y < 2 + (x % 3 ? 1 : 0); y += 1) p.box([1.32, 0.74, 1.5], pick(BRIGHTS, x * 5 + y * 3), [-5.4 + x * 1.42, 1.75 + y * 0.77, 0]);
    p.box([1.6, 3.2, 1.5], CREAM, [6.5, 2.7, 0]);
    p.card([1.2, 0.4], '#3d6fb8', [6.5, 3.6, 0.77]);
    p.tube(0.36, 0.42, 1.1, RANI, [6.5, 4.7, 0], undefined, 8);
  });
  for (const x of low ? [-6] : [-14, -4]) p.at([x, 0, -19.6], 0, 1, () => {
    for (const [dx, dz] of [[-1, -0.6], [1, -0.6], [-1, 0.6], [1, 0.6]]) p.rod([dx, -0.2, dz], [dx * 0.8, 4, dz], 0.13, VERMILION);
    p.box([2.4, 0.3, 1.5], MARIGOLD, [0, 4, 0]);
    p.box([0.4, 0.35, 5], VERMILION, [0, 4.4, 0.4], [-0.12, 0, 0]);
    p.move({ speed: 0.8, phase: x, hop: 0.8 }, [0, 0, 0], () => { p.rod([0, 3.9, 2.2], [0, 2.7, 2.2], 0.03, INK, 3); p.box([1.2, 0.6, 0.7], TURQUOISE, [0, 2.1, 2.2]); });
  });
  ([[-29.5, -6, 1.7, 0], [-30.5, 5, 1.3, 1], [-20, -20, 0.2, 2]] as const).forEach(([x, z, turn, n]) => boat(p, [x, 0.05, z], turn, pick([[COBALT, CREAM, VERMILION], [RANI, MARIGOLD, PARROT], [PARROT, CREAM, RANI]] as [Tint, Tint, Tint][], n), 0.95));
  // Tall painted houses close the right side.
  for (let i = 0; i < (low ? 2 : 4); i += 1) room.place(32.5, -10.5 + i * 7.5, 2, (at) => flats(p, at, -0.7, [4, 4.6 - i * 0.5, 2.6], pick(['#ff9fb2', '#8fe0cf', '#ffe08a', '#b7c4ff'], i), pick([COBALT, RANI, VERMILION], i), false, i + 3), 3);
  for (let i = 0; i < (low ? 2 : 5); i += 1) gull(p, [-24 + i * 10, 0, -12 + (i % 2) * 6], 4 + (i % 3), 4.6 + (i % 2), i * 1.7);
  for (let i = 0; i < 4; i += 1) cloud(p, [-24 + i * 15, 5.6 + (i % 2) * 0.6, -22], 1.5, ['#fff6e6', 0.35]);

  return d.done(
    {
      sky: '#5cc3ee', fog: { color: '#ffe0ae', near: 80, far: 200 },
      sun: { color: '#ffe9bd', power: 2.7, at: [10, 17, 8] }, ambient: { sky: '#e6f4ff', ground: '#ffc98a', power: 1.6 },
      road: { surface: '#474a7a', edge: '#ffb01f', line: '#fff3da' },
    },
    { sea: water, bus: hero },
  );
};

/** After sunset the monsoon has turned the streets into canals full of neon. */
const barish: MakeScenery = (road, { low }) => {
  const d = new Diorama(low, 37);
  const p = d.pile;
  const plots = stands(road);
  const heart = new Room(road).heart();
  const open = hall(road);
  // Dry islands inside the loop. The road itself is an island too.
  const islands = open
    ? [{ x: heart.x, z: heart.z - 0.6, r: 3.1 }, { x: heart.x - 9.4, z: heart.z + 1.8, r: 2.2 }, { x: heart.x + 9.4, z: heart.z - 1.6, r: 2.2 }]
    : [{ x: heart.x, z: heart.z - 0.4, r: Math.min(3, heart.r - 2.4) }];
  islands.push({ x: -24.5, z: 9.5, r: 2.3 }, { x: 25, z: 9, r: 2.3 });
  const shore = (x: number, z: number): number => {
    let near = Math.min(gap(road, plots, x, z, 0.25) - 0.85, z + 14.2);
    for (const isle of islands) near = Math.min(near, Math.hypot((x - isle.x) * 0.92, z - isle.z) - isle.r - Math.sin(Math.atan2(z - isle.z, x - isle.x) * 3 + isle.x) * 0.25);
    return near;
  };
  const room = new Room(road, (x, z, r) => shore(x, z) < -r * 0.8);
  const wet = new Room(road, (x, z, r) => shore(x, z) > r * 0.8 && Math.abs(x) < 30);

  const step = low ? 1.2 : 0.7;
  const xs = lines(-27.3, 27.3, step, FAR_X);
  terrain(p, xs, lines(-19.6, 17.5, step, [-30, 24]), (x, z) => Math.min(-0.03, Math.max(-0.75, -0.24 - shore(x, z) * 0.7)), (x, z, y, steep) => {
    if (y < -0.55) return null;
    if (steep > 0.16) return ['#ff7ac0', 0.25];
    return (Math.floor(x / 1.4) + Math.floor(z / 1.4)) % 2 ? '#8a6ee8' : '#7a5fdc';
  });
  const water = sea(d, { shore, xs: lines(-27.3, 27.3, low ? 1.8 : 1.1, FAR_X), zs: lines(-15, 18, low ? 1.5 : 1, [24, 32, 44, 60]), shallow: '#3f9dff', deep: '#3048dc', foam: '#bfeaff', wave: 0.05, level: -0.24, rain: true, glow: 0.3 });
  backdrop(d, [[-1, '#ff8fc4'], [2, '#f0609f'], [4, '#a14bc4'], [7, '#4b3aa8'], [30, '#2a2a86']]);

  // Neon houses along the back, each with a sign that needs no words.
  const signs = ['fish', 'cup', 'star', 'kebab', 'flower', 'shoe', 'moon'] as const;
  const hues: [string, string][] = [['#ff4fa3', '#5ff2ff'], ['#4fd8ff', '#ffe14f'], ['#ffd23f', '#ff4fa3'], ['#ff6a4f', '#7dff9a'], ['#7dff9a', '#ff4fa3'], ['#c77dff', '#5ff2ff'], ['#5ff2ff', '#ffd23f']];
  const count = low ? 7 : 10;
  for (let i = 0; i < count; i += 1) {
    const x = -30 + (i * 60) / (count - 1);
    const tall = 3 + ((i * 5) % 4) * 0.55;
    const [first, second] = pick(hues, i);
    flats(p, [x, 0, -17.6], -x * 0.012, [low ? 6 : 5, tall, 2.4], pick(['#5a4fd0', '#c04f9e', '#3f6fd8', '#8a4fd0', '#2f8fc0'], i), pick(['#ff7ac0', '#5fd8ff', '#ffd23f'], i), true, i);
    p.box([2.3, 1.7, 0.16], '#2b2470', [x, tall + 0.35, -16.2]);
    neon(p, pick(signs, i), [x, tall + 0.35, -16.05], 0.78, first, second);
    d.shine.add([x, tall + 0.3, -15.9], [5, 4], first, 0.5, [0, 0, 0]);
    d.shine.add([x, 0.05, -11.2], [3.4, 8], first, 1.5, undefined, 1);
  }
  // The pink sky lies on the water too.
  for (const [x, z, wide, deep, hue] of [[-17, -11.5, 34, 8, '#ff4f9f'], [17, -11.5, 34, 8, '#ff4f9f'], [-14, 15, 26, 9, '#d83fff'], [14, 15, 26, 9, '#ff4f9f'], [-27, 0, 9, 22, '#ff4f9f'], [27, 0, 9, 22, '#d83fff']] as const) d.shine.add([x, 0.03, z], [wide, deep], hue, 0.55, undefined, 0.35);
  // Every lamp doubles itself in the water.
  const lampSpots: V3[] = [];
  for (let i = 0; i < (low ? 8 : 16); i += 1) {
    const s = road.at((i + 0.5) / (low ? 8 : 16));
    // The side away from the camera comes first, so that no post stands in front of the lettering.
    for (const side of Math.cos(s.heading) > 0 ? [-1, 1] : [1, -1]) {
      const [x, z] = [s.x + Math.sin(s.heading) * 1.72 * side, s.z + Math.cos(s.heading) * 1.72 * side];
      if (!plots.every((plot) => Math.hypot(plot.x - x, plot.z - z) > plot.r + 0.2) || road.clearance(x, z) < 1.6 || room.covers(x, z, 2.3, 0.1)) continue;
      const hue = pick(['#ff5fae', '#5fe8ff', '#ffd45f'], i);
      lamp(p, [x, 0, z], 2.2, '#3f3aa0', [hue, 1]);
      room.block(x, z, 0.3);
      lampSpots.push([x, 2.3, z]);
      d.shine.add([x, 2.35, z + 0.1], [2.6, 2.6], hue, 0.55, [-0.8, 0, 0]);
      d.shine.add([x, 0.06, z + 2.4], [1.8, 6], hue, 1.3, undefined, 1);
      break;
    }
  }
  // Lights hang only where they do not cross a tile in the picture. Seen from above, a wire covers the ground behind it.
  const crosses = (a: V3, b: V3) => [0, 0.25, 0.5, 0.75, 1].some((k) => [0.9, 1.6, 2.3].some((back) => road.clearance(a[0] + (b[0] - a[0]) * k, a[2] + (b[2] - a[2]) * k - back) < 1.3));
  lampSpots.forEach((spot, i) => { const next = lampSpots[(i + 1) % lampSpots.length]; if (!low && Math.hypot(next[0] - spot[0], next[2] - spot[2]) < 9 && !crosses(spot, next)) p.garland(spot, next, 0.5, [['#ffd45f', 1], ['#ff5fae', 1], ['#5fe8ff', 1]], 'bulbs', 0.6); });

  // The bus did not make it.
  const pad = wet.claim(open ? 1 : heart.x + 0.3, open ? heart.z + 5 : heart.z + heart.r - 1.8, 2.8, 5) ?? wet.claim(open ? 2 : -17, open ? 5 : -10.5, 2.6, 12) ?? { x: -26, z: -3, r: 3 };
  const hero = heroBus(d, pad, 0.18, BUS_PAINTS[3], { lights: true, y: -0.42, float: true, scale: 1.05 });
  d.shine.add([pad.x, -0.12, pad.z + 0.4], [9, 5.4], '#ff5fae', 0.6, undefined, 0.6);
  wet.block(pad.x, pad.z, 3);
  room.block(pad.x, pad.z, 3);

  // Islands: a chai stall, a paan stall, and people under umbrellas.
  islands.forEach((isle, i) => {
    if (i === 0) room.place(isle.x, isle.z - 0.5, 1.2, (at) => { booth(p, at, 0, [RANI, '#5a4fd0', MARIGOLD], 'chai', true); d.shine.add([at[0], 0.02, at[2] + 1.6], [5, 3.6], '#ffc65f', 0.55); }, 2);
    else if (i === 1 && open) room.place(isle.x, isle.z - 0.3, 1.1, (at) => booth(p, at, 0.2, [PARROT, '#8a4fd0', RANI], 'paan', true), 2);
    else room.place(isle.x, isle.z, 0.8, (at) => palm(p, at, 3, 0.5, i), 1.5);
  });
  const shelter = (at: V3, i: number) => {
    anyone(p, at, (d.random() - 0.5) * 1.6, i, i % 3 ? 'stand' : 'wave');
    const [first, second] = pick([[RANI, MARIGOLD], [TURQUOISE, CREAM], [VERMILION, CREAM], [MARIGOLD, COBALT], [PARROT, CREAM]] as [string, string][], i);
    p.move({ axis: [0.5, 0, 1], by: 0.07, speed: 1.6, phase: i }, [at[0] + 0.25, 0.8, at[2]], () => {
      p.rod([at[0] + 0.25, 0.7, at[2]], [at[0] + 0.12, 1.75, at[2]], 0.025, CREAM, 3);
      p.stripes(0, 0.82, 0.36, [[first, 0.25], [second, 0.25]], [at[0] + 0.1, 1.72, at[2]], undefined, 8, true);
    });
  };
  for (let i = 0; i < (low ? 8 : 22); i += 1) {
    const isle = islands[i % (islands.length + 2)];
    const [x, z] = isle ? [isle.x + Math.cos(i * 2.2) * isle.r * 0.7, isle.z + Math.sin(i * 2.2) * isle.r * 0.7] : [(d.random() - 0.5) * 50, -14.8];
    room.place(x, z, 0.55, (at) => shelter(at, i), 6, 1.7, 0.5);
  }

  // Planks from each island to the closest dry edge.
  islands.forEach((isle, i) => {
    for (const turn of [0, Math.PI]) {
      let best: [number, number, number] = [0, 0, 99];
      for (let k = 0; k < 40; k += 1) {
        const a = turn + (k / 40) * Math.PI - Math.PI / 2;
        let far = isle.r;
        while (far < 12 && shore(isle.x + Math.cos(a) * far, isle.z + Math.sin(a) * far) > -0.1 - (far === isle.r ? 1 : 0)) far += 0.25;
        if (far < best[2] && far > isle.r + 0.8 && Math.hypot(isle.x + Math.cos(a) * far * 0.8 - pad.x, isle.z + Math.sin(a) * far * 0.8 - pad.z) > 3) best = [Math.cos(a), Math.sin(a), far];
      }
      if (best[2] > 11) continue;
      const boards = Math.ceil((best[2] - isle.r + 1.1) / 0.42);
      for (let k = 0; k < boards; k += 1) {
        const far = isle.r - 0.5 + k * 0.42;
        const [x, z] = [isle.x + best[0] * far, isle.z + best[1] * far];
        p.move({ speed: 1.8, phase: k * 0.7 + i, hop: -0.03 }, [0, 0, 0], () => p.box([0.34, 0.1, 1.05], k % 2 ? '#ffb25f' : '#e88a3f', [x, 0.03, z], [0, Math.atan2(-best[1], best[0]) + Math.sin(k * 5) * 0.08, 0]));
        wet.block(x, z, 0.5);
      }
    }
  });

  // Whatever floats.
  const drift = (x: number, z: number, r: number, draw: () => void, phase: number, turn = 0) => wet.place(x, z, r, (at) => p.at([at[0], -0.24, at[2]], turn, 1, () => p.move({ axis: [0.8, 0, 1], by: 0.12, speed: 1.4, phase, hop: -0.06 }, [0, 0, 0], draw)), 9);
  const middle = islands[0];
  drift(middle.x + 4.6, middle.z + 1.4, 1.2, () => {
    // A paddling pool, a man with sunglasses, no worries.
    p.hoop(0.95, 0.24, [TURQUOISE, 0.3], [0, 0.18, 0], [Math.PI / 2, 0, 0], Math.PI * 2, 14);
    p.hoop(0.95, 0.2, [RANI, 0.3], [0, 0.46, 0], [Math.PI / 2, 0, 0], Math.PI * 2, 14);
    p.disc(0.95, ['#8fe9ff', 0.4], [0, 0.34, 0], [-Math.PI / 2, 0, 0], 12);
    person(p, [0, 0.25, 0], 0.3, { shirt: MARIGOLD, pose: 'sit', beat: 1 });
    p.box([0.36, 0.09, 0.08], INK, [0.06, 1.12, 0.2], [0, 0.3, 0]);
  }, 0);
  drift(middle.x - 4.8, middle.z + 2.6, 1, () => {
    // The fridge sails with a goat as its captain.
    p.box([1.9, 0.62, 0.9], ['#ffffff', 0.18], [0, 0.22, 0]);
    p.box([0.05, 0.64, 0.92], STEEL, [0.4, 0.22, 0]);
    p.box([0.4, 0.06, 0.06], INK, [0.1, 0.56, 0.36]);
    for (let i = 0; i < 3; i += 1) p.box([0.18, 0.05, 0.16], pick([VERMILION, MARIGOLD, PARROT], i), [-0.65 + i * 0.3, 0.55, -0.2 + (i % 2) * 0.3]);
    goat(p, [-0.1, 0.52, 0], 0.4, '#ffffff', RANI, 1.05);
  }, 1.4, 0.4);
  ([[-6, 5, VERMILION], [7, -5, MARIGOLD], [-22, 0, TURQUOISE], [22.5, -2, RANI], [15, 13, PARROT], [-14, 13.5, MARIGOLD]] as const).slice(0, low ? 3 : 6).forEach(([x, z, tint], i) => drift(x, z, 0.7, () => p.at([0, 0, 0], 0, 1.2, () => {
    p.box([0.62, 0.08, 0.6], [tint, 0.2], [0, 0.32, 0]);
    p.box([0.08, 0.66, 0.6], [tint, 0.2], [-0.3, 0.66, 0], [0, 0, 0.14]);
    for (const [dx, dz] of [[0.25, 0.25], [0.25, -0.25], [-0.25, 0.25], [-0.25, -0.25]]) p.rod([dx, 0.3, dz], [dx * 1.2, -0.12, dz * 1.2], 0.045, [tint, 0.2], 4);
  }), i, i * 1.3));
  ([[4, 6], [-3, -5], [18, 12], [-19, -12.5], [-9, 13.6], [9.5, 13.4], [-24, 4]] as const).slice(0, low ? 3 : 7).forEach(([x, z], i) => drift(x, z, 0.55, () => {
    if (i % 2) {
      p.ball([0.44, 0.28, 0.32], ['#ffd23f', 0.3], [0, 0.18, 0]);
      p.ball(0.23, ['#ffd23f', 0.3], [0.32, 0.54, 0]);
      p.box([0.2, 0.06, 0.16], '#ff7a1f', [0.58, 0.5, 0]);
      for (const side of [0.13, -0.13]) p.bead(0.045, INK, [0.46, 0.6, side]);
    } else {
      // A paper boat.
      const [bow, stern, left, right, peak]: V3[] = [[0.8, 0.42, 0], [-0.8, 0.42, 0], [0, 0.34, 0.34], [0, 0.34, -0.34], [0, 0.86, 0]];
      const keel: V3 = [0, -0.02, 0];
      for (const [a, b, c] of [[keel, bow, left], [keel, left, stern], [keel, right, bow], [keel, stern, right], [left, bow, peak], [stern, left, peak], [bow, right, peak], [right, stern, peak]]) { p.face(a, b, c, ['#ffffff', 0.35]); p.face(a, c, b, ['#dff2ff', 0.25]); }
    }
  }, i * 1.1, i * 1.7));
  const [bx, bz] = [islands[islands.length - 1].x - 1, 1.5];
  wet.place(bx, bz, 2, (at) => boat(p, [at[0], -0.15, at[2]], 1.4, [COBALT, RANI, MARIGOLD], 0.8, true), 7);
  wet.place(-26, -6, 1.8, (at) => boat(p, [at[0], -0.15, at[2]], 1.2, [VERMILION, TURQUOISE, MARIGOLD], 0.8, true), 6);
  if (!low) room.place(8, -14.9, 1.1, ([x, , z]) => { p.at([x, 0, z], 0.1, 0.9, () => { p.box([2.2, 0.14, 1], DARKWOOD, [0, 0.4, 0]); }); sleeper(p, [x, -0.1, z], 0.1, MARIGOLD); }, 6);
  for (let i = 0; i < 4; i += 1) cloud(p, [-26 + i * 17, 6.4, -21.6], 2, ['#c987e8', 0.4]);
  rain(d, low ? 260 : 620);

  return d.done(
    {
      sky: '#2a2a86', fog: { color: '#7a4bc0', near: 80, far: 210 },
      sun: { color: '#ffb0dc', power: 1.5, at: [-12, 14, 6] }, ambient: { sky: '#b9b4ff', ground: '#ff7ac0', power: 1.9 },
      road: { surface: '#3d3a86', edge: '#ff5fae', line: '#8fe9ff' },
    },
    { sea: water, bus: hero },
  );
};

/** Keyed by board id. */
export const karachi: Record<string, MakeScenery> = {
  'karachi-sahil': sahil,
  'karachi-adda': adda,
  'karachi-barish': barish,
};
