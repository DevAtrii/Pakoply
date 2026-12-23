import * as THREE from 'three';
import { CITIES } from '../content/cities';
import type { CityId } from '../content/types';
import type { MakeGate } from './contract';
import { garland, pine, type Tick } from './scenery/islamabad-cast';
import { BULB, calm, clock, COBALT, CREAM, INK, Kit, MARIGOLD, PARROT, RANI, signs, STEEL, TAU, TEAL, VERMILION, WHITE, WOOD, type Paint, type V3 } from './scenery/islamabad-kit';

/** Pillars stand from here outwards, so vehicles have 2.6 of free width. */
const INNER = 1.36;
const SIDES = [-1, 1];

interface Style {
  letters: { board: string; ink: string; shade: string; trim: string };
  /** Height of the middle of the painted beam and of the board on top. */
  beam: number;
  crown: number;
  /** Width of the board on top. Short names leave room for the towers beside it. */
  wide: number;
  build(kit: Kit, ticks: Tick[]): void;
  /** Things that ride on the board and turn with it. y = 0 is its upper edge. */
  rider?(kit: Kit, ticks: Tick[]): void;
}

const block = (kit: Kit, size: V3, paint: Paint, at: V3, turn?: V3) => kit.box(size, paint, at, turn);

const styles: Record<CityId, Style> = {
  /** Red brick towers, cream lattice, little white domes and a kite that got stuck. */
  lahore: {
    letters: { board: '#a81f2a', ink: '#ffe08a', shade: '#4a0b12', trim: CREAM },
    beam: 2.86,
    crown: 4.05,
    wide: 2.6,
    build(kit) {
      for (const side of SIDES) {
        const z = side * (INNER + 0.42);
        kit.tube(0.46, 0.52, 3.1, ['#e2543f', '#b8352b'], [0, 1.55, z], [0, Math.PI / 8, 0], 8);
        for (let i = 0; i < 6; i += 1) kit.tube(0.5, 0.505, 0.045, '#ffc9a0', [0, 0.3 + i * 0.42, z], [0, Math.PI / 8, 0], 8, undefined, true);
        kit.tube(0.66, 0.5, 0.22, CREAM, [0, 3.18, z], [0, Math.PI / 8, 0], 8);
        for (let i = 0; i < 8; i += 1) kit.cone(0.13, 0.3, '#e2543f', [Math.cos((i / 8) * TAU) * 0.54, 3.42, z + Math.sin((i / 8) * TAU) * 0.54], undefined, 4);
        for (let i = 0; i < 4; i += 1) kit.tube(0.04, 0.05, 0.5, CREAM, [Math.cos(i * 1.571 + 0.785) * 0.28, 3.52, z + Math.sin(i * 1.571 + 0.785) * 0.28], undefined, 5);
        kit.lathe([[0.42, 0], [0.45, 0.12], [0.36, 0.34], [0.14, 0.52], [0.03, 0.62], [0, 0.8]], [WHITE, '#ffd9c0'], [0, 3.76, z], 10);
        // Lattice panels on the faces the traffic sees.
        for (const face of SIDES) {
          const x = face * 0.49;
          block(kit, [0.05, 1.1, 0.5], CREAM, [x, 1.5, z]);
          for (let i = 0; i < 3; i += 1) for (let j = 0; j < 5; j += 1) block(kit, [0.07, 0.11, 0.09], '#8a1f2b', [x, 1.08 + j * 0.21, z - 0.15 + i * 0.15], [0.785, 0, 0]);
        }
      }
      block(kit, [0.8, 0.86, INNER * 2 + 0.2], ['#e2543f', '#c23a2e'], [0, 2.86, 0]);
      for (let i = 0; i < 7; i += 1) kit.cone(0.17, 0.34, CREAM, [0, 3.44, -1.2 + i * 0.4], undefined, 4);
      for (const x of [-0.46, 0.46]) garland(kit, [x, 2.5, -1.34], [x, 2.5, 1.34], -0.06, 9, false);
    },
    rider(kit, ticks) {
      const kite = kit.joint([0.75, 0.1, 0], () => {
        kit.cut([[0, -0.45], [0.36, 0], [0, 0.36], [-0.36, 0]], 0.03, MARIGOLD, [0, 0.5, 0]);
        kit.cut([[0, -0.45], [0.18, 0], [0, 0.36], [-0.18, 0]], 0.05, RANI, [0, 0.5, 0]);
        kit.flag(0.7, 0.12, PARROT, [0, 0.06, 0], [0, 0, -0.9], 0.3);
      });
      ticks.push((t) => kite.rotation.set(Math.sin(t * 1.6) * 0.25, Math.sin(t * 0.9) * 0.7, Math.sin(t * 2.1) * 0.3));
    },
  },

  /** Two curling waves hold up the front of a painted bus. */
  karachi: {
    letters: { board: COBALT, ink: WHITE, shade: '#0b1f5a', trim: MARIGOLD },
    beam: 2.86,
    crown: 4.1,
    wide: 3.9,
    build(kit, ticks) {
      for (const side of SIDES) {
        kit.at([0, 0, side * (INNER + 0.5)], side > 0 ? Math.PI / 2 : -Math.PI / 2, () => {
          // The crest rolls outwards, away from the traffic.
          kit.cut([[-0.75, 0], [0.48, 0], [0.42, 0.9], [0.4, 1.9], [0.44, 2.5], [0.1, 2.9], [-0.42, 2.96], [-0.86, 2.6], [-0.92, 2.15], [-0.72, 1.86], [-0.5, 1.98], [-0.5, 2.3], [-0.3, 2.36], [-0.16, 2.08], [-0.24, 1.4], [-0.5, 0.7]], 0.9, ['#5fd6ff', '#1f5fd0']);
          for (const [x, y, r] of [[-0.88, 2.3, 0.15], [-0.86, 2.62, 0.17], [-0.6, 2.88, 0.18], [-0.24, 3, 0.17], [0.1, 2.92, 0.15], [-0.68, 1.92, 0.12]]) for (const z of [-0.28, 0.24]) kit.ball(r, WHITE, [x, y, z], 1, 0);
          for (let i = 0; i < 3; i += 1) block(kit, [0.1, 0.55, 0.93], WHITE, [-0.02 - i * 0.16, 0.8 - i * 0.12, 0], [0, 0, 0.25]);
          for (let i = 0; i < 6; i += 1) kit.ball(0.17, ['#ffffff', '#9fe6ff'], [-0.7 + i * 0.24, 0.1, (i % 2 ? 1 : -1) * 0.42], 1, 0);
        });
        // Anchors, big enough to read from the other side of the board.
        for (const face of SIDES) kit.at([face * 0.52, 1.35, side * (INNER + 0.46)], face * (Math.PI / 2), () => {
          block(kit, [0.11, 0.9, 0.09], MARIGOLD, [0, 0, 0]);
          block(kit, [0.5, 0.1, 0.09], MARIGOLD, [0, 0.27, 0]);
          kit.ring(0.12, 0.04, MARIGOLD, [0, 0.55, 0], undefined, 10);
          kit.ring(0.33, 0.055, MARIGOLD, [0, -0.12, 0], [0, 0, Math.PI], 9, Math.PI);
        });
      }
      block(kit, [0.86, 0.84, INNER * 2 + 0.1], ['#ff7a3d', VERMILION], [0, 2.86, 0]);
      for (const x of [-0.45, 0.45]) {
        block(kit, [0.06, 0.1, INNER * 2 + 0.1], STEEL, [x, 2.46, 0]);
        for (const z of [-1.12, 1.12]) kit.ball(0.14, '#fff3b0', [x, 3.42, z], [0.7, 1, 1], 1, undefined, { glow: 0.8 });
      }
      // Round mirrors on stalks, as on every bus that takes itself seriously.
      for (const side of SIDES) for (const x of [-0.5, 0.5]) {
        kit.rod([x, 3.1, side * 1.4], [x * 1.5, 3.5, side * 2.05], 0.03, STEEL, 4);
        kit.tube(0.2, 0.2, 0.06, MARIGOLD, [x * 1.55, 3.6, side * 2.1], [0, 0, Math.PI / 2], 10);
        kit.tube(0.15, 0.15, 0.08, '#d9f4ff', [x * 1.55, 3.6, side * 2.1], [0, 0, Math.PI / 2], 10, { glow: 0.3 });
      }
      const beads = Array.from({ length: 10 }, (_, i) => kit.joint([(i % 2 ? 1 : -1) * 0.47, 2.44, -1.17 + Math.floor(i / 2) * 0.58], () => {
        kit.cone(0.09, 0.2, [RANI, MARIGOLD, PARROT, WHITE, TEAL][Math.floor(i / 2)], [0, -0.06, 0], [Math.PI, 0, 0], 5);
      }));
      ticks.push((t) => beads.forEach((bead, i) => (bead.rotation.x = Math.sin(t * 3 + i) * 0.35)));
    },
    rider(kit, ticks) {
      const gull = kit.joint([-1.1, 0, 0], () => {
        kit.ball(0.2, WHITE, [0, 0.06, 0], [1.4, 0.8, 0.8]);
        kit.ball(0.12, WHITE, [0.24, 0.24, 0]);
        kit.cone(0.05, 0.18, MARIGOLD, [0.4, 0.23, 0], [0, 0, -Math.PI / 2], 4);
        block(kit, [0.34, 0.05, 0.3], '#8fa3c0', [-0.1, 0.16, 0], [0, 0, 0.15]);
      });
      ticks.push((t) => gull.rotation.set(0, Math.sin(t * 0.7) * 0.9, Math.max(0, Math.sin(t * 2.3)) * 0.25));
    },
  },

  /** Giant spools with turning thread, a roll of cloth on top and swags of fabric. */
  faisalabad: {
    letters: { board: '#6a2fb0', ink: '#ffe04a', shade: '#2a0f52', trim: MARIGOLD },
    beam: 2.9,
    crown: 4.32,
    wide: 4.3,
    build(kit, ticks) {
      const spools = SIDES.map((side) => {
        const z = side * (INNER + 0.46);
        const colors: [string, string] = side < 0 ? [RANI, '#ff8fc0'] : [TEAL, '#6fe0ee'];
        for (const y of [0.1, 2.36]) kit.tube(0.56, 0.56, 0.2, ['#e8b06a', WOOD], [0, y, z], undefined, 14);
        return kit.joint([0, 0, z], () => {
          for (let i = 0; i < 10; i += 1) kit.tube(0.42, 0.42, 0.2, colors[i % 2], [0, 0.3 + i * 0.204, 0], [0, 0, i % 2 ? 0.05 : -0.05], 12, undefined, true);
          for (let i = 0; i < 3; i += 1) block(kit, [0.07, 1.95, 0.05], WHITE, [Math.cos(i * 2.09) * 0.42, 1.22, Math.sin(i * 2.09) * 0.42], [0, -i * 2.09, 0]);
        });
      });
      block(kit, [0.7, 0.86, INNER * 2 + 1.9], [MARIGOLD, '#f07f1f'], [0, 2.9, 0]);
      // The roll of cloth along the top, each end showing its spiral.
      kit.tube(0.36, 0.36, INNER * 2 + 1.5, [RANI, '#c01f6a'], [0, 3.5, 0], [Math.PI / 2, 0, 0], 12);
      for (const side of SIDES) [[0.36, CREAM], [0.25, RANI], [0.14, CREAM]].forEach(([r, color], i) => kit.tube(r as number, r as number, 0.04, color as string, [0, 3.5, side * (2.12 + i * 0.02)], [Math.PI / 2, 0, 0], 12));
      const cloth: [string, string][] = [['#ff5fa2', RANI], ['#7ee0a0', PARROT], ['#7fb0ff', COBALT], ['#ff9a5c', VERMILION]];
      for (const x of [-0.42, 0.42]) for (let i = 0; i < 4; i += 1) {
        const z = -1.02 + i * 0.68;
        kit.cut([[-0.35, 0], [0.35, 0], [0.24, -0.17], [0, -0.23], [-0.24, -0.17]], 0.06, cloth[i], [x, 2.62, z], [0, Math.PI / 2, 0], { sway: -0.02 });
      }
      for (const side of SIDES) for (const x of [-0.3, 0.3]) kit.flag(0.95, 0.5, cloth[side > 0 ? 0 : 2], [x, 3.0, side * 2.36], [0, side > 0 ? -Math.PI / 2 : Math.PI / 2, -Math.PI / 2 + side * 0], 0.12);
      ticks.push((t) => spools.forEach((spool, i) => (spool.rotation.y = t * (i ? 0.9 : -0.9))));
    },
    rider(kit, ticks) {
      kit.at([-1.5, 0.35, 0], [0, 0, 0.5], () => {
        kit.tube(0.06, 0.015, 1.3, STEEL, [0, 0, 0], undefined, 6);
        kit.ring(0.1, 0.03, STEEL, [0, 0.72, 0], undefined, 8);
      });
      const bobbin = kit.joint([1.5, 0.05, 0], () => {
        for (const y of [0, 0.42]) kit.tube(0.26, 0.26, 0.07, '#e8b06a', [0, y, 0], undefined, 10);
        kit.tube(0.18, 0.18, 0.4, [VERMILION, '#ff9a5c'], [0, 0.21, 0], undefined, 8);
        block(kit, [0.05, 0.36, 0.05], WHITE, [0.18, 0.21, 0]);
      });
      ticks.push((t) => (bobbin.rotation.y = -t * 2.4));
    },
  },

  /** White glaze with blue flowers, pots on the towers and a sun that turns. */
  multan: {
    letters: { board: WHITE, ink: '#1f5fd0', shade: '#bfe9f5', trim: '#17a3b8' },
    beam: 2.86,
    crown: 4.05,
    wide: 2.6,
    build(kit) {
      const petal = (x: number, y: number, z: number, face: number, color: string) => {
        for (let i = 0; i < 4; i += 1) block(kit, [0.05, 0.2, 0.1], color, [x + face * 0.01, y + Math.cos((i * TAU) / 4) * 0.12, z + Math.sin((i * TAU) / 4) * 0.12], [(i * TAU) / 4, 0, 0]);
        block(kit, [0.08, 0.1, 0.1], MARIGOLD, [x + face * 0.01, y, z], [0.785, 0, 0]);
      };
      for (const side of SIDES) {
        const z = side * (INNER + 0.42);
        block(kit, [0.98, 2.7, 0.8], [WHITE, '#d6f3ff'], [0, 1.35, z]);
        for (const y of [0.12, 1.28, 2.44]) block(kit, [1.04, 0.2, 0.86], '#17a3b8', [0, y, z]);
        for (const y of [0.3, 1.1, 1.46, 2.26]) block(kit, [1.02, 0.07, 0.84], COBALT, [0, y, z]);
        for (const face of SIDES) for (const y of [0.7, 1.86]) petal(face * 0.5, y, z, face, y < 1 ? '#1f5fd0' : '#17a3b8');
        // Tall pottery jar.
        kit.lathe([[0.2, 0], [0.42, 0.3], [0.44, 0.52], [0.3, 0.8], [0.15, 0.95], [0.15, 1.12], [0.26, 1.24]], ['#3f8ff0', '#1f4fc0'], [0, 2.7, z], 12);
        for (const [r, y] of [[0.46, 0.42], [0.39, 0.66]]) kit.ring(r, 0.035, WHITE, [0, 2.7 + y, z], [Math.PI / 2, 0, 0], 12);
        for (let i = 0; i < 6; i += 1) kit.ball(0.07, i % 2 ? WHITE : '#7ee0ff', [Math.cos((i / 6) * TAU) * 0.42, 3.24, z + Math.sin((i / 6) * TAU) * 0.42], 1, 0);
      }
      block(kit, [0.84, 0.84, INNER * 2 + 0.1], ['#29b9cf', '#1590a6'], [0, 2.86, 0]);
      for (const x of [-0.44, 0.44]) for (let i = 0; i < 9; i += 1) kit.cut([[-0.15, 0], [0.15, 0], [0, -0.2]], 0.05, i % 2 ? COBALT : WHITE, [x, 2.5, -1.2 + i * 0.3], [0, Math.PI / 2, 0]);
    },
    rider(kit, ticks) {
      const rays = kit.joint([0, 0.52, 0], () => {
        for (let i = 0; i < 12; i += 1) kit.at([0, 0, 0], [0, 0, (i / 12) * TAU], () => kit.add(new THREE.ConeGeometry(0.11, i % 2 ? 0.34 : 0.24, 4), i % 2 ? '#ff8a1f' : '#ffd23f', [0, 0.62, 0], undefined, 1, { glow: 0.35 }));
      });
      kit.tube(0.5, 0.5, 0.24, '#ffc02e', [0, 0.52, 0], [Math.PI / 2, 0, 0], 16, { glow: 0.3 });
      for (const face of SIDES) {
        for (const x of [-0.17, 0.17]) kit.ball(0.07, INK, [x, 0.61, face * 0.13], [1, 1.2, 0.5], 0);
        kit.ring(0.19, 0.035, '#a8401f', [0, 0.49, face * 0.13], [0, 0, Math.PI], 8, Math.PI);
      }
      ticks.push((t) => (rays.rotation.z = t * 0.5));
    },
  },

  /** Slim white stone with a folded roof, pines in planters and one monkey swinging under the beam. */
  islamabad: {
    letters: { board: '#0f7a45', ink: WHITE, shade: '#04331c', trim: WHITE },
    beam: 2.86,
    crown: 4.1,
    wide: 4.3,
    build(kit, ticks) {
      for (const side of SIDES) {
        const z = side * (INNER + 0.4);
        block(kit, [1.1, 0.4, 1], ['#dfe8f5', '#b9c8dd'], [0, 0.2, z]);
        for (const x of [-0.36, 0, 0.36]) block(kit, [0.17, 2.3, 0.6], [WHITE, '#e2ecf7'], [x, 1.5, z]);
        block(kit, [0.98, 2, 0.1], '#6fe0a0', [0, 1.4, z]);
        // Folded roof, higher outside than inside.
        kit.cut([[-0.78, 0], [0.62, 0], [0.78, 1], [0.5, 0.42], [0, 0.72], [-0.5, 0.42]], 1.15, [WHITE, '#cfe0f2'], [0, 2.52, z], [0, side > 0 ? -Math.PI / 2 : Math.PI / 2, 0]);
        for (const x of [-0.62, 0.62]) pine(kit, [x, 0.1, z + side * 0.42], 0.95, ['#7be08a', '#1f9a56'], 0.02);
      }
      block(kit, [0.84, 0.84, INNER * 2 + 0.2], [WHITE, '#d9e6f4'], [0, 2.86, 0]);
      for (const x of [-0.43, 0.43]) for (let i = 0; i < 7; i += 1) kit.cut([[-0.19, 0], [0, 0.16], [0.19, 0], [0, -0.16]], 0.05, i % 2 ? PARROT : '#6fe0a0', [x, 2.44, -1.14 + i * 0.38], [0, Math.PI / 2, 0]);
      const swing = kit.joint([0.52, 3.24, -0.95], () => {
        kit.tube(0.05, 0.05, 0.5, '#a9673a', [0, -0.18, 0], undefined, 5);
        kit.ball(0.2, ['#d99a5e', '#a9673a'], [0, -0.58, 0], [0.9, 1.2, 0.9]);
        kit.ball(0.18, '#d99a5e', [0.06, -0.24, 0.12]);
        kit.ball(0.13, '#ffb9a0', [0.15, -0.26, 0.13]);
        for (const z of [0.07, 0.18]) kit.ball(0.03, INK, [0.27, -0.22, z], 1, 0);
        for (const side of SIDES) kit.tube(0.045, 0.045, 0.34, '#a9673a', [0.05, -0.86, side * 0.1], [0, 0, 0.35], 5);
        kit.tube(0.03, 0.03, 0.5, '#a9673a', [-0.2, -0.66, 0], [0, 0, 1.1], 4);
      });
      ticks.push((t) => swing.rotation.set(Math.sin(t * 2.2) * 0.55, 0, 0.05));
    },
    rider(kit) {
      for (const side of SIDES) pine(kit, [side * 1.62, 0, 0], 1.05, ['#4fd07a', '#12804a'], 0.02);
      kit.tube(0.035, 0.035, 0.9, CREAM, [0, 0.4, 0], undefined, 5);
      kit.flag(0.75, 0.42, PARROT, [0.03, 0.62, 0]);
    },
  },
};

const still = calm();

/**
 * The name is painted on both faces of the beam for the traffic, and on a tent-shaped board on top.
 * That board always turns to the front of the table, whatever way the road runs, so the TV camera can read it.
 */
export const makeGate: MakeGate = (city) => {
  const { letters, beam, crown, wide, build, rider } = styles[city];
  const name = CITIES[city].name.toUpperCase();
  const kit = new Kit(false, true);
  const ticks: Tick[] = [];
  build(kit, ticks);
  const high = 1.06;
  const top = kit.joint([0, crown, 0], () => {
    kit.tube(0.2, 0.3, crown - beam - 0.35, letters.trim, [0, -(crown - beam) / 2 - 0.2, 0], undefined, 8);
    kit.at([0, 0, 0], Math.PI / 2, () => kit.cut([[-0.52, -0.5], [0.52, -0.5], [0.07, 0.5], [-0.07, 0.5]], wide + 0.1, letters.shade));
    for (let i = 0; i < 10; i += 1) kit.ball(0.1, i % 2 ? BULB : '#ff9fd0', [-wide / 2 + 0.2 + (i * (wide - 0.4)) / 9, 0.56, 0], 1, 0, undefined, { glow: 1.8 });
    for (const side of SIDES) kit.cone(0.2, 0.4, letters.trim, [side * (wide / 2 + 0.12), 0.05, 0], [0, 0, side * -Math.PI / 2], 5);
    if (rider) kit.at([0, 0.5, 0], 0, () => rider(kit, ticks));
  });
  const root = kit.build();
  const lean = 0.424;
  const plate = { size: [wide, high] as [number, number], text: name, ...letters };
  top.add(signs(kit, [{ ...plate, at: [0, 0.02, 0.31], turn: [-lean, 0, 0] }, { ...plate, at: [0, 0.02, -0.31], turn: [lean, Math.PI, 0] }], 0.4));
  root.add(signs(kit, SIDES.map((side) => ({ ...plate, size: [2.7, 0.66], at: [side * 0.47, beam + 0.04, 0], turn: [0, side * (Math.PI / 2), 0] })), 0.3));
  const facing = new THREE.Quaternion();
  const ahead = new THREE.Vector3();
  let first = true;
  return {
    root,
    update(t, dt) {
      root.getWorldQuaternion(facing);
      ahead.set(1, 0, 0).applyQuaternion(facing);
      top.rotation.y = Math.atan2(ahead.z, ahead.x);
      if (still && !first) return;
      first = false;
      clock.value = t;
      for (const tick of ticks) tick(t, dt);
    },
    dispose: () => kit.dispose(),
  };
};
