import * as THREE from 'three';
import { type Road } from '../../content/road';
import type { MakeScenery } from '../contract';
import { bench, clothOf, cloud, duck, filePile, flock, flower, folk, monkey, pole, skinOf, tree, type Tick } from './islamabad-cast';
import { calm, chance, clock, COBALT, CREAM, DARKWOOD, INK, Kit, MARIGOLD, mix, PARROT, RANI, signs, smooth, STEEL, TAU, TEAL, VERMILION, WHITE, WOOD, type SignSpec, type V3 } from './islamabad-kit';
import { Plan, terrain, water, type Ground } from './islamabad-land';

const LILAC: [string, string][] = [['#d3a6ff', '#8f4fe0'], ['#c08bff', '#7a3fd4']];
const HEDGE: [string, string] = ['#5fd06a', '#1f9048'];
const [LOT_WIDE, LOT_DEEP] = [4.2, 3.9];

/** A spring day where every house, tree and flower stands in line. Except one pink house. */
export const sector: MakeScenery = (road, { low }) => {
  const plan = new Plan(road);
  const kit = new Kit(low);
  const ticks: Tick[] = [];
  const random = chance(12);
  const boards: SignSpec[] = [];
  const roomy = plan.edge(0, 0) > 4.5;

  /* The showpieces choose first. */
  const files = filePile(low, roomy ? (low ? 10 : 14) : undefined);
  const bandar = monkey(low);
  const hub = plan.find(roomy ? 3.2 : 2.25, roomy ? (x, z) => -Math.hypot(x, z) : (x, z) => -Math.hypot(x + 10.4, z + 1.2));
  // Both things players can tap stay inside the frame, next to the road.
  const fileSpot = plan.find(roomy ? 1.75 : 1.9, roomy ? (x, z) => -Math.hypot(x + 5.2, z) : (x, z) => -Math.hypot(x - 3, z + 9.6)) ?? plan.find(1.6, (x, z) => -Math.hypot(x + 20, z))!;
  const monkeySpot = plan.find(roomy ? 1.6 : 1.4, roomy ? (x, z) => -Math.hypot(x - 5.2, z) : (x, z) => -Math.hypot(x + 11, z - 2.8)) ?? plan.find(1.4, (x, z) => -Math.hypot(x - 20, z))!;
  const office = roomy ? plan.find(2.6, (x, z) => -Math.hypot(x + 10.6, (z + 0.2) * 2)) : plan.find(2.7, (x, z) => -Math.hypot(x - 1, (z - 12) * 0.7));
  const pond = plan.find(roomy ? 2.7 : 2.2, roomy ? (x, z) => -Math.hypot(x - 10.4, z) : (x, z) => -Math.hypot(x - 13, z - 1));
  files.root.position.set(fileSpot.x, 0, fileSpot.z);
  bandar.root.position.set(monkeySpot.x, 0, monkeySpot.z);
  bandar.root.scale.setScalar(1.1);

  const tidyTree = (x: number, z: number, high = 2.5) => {
    const plain = low || z < -8.5 || z > 8.5 || Math.abs(x) > 17;
    tree(kit, [x, 0, z], high, LILAC[0], undefined, 4, plain);
    kit.disc(high * 0.36, '#cdb0ff', [x, 0.035, z], plain ? 6 : 9);
  };
  const hedge = (from: Ground, to: Ground, high = 0.42) => {
    const [dx, dz] = [to.x - from.x, to.z - from.z];
    kit.box([Math.hypot(dx, dz), high, 0.3], HEDGE, [(from.x + to.x) / 2, high / 2, (from.z + to.z) / 2], [0, -Math.atan2(dz, dx), 0]);
  };

  if (hub) roundabout(kit, hub, roomy ? 3 : 2.2, low, ticks);

  if (office) {
    const { x, z } = office;
    kit.at([x, 0, z - 1.1], 0, () => {
      kit.box([5, 0.12, 2.4], CREAM, [0, 0.06, 0]);
      kit.box([4.4, 1.5, 1.4], [WHITE, '#dff0ff'], [0, 0.85, -0.1]);
      kit.box([4.7, 0.16, 1.7], TEAL, [0, 1.66, -0.1]);
      for (let i = 0; i < 7; i += 1) kit.box([0.14, 1.5, 0.14], i % 2 ? TEAL : WHITE, [-2.1 + i * 0.7, 0.85, 0.68]);
      for (let i = 0; i < 4; i += 1) if (i !== 2) kit.box([0.44, 0.5, 0.05], '#7ec8ff', [-1.75 + i * 0.7, 1, 0.62]);
      // The only window, with its shutter down.
      kit.box([0.95, 0.62, 0.08], VERMILION, [1.05, 0.95, 0.66]);
      for (let i = 0; i < 4; i += 1) kit.box([0.95, 0.03, 0.1], CREAM, [1.05, 0.72 + i * 0.15, 0.67]);
      kit.box([1.1, 0.08, 0.4], WOOD, [1.05, 0.6, 0.82]);
      pole(kit, [-1.9, 1.7, -0.3], 1.5, CREAM);
      kit.flag(0.95, 0.55, PARROT, [-1.87, 2.9, -0.3]);
    });
    boards.push({ text: 'LUNCH BREAK', size: [2.5, 0.62], at: [x + 0.7, 2.16, z - 0.5], turn: [-0.45, 0, 0], board: COBALT, ink: WHITE });
    boards.push({ text: 'LINE SEEDHI RAKHEIN', size: [2.3, 0.36], at: [x - 1.5, 0.45, z + 1.72], turn: [-0.6, 0, 0], board: VERMILION, ink: WHITE });
    // Nobody has moved since morning.
    const count = low ? 5 : 9;
    const line = Array.from({ length: count }, (_, i): Ground => {
      const row = Math.floor(i / 5);
      const step = row ? 4 - (i % 5) : i % 5;
      return { x: x + 1.05 - step * 0.74, z: z + 0.45 + row * 0.8 };
    });
    line.forEach((spot, i) => {
      const turned = i === 0 ? Math.PI : i === 5 ? Math.PI : i < 5 ? Math.PI / 2 : -Math.PI / 2;
      const who = folk(kit, [spot.x, 0, spot.z], turned, 1.12, { kameez: clothOf(i * 3 + 1), shalwar: i % 2 ? CREAM : clothOf(i * 3 + 1), skin: skinOf(i), hat: i % 4 === 1 ? 'dupatta' : i % 4 === 3 ? 'topi' : undefined, hatColor: i % 4 === 3 ? WHITE : clothOf(i + 5), tache: i % 4 === 0, wide: 1 + (i % 3) * 0.1 }, () => {
        kit.box([0.3, 0.38, 0.08], i % 2 ? MARIGOLD : '#d9524a', [-0.1, 0.02, 0.08]);
        kit.box([0.26, 0.4, 0.05], WHITE, [-0.1, 0.03, 0.08]);
      });
      who.right.rotation.x = -1.1;
      ticks.push((t) => {
        const beat = t * 0.9 - i * 0.35;
        who.body.rotation.z = Math.sin(beat) * 0.05;
        who.head.rotation.y = Math.sin(beat * 0.7) * 0.55;
        // Every few seconds one sigh runs down the queue.
        const sigh = Math.max(0, Math.sin(t * 0.8 - i * 0.45) - 0.75) * 4;
        who.body.position.y = sigh * 0.12;
        who.head.rotation.x = 0.12 + sigh * 0.25;
      });
    });
  }

  const still: { x: number; z: number }[] = [];
  if (pond) {
    still.push(pond);
    const r = roomy ? 2.3 : 1.85;
    kit.ring(r + 0.12, 0.14, WHITE, [pond.x, 0.07, pond.z], [Math.PI / 2, 0, 0], low ? 16 : 30);
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * TAU;
      if (i % 2) flower(kit, [pond.x + Math.cos(a) * (r + 0.42), 0, pond.z + Math.sin(a) * (r + 0.42)], RANI, 1.3);
    }
    for (const [dx, dz, turn] of [[-0.75, -0.6, 0], [0.9, 0.55, 2]]) {
      kit.disc(0.26, '#4fc46a', [pond.x + dx, 0.075, pond.z + dz], 8);
      kit.disc(0.2, '#7ae08a', [pond.x + dx + 0.42, 0.075, pond.z + dz + 0.2], 8);
      kit.at([pond.x + dx, 0.12, pond.z + dz], turn, () => flower(kit, [0, -0.12, 0], '#ff9fd0', 1.3));
    }
    const ducks = Array.from({ length: low ? 4 : 6 }, (_, i) => kit.joint([0, 0, 0], () => duck(kit, i ? 0.62 : 1.05, i ? '#ffe04a' : WHITE)));
    ticks.push((t) => ducks.forEach((item, i) => {
      const a = t * 0.35 - (i ? 0.24 + i * 0.3 : 0);
      item.position.set(pond.x + Math.cos(a) * r * 0.62, 0.06 + Math.sin(t * 3 + i) * 0.02, pond.z + Math.sin(a) * r * 0.62);
      item.rotation.set(0, -a, Math.sin(t * 6 + i) * 0.08);
    }));
  }

  /* Every lot is the same, on one grid that ignores the road's mood. */
  const lots: Ground[] = [];
  const reach = low ? 21 : 29;
  const rows: number[] = [];
  for (let z = -24; z <= 14.5; z += 0.45) rows.push(z);
  for (const near of [true, false]) {
    for (const z of rows) {
      for (let x = -reach; x <= reach; x += 0.35) {
        const middle = Math.abs(x) < 17 && Math.abs(z) < 8.5;
        if (middle !== near || (!near && Math.abs(((z + 100) % 5.4) - 2.7) > 0.3)) continue;
        if (!plan.fits(x, z, LOT_WIDE, LOT_DEEP)) continue;
        lots.push({ x, z });
        plan.take(x, z, 2.05);
        for (const side of [-1, 1]) for (const end of [-1, 1]) plan.take(x + side * 1.45, z + end * 1.3, 0.68);
      }
    }
  }
  const shown = low ? lots.slice(0, 11) : lots;
  const front = Math.max(...shown.map(({ x, z }) => (Math.abs(x) < 20 ? z : -99)));
  const odd = shown.findIndex(({ x, z }) => z === front && Math.abs(x) < 20);
  shown.forEach((lot, i) => {
    const far = Math.abs(lot.x) > 22 || lot.z < -14;
    house(kit, lot, i === odd, far || low, tidyTree, ticks);
  });
  const pink = shown[odd];
  if (pink) {
    const inspector = folk(kit, [pink.x + 1.35, 0, pink.z + 1.45], -2.2, 1, { kameez: '#29407a', shalwar: '#29407a', hat: 'cap', hatColor: '#29407a', tache: true, wide: 1.2 }, () => kit.box([0.3, 0.02, 0.4], WHITE, [-0.08, 0, 0.1], [0.4, 0, 0]));
    inspector.right.rotation.x = -1.2;
    ticks.push((t) => {
      inspector.head.rotation.set(Math.sin(t * 0.7) > 0 ? 0.35 : -0.25, 0, Math.sin(t * 2) * 0.08);
      inspector.left.rotation.x = Math.sin(t * 0.7) > 0 ? -0.2 : -2.2;
    });
  }

  // The long hedge, its owner on his knees with a tape, and a neighbour with a spirit level.
  const strip = plan.lane(4.4, 0.75, (a, b) => -Math.abs(a.z - b.z) * 9 - Math.abs((a.z + b.z) / 2 - 11.8) - Math.abs((a.x + b.x) / 2 + 12) * 0.25);
  if (strip) {
    const [a, b] = strip[0].x < strip[1].x ? strip : [strip[1], strip[0]];
    const z = (a.z + b.z) / 2;
    hedge({ x: a.x, z: z - 0.25 }, { x: b.x, z: z - 0.25 }, 0.85);
    kit.box([0.3, 0.16, 0.32], HEDGE, [mix(a.x, b.x, 0.72), 0.92, z - 0.25]);
    const long = b.x - a.x;
    kit.box([long * 0.55, 0.05, 0.02], '#ffe04a', [a.x + long * 0.42, 0.95, z - 0.02], undefined, { glow: 0.3 });
    for (let i = 0; i < 9; i += 1) kit.box([0.03, 0.05, 0.03], INK, [a.x + long * (0.17 + i * 0.062), 0.95, z - 0.015]);
    const man = folk(kit, [a.x + long * 0.17, 0, z + 0.32], 2.2, 1.05, { kameez: '#9fd8ff', shalwar: CREAM, vest: MARIGOLD, hat: 'sun', hatColor: CREAM, tache: true });
    const helper = folk(kit, [a.x + long * 0.74, 0, z + 0.42], Math.PI, 1, { kameez: RANI, shalwar: CREAM, hat: 'topi' }, () => {
      kit.rod([0, 0, 0], [-0.1, 0.24, 0.26], 0.03, STEEL);
      kit.rod([0, 0, 0], [0.1, 0.24, 0.26], 0.03, STEEL);
    });
    man.right.rotation.x = -1.5;
    man.left.rotation.x = -1.3;
    ticks.push((t) => {
      man.body.rotation.x = 0.2 + Math.sin(t * 1.1) * 0.08;
      man.head.rotation.z = Math.sin(t * 0.9) * 0.3;
      helper.right.rotation.x = -1.4 + Math.sin(t * 5) * 0.12 * (Math.sin(t * 0.8) > 0 ? 1 : 0);
      helper.head.rotation.y = Math.sin(t * 0.8) > 0 ? 0 : 0.8;
    });
    boards.push({ text: 'GHAAS PE MAT CHALEIN', size: [2.5, 0.36], at: [b.x - 0.6, 0.42, z + 0.75], turn: [-0.6, 0, 0], board: PARROT, ink: WHITE });
  }

  const lawnText = [13.3, 13, 13.7, 14.4].flatMap((z) => [9, 0, -9, 5, -5].map((x) => ({ x, z }))).find(({ x, z }) => plan.fits(x, z, 7.4, 1.5));
  if (lawnText) {
    for (let x = -3; x <= 3; x += 1.5) plan.take(lawnText.x + x, lawnText.z, 0.95);
    boards.push({ text: 'F-7 YA G-7 ?', size: [7, 1.35], at: [lawnText.x, 0.06, lawnText.z], turn: [-Math.PI / 2, 0, 0], board: '#4db848', ink: '#fff7a8', shade: '#1f7a3a', trim: WHITE });
    for (const side of [-1, 1]) for (const end of [-1, 0, 1]) kit.ball(0.24, HEDGE, [lawnText.x + side * 3.75, 0.2, lawnText.z + end * 0.55], 1, 0);
  }

  // Neat paving beside the road and under every building.
  const count = low ? 90 : 150;
  for (const side of [-1, 1]) kit.add(ribbon(road, count, side * (road.half + 0.1), side * (road.half + 0.62)), '#ffe3b3');
  road.plots.forEach((plot, i) => i % 6 && kit.box([2.3, 0.07, 2.3], ['#fff1d6', '#ffe3b3'], [plot.x, plot.y - 0.03, plot.z], [0, plot.heading, 0]));

  // Trees stand in ruled lines wherever a gap is left.
  for (let z = -22.5; z <= 13.5; z += 1.5) for (let x = -30; x <= 30; x += 1.5) {
    if (low && (Math.abs(x) > 21 || z < -13 || (x + z) % 3)) continue;
    if (plan.room(x, z) < 0.62) continue;
    plan.take(x, z, 0.7);
    if (z > 12) flowerBed(kit, x, z, low);
    else if (Math.abs(x % 3) < 0.1 || z < -12) tidyTree(x, z, z > 8 ? 1.7 : z < -9 ? 2.7 : 2.1);
    else kit.ball(0.38, HEDGE, [x, 0.34, z], 1, !roomy && Math.abs(z) < 7 && Math.abs(x) < 9 ? 1 : 0);
  }
  // Street lamps keep watch along the road.
  plan.scatter(low ? 4 : 14, 0.16, 8, (x, z) => {
    if (plan.edge(x, z) > 0.55 || Math.abs(x) > 22) return false;
    pole(kit, [x, 0, z], 1.7, TEAL);
    kit.ball(0.15, '#fff3b0', [x, 1.8, z], 1, 0, undefined, { glow: 0.7 });
  }, 0.8);
  if (roomy) for (const side of [-1, 1]) for (const end of [-1, 1]) if (plan.room(side * 5.4, end * 2.4) > 0) bench(kit, [side * 5.4, 0, end * 2.4], end > 0 ? Math.PI : 0, side > 0 ? RANI : COBALT);

  // Petals drift down from the trees.
  const petals = Array.from({ length: low ? 8 : 26 }, (_, i) => ({ x: mix(-24, 24, random()), z: mix(-12, 13, random()), at: random(), bone: kit.joint([0, 0, 0], () => kit.box([0.16, 0.02, 0.11], i % 3 ? '#c99bff' : '#ffb3e6', [0, 0, 0], undefined, { glow: 0.25 })) }));
  ticks.push((t) => petals.forEach(({ x, z, at, bone }, i) => {
    const fall = (t * 0.09 + at) % 1;
    bone.position.set(x + Math.sin(t * 0.8 + i) * 0.7 + fall * 2, 3.4 * (1 - fall) + 0.05, z);
    bone.rotation.set(t * 1.7 + i, i, t * 1.3);
    bone.scale.setScalar(Math.min(1, fall * 8, (1 - fall) * 8));
  }));
  if (!low) {
    ticks.push(flock(kit, 5, [0, 7.4, -6], 9, WHITE));
    const clouds = ([[-27, 5.5, -13, 1.5], [27, 5.5, -13, 1.6]] as [number, number, number, number][]).map(([x, y, z, size]) => ({ x, bone: cloud(kit, [x, y, z], size, [WHITE, '#d9ecff']) }));
    ticks.push((t) => clouds.forEach(({ x, bone }, i) => (bone.position.x = x + Math.sin(t * 0.08 + i * 2) * 1.5)));
  }

  const tint = new THREE.Color();
  const [lawn, stripe, mint] = ['#a6e84c', '#8bd940', '#7fe08a'].map((color) => new THREE.Color(color));
  const band = low ? 3.25 : 1.625;
  const land = terrain(kit, (x, z) => (still.some((spot) => Math.hypot(spot.x - x, spot.z - z) < (roomy ? 2.2 : 1.7)) ? -0.4 : -0.05), (x, _y, z, _steep, grain) => {
    tint.copy(Math.floor((x + 26) / band + 80) % 2 ? lawn : stripe);
    return tint.lerp(mint, smooth(20, 42, Math.hypot(x * 0.7, z))).multiplyScalar(0.985 + grain * 0.03);
  }, band, 0);
  const root = kit.build();
  root.add(land, bandar.root, files.root);
  if (boards.length) root.add(signs(kit, boards, 0.2));
  if (pond) root.add(water(kit, new THREE.CircleGeometry(roomy ? 2.35 : 1.9, low ? 16 : 32).rotateX(-Math.PI / 2).translate(pond.x, 0.05, pond.z), { deep: '#29b6e8', light: '#7be3ff', foam: '#ffffff' }));

  const quiet = calm();
  let first = true;
  return {
    root,
    look: {
      sky: '#b9e8ff', fog: { color: '#cdf0f7', near: 80, far: 220 },
      sun: { color: '#fff3d0', power: 2.6, at: [-12, 24, 15] }, ambient: { sky: '#eef7ff', ground: '#b6d68a', power: 1.55 },
      road: { surface: '#5d6480', edge: '#ffffff', line: '#ffffff' },
    },
    touch: { monkey: bandar.root, file: files.root },
    update(t, dt) {
      if (quiet && !first) return;
      first = false;
      clock.value = t;
      for (const tick of ticks) tick(t, dt);
      bandar.update(t, dt);
      files.update(t, dt);
    },
    dispose() {
      bandar.dispose();
      files.dispose();
      kit.dispose();
    },
  };
};

/** A flat strip along the road between two distances from its middle. */
function ribbon(road: Road, count: number, from: number, to: number): THREE.BufferGeometry {
  const at: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= count; i += 1) {
    const spot = road.at(i / count);
    for (const off of [Math.min(from, to), Math.max(from, to)]) at.push(spot.x + Math.sin(spot.heading) * off, spot.y + 0.012, spot.z + Math.cos(spot.heading) * off);
    if (i) index.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i - 1, 2 * i + 1, 2 * i);
  }
  const shape = new THREE.BufferGeometry();
  shape.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  shape.setIndex(index);
  shape.computeVertexNormals();
  return shape;
}

function flowerBed(kit: Kit, x: number, z: number, low: boolean): void {
  kit.box([1.2, 0.1, 1], '#b5794a', [x, 0.05, z]);
  const color = [RANI, MARIGOLD, WHITE, VERMILION][Math.abs(Math.round(x / 1.5)) % 4];
  for (let i = 0; i < 3; i += 1) for (let j = 0; j < (low ? 1 : 2); j += 1) flower(kit, [x - 0.38 + i * 0.38, 0.06, z - 0.2 + j * 0.42], color, 1.25);
}

/** The same white house every time: red roof, two round bushes, a path, one tree. */
function house(kit: Kit, { x, z }: Ground, odd: boolean, plain: boolean, plant: (x: number, z: number, high?: number) => void, ticks: Tick[]): void {
  kit.at([x, 0, z], 0, () => {
    const [wall, roof, door] = odd ? [['#ff9ccf', RANI] as [string, string], TEAL, '#ffe04a'] : [[WHITE, '#e6f1ff'] as [string, string], '#ff6a4a', PARROT];
    // Mown lawn in stripes, with a white kerb.
    kit.box([3.9, 0.06, 3.6], WHITE, [0, 0.03, 0]);
    for (let i = 0; i < (plain ? 2 : 6); i += 1) kit.box([3.7 / (plain ? 2 : 6), 0.03, 3.4], i % 2 ? '#7fd63f' : '#62c43c', [(i + 0.5) * (3.7 / (plain ? 2 : 6)) - 1.85, 0.065, 0]);
    if (!plain) kit.box([0.5, 0.04, 1.6], '#ffe9c2', [-0.35, 0.08, 0.95]);
    kit.box([2, 1.05, 1.5], wall, [-0.35, 0.58, -0.6]);
    kit.at([-0.35, 1.1, -0.6], [0, Math.PI / 2, 0], () => kit.cut([[-0.98, 0], [0.98, 0], [0, 0.78]], 2.3, roof));
    kit.box([0.34, 0.62, 0.06], door, [-0.35, 0.4, 0.17]);
    for (const side of [-1, 1]) kit.box([0.36, 0.34, 0.05], '#6ec6ff', [-0.35 + side * 0.62, 0.68, 0.17]);
    if (plain) return;
    kit.box([0.26, 0.5, 0.26], wall[0], [0.25, 1.72, -0.85]);
    for (const side of [-1, 1]) kit.ball(0.2, HEDGE, [-0.35 + side * 0.62, 0.26, 0.42], 1, 1);
    for (const side of [-1, 1]) kit.box([0.14, 0.3, 3.4], HEDGE, [side * 1.8, 0.2, 0]);
    for (const [from, to] of [[-1.8, -0.7], [0, 1.8]]) kit.box([to - from, 0.3, 0.14], HEDGE, [(from + to) / 2, 0.2, 1.66]);
    // One identical small car.
    kit.box([0.6, 0.24, 1.05], odd ? '#ffe04a' : TEAL, [1.2, 0.28, 0.75]);
    kit.box([0.5, 0.22, 0.55], '#bfe6ff', [1.2, 0.5, 0.7]);
    for (const side of [-0.3, 0.3]) for (const end of [0.42, 1.08]) kit.tube(0.11, 0.11, 0.08, INK, [1.2 + side, 0.18, end], [0, 0, Math.PI / 2], 7);
    for (let i = 0; i < 3; i += 1) flower(kit, [-1.5 + i * 0.3, 0.07, 1.35], odd ? MARIGOLD : RANI, 1);
    if (odd) {
      // Two plastic flamingos, which is surely against the rules.
      for (const [fx, fz] of [[-1.35, 0.6], [0.35, 1.2]]) {
        const bob = kit.joint([fx, 0.1, fz], () => {
          kit.tube(0.02, 0.02, 0.5, RANI, [0, 0.25, 0], undefined, 4);
          kit.ball(0.17, '#ff6fb5', [0, 0.6, 0], [0.8, 0.8, 1.3]);
          kit.tube(0.035, 0.045, 0.42, '#ff6fb5', [0, 0.85, 0.2], [0.35, 0, 0], 5);
          kit.ball(0.08, '#ff6fb5', [0, 1.05, 0.3]);
          kit.cone(0.04, 0.14, INK, [0, 1, 0.41], [2.2, 0, 0], 4);
        });
        ticks.push((t) => (bob.rotation.x = Math.sin(t * 2 + fx) * 0.12));
      }
    }
  });
  plant(x + 1.25, z - 1.05, plain ? 1.9 : 2.2);
}

/** Striped kerb, flower clock and fountain, with one car that cannot find its exit. */
function roundabout(kit: Kit, { x, z }: Ground, r: number, low: boolean, ticks: Tick[]): void {
  kit.at([x, 0, z], 0, () => {
    kit.disc(r, '#5d6480', [0, 0.04, 0], low ? 18 : 36);
    kit.ring(r, 0.09, WHITE, [0, 0.05, 0], [Math.PI / 2, 0, 0], low ? 18 : 36);
    const inner = r - 0.95;
    const blocks = Math.round(inner * 9);
    for (let i = 0; i < blocks; i += 1) {
      const a = (i / blocks) * TAU;
      kit.box([(inner * TAU) / blocks, 0.2, 0.16], i % 2 ? '#ffe04a' : INK, [Math.cos(a) * inner, 0.1, Math.sin(a) * inner], [0, -a + Math.PI / 2, 0]);
    }
    kit.disc(inner, '#6fd040', [0, 0.17, 0], 24);
    const petals = low ? 8 : 16;
    for (let i = 0; i < petals; i += 1) {
      const a = (i / petals) * TAU;
      flower(kit, [Math.cos(a) * inner * 0.8, 0.16, Math.sin(a) * inner * 0.8], [RANI, WHITE, MARIGOLD, VERMILION][i % 4], 1.5);
    }
    if (inner > 2) for (let i = 0; i < 8; i += 1) {
      const a = ((i + 0.5) / 8) * TAU;
      kit.cone(0.26, 0.9, HEDGE, [Math.cos(a) * inner * 0.58, 0.6, Math.sin(a) * inner * 0.58], undefined, 8);
    }
    kit.lathe([[0.95, 0.17], [1, 0.45], [0.85, 0.45], [0.82, 0.32], [0, 0.32]], WHITE, [0, 0, 0], 16, undefined, inner > 2 ? 1.1 : 0.75);
    const size = inner > 2 ? 1.1 : 0.75;
    kit.disc(0.83 * size, '#4fd0ff', [0, 0.4 * size, 0], 16);
    kit.lathe([[0.12, 0.3], [0.1, 1], [0.5, 1.15], [0.52, 1.25], [0, 1.2], [0.07, 1.65], [0, 1.7]], WHITE, [0, 0, 0], 10, undefined, size);
    const drops = Array.from({ length: low ? 6 : 14 }, () => kit.joint([0, 0, 0], () => kit.ball(0.085, '#d6f6ff', [0, 0, 0], 1, 0, undefined, { glow: 0.4 })));
    ticks.push((t) => drops.forEach((drop, i) => {
      const age = (t * 0.8 + i * 0.37) % 1;
      const a = i * 2.4;
      drop.position.set(Math.cos(a) * age * 0.85 * size, (1.7 + age * 1.6 - age * age * 3) * size, Math.sin(a) * age * 0.85 * size);
      drop.scale.setScalar(0.6 + age);
    }));
    const lost = kit.joint([0, 0.05, 0], () => {
      const at = r - 0.47;
      kit.at([at, 0, 0], 0, () => {
        kit.box([0.56, 0.28, 1.05], VERMILION, [0, 0.28, 0]);
        kit.box([0.48, 0.24, 0.52], '#bfe6ff', [0, 0.52, -0.04]);
        kit.box([0.5, 0.04, 0.56], VERMILION, [0, 0.65, -0.04]);
        for (const side of [-0.28, 0.28]) for (const end of [-0.32, 0.32]) kit.tube(0.12, 0.12, 0.08, INK, [side, 0.13, end], [0, 0, Math.PI / 2], 7);
        for (const side of [-0.17, 0.17]) kit.ball(0.06, '#fff3b0', [side, 0.3, 0.54], 1, 0, undefined, { glow: 0.8 });
        kit.box([0.5, 0.22, 0.4], WOOD, [0, 0.76, -0.05]);
        kit.box([0.52, 0.06, 0.08], DARKWOOD, [0, 0.78, -0.05]);
      });
    });
    const askWay: V3 = [inner * 0.3, 0.16, inner * 0.62];
    const guard = folk(kit, askWay, 0.4, 0.95, { kameez: '#9fd8ff', shalwar: '#29407a', hat: 'cap', hatColor: WHITE, tache: true });
    ticks.push((t) => {
      lost.rotation.y = -t * 0.55;
      guard.left.rotation.z = -1.4 + Math.sin(t * 2.2) * 0.25;
      guard.right.rotation.set(-1.4 + Math.sin(t * 1.5) * 1.2, 0, 0.3);
      guard.head.rotation.y = Math.sin(t * 0.55) * 0.8;
    });
  });
}
