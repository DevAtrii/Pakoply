import {
  AQUA, COBALT, CREAM, DARKWOOD, INK, LIT, MARIGOLD, PARROT, RANI, STEEL, VERMILION, WHITE, WOOD,
  archWindow, awning, base, flower, person, plate, steam, string, type Builder, type Pile, type V3,
} from './building-kit';

const CLOTHS = [RANI, MARIGOLD, COBALT, PARROT, VERMILION, AQUA];

/** A bolt of cloth lying along X, its end painted as a spiral. */
function bolt(p: Pile, where: V3, radius: number, length: number, color: string, turn = 0): void {
  const q = p.at(where, [0, turn, 0]);
  q.tube(radius, radius, length, color, [0, 0, 0], [0, 0, Math.PI / 2], 8);
  for (const side of [-1, 1]) q.tube(radius * 0.45, radius * 0.45, 0.02, CREAM, [side * (length / 2 + 0.005), 0, 0], [0, 0, Math.PI / 2], 6);
}

/** Hand loom under a striped canopy. The comb beats while the shuttle flies across. */
const khaddi: Builder = ({ still, mover }) => {
  base(still, '#f3c987', MARIGOLD, RANI);
  for (const x of [-0.56, 0.56]) {
    for (const z of [-0.42, 0.5]) still.box([0.08, 0.5, 0.08], WOOD, [x, 0.33, z]);
    still.box([0.09, 0.08, 1.04], DARKWOOD, [x, 0.5, 0.04]);
  }
  still.tube(0.09, 0.09, 1.2, VERMILION, [0, 0.5, -0.4], [0, 0, Math.PI / 2], 8);
  still.tube(0.1, 0.1, 1.2, WOOD, [0, 0.46, 0.5], [0, 0, Math.PI / 2], 8);
  // Threads at the back, finished pattern at the front, spilling over the beam.
  for (let i = 0; i < 12; i += 1) {
    const x = -0.44 + i * 0.08;
    still.quad([x - 0.022, 0.585, -0.36], [x + 0.022, 0.585, -0.36], [x + 0.022, 0.56, 0.06], [x - 0.022, 0.56, 0.06], CLOTHS[i % 6]);
  }
  const rows = [RANI, CREAM, MARIGOLD, COBALT, CREAM, PARROT];
  rows.forEach((color, i) => {
    const [a, b] = [0.06 + i * 0.075, 0.06 + (i + 1) * 0.075];
    still.quad([-0.47, 0.565, a], [0.47, 0.565, a], [0.47, 0.565, b], [-0.47, 0.565, b], color);
    if (i % 2 === 0) for (let k = 0; k < 6; k += 1) still.at([-0.39 + k * 0.156, 0.57, (a + b) / 2]).quad([-0.05, 0, 0], [0, 0, 0.034], [0.05, 0, 0], [0, 0, -0.034], i === 4 ? VERMILION : CREAM);
  });
  const spill = still.as({ glow: 0.16 });
  ([[0.565, 0.51, 0.3, 0.62, RANI], [0.3, 0.62, 0.24, 0.66, CREAM], [0.24, 0.66, 0.17, 0.72, COBALT], [0.17, 0.72, 0.13, 0.78, CREAM], [0.13, 0.78, 0.1, 0.9, MARIGOLD]] as const).forEach(([y, z, low, out, color]) =>
    spill.quad([-0.47, y, z], [0.47, y, z], [0.47, low, out], [-0.47, low, out], color));
  for (let i = 0; i < 5; i += 1) flower(still, [-0.36 + i * 0.18, 0.43, 0.582], 0.06, CREAM, VERMILION, [-0.42, 0, 0]);
  // Canopy at the back so the cloth stays in view from above.
  for (const x of [-0.6, 0.6]) still.tube(0.03, 0.03, 0.95, CREAM, [x, 0.53, -0.62], undefined, 5, true).tube(0.03, 0.03, 0.8, CREAM, [x, 0.46, -0.06], undefined, 5, true);
  awning(still, [0, 1.0, -0.64], 1.36, 0.62, 0.14, [MARIGOLD, CREAM, VERMILION, CREAM], 9);
  person(still, [0, 0.12, -0.6], { shirt: AQUA, wears: 'pagri', hat: VERMILION, scale: 1.2 });
  bolt(still, [0.82, 0.18, 0.28], 0.09, 0.34, COBALT, 1.2);
  bolt(still, [-0.82, 0.18, 0.26], 0.09, 0.34, PARROT, -1.2);
  const comb = mover([0, 0.12, 0.02]);
  comb.pile.box([1.06, 0.06, 0.05], DARKWOOD, [0, 0.62, 0]).box([1.06, 0.05, 0.05], VERMILION, [0, 0.4, 0]);
  for (let i = 0; i < 9; i += 1) comb.pile.box([0.02, 0.2, 0.02], CREAM, [-0.44 + i * 0.11, 0.51, 0]);
  const shuttle = mover([0, 0.61, 0.1]);
  shuttle.pile.cut([[-0.17, 0], [-0.08, 0.045], [0.08, 0.045], [0.17, 0], [0.08, -0.03], [-0.08, -0.03]], 0.09, MARIGOLD).box([0.1, 0.05, 0.05], RANI, [0, 0.04, 0]);
  return (t) => {
    shuttle.part.position.x = Math.sin(t * 2.2) * 0.42;
    comb.part.rotation.x = Math.max(0, Math.cos(t * 4.4)) * 0.22;
  };
};

/** Workshop with a saw-tooth roof and one very proud gear. */
const karkhana: Builder = ({ still, mover }) => {
  base(still, '#e9b56b', COBALT, MARIGOLD);
  still.box([1.46, 0.62, 0.86], '#ffb52e', [0, 0.4, -0.2]);
  still.box([1.5, 0.12, 0.9], VERMILION, [0, 0.14, -0.2]);
  still.box([1.52, 0.06, 0.92], CREAM, [0, 0.72, -0.2]);
  // Three teeth, glass side lit from within.
  for (let i = 0; i < 3; i += 1) {
    const x = -0.49 + i * 0.49;
    still.cut([[-0.245, 0], [0.245, 0], [-0.2, 0.4]], 0.86, [VERMILION, COBALT, VERMILION][i], [x, 0.75, -0.2]);
    const face = still.at([x, 0.75, -0.2]);
    face.as({ glow: 0.8 }).quad([-0.25, 0.04, -0.38], [-0.25, 0.04, 0.38], [-0.212, 0.36, 0.38], [-0.212, 0.36, -0.38], LIT);
    for (let k = 0; k < 4; k += 1) face.quad([0.2, 0.05, -0.38 + k * 0.2], [0.2, 0.05, -0.28 + k * 0.2], [-0.16, 0.378, -0.28 + k * 0.2], [-0.16, 0.378, -0.38 + k * 0.2], CREAM);
    face.sheet([[-0.2, 0.05], [0.13, 0.05], [-0.17, 0.32]], CREAM, [0, 0, 0.436]);
  }
  still.sheet(plate(0.46, 0.46), DARKWOOD, [-0.4, 0.1, 0.236]);
  still.as({ glow: 0.65 }).sheet(plate(0.38, 0.4), '#ffb84d', [-0.4, 0.1, 0.242]);
  // The loom inside the door.
  for (let i = 0; i < 5; i += 1) still.box([0.03, 0.26, 0.02], CLOTHS[i], [-0.54 + i * 0.07, 0.26, 0.255]);
  for (const side of [-1, 1]) for (const z of [-0.4, -0.05]) archWindow(still, [side * 0.735, 0.3, z], 0.22, 0.3, COBALT, LIT, side * Math.PI / 2);
  still.tube(0.09, 0.12, 0.72, CREAM, [0.56, 1.02, -0.48], undefined, 8).tube(0.115, 0.115, 0.1, VERMILION, [0.56, 1.4, -0.48], undefined, 8).tube(0.108, 0.108, 0.09, VERMILION, [0.56, 1.14, -0.48], undefined, 8);
  steam(still, [0.56, 1.42, -0.48], 0.1, 0.32, '#ffd9ec', 3);
  ([[0.2, 0.17, 0.62], [0.4, 0.17, 0.56], [0.3, 0.32, 0.59]] as V3[]).forEach((at, i) => bolt(still, at, 0.095, 0.42, CLOTHS[i + 2], 1.3));
  person(still, [-0.18, 0.08, 0.56], { shirt: COBALT, hat: VERMILION, scale: 0.85, turn: -0.3 });
  still.box([0.3, 0.05, 0.22], WOOD, [-0.62, 0.13, 0.52]);
  for (let i = 0; i < 3; i += 1) still.box([0.24, 0.05, 0.18], CLOTHS[i], [-0.62, 0.18 + i * 0.05, 0.52]);
  string(still, [-0.74, 0.7, 0.28], [0.74, 0.7, 0.28], 8, [LIT, '#ff8ec2', '#8fe3ff'], 'bulbs', 0.06);
  const gear = (p: Pile, radius: number, teeth: number, color: string, heart: string): void => {
    p.tube(radius, radius, 0.08, color, [0, 0, 0], [Math.PI / 2, 0, 0], 14);
    for (let i = 0; i < teeth; i += 1) p.box([radius * 0.3, radius * 0.34, 0.08], color, [Math.sin((i / teeth) * Math.PI * 2) * radius * 1.08, Math.cos((i / teeth) * Math.PI * 2) * radius * 1.08, 0], [0, 0, -(i / teeth) * Math.PI * 2]);
    flower(p, [0, 0, 0.045], radius * 0.68, heart, MARIGOLD);
  };
  const big = mover([0.36, 0.5, 0.29]);
  gear(big.pile, 0.21, 9, STEEL, VERMILION);
  const small = mover([0.66, 0.3, 0.29]);
  gear(small.pile, 0.1, 6, RANI, CREAM);
  return (t) => {
    big.part.rotation.z = t * 0.9;
    small.part.rotation.z = -t * 1.65;
  };
};

/** Two striped chimneys and a cloth roll as big as a bus, paying out down the front steps. */
const mill: Builder = ({ still, mover }) => {
  base(still, '#e8a95a', RANI, LIT);
  still.box([1.5, 0.95, 0.72], '#f08a24', [0, 0.56, -0.36]);
  still.box([1.56, 0.12, 0.78], COBALT, [0, 0.14, -0.36]);
  still.box([1.58, 0.07, 0.8], CREAM, [0, 1.06, -0.36]).box([1.52, 0.04, 0.75], CREAM, [0, 0.62, -0.36]);
  for (let i = 0; i < 4; i += 1) {
    const x = -0.555 + i * 0.37;
    archWindow(still, [x, 0.68, 0.0], 0.24, 0.33, CREAM);
    if (i === 0 || i === 3) archWindow(still, [x, 0.24, 0.0], 0.26, 0.34, AQUA);
  }
  for (const side of [-1, 1]) for (const z of [-0.54, -0.2]) archWindow(still, [side * 0.755, 0.66, z], 0.22, 0.34, CREAM, LIT, side * Math.PI / 2);
  for (const [x, height, color] of [[-0.52, 1.5, VERMILION], [0.52, 1.3, COBALT]] as const) {
    const q = still.at([x, 1.08, -0.5]);
    const bands = 6;
    for (let i = 0; i < bands; i += 1) q.tube(0.155 - (i + 1) * 0.009, 0.155 - i * 0.009, height / bands, i % 2 ? CREAM : color, [0, ((i + 0.5) * height) / bands, 0], undefined, 8, true);
    q.tube(0.135, 0.12, 0.09, MARIGOLD, [0, height, 0], undefined, 9);
    steam(q, [0, height + 0.02, 0], 0.13, 0.36, x < 0 ? '#ffc2dd' : '#ffe2a0', 3);
  }
  // Cradle for the roll, then the cloth running down to the road.
  for (const x of [-0.45, 0.45]) still.cut([[-0.2, 0], [0.2, 0], [0.07, 0.3], [-0.07, 0.3]], 0.07, DARKWOOD, [x, 1.08, -0.24], [0, Math.PI / 2, 0]);
  const path: [number, number][] = [[0.99, 0.1], [0.62, 0.3], [0.2, 0.42], [0.09, 0.66], [0.09, 1.0], [0.0, 1.3]];
  const path2 = path.slice().reverse().map(([z, y]) => [y, z] as const);
  path2.forEach(([y, z], i) => {
    const next = path2[i + 1];
    if (!next) return;
    const across = [RANI, MARIGOLD, RANI, CREAM, COBALT, CREAM, RANI, MARIGOLD, RANI];
    across.forEach((color, k) => {
      const [a, b] = [-0.33 + (k * 0.66) / 9, -0.33 + ((k + 1) * 0.66) / 9];
      still.quad([a, y, z], [b, y, z], [b, next[0], next[1]], [a, next[0], next[1]], color);
    });
  });
  person(still, [-0.58, 0.08, 0.4], { shirt: PARROT, wears: 'pagri', hat: WHITE, scale: 0.78, turn: 0.5 });
  person(still, [0.6, 0.08, 0.34], { shirt: VERMILION, hat: MARIGOLD, scale: 0.7, turn: -0.5 });
  bolt(still, [0.7, 0.18, 0.6], 0.09, 0.3, AQUA, 0.7);
  bolt(still, [-0.72, 0.18, 0.64], 0.09, 0.3, VERMILION, -0.7);
  string(still, [-0.77, 1.02, 0.04], [0.77, 1.02, 0.04], 7, [LIT, '#ff8ec2', '#a8f0a0'], 'bulbs', 0.07);
  const roll = mover([0, 1.47, -0.24]);
  const sides = 14;
  const [half, radius] = [0.35, 0.29];
  for (let i = 0; i < sides; i += 1) {
    const [a, b] = [(i / sides) * Math.PI * 2, ((i + 1) / sides) * Math.PI * 2];
    const at = (x: number, angle: number): V3 => [x, Math.cos(angle) * radius, Math.sin(angle) * radius];
    [RANI, CREAM, COBALT, CREAM, RANI].forEach((color, k) => {
      const [l, r] = [-half + (k * half * 2) / 5, -half + ((k + 1) * half * 2) / 5];
      roll.pile.quad(at(l, a), at(r, a), at(r, b), at(l, b), i % 7 === 0 && k % 2 === 0 ? MARIGOLD : color);
    });
  }
  for (const side of [-1, 1]) {
    roll.pile.tube(radius * 1.22, radius * 1.22, 0.045, VERMILION, [side * (half + 0.035), 0, 0], [0, 0, Math.PI / 2], sides);
    for (let i = 0; i < 6; i += 1) roll.pile.at([side * (half + 0.062), 0, 0], [(i * Math.PI) / 3, side * Math.PI / 2, 0]).sheet([[-0.045, 0.08], [0.045, 0.08], [0, 0.3]], MARIGOLD);
  }
  roll.pile.tube(0.05, 0.05, 1.0, INK, [0, 0, 0], [0, 0, Math.PI / 2], 6);
  return (t) => {
    roll.part.rotation.x = t * 0.9;
  };
};

export const faisalabad = [khaddi, karkhana, mill] as const;
