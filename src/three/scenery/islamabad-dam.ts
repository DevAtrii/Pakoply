import * as THREE from 'three';
import type { MakeScenery } from '../contract';
import { clothOf, cloud, filePile, flock, flower, folk, garland, monkey, pine, pole, rock, skinOf, tree, umbrella, type Tick } from './islamabad-cast';
import { BULB, calm, chance, clock, COBALT, CREAM, DARKWOOD, INK, Kit, MARIGOLD, mix, PARROT, RANI, signs, smooth, TAU, TEAL, VERMILION, WHITE, WOOD, type SignSpec, type V3 } from './islamabad-kit';
import { Plan, stream, terrain, water, type Ground } from './islamabad-land';

/** The lake lies just above the ground around it, so its painted edge is always the visible shore. */
const LEVEL = 0;

/** Pink and orange evening around a lake that fills the inside of the loop. */
export const dam: MakeScenery = (road, { low }) => {
  const plan = new Plan(road);
  const kit = new Kit(low);
  const ticks: Tick[] = [];
  const random = chance(41);
  const boards: SignSpec[] = [];

  const east = plan.line.reduce((best, spot) => (spot[0] > best[0] ? spot : best));
  const centre = { x: 0, z: 0, n: 0 };
  for (let x = -20; x <= 20; x += 1) for (let z = -12; z <= 12; z += 1) if (plan.inside(x, z) && plan.edge(x, z) > 1) Object.assign(centre, { x: centre.x + x, z: centre.z + z, n: centre.n + 1 });
  centre.x /= centre.n || 1;
  centre.z /= centre.n || 1;

  /** How far the lake can go in each direction and still keep this distance from road and buildings. */
  const rays = (count: number, keep: number) => Array.from({ length: count }, (_, i) => {
    const a = (i / count) * TAU;
    let r = 1;
    while (r < 24 && plan.edge(centre.x + Math.cos(a) * r, centre.z + Math.sin(a) * r) > keep) r += 0.1;
    return r;
  });
  const around = 144;
  const rough = rays(around, 0.5);
  const tight = rough.map((_, i) => Math.min(...[-2, -1, 0, 1, 2].map((k) => rough[(i + k + around) % around])));
  const shore = tight.map((_, i) => [-3, -2, -1, 0, 1, 2, 3].reduce((sum, k) => sum + tight[(i + k + around) % around], 0) / 7);
  const shoreAt = (a: number): number => shore[Math.round((a / TAU) * around + around) % around];
  /** Positive inside the lake: distance to the shore, seen from the middle. */
  const depth = (x: number, z: number): number => shoreAt(Math.atan2(z - centre.z, x - centre.x)) - Math.hypot(x - centre.x, z - centre.z);

  /* The swan boats keep one safe lane near the shore, and everything else in the lake stays off it. */
  const reach = rays(48, 1.9);
  const lane = reach.map((_, i): Ground => {
    const a = (i / 48) * TAU;
    const r = Math.min(...[-1, 0, 1].map((k) => reach[(i + k + 48) % 48]));
    return { x: centre.x + Math.cos(a) * r, z: centre.z + Math.sin(a) * r };
  });
  const far = [0];
  lane.forEach((spot, i) => far.push(far[i] + Math.hypot(lane[(i + 1) % 48].x - spot.x, lane[(i + 1) % 48].z - spot.z)));
  const along = (part: number): Ground => {
    const want = (((part % 1) + 1) % 1) * far[48];
    const i = Math.max(0, far.findIndex((v) => v > want) - 1);
    const t = (want - far[i]) / (far[i + 1] - far[i] || 1);
    return { x: mix(lane[i].x, lane[(i + 1) % 48].x, t), z: mix(lane[i].z, lane[(i + 1) % 48].z, t) };
  };
  lane.forEach(({ x, z }) => plan.take(x, z, 0.85));
  const wet = (score: (x: number, z: number) => number) => (x: number, z: number) => (plan.inside(x, z) ? 0 : -500) + score(x, z);
  const island = plan.find(1.9, wet((x, z) => -Math.hypot(x - centre.x, z - centre.z)));
  const fileSpot = plan.find(1.7, wet((x, z) => -Math.hypot(x - centre.x + 7.5, z - centre.z))) ?? plan.find(1.7, (x, z) => -Math.hypot(x + 21, z))!;
  const monkeySpot = plan.find(1.4, wet((x, z) => -Math.hypot(x - centre.x - 7.5, z - centre.z))) ?? plan.find(1.4, (x, z) => -Math.hypot(x - 21, z - 6))!;

  /* Ground: a deep bowl for the lake, a spillway on the right, hills behind. */
  const spill = (x: number, z: number): number => smooth(east[0] + 1.9, east[0] + 5.2, x) * smooth(4.6, 3.2, Math.abs(z - east[2])) * smooth(0.1, 1.2, plan.edge(x, z));
  const hills: [x: number, z: number, high: number, wide: number][] = [[-27, -16, 5, 6], [-15, -17, 4.4, 5], [-3, -19, 2.4, 4.5], [8, -17, 4.6, 5], [19, -16, 5.4, 5.5], [31, -14, 5, 6]];
  const height = (x: number, z: number): number => {
    const edge = plan.edge(x, z);
    if (edge < 0.3) return -0.05;
    if (plan.inside(x, z)) {
      const bowl = -0.05 - 3 * smooth(1.25, 3, depth(x, z));
      return island ? Math.max(bowl, mix(0.35, -3, smooth(1.35, 2.5, Math.hypot(x - island.x, z - island.z)))) : bowl;
    }
    let hill = 0;
    for (const [hx, hz, high, wide] of hills) hill = Math.max(hill, high * Math.exp(-((x - hx) ** 2 + ((z - hz) * 1.3) ** 2) / wide ** 2));
    return hill * smooth(0.3, 3, edge) - 0.05 - 3.4 * spill(x, z);
  };

  const files = filePile(low, low ? 10 : 14);
  files.root.position.set(fileSpot.x, LEVEL + 0.18, fileSpot.z);
  files.root.scale.setScalar(0.88);
  const bandar = monkey(low);
  bandar.root.position.set(monkeySpot.x, LEVEL - 0.05, monkeySpot.z);
  bandar.root.scale.setScalar(1.15);
  // The file is stuck in the middle of the lake, on a raft.
  const raft = kit.joint([fileSpot.x, LEVEL, fileSpot.z], () => {
    for (let i = 0; i < 7; i += 1) kit.box([0.46, 0.16, 2.9], i % 2 ? WOOD : '#d08a4e', [-1.5 + i * 0.5, 0.1, 0.1]);
    for (const x of [-1.6, 1.6]) for (const z of [-1.1, 1.3]) kit.tube(0.26, 0.26, 0.7, x * z > 0 ? VERMILION : COBALT, [x, 0, z], [Math.PI / 2, 0, 0], 8);
  });
  ticks.push((t) => {
    raft.position.y = LEVEL + Math.sin(t * 1.2) * 0.05;
    raft.rotation.z = Math.sin(t * 0.9) * 0.02;
    files.root.position.y = raft.position.y + 0.18;
    files.root.rotation.z = raft.rotation.z;
  });

  /* Island with a tea pavilion, tied to the shore by strings of light. */
  const posts: V3[] = [];
  if (island) {
    const { x, z } = island;
    kit.at([x, 0.32, z], 0, () => kit.reflect(() => {
      kit.tube(1.25, 1.35, 0.16, [CREAM, '#ffc98a'], [0, 0.06, 0], undefined, 8);
      for (let i = 0; i < 8; i += 1) kit.tube(0.05, 0.05, 1.5, WHITE, [Math.cos((i / 8) * TAU) * 1.08, 0.85, Math.sin((i / 8) * TAU) * 1.08], undefined, 5);
      kit.tube(0.25, 1.5, 0.75, [RANI, VERMILION], [0, 1.95, 0], undefined, 8);
      kit.ball(0.2, MARIGOLD, [0, 2.42, 0], 1, 1, undefined, { glow: 0.5 });
      for (let i = 0; i < 16; i += 1) kit.ball(0.075, i % 2 ? BULB : '#ff7ab8', [Math.cos((i / 16) * TAU) * 1.42, 1.54, Math.sin((i / 16) * TAU) * 1.42], 1, 0, undefined, { glow: 1.9 });
    }));
    const host = folk(kit, [x, 0.46, z + 0.2], 0, 0.95, { kameez: TEAL, hat: 'topi', tache: true });
    ticks.push((t) => (host.right.rotation.x = -2.4 + Math.sin(t * 4) * 0.35));
    boards.push({ text: 'CHAI', size: [1.2, 0.42], at: [x, 1.86, z + 1.36], turn: [-0.4, 0, 0], board: COBALT, ink: WHITE });
  }

  /* Lamp posts follow the inner shore. */
  const stops = low ? 14 : 26;
  let last: V3 | null = null;
  for (let i = 0; i < stops; i += 1) {
    const spot = road.at(i / stops);
    const side = [1, -1].map((s): Ground => ({ x: spot.x + Math.sin(spot.heading) * (road.half + 0.7) * s, z: spot.z + Math.cos(spot.heading) * (road.half + 0.7) * s })).find(({ x, z }) => plan.inside(x, z));
    if (!side || plan.edge(side.x, side.z) < 0.12 || road.tiles.some((tile, k) => k % 6 === 0 && Math.hypot(tile.x - side.x, tile.z - side.z) < 2.7)) { last = null; continue; }
    pole(kit, [side.x, 0, side.z], 1.75, i % 2 ? RANI : TEAL);
    const top: V3 = [side.x, 1.75, side.z];
    if (last && Math.hypot(last[0] - top[0], last[2] - top[2]) < 7) garland(kit, last, top, 0.4, low ? 3 : 6, true, 0.13);
    last = top;
    posts.push(top);
  }
  if (island) for (const want of low ? [0.6, 2.6] : [0.5, 1.4, 2.6, 3.6, 4.7, 5.8]) {
    const aim = posts.reduce<V3 | null>((best, post) => {
      const off = (p: V3) => Math.abs(Math.atan2(Math.sin(Math.atan2(p[2] - island.z, p[0] - island.x) - want), Math.cos(Math.atan2(p[2] - island.z, p[0] - island.x) - want)));
      return !best || off(post) < off(best) ? post : best;
    }, null);
    if (aim) garland(kit, [island.x, 2.6, island.z], aim, 0.7, low ? 5 : 10, true, 0.13);
  }

  /* Paddle boats shaped like swans. */
  const swans = Array.from({ length: low ? 2 : 4 }, (_, i) => kit.joint([0, LEVEL, 0], () => {
    const [coat, shade] = ([[WHITE, '#ffc4d8'], ['#ff9ccf', '#e0559a'], [WHITE, '#ffc4d8'], ['#ffe27a', '#f7a81b']] as [string, string][])[i];
    kit.reflect(() => {
      kit.ball(0.8, [coat, shade], [0, 0.1, 0], [0.78, 0.5, 1.25]);
      for (const side of [-1, 1]) kit.ball(0.5, [coat, shade], [side * 0.56, 0.36, -0.22], [0.32, 0.66, 1.3], 0, [0.25, 0, side * -0.2]);
      kit.cone(0.3, 0.6, coat, [0, 0.45, -1], [-0.9, 0, 0], 5);
      kit.tube(0.13, 0.2, 0.75, coat, [0, 0.72, 0.92], [0.35, 0, 0], 7);
      kit.tube(0.12, 0.13, 0.55, coat, [0, 1.26, 0.98], [-0.35, 0, 0], 7);
      kit.ball(0.2, coat, [0, 1.55, 1.0], [0.9, 0.9, 1.15]);
      kit.cone(0.1, 0.34, '#ff7a1f', [0, 1.5, 1.32], [Math.PI / 2 + 0.2, 0, 0], 5);
      for (const side of [-1, 1]) kit.ball(0.04, INK, [side * 0.15, 1.6, 1.12], 1, 0);
    });
    for (const side of low ? [0] : [-0.24, 0.24]) folk(kit, [side, 0.32, -0.12], 0, 0.72, { kameez: clothOf(i * 2 + (side > 0 ? 5 : 0)), skin: skinOf(i + (side > 0 ? 1 : 0)), hat: side > 0 ? 'dupatta' : 'cap', hatColor: clothOf(i + 3), sit: true });
  }));
  ticks.push((t) => swans.forEach((swan, i) => {
    const part = t * 0.011 + i / swans.length;
    const [here, next] = [along(part), along(part + 0.012)];
    swan.position.set(here.x, LEVEL + Math.sin(t * 1.8 + i * 2) * 0.03, here.z);
    swan.rotation.set(0, Math.atan2(next.x - here.x, next.z - here.z), Math.sin(t * 2.2 + i) * 0.04);
  }));

  /* Fishing uncle on a jetty, right beside the sign that forbids it. */
  let dock: Ground | null = null;
  let score = -Infinity;
  for (let x = -14; x <= 14; x += 0.5) for (let z = 0; z <= 11; z += 0.5) {
    if (!plan.inside(x, z) || Math.abs(plan.edge(x, z) - 0.75) > 0.3) continue;
    const value = z - Math.abs(x + 4) * 0.35;
    if (value > score) [score, dock] = [value, { x, z }];
  }
  if (dock) {
    const { x, z } = dock;
    kit.at([x, 0, z], Math.PI, () => {
      for (let i = 0; i < 5; i += 1) kit.box([1, 0.1, 0.3], i % 2 ? WOOD : '#d08a4e', [0, 0.14, -0.35 + i * 0.36]);
      for (const side of [-0.42, 0.42]) kit.tube(0.06, 0.06, 0.9, DARKWOOD, [side, -0.1, 1.05], undefined, 5);
      kit.tube(0.17, 0.13, 0.26, COBALT, [-0.34, 0.32, 0.5], undefined, 8);
    });
    const uncle = folk(kit, [x, 0.42, z - 0.45], Math.PI, 1.1, { kameez: [CREAM, '#ffd9a0'], hat: 'sun', hatColor: MARIGOLD, tache: true, sit: true, vest: PARROT, wide: 1.2 }, () => {
      kit.rod([0, 0, 0], [0, 1.05, 1.15], 0.025, WOOD);
      kit.rod([0, 1.05, 1.15], [0, 0.2, 1.55], 0.008, WHITE);
    });
    const fish = kit.joint([0, 0, 0], () => {
      kit.ball(0.2, ['#ff9a3d', '#ffe04a'], [0, 0, 0], [0.5, 0.75, 1.3]);
      kit.cone(0.16, 0.22, '#ff7a1f', [0, 0, -0.3], [Math.PI / 2, 0, 0], 4);
    });
    ticks.push((t) => {
      uncle.right.rotation.x = -0.75 + Math.sin(t * 1.1) * 0.06;
      uncle.head.rotation.set(0.2 + Math.sin(t * 0.6) * 0.15, Math.sin(t * 0.4) * 0.4, 0);
      // The fish jumps right behind the float, every time.
      const hop = (t % 4) / 1.2;
      fish.position.set(x + 0.9 - hop * 1.3, hop < 1 ? LEVEL + Math.sin(hop * Math.PI) * 1.2 : -2, z - 2.1);
      fish.rotation.set(-Math.cos(Math.min(1, hop) * Math.PI) * 0.9, -Math.PI / 2, 0);
    });
    // The sign stands in the water right behind his float, clear of the buildings on both sides.
    boards.push({ text: 'MACHLI PAKARNA MANA HAI', size: [2.5, 0.48], at: [x, 0.85, z - 2.9], turn: [-0.5, 0, 0], board: VERMILION, ink: WHITE });
    for (const side of [-0.9, 0.9]) kit.tube(0.05, 0.05, 1.3, WOOD, [x + side, 0.15, z - 3], undefined, 5);
  }

  /* Spillway: painted gates, white water, a river that leaves the picture. */
  const [sx, sz] = [east[0] + 2.1, east[2]];
  const chutes: THREE.BufferGeometry[] = [];
  if (plan.edge(sx + 1.6, sz) > 0.4) {
    for (let i = 0; i < 4; i += 1) {
      const z = sz - 3 + i * 2;
      if (plan.edge(sx, z) < 0.05) continue;
      kit.box([1.3, 4.2, 0.4], [WHITE, '#ffb59a'], [sx + 0.5, -1.3, z]);
      kit.ball(0.16, BULB, [sx + 0.5, 0.95, z], 1, 0, undefined, { glow: 1.6 });
      if (i === 3) continue;
      kit.box([0.14, 0.55, 1.6], i % 2 ? MARIGOLD : VERMILION, [sx + 0.2, 0.45, z + 1]);
      chutes.push(stream(Array.from({ length: 9 }, (_, k) => ({ at: [sx + 0.2 + k * 0.52, 0.1 - 3.35 * smooth(0, 0.8, k / 8), z + 1] as V3, half: 0.8 }))));
    }
    plan.take(sx + 2, sz, 3.6);
    chutes.push(stream(Array.from({ length: 10 }, (_, k) => ({ at: [sx + 3.4 + k * 4, -3.15 - k * 0.01, sz + Math.sin(k * 0.7) * 0.5] as V3, half: 3 }))));
  }

  /* Families on mats, all around the outside. */
  const mats: [string, string][] = [[VERMILION, CREAM], [COBALT, WHITE], [RANI, MARIGOLD], [PARROT, CREAM], [TEAL, '#ffe27a']];
  let mat = 0;
  plan.scatter(low ? 3 : 6, 1.25, 23, (x, z, chanceOf) => {
    if (plan.inside(x, z) || Math.abs(x) > 23 || z < -9 || (z < 8 && mat % 3 !== 2)) return false;
    const colors = mats[mat % mats.length];
    const id = mat;
    mat += 1;
    kit.at([x, 0, z], (chanceOf() - 0.5) * 0.7, () => {
      const cells = low ? 2 : 4;
      const wide = 2 / cells;
      for (let i = 0; i < cells; i += 1) for (let j = 0; j < cells; j += 1) kit.box([wide, 0.05, wide * 0.8], colors[(i + j) % 2], [(i + 0.5) * wide - 1, 0.03, ((j + 0.5) * wide - 1) * 0.8]);
      kit.box([0.42, 0.26, 0.3], WOOD, [0.1, 0.18, -0.1]);
      kit.ball(0.2, ['#5fd06a', '#1f9048'], [-0.25, 0.2, 0.2], [1.2, 0.9, 0.9]);
      for (const [dx, dz, turn] of (low ? [[-0.6, -0.3, 0.8]] : [[-0.62, -0.35, 0.8], [0.68, -0.25, -0.9], [0.45, 0.42, -2.4]]) as V3[]) {
        const who = folk(kit, [dx, 0.24, dz], turn, 0.82, { kameez: clothOf(id * 3 + Math.round(dx * 5) + 6), skin: skinOf(id + (dx > 0 ? 1 : 0)), hat: dx < 0 ? 'dupatta' : undefined, hatColor: clothOf(id + 2), sit: true, tache: dx > 0.6 });
        ticks.push((t) => {
          who.head.rotation.y = Math.sin(t * 0.9 + dx * 6 + id) * 0.5;
          who.right.rotation.x = -0.9 - Math.max(0, Math.sin(t * 1.4 + dz * 9 + id)) * 0.9;
        });
      }
    });
    if (id % 3 === 0) umbrella(kit, [x - 1.05, 0, z - 0.75], 0.85, [colors[0], CREAM]);
  }, 1.55);

  /* Kulfi cart with its own lights. */
  const cart = plan.find(1.2, (x, z) => -Math.abs(x - 11) - Math.abs(z - 12.8));
  if (cart) kit.at([cart.x, 0, cart.z], -0.3, () => {
    kit.box([1.5, 0.6, 0.8], ['#ff9ccf', RANI], [0, 0.65, 0]);
    kit.box([1.7, 0.1, 1], CREAM, [0, 0.98, 0]);
    for (const side of [-0.45, 0.45]) kit.tube(0.3, 0.3, 0.1, MARIGOLD, [side, 0.3, 0.45], [Math.PI / 2, 0, 0], 10);
    for (const side of [-0.7, 0.7]) kit.tube(0.04, 0.04, 1, WHITE, [side, 1.5, -0.3], undefined, 5);
    for (let i = 0; i < 6; i += 1) kit.box([0.3, 0.07, 1], i % 2 ? CREAM : TEAL, [-0.75 + i * 0.3, 2, 0.05], [0.3, 0, 0]);
    for (let i = 0; i < 4; i += 1) {
      kit.cone(0.12, 0.3, '#e8a24a', [-0.5 + i * 0.33, 1.16, 0.2], [Math.PI, 0, 0], 6);
      kit.ball(0.13, ['#ff9fd0', '#fff6cf', '#9be86a', '#ffc65c'][i], [-0.5 + i * 0.33, 1.36, 0.2], 1, 1);
    }
    for (let i = 0; i < 6; i += 1) kit.ball(0.07, i % 2 ? BULB : '#7ee0ff', [-0.75 + i * 0.3, 1.8, 0.56], 1, 0, undefined, { glow: 1.9 });
    const seller = folk(kit, [0, 0.1, -0.62], 0, 1.1, { kameez: MARIGOLD, hat: 'topi', tache: true });
    ticks.push((t) => (seller.right.rotation.x = -2.2 + Math.sin(t * 5) * 0.4));
  });

  /* Plants, warm from the low sun. */
  plan.scatter(low ? 34 : 110, 0.45, 17, (x, z, chanceOf) => {
    if (plan.inside(x, z) || spill(x, z) > 0.02 || (z > 9 && chanceOf() < 0.6)) return false;
    const tall = (z > 9 ? 1.1 : z < -9 ? 2.2 : 1.6) * (0.8 + chanceOf() * 0.5);
    const y = height(x, z) - 0.04;
    if (z < -9 && chanceOf() < 0.6) pine(kit, [x, y, z], tall, chanceOf() < 0.5 ? ['#3fc48f', '#1b6f6a'] : ['#6fd08a', '#2a7f6f']);
    else tree(kit, [x, y, z], tall, ([['#ffb25c', '#e0559a'], ['#8fe07a', '#2f9f6a'], ['#ff9fbf', '#c04fae']] as [string, string][])[Math.floor(chanceOf() * 3)], undefined, x * 7 + z * 13, low || z < -9);
  }, 0.6);
  plan.scatter(low ? 26 : 120, 0.12, 19, (x, z, chanceOf) => {
    if (plan.inside(x, z) || z < -11 || Math.abs(x) > 24 || spill(x, z) > 0.02) return false;
    flower(kit, [x, height(x, z), z], [RANI, '#ffe04a', WHITE, '#ff8a3d', '#c08bff'][Math.floor(chanceOf() * 5)], 1 + chanceOf() * 0.6);
  }, 0);
  plan.scatter(low ? 8 : 26, 0.2, 29, (x, z) => {
    if (!plan.inside(x, z) || plan.edge(x, z) > 0.8) return false;
    rock(kit, [x, height(x, z), z], 0.2 + random() * 0.2, ['#ffe3c4', '#d98a86'], random);
  }, 0.3);

  /* The sun itself goes down between the hills. */
  kit.add(new THREE.CircleGeometry(3.3, low ? 20 : 36), ['#fff0a0', '#ff8a3d'], [-3, 2.6, -21.5], [-0.75, 0, 0], 1, { glow: 0.9 });
  for (let i = 0; i < 9; i += 1) {
    const a = (i / 8) * Math.PI;
    kit.at([-3, 2.6, -21.6], [-0.75, 0, 0], () => kit.add(new THREE.CircleGeometry(0.5, 3), '#ffb84a', [Math.cos(a) * 4.1, Math.sin(a) * 4.1, 0], [0, 0, a], 1, { glow: 0.8 }));
  }
  const clouds = ([[-24, 5, -13, 1.5], [25, 5.4, -13, 1.6], [11, 5.6, -20, 1.4], [-28, 2.8, 4, 1.1]] as [number, number, number, number][]).slice(0, low ? 2 : 4)
    .map(([x, y, z, size]) => ({ x, bone: cloud(kit, [x, y, z], size, ['#ffe3cf', '#ff8fb8']) }));
  ticks.push((t) => clouds.forEach(({ x, bone }, i) => (bone.position.x = x + Math.sin(t * 0.07 + i * 2) * 1.6)));
  if (!low) {
    ticks.push(flock(kit, 6, [2, 7.2, -4], 9, '#5a2f6a'));
    const sparks = Array.from({ length: 16 }, (_, i) => ({ x: mix(-21, 21, random()), z: i % 2 ? mix(10.5, 14, random()) : mix(-6, 8, random()), bone: kit.joint([0, 0, 0], () => kit.ball(0.06, '#fff08a', [0, 0, 0], 1, 0, undefined, { glow: 1.6 })) }));
    ticks.push((t) => sparks.forEach(({ x, z, bone }, i) => {
      bone.position.set(x + Math.sin(t * 0.6 + i) * 0.9, 1 + Math.sin(t * 0.9 + i * 2) * 0.4, z + Math.cos(t * 0.5 + i) * 0.6);
      bone.scale.setScalar(0.6 + 0.5 * Math.sin(t * 1.5 + i * 1.7));
    }));
  }

  const tint = new THREE.Color();
  const [grass, lime, warm, violet, rose, sand, bed, stone] = ['#4fdc94', '#b4ec5e', '#ff9fb4', '#a57bf0', '#ff86b4', '#ffe6b0', '#4a4fc0', '#ffe3d0'].map((color) => new THREE.Color(color));
  const land = terrain(kit, height, (x, y, z, steep, grain) => {
    if (plan.inside(x, z) && y < -0.5) return tint.copy(bed);
    if (spill(x, z) > 0.05) return tint.copy(stone).multiplyScalar(0.94 + grain * 0.1);
    tint.copy(grass).lerp(lime, 0.1 + grain * 0.15 + 0.65 * smooth(-0.2, 0.9, Math.sin(x * 0.45 + Math.sin(z * 0.6) * 1.4)));
    const edge = plan.edge(x, z);
    if (edge < 0.35 || (plan.inside(x, z) && depth(x, z) < 0.9)) tint.lerp(sand, 0.8);
    // Hills go from green through rose to violet, one layer behind the other.
    tint.lerp(rose, smooth(1, 3, y) * 0.75).lerp(violet, smooth(2.6, 4.8, y) * 0.7);
    if (steep > 0.4) tint.lerp(rose, 0.25);
    return tint.lerp(warm, smooth(18, 36, Math.hypot(x * 0.7, z)) * 0.75).multiplyScalar(0.94 + grain * 0.12);
  }, low ? 1.5 : 1.05);

  const edgeOf = (grow: number, y: number): number[] => shore.flatMap((r, i) => {
    const a = (i / around) * TAU;
    return [centre.x + Math.cos(a) * (r + grow), y, centre.z + Math.sin(a) * (r + grow)];
  });
  const sheet = new THREE.BufferGeometry();
  sheet.setAttribute('position', new THREE.Float32BufferAttribute([centre.x, LEVEL, centre.z, ...edgeOf(0, LEVEL)], 3));
  sheet.setIndex(shore.flatMap((_, i) => [0, ((i + 1) % around) + 1, i + 1]));
  sheet.computeVertexNormals();
  const foam = new THREE.BufferGeometry();
  foam.setAttribute('position', new THREE.Float32BufferAttribute([...edgeOf(-0.12, LEVEL + 0.012), ...edgeOf(0.24, LEVEL + 0.012)], 3));
  foam.setIndex(shore.flatMap((_, i) => [i, (i + 1) % around, i + around, (i + 1) % around, ((i + 1) % around) + around, i + around]));
  foam.computeVertexNormals();
  kit.add(foam, '#fff6e6', undefined, undefined, 1, { glow: 0.12 });
  const root = kit.build();
  root.add(land, bandar.root, files.root);
  root.add(water(kit, sheet, { deep: '#2f8fdc', light: '#4fc4f0', foam: '#fff0d8', far: '#ff8fb8', gold: '#ffd257', goldAt: -3, clear: low ? 1 : 0.8 }));
  for (const chute of chutes) root.add(water(kit, chute, { deep: '#4a90e0', light: '#8fd0ff', foam: '#fff4ee' }));
  if (boards.length) root.add(signs(kit, boards, 0.4));

  const quiet = calm();
  let first = true;
  return {
    root,
    look: {
      sky: '#ffa9a0', fog: { color: '#ffb3ab', near: 80, far: 210 },
      sun: { color: '#ffc58f', power: 2.5, at: [-17, 16, -5] }, ambient: { sky: '#ffe4ea', ground: '#c79ae6', power: 2.05 },
      road: { surface: '#5a4a7a', edge: '#ffe3b0', line: '#ffd257' },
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
