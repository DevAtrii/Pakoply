import * as THREE from 'three';
import type { MakeScenery } from '../contract';
import { bench, bird, cloud, clothOf, filePile, flock, flower, folk, garland, monkey, pine, pole, rock, sheep, skinOf, stride, tree, umbrella, type Body, type Tick } from './islamabad-cast';
import { calm, chance, clock, COBALT, CREAM, DARKWOOD, INK, Kit, MARIGOLD, mix, PARROT, RANI, signs, smooth, VERMILION, WHITE, WOOD, type V3 } from './islamabad-kit';
import { Plan, stream, terrain, water, type Ground } from './islamabad-land';

const PETALS = ['#ff5fa2', '#ffd23f', WHITE, '#ff6b4a', '#a76bff'];
const STEP = 1.4;
/** Turns a smooth slope into rounded shelves with cliffs between them. */
const shelves = (y: number): number => STEP * (Math.floor(y / STEP) + smooth(0.42, 0.95, (y / STEP) % 1));

/** Crisp green morning on the hills. A raised road gets the hillside under it, a flat one gets a mountain in the middle. */
export const margalla: MakeScenery = (road, { low }) => {
  const plan = new Plan(road);
  const kit = new Kit(low);
  const ticks: Tick[] = [];
  const random = chance(77);
  const { raised } = plan;

  const peaks: [x: number, z: number, high: number, wide: number][] = raised
    ? [[-15, -14, 3.1, 4.2], [-6, -15, 3.9, 4.6], [4, -14, 3.2, 4], [13, -15, 4.1, 4.8], [24, -12, 3.6, 5.2], [-26, -10, 3.4, 5]]
    : [[-23, -17, 4.4, 5.5], [-13, -18, 5.4, 5], [-3, -17, 4, 4.6], [7, -18, 5.2, 5], [17, -17, 4.4, 5], [26, -15, 5, 6]];
  const pads: { x: number; z: number; r: number; y: number }[] = [];
  const raw = (x: number, z: number): number => {
    const edge = plan.edge(x, z);
    let peak = 0;
    for (const [px, pz, high, wide] of peaks) peak = Math.max(peak, high * Math.exp(-((x - px) ** 2 + ((z - pz) * 1.15) ** 2) / wide ** 2 * 1.1));
    peak *= smooth(-0.2, 2.6, edge);
    if (raised) {
      const slope = 5.7 * smooth(12, -8.5, z) * (1 - 0.4 * smooth(19, 32, Math.abs(x)));
      return mix(plan.roadHeight(x, z), shelves(slope + peak), smooth(0.7, 3.6, edge));
    }
    if (edge <= 0) return 0;
    if (!plan.inside(x, z)) return peak * 1.1;
    const across = 1 - 0.5 * smooth(2, 7, Math.abs(x - 1)) + 0.12 * Math.exp(-((Math.abs(x) - 8) ** 2) / 5);
    return shelves(7 * smooth(0.4, 4.9, edge - Math.max(0, -z) * 0.3) * across);
  };
  const ground = (x: number, z: number): number => {
    let y = raw(x, z);
    for (const pad of pads) y = mix(pad.y, y, smooth(pad.r, pad.r + 0.9, Math.hypot(x - pad.x, z - pad.z)));
    return y;
  };
  const level = (spot: Ground, r: number, lift = 0): V3 => {
    const y = raw(spot.x, spot.z) + lift;
    pads.push({ ...spot, r, y });
    return [spot.x, y, spot.z];
  };

  // The stream picks the line down the hill that stays furthest from every building.
  const source = raised ? -14 : -0.6;
  const mouth = raised ? 13.2 : 4.7;
  let bed = 0;
  let widest = -Infinity;
  for (let x = raised ? -8 : -4; x <= 12; x += 0.25) {
    if (!raised && x > 3) break;
    const gap = Math.min(...road.plots.map((plot) => Math.hypot(plot.x - x, 0))) - Math.abs(x - (raised ? 3 : 0)) * 0.03;
    if (gap > widest) [widest, bed] = [gap, x];
  }
  const course = (z: number): number => bed + Math.sin(z * 0.8) * (raised ? 0.3 : 0.8);
  const run: { at: V3; half: number }[] = [];
  for (let z = source; z <= mouth; z += 0.4) {
    const x = course(z);
    const y = raw(x, z);
    run.push({ at: [x, y - (plan.edge(x, z) < 0.1 ? 0.14 : 0.03), z], half: 0.55 + smooth(source, mouth, z) * 0.3 });
    if (plan.edge(x, z) > 0.4) plan.take(x, z, 0.75);
  }
  const pool: Ground = { x: course(mouth), z: mouth + (raised ? 1 : 0.3) };
  const poolSize = raised ? 2 : 1.35;
  plan.take(pool.x, pool.z, poolSize + 0.3);
  const poolY = raised ? raw(pool.x, pool.z) : 0.05;
  const carved = (x: number, z: number): number => {
    const y = ground(x, z);
    if (plan.edge(x, z) < 0.35) return Math.min(y, plan.under(x, z)) - 0.05;
    const pond = Math.hypot((x - pool.x) / 1.5, z - pool.z);
    if (pond < poolSize + 0.6) return mix(poolY - 0.5, y, smooth(poolSize * 0.75, poolSize + 0.5, pond));
    if (z < source - 0.5 || z > mouth) return y - 0.04;
    return y - 0.04 - 0.5 * smooth(1.5, 0.7, Math.abs(x - course(z)));
  };

  // The two things players can tap come first and stay close to the road, so no camera cuts them off.
  const monkeySpot = plan.find(1.5, raised ? (x, z) => -Math.hypot(x + 13.6, z - 3.6) : (x, z) => -Math.abs(x - 5.2) - Math.abs(z - 2.6) * 1.3)
    ?? plan.find(1, (x, z) => -Math.hypot(x + 20, z - 4))!;
  const fileSpot = plan.find(raised ? 1.6 : 1.8, raised ? (x, z) => -Math.abs(x - 18.2) * 1.6 - Math.abs(z) : (x, z) => -Math.abs(x + 8.5) - Math.abs(z - 2.8) * 1.2)
    ?? plan.find(1.4, (x, z) => -Math.hypot(x - 21, z - 2))!;
  const cafeSpot = plan.find(2.1, raised ? (x, z) => -Math.abs(x + 20.5) * 0.5 - Math.abs(z + 5) : (x, z) => (plan.inside(x, z) ? 20 : 0) - Math.abs(x - 10) - Math.abs(z) * 0.5)
    ?? plan.find(1.6, (x, z) => -Math.hypot(x + 21, z + 5));
  const campSpot = plan.find(1.7, (x, z) => -Math.abs(x - 21) - Math.abs(z - 8.5));

  const bandar = monkey(low);
  bandar.root.position.set(...level(monkeySpot, 1.3));
  bandar.root.rotation.y = monkeySpot.x * -0.02;
  bandar.root.scale.setScalar(1.22);
  const files = filePile(low, raised ? undefined : low ? 10 : 14);
  files.root.position.set(...level(fileSpot, 1.7));

  const boards: Parameters<typeof signs>[1] = [];
  const board = (text: string, x: number, z: number, size: [number, number], colors: [string, string]) => {
    const y = ground(x, z);
    for (const side of [-0.32, 0.32]) kit.tube(0.06, 0.07, 1.3, WOOD, [x + side * size[0], y + 0.6, z - 0.06], undefined, 5);
    kit.box([size[0] + 0.12, size[1] + 0.12, 0.08], DARKWOOD, [x, y + 1.25, z - 0.06], [-0.35, 0, 0]);
    // Nothing tall may grow in front of the words.
    for (const side of [-0.8, 0, 0.8]) plan.take(x + side, z + 0.9, 0.6);
    boards.push({ text, size, at: [x, y + 1.27, z], turn: [-0.35, 0, 0], board: colors[0], ink: colors[1], trim: CREAM });
  };

  if (cafeSpot) {
    const [x, y, z] = level(cafeSpot, 2.1);
    kit.at([x, y, z], 0, () => {
      kit.box([3.7, 0.16, 3.4], [WOOD, DARKWOOD], [0, 0.08, 0]);
      for (let i = 0; i < 6; i += 1) kit.box([0.04, 0.02, 3.4], DARKWOOD, [-1.55 + i * 0.62, 0.17, 0]);
      kit.box([2.6, 1.25, 1.2], [CREAM, '#ffe0a3'], [0, 0.78, -1]);
      kit.cut([[-1.6, 0], [1.6, 0], [1.15, 0.62], [-1.15, 0.62]], 1.7, [VERMILION, '#b81f2e'], [0, 1.4, -1]);
      kit.box([1.5, 0.55, 0.06], '#7ee0ff', [0, 0.95, -0.38], undefined, { glow: 0.25 });
      for (let i = 0; i < 6; i += 1) kit.box([0.36, 0.05, 0.5], i % 2 ? CREAM : PARROT, [-0.9 + i * 0.36, 1.32, -0.2], [0.5, 0, 0]);
      kit.box([1.8, 0.1, 0.34], WOOD, [0, 0.62, -0.26]);
      for (const side of [-1, 1]) {
        umbrella(kit, [side * 1.15, 0.16, 0.75], 0.82, side < 0 ? [RANI, CREAM] : [MARIGOLD, CREAM]);
        kit.tube(0.36, 0.36, 0.05, CREAM, [side * 1.15, 0.6, 0.75], undefined, 9);
        for (const seat of [-0.55, 0.55]) kit.tube(0.15, 0.12, 0.3, COBALT, [side * 1.15 + seat, 0.3, 0.95], undefined, 6);
      }
      garland(kit, [-1.8, 1.9, 1.6], [1.8, 1.9, 1.6], 0.3, low ? 5 : 9);
      for (const side of [-1.8, 1.8]) pole(kit, [side, 0.1, 1.6], 1.85, CREAM);
      const guest = folk(kit, [-0.62, 0.28, 0.95], -0.6, 0.85, { kameez: RANI, hat: 'dupatta', hatColor: MARIGOLD, sit: true });
      const cook = folk(kit, [0.2, 0.16, -0.52], 0, 0.95, { kameez: CREAM, hat: 'topi', tache: true });
      ticks.push((t) => {
        guest.right.rotation.x = -1.4 + Math.sin(t * 1.6) * 0.5;
        cook.right.rotation.x = -1.7 + Math.sin(t * 6) * 0.4;
        cook.head.rotation.y = Math.sin(t) * 0.5;
      });
      boards.push({ text: 'CHAI POINT', size: [2.3, 0.5], at: [x, y + 1.78, z + 0.02 - 0.1], turn: [-0.3, 0, 0], board: PARROT, ink: CREAM });
    });
  }
  if (campSpot) {
    const [x, y, z] = level(campSpot, 1.5);
    kit.at([x, y, z], -0.4, () => {
      kit.cut([[-0.95, 0], [0.95, 0], [0, 1.3]], 1.7, ['#ff9a3d', VERMILION], [-0.2, 0, -0.35]);
      kit.cut([[-0.4, 0], [0.4, 0], [0, 0.85]], 0.04, INK, [-0.2, 0, 0.51]);
      for (let i = 0; i < 3; i += 1) kit.tube(0.06, 0.06, 0.6, DARKWOOD, [0.7, 0.07, 1.05], [Math.PI / 2, i * 1.05, 0], 5);
      const flames = [0, 1, 2].map((i) => kit.joint([0.62 + i * 0.09, 0.08, 1.05 + (i % 2) * 0.08], () => kit.cone(0.14, 0.45 + i * 0.1, i % 2 ? '#ffe04a' : '#ff7a1f', [0, 0.22, 0], undefined, 5, { glow: 0.9 })));
      const camper = folk(kit, [1.35, 0.1, 1.05], -1.4, 0.85, { kameez: '#4cc3ff', shalwar: COBALT, hat: 'cap', hatColor: RANI, sit: true });
      ticks.push((t) => {
        flames.forEach((flame, i) => flame.scale.set(1, 0.8 + Math.sin(t * 9 + i * 2) * 0.25, 1));
        camper.right.rotation.x = -1.3 + Math.sin(t * 2) * 0.15;
        camper.head.rotation.z = Math.sin(t * 1.2) * 0.12;
      });
    });
  }

  // Hikers go up and down one steep walk, the last one always out of breath.
  const walk = plan.lane(raised ? 8 : 5, 0.45, (a, b) => Math.abs(ground(a.x, a.z) - ground(b.x, b.z)) * 0.8 - Math.max(0, Math.abs(a.x) - 23) * 2 - Math.max(0, Math.abs(b.x) - 23) * 2 - Math.max(0, -10 - a.z) * 2 - Math.max(0, -10 - b.z) * 2);
  if (walk) {
    const [from, to] = walk;
    const steps = low ? 7 : 14;
    for (let i = 0; i <= steps; i += 1) {
      const [x, z] = [mix(from.x, to.x, i / steps), mix(from.z, to.z, i / steps)];
      kit.disc(0.34, i % 2 ? '#ffe6b0' : '#f7d08a', [x + (i % 2 ? 0.1 : -0.1), ground(x, z) + 0.05, z], 6);
    }
    const team = Array.from({ length: low ? 2 : 4 }, (_, i) => {
      const who = folk(kit, [0, 0, 0], 0, 0.95, { kameez: clothOf(i * 3 + 1), shalwar: clothOf(i + 6), skin: skinOf(i), hat: i % 2 ? 'cap' : 'sun', hatColor: clothOf(i * 2) }, () => kit.tube(0.03, 0.03, 1.1, WOOD, [0.03, -0.1, 0.05], [0.2, 0, 0], 5));
      kit.low || attachPack(kit, who, clothOf(i + 3));
      return who;
    });
    const mounts = team.map((who) => who.body.parent!);
    ticks.push((t) => team.forEach((who, i) => {
      const trip = (t * 0.045 + i * 0.075) % 2;
      const up = trip < 1 ? trip : 2 - trip;
      const [x, z] = [mix(from.x, to.x, up), mix(from.z, to.z, up)];
      const mount = mounts[i];
      const way = Math.atan2((to.x - from.x) * (trip < 1 ? 1 : -1), (to.z - from.z) * (trip < 1 ? 1 : -1));
      mount.matrix.makeRotationY(way).scale(new THREE.Vector3(0.95, 0.95, 0.95)).setPosition(x, ground(x, z) + 0.04, z);
      mount.matrixWorldNeedsUpdate = true;
      stride(who, t * 6 + i);
      who.body.rotation.x = i === team.length - 1 ? 0.42 : 0.1;
    }));
  }

  // Small monkeys bounce wherever there is a gap.
  const troop = low ? 2 : 5;
  plan.scatter(troop, 0.55, 31, (x, z, chanceOf) => {
    if (Math.abs(x) > 22 || z < -11) return false;
    const y = ground(x, z);
    rock(kit, [x, y, z], 0.42, ['#fff0c9', '#d9b27c'], random);
    kit.at([x, y + 0.36, z], (chanceOf() - 0.5) * 1.4, () => {
      let tail!: THREE.Bone;
      let head!: THREE.Bone;
      const body = kit.joint([0, 0, 0], () => {
        kit.ball(0.26, ['#d99a5e', '#a9673a'], [0, 0.24, 0], [0.9, 1.1, 0.9]);
        for (const side of [-1, 1]) kit.tube(0.05, 0.05, 0.36, '#a9673a', [side * 0.24, 0.42, 0.04], [0, 0, side * -2.4], 5);
        head = kit.joint([0, 0.6, 0.03], () => {
          kit.ball(0.22, '#d99a5e', [0, 0, 0]);
          kit.ball(0.17, '#ffb9a0', [0, -0.02, 0.09], [1, 0.9, 0.8]);
          for (const side of [-1, 1]) {
            kit.ball(0.09, '#ffb9a0', [side * 0.23, 0.03, 0], [0.5, 1, 1], 0);
            kit.ball(0.035, INK, [side * 0.07, 0.03, 0.22], 1, 0);
          }
        });
        tail = kit.joint([0, 0.1, -0.2], () => kit.tube(0.035, 0.05, 0.62, '#a9673a', [0, 0.3, -0.05], [-0.25, 0, 0], 5));
      });
      const beat = chanceOf() * 6;
      ticks.push((t) => {
        body.position.y = Math.max(0, Math.sin(t * 5 + beat)) * 0.32 * smooth(0.1, 0.5, Math.sin(t * 0.6 + beat));
        head.rotation.y = Math.sin(t * 1.7 + beat) * 0.7;
        tail.rotation.z = Math.sin(t * 3 + beat) * 0.5;
      });
    });
  });
  if (!low) sleepyLeopard(kit, plan, ground, ticks);

  const warning = plan.find(0.7, (x, z) => -Math.hypot(x - monkeySpot.x, (z - monkeySpot.z - 1.6) * 1.5));
  if (warning) board('BANDAR SE BACHO', warning.x, warning.z, [2.4, 0.62], [VERMILION, WHITE]);
  const chai = plan.find(0.9, (x, z) => -Math.abs(z - 12) - Math.abs(x + 9) * 0.3);
  if (chai) board('CHAI 2 KM AUR', chai.x, chai.z, [2.3, 0.6], [COBALT, WHITE]);

  plan.scatter(low ? 3 : 7, 0.7, 47, (x, z, chanceOf) => {
    if (z < 10 || Math.abs(x) > 22) return false;
    const head = sheep(kit, [x, ground(x, z), z], chanceOf() * 6, 0.85 + chanceOf() * 0.3, chanceOf() < 0.2 ? ['#5a4668', '#3d2f4a'] : undefined);
    ticks.push((t) => (head.rotation.x = 0.5 + Math.sin(t * 1.3 + x) * 0.6));
  });

  // Forest: tall at the back and sides, small near the front.
  plan.scatter(low ? 50 : 190, 0.42, 5, (x, z, chanceOf) => {
    const front = z > 9.5;
    const middle = Math.abs(x) < 17.5 && z > -8;
    if (front && chanceOf() < 0.6) return false;
    if (!raised && plan.inside(x, z) && ground(x, z) > 6) return false;
    const tall = (front ? 1 : middle ? 1.25 : 2.1) * (0.8 + chanceOf() * 0.5);
    const y = carved(x, z) - 0.05;
    if (chanceOf() < 0.84) pine(kit, [x, y, z], tall, ([['#4fd07a', '#12804a'], ['#36b86a', '#0f6b45'], ['#7be08a', '#1f9a56']] as [string, string][])[Math.floor(chanceOf() * 3)]);
    else tree(kit, [x, y, z], tall * 0.85, ([['#c8f05a', '#5fae2e'], ['#ffd257', '#f08a2e'], ['#ff9fce', '#e0559a']] as [string, string][])[Math.floor(chanceOf() * 3)]);
  }, 0.5);
  plan.scatter(low ? 12 : 34, 0.35, 9, (x, z) => rock(kit, [x, carved(x, z), z], 0.28 + random() * 0.38, ['#fff0d0', '#c9a27c'], random), 0.3);
  plan.scatter(low ? 36 : 170, 0.12, 13, (x, z, chanceOf) => {
    if (z < -12 || Math.abs(x) > 25) return false;
    const color = PETALS[Math.floor(chanceOf() * PETALS.length)];
    for (let i = 0; i < (low ? 1 : 2); i += 1) {
      const [fx, fz] = [x + (chanceOf() - 0.5) * 0.5, z + (chanceOf() - 0.5) * 0.5];
      if (plan.edge(fx, fz) > 0.05) flower(kit, [fx, carved(fx, fz), fz], color, 1 + chanceOf() * 0.7);
    }
  }, 0);

  // Flag on the summit.
  const summit = raised ? { x: -6, z: -15 } : { x: 0, z: 0.4 };
  if (!raised) for (let x = -6; x < 6; x += 0.4) for (let z = -3; z < 4; z += 0.4) if (plan.room(x, z) > 0.4 && raw(x, z) > raw(summit.x, summit.z) + 0.01) Object.assign(summit, { x, z });
  const top = ground(summit.x, summit.z);
  pole(kit, [summit.x, top, summit.z], 1.9, CREAM);
  kit.flag(1.3, 0.75, VERMILION, [summit.x + 0.04, top + 1.5, summit.z]);

  // Sky life stays off the road: clouds at the edges, a paraglider and birds above.
  const clouds = ([[-25, 5.4, -14, 1.5], [25, 6, -12, 1.7], [9, 7.6, -20, 1.6], [-27, 3.2, 3, 1.2], [27.5, 3.4, 4, 1.25], [-10, 7.6, -21, 1.7]] as [number, number, number, number][]).slice(0, low ? 3 : 6)
    .map(([x, y, z, size]) => ({ x, bone: cloud(kit, [x, y, z], size, [WHITE, '#cfeaff']) }));
  ticks.push((t) => clouds.forEach(({ x, bone }, i) => {
    bone.position.x = x + Math.sin(t * 0.07 + i * 2) * 1.6;
    bone.scale.y = 1 + Math.sin(t * 0.5 + i) * 0.03;
  }));
  if (!low) {
    ticks.push(flock(kit, 5, raised ? [14, 9.5, -9] : [0, 8.2, 0], 5, '#fff3da'));
    const glider = kit.joint([0, 0, 0], () => {
      [RANI, MARIGOLD, CREAM, MARIGOLD, RANI].forEach((color, i) => {
        const a = (i - 2) * 0.36;
        kit.box([0.5, 0.09, 0.95], color, [Math.sin(a) * 1.35, Math.cos(a) * 1.2, 0], [0, 0, -a]);
        kit.rod([Math.sin(a) * 1.3, Math.cos(a) * 1.15, 0], [0, -0.55, 0], 0.012, CREAM);
      });
      kit.at([0, -1.15, 0], Math.PI, () => folk(kit, [0, 0, 0], 0, 0.6, { kameez: COBALT, hat: 'cap', hatColor: VERMILION, sit: true }));
    });
    ticks.push((t) => {
      const a = t * 0.16;
      glider.position.set((raised ? -17 : 17) + Math.cos(a) * 5, 8.4 + Math.sin(t * 0.5) * 0.5, -8 + Math.sin(a) * 3.4);
      glider.rotation.set(0, -a, 0.22);
    });
    const colors = ['#ff5fa2', '#ffd23f', '#7ee0ff', '#ff8a3d'];
    const flies = colors.map((color, i) => ({ ...bird(kit, [0, 0, 0], 0.42, color), home: [-20 + i * 13, 11 + (i % 2) * 2] }));
    ticks.push((t) => flies.forEach(({ body, wings, home }, i) => {
      const [x, z] = [home[0] + Math.sin(t * 0.5 + i) * 2.4, home[1] + Math.cos(t * 0.7 + i * 2) * 1.3];
      body.position.set(x, ground(x, z) + 1 + Math.sin(t * 2.2 + i) * 0.35, z);
      body.rotation.y = t * 0.6 + i;
      wings.forEach((wing, side) => (wing.rotation.z = Math.sin(t * 13 + i) * 0.9 * (side ? 1 : -1)));
    }));
  }

  // A toy rainbow in the spray.
  const bow = raised ? run.find(({ at }) => at[2] > -11.6)!.at : [pool.x, 2.4, 3.1];
  if (!low) [VERMILION, '#ff9a3d', '#ffe04a', PARROT, COBALT].forEach((color, i) => kit.add(new THREE.TorusGeometry(2.1 - i * 0.16, 0.085, 4, 14, Math.PI), color, [bow[0], bow[1] - 0.5, bow[2] - 0.2], undefined, 1, { glow: 0.25 }));

  // Foam and stones where the water lands.
  for (let i = 0; i < (low ? 6 : 12); i += 1) {
    const a = (i / 12) * Math.PI * 2;
    rock(kit, [pool.x + Math.cos(a) * poolSize * 1.55, poolY, pool.z + Math.sin(a) * poolSize * 1.05], 0.26 + random() * 0.16, ['#fff0d0', '#c9a27c'], random);
  }
  const spray = Array.from({ length: low ? 3 : 7 }, () => kit.joint([0, 0, 0], () => kit.ball(0.15, WHITE, [0, 0, 0], 1, 0, undefined, { glow: 0.3 })));
  const falls = run.filter((point, i) => i > 1 && run[i - 1].at[1] - point.at[1] > 0.22 && plan.edge(point.at[0], point.at[2]) > 0.3);
  ticks.push((t) => spray.forEach((drop, i) => {
    const from = falls[(i * 3 + 2) % Math.max(1, falls.length)]?.at ?? [pool.x, poolY, pool.z];
    const age = (t * 0.9 + i * 0.37) % 1;
    drop.position.set(from[0] + Math.sin(i * 2.4) * 0.6 * age, from[1] + Math.sin(age * Math.PI) * 0.55, from[2] + 0.5 * age);
    drop.scale.setScalar(Math.sin(age * Math.PI) * 1.1);
  }));

  if (raised) {
    const seat = plan.find(0.8, (x, z) => -Math.abs(z - 12.4) - Math.abs(x - 11) * 0.4);
    if (seat) bench(kit, [seat.x, ground(seat.x, seat.z), seat.z], Math.PI, RANI);
  }

  const tint = new THREE.Color();
  const [meadow, grass, forest, cliff, sand, blue] = ['#a9e34f', '#68cc4c', '#38ad5c', '#e4f564', '#d6ee80', '#6fdc9a'].map((color) => new THREE.Color(color));
  const land = terrain(kit, carved, (x, y, z, steep, grain) => {
    tint.copy(meadow).lerp(grass, smooth(0.2, 2.6, y + grain * 0.6)).lerp(forest, smooth(3, 6.4, y + grain) * 0.85);
    // Every second shelf is a little lighter, so the layers read from far away.
    if (y > 0.7 && Math.floor(y / STEP + 0.3) % 2) tint.lerp(meadow, 0.35);
    if (steep > 0.3) tint.lerp(cliff, smooth(0.34, 0.5, steep) * 0.7);
    if (plan.edge(x, z) < 0.3) tint.lerp(sand, 0.7);
    tint.lerp(blue, smooth(19, 40, Math.hypot(x * 0.7, z)) * 0.8);
    return tint.multiplyScalar(0.93 + grain * 0.14);
  });
  const look = { deep: '#1e9fd8', light: '#62d4f5', foam: '#ffffff' };
  const pondShape = new THREE.CircleGeometry(poolSize * 1.08, low ? 14 : 26).rotateX(-Math.PI / 2).scale(1.5, 1, 1).translate(pool.x, poolY - 0.07, pool.z);
  const root = kit.build();
  root.add(land, water(kit, stream(run), look), water(kit, pondShape, look), signs(kit, boards, 0.2), bandar.root, files.root);

  const still = calm();
  let first = true;
  return {
    root,
    look: {
      sky: '#a5e1fa', fog: { color: '#bfeaf7', near: 75, far: 210 },
      sun: { color: '#fff0c4', power: 2.7, at: [13, 24, 14] }, ambient: { sky: '#e2f6ff', ground: '#d8dc9a', power: 1.55 },
      road: { surface: '#59657a', edge: '#fff3da', line: '#ffd23f' },
    },
    touch: { monkey: bandar.root, file: files.root },
    update(t, dt) {
      if (still && !first) return;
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

function attachPack(kit: Kit, who: Body, color: string): void {
  // Drawn as its own joint on the hiker's back.
  const pack = kit.joint([0, 0, 0], () => {
    kit.box([0.34, 0.42, 0.22], color, [0, 0.72, -0.3]);
    kit.tube(0.09, 0.09, 0.42, CREAM, [0, 0.98, -0.3], [0, 0, Math.PI / 2], 6);
  });
  who.body.add(pack);
}

/** The hill's other famous resident, fast asleep. */
function sleepyLeopard(kit: Kit, plan: Plan, ground: (x: number, z: number) => number, ticks: Tick[]): void {
  const spot = plan.find(1, (x, z) => -Math.abs(Math.abs(x) - 20.5) - Math.abs(z + 1) * 0.4);
  if (!spot) return;
  const y = ground(spot.x, spot.z);
  rock(kit, [spot.x, y, spot.z], 0.95, ['#fff0c9', '#d9b27c'], () => 0.5);
  kit.at([spot.x, y + 0.62, spot.z], 0.3, () => {
    kit.ball(0.4, ['#ffc65c', '#e89a35'], [0, 0.22, 0], [1.6, 0.7, 0.85]);
    for (let i = 0; i < 9; i += 1) kit.ball(0.06, DARKWOOD, [-0.45 + (i % 5) * 0.22, 0.42 - Math.abs((i % 5) - 2) * 0.035, -0.14 + Math.floor(i / 5) * 0.28], [1.2, 0.5, 1], 0);
    const head = kit.joint([0.66, 0.24, 0.14], () => {
      kit.ball(0.25, '#ffc65c', [0, 0, 0]);
      kit.ball(0.13, CREAM, [0.06, -0.06, 0.17], [1.1, 0.7, 0.9]);
      for (const side of [-0.15, 0.15]) {
        kit.ball(0.08, '#e89a35', [side, 0.22, 0], 1, 0);
        kit.box([0.1, 0.025, 0.03], INK, [side * 0.7, 0.05, 0.22]);
      }
    });
    const tail = kit.joint([-0.6, 0.2, 0], () => kit.tube(0.05, 0.07, 0.8, '#e89a35', [-0.36, -0.05, 0.08], [0, 0.2, 1.5], 5));
    ticks.push((t) => {
      head.rotation.z = -0.18 + Math.sin(t * 1.1) * 0.05;
      tail.rotation.y = Math.sin(t * 1.4) * 0.45;
    });
  });
}
