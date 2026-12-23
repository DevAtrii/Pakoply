import { CylinderGeometry } from 'three';
import {
  AQUA, COBALT, CREAM, INK, LEAF, LIT, MARIGOLD, PARROT, RANI, STEEL, VERMILION, WHITE, WOOD,
  arch, archWindow, awning, base, bush, flower, pane, person, plate, steam, string, umbrella, type Builder, type Pile, type V3,
} from './building-kit';

const GOLD = '#ffc93c';
const LAWN = '#6fcf5b';

/** Roadside kiosk that sells everything. The giant kettle on its roof pours a cup for the street. */
const khokha: Builder = ({ still, mover }) => {
  base(still, '#a5e07a', PARROT, CREAM);
  still.box([1.0, 0.56, 0.62], PARROT, [-0.06, 0.36, -0.18]);
  still.box([1.08, 0.05, 0.7], CREAM, [-0.06, 0.66, -0.18]);
  still.as({ glow: 0.65 }).sheet(plate(0.84, 0.3), '#ffcf6b', [-0.06, 0.32, 0.136]);
  still.box([0.94, 0.05, 0.2], MARIGOLD, [-0.06, 0.31, 0.2]);
  for (let i = 0; i < 5; i += 1) flower(still, [-0.42 + i * 0.18, 0.19, 0.136], 0.07, i % 2 ? RANI : CREAM, MARIGOLD);
  // Crisps, soap and hope, hanging in strips.
  for (let i = 0; i < 7; i += 1) for (let k = 0; k < 2; k += 1) still.as({ sway: 0.012 }).sheet(plate(0.09, 0.085), [VERMILION, COBALT, RANI, MARIGOLD, AQUA][(i * 2 + k * 3) % 5], [-0.44 + i * 0.125, 0.52 - k * 0.1, 0.15]);
  for (let i = 0; i < 4; i += 1) still.tube(0.045, 0.045, 0.1, i % 2 ? VERMILION : AQUA, [-0.42 + i * 0.12, 0.39, 0.2], undefined, 6);
  awning(still, [-0.06, 0.67, 0.12], 1.1, 0.3, 0.12, [PARROT, CREAM, MARIGOLD, CREAM], 8);
  person(still, [0.16, 0.22, 0.02], { shirt: CREAM, hat: COBALT, scale: 0.72, arms: false });
  // Cup, stool and the customer who has been here since morning.
  still.box([0.26, 0.2, 0.26], WOOD, [0.72, 0.18, 0.2]);
  still.lathe([[0.07, 0], [0.13, 0.05], [0.15, 0.17], [0.13, 0.17]], WHITE, [0.72, 0.28, 0.2], 9);
  still.tube(0.13, 0.13, 0.01, '#c9803f', [0.72, 0.43, 0.2], undefined, 9);
  still.ring(0.05, 0.016, WHITE, [0.88, 0.37, 0.2], undefined, 6);
  steam(still, [0.72, 0.46, 0.2], 0.05, 0.28, WHITE, 2);
  still.tube(0.11, 0.09, 0.12, RANI, [-0.55, 0.14, 0.62], undefined, 7);
  person(still, [-0.55, 0.16, 0.6], { shirt: AQUA, hat: VERMILION, scale: 0.9, turn: 0.6 });
  still.box([0.2, 0.14, 0.012], WHITE, [-0.47, 0.42, 0.78], [-0.3, 0.6, 0]);
  const kettle = mover([0.1, 0.72, -0.14]);
  const pot = kettle.pile;
  pot.lathe([[0, 0], [0.24, 0], [0.29, 0.1], [0.24, 0.25], [0.12, 0.33], [0, 0.35]], (_x, y) => (y > 0.2 ? '#7be0f0' : AQUA), [0, 0, 0], 12);
  pot.ball(0.045, VERMILION, [0, 0.38, 0]).tube(0.035, 0.07, 0.32, AQUA, [0.35, 0.2, 0.05], [0, 0.14, -0.85], 7);
  pot.at([-0.05, 0.2, 0]).ring(0.25, 0.022, INK, [0, 0.03, 0], [0, 0, 0], 10);
  for (let i = 0; i < 3; i += 1) flower(pot, [-0.12 + i * 0.12, 0.13, i === 1 ? 0.292 : 0.262], 0.05, CREAM, RANI, [0, (i - 1) * 0.42, 0]);
  const tea = mover([0.72, 0.45, 0.2]);
  tea.pile.as({ glow: 0.15 }).tube(0.018, 0.024, 1, '#d8904a', [0, 0.5, 0], undefined, 5, true);
  return (t) => {
    const pour = Math.min(1, Math.max(0, Math.sin(t * 1.1) * 1.7));
    kettle.part.rotation.z = -pour * 0.5;
    kettle.part.rotation.y = -0.55;
    kettle.part.position.y = 0.72 + pour * 0.12;
    tea.part.scale.set(1, Math.max(0.001, (pour - 0.75) * 4 * 0.52), 1);
    tea.part.visible = pour > 0.76;
  };
};

function chair(p: Pile, where: V3, turn: number, color: string): void {
  const q = p.at(where, [0, turn, 0]);
  q.box([0.11, 0.1, 0.11], color, [0, 0.05, 0]).box([0.11, 0.12, 0.025], color, [0, 0.16, -0.05]);
}

/** Terrace full of parasols, and a cup on the roof big enough to swim in. */
const cafe: Builder = ({ still, mover }) => {
  base(still, '#f2d3a0', PARROT, MARIGOLD);
  still.box([1.3, 0.56, 0.6], '#2fbf8a', [0, 0.36, -0.42]);
  for (let i = 0; i < 5; i += 1) still.box([0.05, 0.56, 0.02], '#d98a4a', [0.25 + i * 0.09, 0.36, -0.115]);
  still.box([1.42, 0.07, 0.74], CREAM, [0, 0.67, -0.38]);
  still.as({ glow: 0.6 }).sheet(plate(0.7, 0.4), '#ffe0a0', [-0.24, 0.12, -0.112]);
  for (let i = 0; i < 4; i += 1) still.box([0.025, 0.42, 0.02], CREAM, [-0.58 + i * 0.23, 0.32, -0.1]);
  still.sheet(arch(0.22, 0.4), RANI, [0.44, 0.09, -0.1]);
  for (const side of [-1, 1]) archWindow(still, [side * 0.655, 0.24, -0.42], 0.3, 0.32, CREAM, LIT, side * Math.PI / 2);
  awning(still, [0, 0.64, -0.03], 1.34, 0.24, 0.1, [PARROT, CREAM, RANI, CREAM], 9);
  // Roof garden.
  for (const x of [-0.6, 0.6]) bush(still, [x, 0.77, -0.16], 0.1, LEAF, RANI);
  for (const x of [-0.58, 0.58]) bush(still, [x, 0.77, -0.6], 0.12, PARROT);
  still.tube(0.36, 0.4, 0.05, MARIGOLD, [0, 0.73, -0.4], undefined, 12);
  still.tube(0.4, 0.3, 0.04, WHITE, [0, 0.77, -0.4], undefined, 12);
  steam(still, [0, 1.24, -0.4], 0.1, 0.34, WHITE, 4);
  // Terrace.
  for (const x of [-0.52, 0.5]) {
    still.tube(0.13, 0.13, 0.025, CREAM, [x, 0.27, 0.46], undefined, 8).tube(0.02, 0.03, 0.62, WOOD, [x, 0.38, 0.46], undefined, 5, true);
    still.tube(0.03, 0.025, 0.045, VERMILION, [x + 0.06, 0.305, 0.52], undefined, 6);
    chair(still, [x - 0.2, 0.09, 0.52], Math.PI / 2, COBALT);
    chair(still, [x + 0.2, 0.09, 0.52], -Math.PI / 2, VERMILION);
  }
  umbrella(still, [-0.52, 0.62, 0.46], 0.33, 0.17, [RANI, CREAM], 8, [0.1, 0, 0.06]);
  person(still, [0.02, 0.08, 0.68], { shirt: MARIGOLD, wears: 'dupatta', hat: RANI, scale: 0.72, turn: 0.4 });
  // Always one person with a laptop.
  person(still, [0.02, 0.08, 0.2], { shirt: COBALT, hat: INK, scale: 0.72 });
  still.box([0.24, 0.16, 0.16], WOOD, [0.02, 0.16, 0.4]).box([0.15, 0.1, 0.012], STEEL, [0.02, 0.3, 0.45], [0.25, 0, 0]);
  for (const x of [-0.78, 0.78]) still.box([0.14, 0.1, 0.3], WHITE, [x, 0.14, 0.24]), bush(still, [x, 0.24, 0.24], 0.1, LEAF, VERMILION);
  string(still, [-0.68, 0.63, 0.1], [-0.78, 0.6, 0.5], 4, [LIT, '#ff8ec2'], 'bulbs', 0.05);
  string(still, [0.68, 0.63, 0.1], [0.78, 0.6, 0.5], 4, [LIT, '#a8f0a0'], 'bulbs', 0.05);
  const cup = mover([0, 0.78, -0.4]);
  cup.pile.lathe([[0.15, 0], [0.24, 0.06], [0.3, 0.22], [0.32, 0.42], [0.28, 0.42]], (_x, y) => (y > 0.3 ? PARROT : WHITE), [0, 0, 0], 14);
  cup.pile.tube(0.285, 0.285, 0.02, '#8a4a22', [0, 0.38, 0], undefined, 14);
  cup.pile.at([0, 0.395, 0], [-Math.PI / 2, 0, 0]).sheet([[0, -0.16], [0.15, 0.02], [0.11, 0.12], [0, 0.06], [-0.11, 0.12], [-0.15, 0.02]], CREAM);
  cup.pile.ring(0.1, 0.035, WHITE, [0.36, 0.22, 0], undefined, 8);
  for (let i = 0; i < 4; i += 1) flower(cup.pile.at([0, 0, 0], [0, (i / 4) * Math.PI * 2 + 0.8, 0]), [0, 0.17, 0.297], 0.08, VERMILION, MARIGOLD, [0.15, 0, 0]);
  const shade = mover([0.5, 0.66, 0.46]);
  umbrella(shade.pile, [0, 0, 0], 0.33, 0.17, [PARROT, CREAM, MARIGOLD, CREAM], 8);
  shade.part.rotation.z = -0.08;
  return (t) => {
    cup.part.rotation.y = t * 0.5;
    cup.part.rotation.z = Math.sin(t * 1.4) * 0.03;
    shade.part.rotation.y = t * 0.35;
  };
};

/** A farmhouse with no farm: wedding-cake villa, pool, and a gate that cost more than the house. */
const farmhouse: Builder = ({ still, mover }) => {
  base(still, LAWN, GOLD, WHITE);
  for (let i = 0; i < 5; i += 1) still.quad([-0.86 + i * 0.13, 0.093, 0.1], [-0.8 + i * 0.13, 0.093, 0.1], [-0.72 + i * 0.1, 0.093, 0.62], [-0.78 + i * 0.1, 0.093, 0.62], '#8fe070');
  const tier = (y: number, w: number, h: number, d: number, wall: string): void => {
    still.box([w, h, d], wall, [0, y + h / 2, -0.42]).box([w + 0.1, 0.06, d + 0.1], WHITE, [0, y + h, -0.42]);
  };
  tier(0.08, 1.36, 0.62, 0.62, '#ffd9a8');
  tier(0.76, 1.0, 0.54, 0.5, '#ff9d8a');
  tier(1.36, 0.62, 0.42, 0.4, '#ffd9a8');
  // Columns nobody needed, on every floor.
  for (const [y, h, half, z] of [[0.08, 0.6, 0.6, 0.02], [0.8, 0.48, 0.44, -0.06]] as const) {
    for (let i = 0; i < 4; i += 1) still.tube(0.04, 0.045, h, WHITE, [-half + (i * half * 2) / 3, y + h / 2, z], undefined, 6, true);
    still.box([half * 2 + 0.16, 0.06, 0.2], GOLD, [0, y + h, z]);
  }
  for (const x of [-0.4, 0.4]) pane(still, [x, 0.24, -0.105], 0.24, 0.34, PARROT);
  still.sheet(plate(0.28, 0.46), GOLD, [0, 0.09, -0.1]);
  still.as({ glow: 0.75 }).sheet(plate(0.2, 0.39), LIT, [0, 0.09, -0.09]);
  for (let i = 0; i < 3; i += 1) pane(still, [-0.3 + i * 0.3, 0.88, -0.165], 0.19, 0.3, PARROT);
  pane(still, [0, 1.42, -0.215], 0.26, 0.31, GOLD);
  for (const side of [-1, 1]) {
    pane(still, [side * 0.685, 0.26, -0.42], 0.24, 0.32, PARROT, LIT, side * Math.PI / 2);
    pane(still, [side * 0.505, 0.9, -0.42], 0.22, 0.28, PARROT, LIT, side * Math.PI / 2);
    still.lathe([[0.03, 0], [0.09, 0.04], [0.06, 0.12], [0, 0.17]], GOLD, [side * 0.42, 1.36, -0.24], 6);
    bush(still, [side * 0.6, 0.83, -0.2], 0.08, LEAF, RANI);
  }
  still.cut([[-0.4, 0], [0.4, 0], [0, 0.2]], 0.14, WHITE, [0, 1.32, -0.08]);
  flower(still, [0, 1.39, -0.005], 0.055, GOLD, PARROT);
  // Red tiles over the top floor, because the architect also liked Italy.
  still.add(new CylinderGeometry(0.16, 0.56, 0.3, 4, 1, true).rotateY(Math.PI / 4), VERMILION, [0, 1.99, -0.42], [0, 0, 0], [1, 1, 0.72]);
  still.box([0.26, 0.05, 0.2], GOLD, [0, 2.15, -0.42]);
  // Pool with a swimmer who has a meeting at four.
  still.box([0.72, 0.07, 0.42], WHITE, [0.42, 0.115, 0.3]);
  still.as({ glow: 0.25 }).box([0.62, 0.02, 0.32], '#39d2ee', [0.42, 0.15, 0.3]);
  for (let i = 0; i < 3; i += 1) still.as({ sway: 0.02, glow: 0.3 }).quad([0.2 + i * 0.16, 0.166, 0.2], [0.24 + i * 0.16, 0.166, 0.2], [0.3 + i * 0.16, 0.166, 0.4], [0.26 + i * 0.16, 0.166, 0.4], '#a9f3ff');
  bush(still, [-0.72, 0.17, 0.36], 0.12, PARROT, VERMILION);
  bush(still, [-0.36, 0.16, 0.3], 0.1, LEAF, MARIGOLD);
  bush(still, [0.86, 0.16, 0.02], 0.1, PARROT, RANI);
  // The gate.
  for (const x of [-0.34, 0.34]) {
    still.box([0.2, 0.66, 0.2], WHITE, [x, 0.4, 0.8]).box([0.25, 0.06, 0.25], GOLD, [x, 0.74, 0.8]).box([0.22, 0.05, 0.22], PARROT, [x, 0.2, 0.8]);
    // Golden lions, or possibly cats.
    const q = still.at([x, 0.77, 0.8], [0, x > 0 ? -0.4 : 0.4, 0]);
    q.box([0.09, 0.12, 0.13], GOLD, [0, 0.06, -0.01], [-0.3, 0, 0]).ball(0.085, '#ff9f1c', [0, 0.19, 0.03]).ball(0.058, GOLD, [0, 0.19, 0.085]);
  }
  still.cut([[-0.24, 0.5], [-0.24, 0.6], [0, 0.78], [0.24, 0.6], [0.24, 0.5], [0, 0.66]], 0.07, GOLD, [0, 0.08, 0.8]);
  for (let i = 0; i < 6; i += 1) still.box([0.022, 0.34 + (i < 3 ? i : 5 - i) * 0.05, 0.022], INK, [-0.19 + i * 0.076, 0.27 + (i < 3 ? i : 5 - i) * 0.025, 0.8]);
  still.box([0.44, 0.03, 0.03], GOLD, [0, 0.3, 0.8]);
  for (let i = 0; i < 7; i += 1) still.bulb([-0.24 + i * 0.08, 0.69 + 0.17 * (1 - Math.abs(i - 3) / 3), 0.84], LIT, i / 7 + 0.02, 0.026);
  person(still, [-0.62, 0.08, 0.68], { shirt: COBALT, hat: INK, scale: 0.72 });
  // Golden markhor turning on top of it all.
  const statue = mover([0, 2.17, -0.42]);
  statue.pile.tube(0.1, 0.12, 0.05, WHITE, [0, 0.02, 0], undefined, 8);
  const goat = statue.pile.as({ glow: 0.22 });
  goat.cut([[-0.15, 0.17], [0.11, 0.17], [0.15, 0.25], [0.1, 0.29], [-0.14, 0.28]], 0.09, GOLD);
  goat.cut([[0.08, 0.24], [0.15, 0.22], [0.17, 0.33], [0.26, 0.31], [0.24, 0.37], [0.13, 0.4]], 0.06, GOLD);
  for (const [x, lift] of [[-0.12, 0], [0.09, 0.05]] as const) for (const z of [-0.03, 0.03]) goat.box([0.025, 0.14, 0.025], GOLD, [x, 0.11 + lift, z], [0, 0, lift * 8]);
  for (const z of [-0.035, 0.035]) goat.box([0.02, 0.14, 0.02], '#ff9f1c', [0.11, 0.45, z], [z * 6, 0, 0.5]);
  const duck = mover([0.42, 0.18, 0.3]);
  duck.pile.ring(0.07, 0.03, RANI, [0, 0, 0], [Math.PI / 2, 0, 0], 8);
  duck.pile.tube(0.015, 0.02, 0.14, RANI, [0, 0.08, 0.07], [0.2, 0, 0], 5, true).ball(0.032, RANI, [0, 0.16, 0.09]).cone(0.015, 0.045, INK, [0, 0.15, 0.13], [Math.PI / 2, 0, 0], 4);
  duck.pile.tube(0.035, 0.05, 0.08, '#c98a5b', [0, 0.02, 0], undefined, 5).ball(0.04, '#c98a5b', [0, 0.1, 0]);
  return (t) => {
    statue.part.rotation.y = t * 0.6;
    duck.part.position.set(0.42 + Math.sin(t * 0.5) * 0.17, 0.185 + Math.sin(t * 2) * 0.008, 0.3 + Math.cos(t * 0.8) * 0.05);
    duck.part.rotation.y = t * 0.45;
  };
};

export const islamabad = [khokha, cafe, farmhouse] as const;
