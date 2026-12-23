import * as THREE from 'three';
import type { SpecialId } from '../content/types';
import type { MakeSpecial } from './contract';
import { folk, type Tick } from './scenery/islamabad-cast';
import { BULB, calm, chance, clock, COBALT, CREAM, DARKWOOD, INK, Kit, MARIGOLD, PARROT, RANI, signs, smooth, STEEL, TAU, TEAL, VERMILION, WHITE, WOOD, type SignSpec, type V3 } from './scenery/islamabad-kit';

const SIDES = [-1, 1];

/** Soft puffs that grow, rise and shrink away. */
function steam(kit: Kit, from: V3, drift: V3, size: number, count: number, color = WHITE): Tick {
  const puffs = Array.from({ length: count }, () => kit.joint(from, () => kit.ball(size, color, [0, 0, 0], 1, 1, undefined, { glow: 0.3 })));
  return (t) => puffs.forEach((puff, i) => {
    const age = (t * 0.42 + i / count) % 1;
    puff.position.set(from[0] + drift[0] * age + Math.sin(age * 5 + i) * 0.09, from[1] + drift[1] * age, from[2] + drift[2] * age);
    puff.scale.setScalar(0.05 + Math.sin(Math.PI * age) * (0.55 + age * 0.75));
  });
}

const makers: Record<SpecialId, (kit: Kit, ticks: Tick[]) => SignSpec[]> = {
  /** A kettle bigger than the man who owns it. */
  chai(kit, ticks) {
    kit.tube(0.62, 0.68, 0.46, ['#ff8a5c', '#c8402f'], [-0.25, 0.23, -0.25], undefined, 10);
    for (let i = 0; i < 6; i += 1) kit.box([0.2, 0.05, 0.05], CREAM, [-0.25 + Math.cos(i * 1.05) * 0.64, 0.14 + (i % 2) * 0.16, -0.25 + Math.sin(i * 1.05) * 0.64], [0, -i * 1.05 + Math.PI / 2, 0]);
    for (let i = 0; i < 3; i += 1) kit.cone(0.13, 0.3, i % 2 ? '#ffe04a' : '#ff7a1f', [-0.45 + i * 0.2, 0.44, 0.33], undefined, 5, { glow: 1.6 });
    let lid!: THREE.Bone;
    const pot = kit.joint([-0.25, 0.46, -0.25], () => {
      kit.lathe([[0.52, 0], [0.7, 0.14], [0.76, 0.42], [0.66, 0.8], [0.4, 1.02]], ['#3f8ff0', '#1f4fc0'], [0, 0, 0], 16);
      kit.ring(0.77, 0.04, MARIGOLD, [0, 0.42, 0], [Math.PI / 2, 0, 0], 18);
      for (let i = 0; i < 8; i += 1) {
        const a = (i / 8) * TAU;
        kit.at([Math.cos(a) * 0.72, 0.62, Math.sin(a) * 0.72], [0, -a + Math.PI / 2, 0], () => {
          kit.tube(0.13, 0.13, 0.05, i % 2 ? RANI : CREAM, [0, 0, 0], [Math.PI / 2 - 0.2, 0, 0], 6);
          kit.tube(0.05, 0.05, 0.08, MARIGOLD, [0, 0, 0], [Math.PI / 2 - 0.2, 0, 0], 5);
        });
      }
      kit.tube(0.09, 0.19, 0.78, ['#5fa8ff', '#1f4fc0'], [0.86, 0.72, 0.2], [0.1, -0.2, -0.72], 8);
      kit.ring(0.62, 0.055, VERMILION, [0, 0.98, 0], undefined, 14, Math.PI);
      lid = kit.joint([0, 1.02, 0], () => {
        kit.tube(0.2, 0.44, 0.16, ['#7fbcff', '#2a5bd7'], [0, 0.08, 0], undefined, 12);
        kit.ball(0.11, MARIGOLD, [0, 0.24, 0]);
      });
    });
    ticks.push(steam(kit, [0.92, 1.62, 0], [0.12, 1.25, 0.1], 0.2, 5));
    const man = folk(kit, [0.62, 0, 0.42], 0.15, 1.05, { kameez: [CREAM, '#ffe0a3'], vest: PARROT, hat: 'topi', hatColor: WHITE, tache: true, wide: 1.15 }, () => {
      kit.tube(0.1, 0.07, 0.15, '#d9f4ff', [-0.04, 0, 0.08], undefined, 7);
    });
    const pour = kit.joint([0.62, 0.7, 0.86], () => kit.tube(0.03, 0.03, 0.8, '#c9773a', [0, 0.36, 0], undefined, 5));
    kit.box([1.2, 0.1, 0.44], WOOD, [-0.35, 0.5, 0.72]);
    for (const x of [-0.85, 0.15]) kit.box([0.1, 0.48, 0.36], DARKWOOD, [x, 0.24, 0.72]);
    for (let i = 0; i < 4; i += 1) {
      kit.tube(0.095, 0.07, 0.2, ['#e09a55', '#c9773a'], [-0.8 + i * 0.28, 0.65, 0.72], undefined, 7);
      kit.tube(0.097, 0.095, 0.035, CREAM, [-0.8 + i * 0.28, 0.76, 0.72], undefined, 7);
    }
    ticks.push((t) => {
      const lift = 0.5 + 0.5 * Math.sin(t * 1.5);
      man.right.rotation.set(-1.7 - lift * 0.9, 0, -0.35);
      man.left.rotation.set(-0.75, 0, 0.35);
      man.head.rotation.y = Math.sin(t * 0.7) * 0.25;
      pour.scale.y = 0.45 + lift * 0.8;
      pot.rotation.z = Math.sin(t * 13) * 0.008;
      lid.position.y = 1.02 + Math.max(0, Math.sin(t * 7)) * 0.06;
      lid.rotation.z = Math.sin(t * 9) * 0.06;
    });
    for (const x of [-1, 0.5]) kit.tube(0.04, 0.05, 2.3, WHITE, [x, 1.15, -0.85], undefined, 5);
    return [{ text: 'CHAI', size: [1.75, 0.55], at: [-0.25, 2.42, -0.78], turn: [-0.3, 0, 0], board: VERMILION, ink: '#ffe08a' }];
  },

  /** The law never sleeps. This officer does. */
  naka(kit, ticks) {
    kit.box([0.95, 1.5, 0.75], ['#5fa8ff', COBALT], [-0.5, 0.75, -0.5]);
    kit.box([0.62, 0.55, 0.05], '#bfe6ff', [-0.5, 1.02, -0.11]);
    kit.box([1.2, 0.13, 1], WHITE, [-0.5, 1.56, -0.45]);
    for (let i = 0; i < 6; i += 1) kit.box([0.2, 0.14, 0.04], i % 2 ? VERMILION : '#ffe04a', [-1 + i * 0.2, 1.56, 0.07]);
    const beacon = kit.joint([-0.5, 1.74, -0.45], () => {
      kit.ball(0.2, VERMILION, [0.1, 0, 0], [0.7, 0.9, 1], 1, undefined, { glow: 0.7 });
      kit.ball(0.2, COBALT, [-0.1, 0, 0], [0.7, 0.9, 1], 1, undefined, { glow: 0.7 });
    });
    kit.box([0.6, 0.08, 0.5], WOOD, [0.45, 0.42, -0.1]);
    kit.box([0.6, 0.7, 0.07], WOOD, [0.45, 0.72, -0.38], [-0.2, 0, 0]);
    for (const x of [0.2, 0.7]) kit.box([0.07, 0.42, 0.42], DARKWOOD, [x, 0.21, -0.1]);
    const officer = folk(kit, [0.45, 0.42, -0.08], 0, 1.35, { kameez: ['#3f6fd8', '#29407a'], shalwar: '#29407a', hat: 'cap', hatColor: '#29407a', tache: true, sit: true, wide: 1.45 }, () => kit.tube(0.035, 0.035, 0.95, WOOD, [0.02, -0.12, 0.15], [0.5, 0, 0], 5));
    kit.box([0.12, 0.09, 0.05], MARIGOLD, [0.62, 1.02, 0.28]);
    const snores = [0, 1, 2].map((i) => kit.joint([0, 0, 0], () => {
      const s = 0.11 + i * 0.035;
      for (const y of [-1, 1]) kit.box([s * 2, s * 0.5, 0.07], WHITE, [0, y * s, 0], undefined, { glow: 0.5 });
      kit.box([s * 2.5, s * 0.5, 0.07], WHITE, [0, 0, 0], [0, 0, 0.8], { glow: 0.5 });
    }));
    // Barrier across the front.
    kit.tube(0.11, 0.14, 0.9, ['#ffe04a', MARIGOLD], [-0.86, 0.45, 0.66], undefined, 8);
    const arm = kit.joint([-0.86, 0.82, 0.66], () => {
      for (let i = 0; i < 8; i += 1) kit.box([0.235, 0.15, 0.12], i % 2 ? WHITE : VERMILION, [0.02 + i * 0.235, 0, 0]);
      kit.box([0.28, 0.3, 0.24], INK, [-0.18, 0, 0]);
    });
    kit.tube(0.2, 0.2, 0.55, [VERMILION, '#b81f2e'], [0.86, 0.28, 0.42], undefined, 9);
    kit.tube(0.205, 0.205, 0.12, WHITE, [0.86, 0.32, 0.42], undefined, 9, undefined, true);
    ticks.push((t) => {
      const breath = Math.sin(t * 1.5);
      officer.body.scale.set(1 + breath * 0.03, 1, 1 + breath * 0.04);
      // Head thrown back, so the whole table can see him snore.
      officer.head.rotation.set(-0.42 - breath * 0.1, 0.1, 0.22);
      officer.right.rotation.x = -0.5;
      officer.left.rotation.set(-0.35, 0, 0.25);
      beacon.rotation.y = t * 1.8;
      const lift = t % 9;
      arm.rotation.z = lift < 3 ? smooth(0, 1, lift) * smooth(3, 2.4, lift) * 1.05 : 0;
      snores.forEach((letter, i) => {
        const age = (t * 0.3 + i / 3) % 1;
        letter.position.set(0.75 + age * 0.3 + Math.sin(age * 7) * 0.07, 1.65 + age * 0.95, 0.1);
        letter.rotation.z = Math.sin(age * 6 + i) * 0.3;
        letter.scale.setScalar(Math.max(0.01, Math.sin(age * Math.PI)) * 1.25);
      });
    });
    return [{ text: 'NAKA', size: [1.5, 0.5], at: [-0.45, 2.24, -0.4], turn: [-0.3, 0, 0], board: '#ffe04a', ink: VERMILION, shade: WHITE, trim: INK }];
  },

  /** One pole, forty connections, no electricity. */
  loadshedding(kit, ticks) {
    const random = chance(9);
    kit.tube(0.1, 0.16, 3.1, ['#ffd9b0', '#c98a6a'], [0, 1.55, -0.2], undefined, 7);
    for (const y of [2.45, 2.95]) {
      kit.box([1.9, 0.11, 0.13], [WOOD, DARKWOOD], [0, y, -0.2]);
      for (let i = 0; i < 6; i += 1) kit.tube(0.05, 0.08, 0.18, i % 2 ? '#7ee0ff' : WHITE, [-0.86 + i * 0.344, y + 0.14, -0.2], undefined, 6);
    }
    // The famous knot.
    const wires = [VERMILION, INK, COBALT, MARIGOLD, PARROT, RANI, INK, '#8a4fd0'];
    for (let i = 0; i < 16; i += 1) {
      let from: V3 = [-0.86 + (i % 6) * 0.344, (i % 2 ? 2.45 : 2.95) + 0.2, -0.2];
      const swirl = random() * TAU;
      for (let k = 1; k <= 4; k += 1) {
        const a = swirl + k * 1.7;
        const to: V3 = k === 4 ? [(random() - 0.5) * 1.7, 1.75 + random() * 0.9, (random() - 0.5) * 0.7] : [Math.cos(a) * (0.32 + random() * 0.3), 1.95 + random() * 0.55, -0.1 + Math.sin(a) * 0.35];
        kit.rod(from, to, 0.024, wires[i % wires.length]);
        from = to;
      }
    }
    // Transformer with cooling fins and a scorch mark.
    kit.box([0.72, 0.78, 0.55], ['#4fd0a0', '#1f8f78'], [0.46, 1.4, 0.16]);
    for (let i = 0; i < 5; i += 1) kit.box([0.06, 0.62, 0.68], '#2fae8c', [0.2 + i * 0.13, 1.38, 0.16]);
    for (const x of [0.28, 0.62]) kit.tube(0.05, 0.08, 0.24, CREAM, [x, 1.9, 0.16], undefined, 6);
    kit.cut([[0.02, 0.24], [-0.13, -0.03], [-0.01, -0.03], [-0.05, -0.25], [0.14, 0.06], [0.02, 0.06]], 0.05, '#ffe04a', [0.46, 1.42, 0.53], undefined, { glow: 0.6 });
    const spark = kit.joint([0.3, 2.06, 0.2], () => {
      for (let i = 0; i < 6; i += 1) kit.at([0, 0, 0], [0, 0, (i / 6) * TAU], () => kit.add(new THREE.ConeGeometry(0.06, 0.4, 4), i % 2 ? '#fff6b0' : '#7ee0ff', [0, 0.22, 0], undefined, 1, { glow: 1 }));
      kit.ball(0.11, WHITE, [0, 0, 0], 1, 0, undefined, { glow: 1 });
    });
    ticks.push(steam(kit, [0.62, 2, 0.16], [0.2, 0.9, 0], 0.13, 3, '#8a7fb0'));
    // A crow that should have sat somewhere else.
    const crow = kit.joint([-0.78, 3.1, -0.2], () => {
      kit.ball(0.2, '#2f2a4a', [0, 0.18, 0], [0.9, 1, 1.1]);
      kit.ball(0.14, '#2f2a4a', [0, 0.42, 0.08]);
      kit.cone(0.05, 0.18, MARIGOLD, [0, 0.41, 0.26], [Math.PI / 2, 0, 0], 4);
      for (const side of SIDES) kit.ball(0.055, WHITE, [side * 0.07, 0.47, 0.18], 1, 0);
      for (let i = 0; i < 6; i += 1) kit.cone(0.04, 0.24, '#2f2a4a', [Math.cos(i * 1.05) * 0.12, 0.6, 0.04 + Math.sin(i * 1.05) * 0.1], [Math.sin(i * 1.05) * 0.6, 0, -Math.cos(i * 1.05) * 0.6], 3);
    });
    // Uncle in his vest, with a hand fan and a candle.
    kit.box([0.5, 0.3, 0.42], [WOOD, DARKWOOD], [-0.5, 0.15, 0.45]);
    const uncle = folk(kit, [-0.5, 0.36, 0.48], 0.2, 1.2, { kameez: WHITE, shalwar: '#7fb0ff', hair: '#e8e8f0', tache: true, sit: true, wide: 1.35 }, () => {
      kit.rod([0, 0, 0], [0, 0.1, 0.25], 0.025, WOOD, 4);
      kit.tube(0.2, 0.2, 0.03, RANI, [0, 0.18, 0.42], [1.2, 0, 0], 9);
      kit.tube(0.1, 0.1, 0.04, MARIGOLD, [0, 0.18, 0.42], [1.2, 0, 0], 7);
    });
    kit.tube(0.07, 0.08, 0.3, CREAM, [0.3, 0.15, 0.72], undefined, 6);
    const flame = kit.joint([0.3, 0.3, 0.72], () => kit.cone(0.06, 0.22, '#ffd23f', [0, 0.1, 0], undefined, 5, { glow: 1 }));
    ticks.push((t) => {
      // One slow pop every few seconds. Never a strobe.
      const beat = t % 3.6;
      const pop = beat < 0.7 ? Math.sin((beat / 0.7) * Math.PI) : 0;
      spark.scale.setScalar(0.02 + pop * 1.35);
      spark.rotation.z = Math.floor(t / 3.6) * 0.7;
      crow.position.y = 3.1 + pop * 0.3;
      crow.rotation.y = Math.sin(t * 0.8) * 0.6;
      uncle.right.rotation.set(-1.5, 0, -0.25 + Math.sin(t * 6) * 0.35);
      uncle.head.rotation.set(-0.28, 0.35 + Math.sin(t * 0.6) * 0.15, 0);
      flame.scale.set(1, 1 + Math.sin(t * 7) * 0.15, 1);
    });
    return [{ text: 'BATTI GUL', size: [1.55, 0.42], at: [0.22, 3.36, -0.12], turn: [-0.35, 0, -0.07], board: INK, ink: '#ffe04a', trim: VERMILION }];
  },

  /** She already knows your salary. */
  rishta(kit, ticks) {
    const gold = '#ffc93d';
    kit.box([2.02, 0.42, 0.85], [TEAL, '#0f7f95'], [0, 0.34, -0.2]);
    kit.box([1.74, 0.16, 0.8], ['#5fdcec', '#29b9cf'], [0, 0.6, -0.14]);
    kit.cut([[-0.95, 0], [0.95, 0], [1, 0.62], [0.62, 0.86], [0.3, 0.8], [0, 1.05], [-0.3, 0.8], [-0.62, 0.86], [-1, 0.62]], 0.2, ['#29b9cf', '#0f7f95'], [0, 0.5, -0.62], [-0.12, 0, 0]);
    for (const [x, y] of [[-0.6, 1.12], [0, 1.3], [0.6, 1.12]]) kit.ball(0.06, gold, [x, y, -0.55], 1, 0);
    for (const side of SIDES) {
      kit.tube(0.18, 0.18, 0.9, ['#5fdcec', '#0f7f95'], [side * 0.95, 0.72, -0.18], [Math.PI / 2, 0, 0], 10);
      kit.tube(0.1, 0.1, 0.94, gold, [side * 0.95, 0.72, -0.18], [Math.PI / 2, 0, 0], 8);
      kit.tube(0.06, 0.09, 0.16, gold, [side * 0.85, 0.08, 0.1], undefined, 6);
    }
    // Aunty has her own shape, so she is not built from the common people.
    let head!: THREE.Bone;
    let wave!: THREE.Bone;
    let fan!: THREE.Bone;
    const body = kit.joint([-0.12, 0.66, 0.02], () => {
      kit.lathe([[0.66, 0], [0.62, 0.28], [0.44, 0.62], [0.42, 0.82], [0.18, 1.04]], ['#ff5fae', '#c01f7a'], [0, 0, 0], 12);
      kit.ball(0.36, ['#ff5fae', '#d0288a'], [0, 0.72, 0.14], [1.15, 0.8, 0.8]);
      for (let i = 0; i < 9; i += 1) kit.ball(0.05, gold, [Math.cos((i / 9) * TAU) * 0.64, 0.1, Math.sin((i / 9) * TAU) * 0.64], 1, 0, undefined, { glow: 0.5 });
      for (const side of SIDES) {
        kit.box([0.24, 0.22, 0.62], '#a81a6a', [side * 0.24, 0.02, 0.5]);
        kit.tube(0.1, 0.12, 0.5, '#a81a6a', [side * 0.24, -0.28, 0.76], undefined, 7);
        kit.box([0.15, 0.1, 0.3], gold, [side * 0.24, -0.58, 0.84]);
      }
      // Dupatta over one shoulder.
      kit.cut([[-0.5, -0.45], [-0.2, -0.52], [0.36, 0.42], [0.12, 0.5]], 0.07, ['#ffe04a', MARIGOLD], [0, 0.62, 0.44], [-0.25, 0, 0]);
      kit.flag(0.95, 0.34, ['#ffe04a', MARIGOLD], [0.3, 0.98, -0.1], [0, 0.5, -1.05], 0.08);
      head = kit.joint([0, 1.12, 0.04], () => {
        kit.ball(0.33, '#f0b98a', [0, 0.2, 0], [1, 1.02, 0.95], 2);
        // Hair with its own postcode.
        kit.ball(0.44, ['#7a2f1f', '#4a1810'], [0, 0.56, -0.12], [1.12, 0.98, 0.95], 1);
        kit.ball(0.27, ['#8f3f28', '#5a2016'], [0, 0.94, -0.12], [1, 0.8, 1], 1);
        for (const side of SIDES) {
          kit.ball(0.2, '#5a2016', [side * 0.33, 0.2, -0.1], [0.7, 1.4, 0.9], 1);
          kit.tube(0.15, 0.15, 0.05, INK, [side * 0.15, 0.25, 0.3], [Math.PI / 2, 0, 0], 10);
          kit.tube(0.115, 0.115, 0.06, '#9a5cff', [side * 0.15, 0.25, 0.31], [Math.PI / 2, 0, 0], 10, { glow: 0.25 });
          kit.ball(0.07, '#ff8f8f', [side * 0.2, 0.08, 0.26], [1, 0.8, 0.4], 0);
          kit.ball(0.07, gold, [side * 0.35, -0.03, 0.08], [0.8, 1.6, 0.8], 0, undefined, { glow: 0.4 });
        }
        kit.box([0.1, 0.03, 0.04], INK, [0, 0.27, 0.33]);
        kit.cut([[-0.13, 0.03], [-0.04, 0.06], [0, 0.03], [0.04, 0.06], [0.13, 0.03], [0, -0.09]], 0.06, '#e0102f', [0, 0.02, 0.33]);
        kit.ball(0.12, RANI, [0.3, 0.72, 0.14], 1, 0);
      });
      wave = kit.joint([-0.42, 0.88, 0.06], () => {
        kit.tube(0.12, 0.1, 0.55, '#ff5fae', [-0.05, 0.26, 0], [0, 0, 0.18], 7);
        kit.ball(0.11, '#f0b98a', [-0.1, 0.6, 0]);
        for (let i = 0; i < 4; i += 1) kit.ring(0.1, 0.022, i % 2 ? gold : PARROT, [-0.075 - i * 0.006, 0.38 + i * 0.045, 0], [Math.PI / 2, 0, 0], 8);
      });
      // A hand of candidates, every one of them a doctor or an engineer.
      fan = kit.joint([0.36, 0.62, 0.52], () => {
        kit.ball(0.11, '#f0b98a', [0, 0, 0]);
        [-0.55, -0.1, 0.35].forEach((a, i) => kit.at([0, 0, i * 0.035], [-0.2, 0, -a], () => {
          kit.box([0.36, 0.48, 0.025], WHITE, [0, 0.34, 0]);
          kit.box([0.29, 0.34, 0.03], [TEAL, MARIGOLD, PARROT][i], [0, 0.38, 0.004]);
          kit.ball(0.08, ['#c98a5b', '#e0a878', '#8d5433'][i], [0, 0.42, 0.02], [1, 1.1, 0.4], 0);
          kit.box([0.2, 0.1, 0.03], [INK, VERMILION, COBALT][i], [0, 0.27, 0.012]);
        }));
      });
    });
    // The handbag gets its own seat.
    kit.at([0.74, 0.02, 0.52], -0.15, () => {
      kit.cut([[-0.44, 0], [0.44, 0], [0.35, 0.68], [-0.35, 0.68]], 0.42, [VERMILION, '#b8152c']);
      kit.box([0.76, 0.24, 0.46], '#ff6a5c', [0, 0.58, 0]);
      kit.ball(0.1, gold, [0, 0.48, 0.24], 1, 1, undefined, { glow: 0.4 });
      kit.ring(0.27, 0.045, gold, [0, 0.7, 0], undefined, 12, Math.PI);
      for (const x of [-0.26, 0.26]) kit.ball(0.045, gold, [x, 0.14, 0.22], 1, 0);
    });
    ticks.push((t) => {
      body.rotation.z = Math.sin(t * 1.6) * 0.035;
      head.rotation.set(Math.sin(t * 1.9) * 0.05, Math.sin(t * 0.8) * 0.3, Math.sin(t * 1.6) * 0.09);
      wave.rotation.z = 0.35 + Math.sin(t * 5) * 0.3 * (Math.sin(t * 0.7) > -0.2 ? 1 : 0.15);
      fan.rotation.set(0, Math.sin(t * 1.2) * 0.12, Math.sin(t * 1.2) * 0.1);
    });
    return [];
  },

  /** Painted wheel, locked box, everybody's money. */
  committee(kit, ticks) {
    const colors = [VERMILION, MARIGOLD, PARROT, CREAM, COBALT, RANI, TEAL, '#ffe04a'];
    kit.box([1.7, 0.14, 0.7], ['#8a4fd0', '#5a2f9a'], [0, 0.07, -0.3]);
    for (const side of SIDES) kit.box([0.14, 1.7, 0.16], [MARIGOLD, '#e07a1f'], [side * 0.42, 0.85, -0.42], [0, 0, side * 0.26]);
    const [r, high] = [1.02, 1.62];
    let wheel!: THREE.Bone;
    kit.at([0, high, -0.16], [-0.14, 0, 0], () => {
      wheel = kit.joint([0, 0, 0], () => {
        kit.tube(r, r, 0.14, DARKWOOD, [0, 0, 0], [Math.PI / 2, 0, 0], 24);
        colors.forEach((color, i) => {
          const a = (i / 8) * TAU;
          kit.add(new THREE.CircleGeometry(r * 0.93, 4, a, TAU / 8), color, [0, 0, 0.08]);
          kit.at([0, 0, 0.1], [0, 0, a + TAU / 16], () => {
            // A coin or a flower on each slice, no words needed.
            if (i % 2) for (let k = 0; k < 5; k += 1) kit.ball(0.055, i === 1 ? VERMILION : RANI, [r * 0.66 + Math.cos(k * 1.257) * 0.08, Math.sin(k * 1.257) * 0.08, 0], [1, 1, 0.4], 0);
            else {
              kit.tube(0.13, 0.13, 0.04, '#ffc93d', [r * 0.66, 0, 0], [Math.PI / 2, 0, 0], 10);
              kit.box([0.035, 0.13, 0.05], '#a8601f', [r * 0.66, 0, 0.005]);
            }
          });
          kit.tube(0.04, 0.04, 0.16, WHITE, [Math.cos(a) * r * 0.93, Math.sin(a) * r * 0.93, 0.12], [Math.PI / 2, 0, 0], 6);
        });
        kit.tube(0.2, 0.24, 0.12, MARIGOLD, [0, 0, 0.13], [Math.PI / 2, 0, 0], 10);
        kit.ball(0.11, VERMILION, [0, 0, 0.2]);
      });
      kit.ring(r + 0.04, 0.075, VERMILION, [0, 0, 0], undefined, 26);
      for (let i = 0; i < 16; i += 1) kit.ball(0.06, i % 2 ? BULB : WHITE, [Math.cos((i / 16) * TAU) * (r + 0.04), Math.sin((i / 16) * TAU) * (r + 0.04), 0.1], 1, 0, undefined, { glow: 1.9 });
      kit.cone(0.15, 0.36, WHITE, [0, r + 0.02, 0.2], [Math.PI, 0, 0], 4);
    });
    // The box, too full to close.
    const lid = kit.joint([0.1, 0.56, 0.36], () => {
      kit.box([0.96, 0.1, 0.56], ['#6fe0a0', PARROT], [0, 0.05, 0.26]);
      kit.box([0.3, 0.03, 0.06], INK, [0, 0.11, 0.26]);
    });
    kit.box([0.92, 0.5, 0.54], [PARROT, '#0f6f3f'], [0.1, 0.29, 0.62]);
    for (const x of [-0.3, 0.5]) kit.box([0.1, 0.52, 0.57], MARIGOLD, [x, 0.29, 0.62]);
    kit.box([0.2, 0.2, 0.08], '#ffc93d', [0.1, 0.32, 0.91]);
    kit.ring(0.075, 0.025, STEEL, [0.1, 0.43, 0.91], undefined, 8, Math.PI);
    const notes: [number, string][] = [[-0.26, '#ff9fb0'], [-0.02, '#9be8a8'], [0.22, '#9fd8ff'], [0.44, '#ffd98a']];
    notes.forEach(([x, color], i) => kit.box([0.22, 0.24, 0.02], color, [x, 0.62, 0.86], [0.45, 0, (i - 1.5) * 0.16]));
    for (const [x, y, z] of [[-0.62, 0.05, 0.72], [-0.6, 0.12, 0.7], [-0.72, 0.05, 0.48], [0.82, 0.05, 0.62]] as V3[]) kit.tube(0.13, 0.13, 0.07, '#ffc93d', [x, y, z], undefined, 9);
    ticks.push((t) => {
      // Spins hard, slows down, rests, and starts again.
      const round = Math.floor(t / 7);
      const p = Math.min(1, (t % 7) / 5);
      wheel.rotation.z = -(round * 2.3 + (1 - (1 - p) ** 3) * (TAU * 2 + 2.3));
      lid.rotation.x = -0.3 - Math.abs(Math.sin(t * 2.4)) * 0.1;
    });
    return [];
  },
};

const still = calm();

export const makeSpecial: MakeSpecial = (special) => {
  const kit = new Kit(false, true);
  const ticks: Tick[] = [];
  const boards = makers[special](kit, ticks);
  const root = kit.build();
  if (boards.length) root.add(signs(kit, boards, 0.35));
  let first = true;
  return {
    root,
    update(t, dt) {
      if (still && !first) return;
      first = false;
      clock.value = t;
      for (const tick of ticks) tick(t, dt);
    },
    dispose: () => kit.dispose(),
  };
};
