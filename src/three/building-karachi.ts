import { CylinderGeometry } from 'three';
import {
  AQUA, COBALT, CREAM, DARKWOOD, INK, LEAF, LIT, MARIGOLD, PARROT, RANI, STEEL, VERMILION, WHITE, WOOD,
  awning, base, palm, person, plate, steam, string, wheel, type Builder, type V3,
} from './building-kit';

const SAND = '#f6d99a';
const CORAL = '#ff7a5c';

/** The stall wears its own menu: a huge bun kabab that chews. */
const bunKabab: Builder = ({ still, mover }) => {
  base(still, SAND, COBALT, CREAM);
  still.box([1.16, 0.4, 0.66], COBALT, [0, 0.33, 0]);
  still.box([1.24, 0.05, 0.74], CREAM, [0, 0.55, 0]);
  still.box([1.2, 0.05, 0.7], CORAL, [0, 0.15, 0]);
  for (let i = 0; i < 6; i += 1) still.sheet([[0, 0], [0.09, 0.1], [0, 0.2], [-0.09, 0.1]], i % 2 ? MARIGOLD : AQUA, [-0.475 + i * 0.19, 0.24, 0.335]);
  for (const x of [-0.44, 0.44]) for (const z of [-0.36, 0.36]) wheel(still, [x, 0.2, z], 0.15, INK, MARIGOLD, 8);
  awning(still, [0, 0.56, 0.34], 1.2, 0.2, 0.1, [WHITE, COBALT], 8);
  const bun = still.at([-0.1, 0.58, -0.02]);
  const wavy = (r: number, y: number, up: number, color: string): void => {
    for (let i = 0; i < 12; i += 1) {
      const [a, b] = [(i / 12) * Math.PI * 2, ((i + 1) / 12) * Math.PI * 2];
      const rim = (k: number, angle: number): V3 => [Math.sin(angle) * r, y + (k % 2 ? up : -up), Math.cos(angle) * r];
      bun.tri([0, y + 0.02, 0], rim(i, a), rim(i + 1, b), color);
    }
  };
  bun.lathe([[0, 0], [0.4, 0], [0.47, 0.07], [0.45, 0.13], [0, 0.13]], '#e59a45', [0, 0, 0], 12);
  wavy(0.56, 0.155, 0.03, LEAF);
  bun.tube(0.47, 0.47, 0.09, '#7a3214', [0, 0.215, 0], undefined, 12);
  wavy(0.54, 0.275, 0.025, '#fff7e0');
  bun.tube(0.4, 0.42, 0.035, VERMILION, [0, 0.305, 0], undefined, 10);
  const lid = mover([-0.1, 0.9, -0.02]);
  lid.pile.lathe([[0, 0], [0.48, 0], [0.5, 0.07], [0.42, 0.2], [0.24, 0.29], [0, 0.32]], (_x, y) => (y < 0.06 ? '#f0b566' : '#d9812f'), [0, 0, 0], 12);
  for (let i = 0; i < 9; i += 1) lid.pile.box([0.05, 0.02, 0.03], CREAM, [Math.sin(i * 2.4) * (0.1 + i * 0.022), 0.315 - i * 0.012, Math.cos(i * 2.4) * (0.1 + i * 0.022)], [0, i, 0]);
  for (const x of [-0.17, 0.17]) lid.pile.ball(0.085, WHITE, [x, 0.17, 0.41], 1).ball(0.045, INK, [x, 0.17, 0.485]);
  // Two sauces and the man in charge.
  still.tube(0.04, 0.05, 0.16, VERMILION, [0.47, 0.65, 0.2], undefined, 6).cone(0.035, 0.09, CREAM, [0.47, 0.77, 0.2]);
  still.tube(0.04, 0.05, 0.16, PARROT, [0.47, 0.65, 0.05], undefined, 6).cone(0.035, 0.09, CREAM, [0.47, 0.77, 0.05]);
  person(still, [0.5, 0.08, -0.5], { shirt: MARIGOLD, hat: WHITE, scale: 1.45, turn: -0.35 });
  steam(still, [-0.1, 0.86, 0.3], 0.05, 0.35, WHITE, 2);
  return (t) => {
    const bite = Math.max(0, Math.sin(t * 2.4)) ** 2;
    lid.part.position.y = 0.9 + bite * 0.13;
    lid.part.rotation.x = -bite * 0.32;
  };
};

/** A thin apartment block: washing on the lines, coolers on the walls, shopping hauled up by rope. */
const flat: Builder = ({ still, mover }) => {
  base(still, '#f2cf94', COBALT, AQUA);
  const [w, d, storey] = [0.84, 0.72, 0.31];
  const walls = ['#ffd27a', '#3fd2e2', '#ff9d7e', '#3fd2e2'];
  walls.forEach((color, f) => {
    const y = 0.09 + f * storey;
    still.box([w, storey, d], color, [-0.08, y + storey / 2, -0.12]);
    still.box([w + 0.08, 0.035, d + 0.08], CREAM, [-0.08, y + storey, -0.12]);
    if (f === 0) return;
    // Balcony with a painted railing, a warm door and somebody's plant.
    const q = still.at([-0.08, y, 0.24]);
    q.box([w * 0.94, 0.03, 0.2], CREAM, [0, 0.015, 0.09]);
    q.box([w * 0.94, 0.1, 0.025], [COBALT, RANI, COBALT, PARROT][f], [0, 0.08, 0.19]);
    q.as({ glow: 0.75 }).sheet(plate(0.17, 0.22), f % 2 ? LIT : '#ff9f6b', [-0.2, 0.03, 0.006]).sheet(plate(0.2, 0.13), f % 2 ? '#8fe3ff' : LIT, [0.16, 0.11, 0.006]);
    q.ball(0.045, LEAF, [0.32 - f * 0.12, 0.16, 0.16]);
    for (const [side, z] of [[-1, 0.08], [-1, -0.26], [1, -0.2]] as const) {
      const x = -0.08 + side * (w / 2 + 0.04);
      still.box([0.09, 0.1, 0.15], WHITE, [x, y + 0.16, z]);
      still.sheet([[0.045, 0], [0, 0.045], [-0.045, 0], [0, -0.045]], INK, [x + side * 0.047, y + 0.16, z], [0, side * Math.PI / 2, 0]);
    }
    // Washing on a line to the pole.
    for (let i = 0; i < 4; i += 1) {
      const color = [VERMILION, WHITE, MARIGOLD, RANI, LEAF, COBALT][(i + f * 2) % 6];
      const x = 0.42 + i * 0.105;
      still.as({ sway: 0.03 }).quad([x, y + 0.21, 0.02], [x + 0.085, y + 0.205, 0.02], [x + 0.095, y + 0.05 + (i % 2) * 0.03, 0.02], [x - 0.01, y + 0.05 + (i % 2) * 0.03, 0.02], color);
    }
    still.box([0.5, 0.012, 0.012], INK, [0.6, y + 0.21, 0.02]);
  });
  still.tube(0.022, 0.03, 1.1, VERMILION, [0.85, 0.6, 0.02], undefined, 5);
  // Ground floor: a shutter shop with bulbs.
  still.sheet(plate(0.34, 0.24), STEEL, [-0.28, 0.09, 0.246]);
  for (let i = 0; i < 3; i += 1) still.box([0.34, 0.012, 0.01], '#8fa0b0', [-0.28, 0.15 + i * 0.06, 0.25]);
  still.as({ glow: 0.75 }).sheet(plate(0.3, 0.23), LIT, [0.12, 0.09, 0.246]);
  awning(still, [-0.08, 0.39, 0.25], 0.84, 0.26, 0.12, [COBALT, WHITE, CORAL, WHITE], 7);
  person(still, [0.12, 0.08, 0.5], { shirt: PARROT, hat: WHITE, scale: 0.62 });
  // Roof: tank, wires, crow.
  const roof = 0.09 + storey * 4;
  still.box([w + 0.04, 0.07, 0.04], CORAL, [-0.08, roof + 0.05, 0.24]).box([w + 0.04, 0.07, 0.04], CORAL, [-0.08, roof + 0.05, -0.48]);
  still.tube(0.15, 0.16, 0.22, COBALT, [-0.3, roof + 0.15, -0.2], undefined, 8).cone(0.16, 0.06, '#1b3f9e', [-0.3, roof + 0.29, -0.2], undefined, 8);
  still.ball(0.045, INK, [-0.3, roof + 0.36, -0.2]).cone(0.02, 0.06, MARIGOLD, [-0.3, roof + 0.365, -0.145], [Math.PI / 2, 0, 0], 4);
  string(still, [-0.45, roof + 0.12, 0.24], [0.28, roof + 0.12, 0.24], 6, [LIT, CORAL, '#8fe3ff'], 'bulbs', 0.05);
  const dish = mover([0.16, roof + 0.05, -0.2]);
  dish.pile.tube(0.02, 0.02, 0.14, STEEL, [0, 0.05, 0], undefined, 4, true);
  dish.pile.add(cone(), WHITE, [0, 0.16, 0], [1.05, 0, 0]);
  dish.pile.ball(0.03, VERMILION, [0, 0.22, 0.11]);
  const basket = mover([-0.42, 0, 0.5]);
  basket.pile.tube(0.075, 0.055, 0.08, WOOD, [0, 0, 0], undefined, 7).ball(0.04, VERMILION, [0.02, 0.05, 0]).ball(0.035, LEAF, [-0.03, 0.05, 0.02]);
  basket.pile.box([0.01, 0.16, 0.01], CREAM, [0, 0.11, 0]);
  return (t) => {
    dish.part.rotation.y = Math.sin(t * 0.7) * 0.9;
    basket.part.position.y = 0.55 + Math.sin(t * 0.8) * 0.36;
    basket.part.rotation.z = Math.sin(t * 2.6) * 0.14;
  };
};
/** The bowl of a satellite dish. */
const cone = (): CylinderGeometry => new CylinderGeometry(0.17, 0.04, 0.07, 10, 1, true);

/** A glass tower that dances, with a fishing boat parked on the roof because nobody could stop it. */
const tower: Builder = ({ still, mover }) => {
  base(still, SAND, COBALT, WHITE);
  const [sides, floors, height] = [14, 11, 2.0];
  const rim = (f: number, i: number, grow = 1): V3 => {
    const u = f / floors;
    const a = (i / sides) * Math.PI * 2 + u * 1.1;
    const width = 0.56 - 0.13 * Math.sin(u * Math.PI * 0.9) + 0.05 * u;
    const [x, z] = [Math.sin(a) * width * grow, Math.cos(a) * width * 0.78 * grow];
    return [x + Math.sin(u * 4.6) * 0.13, 0.22 + u * height, z - 0.12];
  };
  const glass = ['#1fb6dd', '#2f8df0', '#28c7c9', '#4aa3ff'];
  for (let f = 0; f < floors; f += 1) {
    for (let i = 0; i < sides; i += 1) {
      const lit = (i * 7 + f * 5) % 6 === 0;
      const color = lit ? (f % 3 ? LIT : '#ff9f8a') : glass[(i + f * 2) % 4];
      still.as({ glow: lit ? 0.75 : 0.12, metal: 0 }).quad(rim(f, i), rim(f, i + 1), rim(f + 0.8, i + 1), rim(f + 0.8, i), color);
      still.quad(rim(f + 0.8, i, 1.09), rim(f + 0.8, i + 1, 1.09), rim(f + 1, i + 1, 1.09), rim(f + 1, i, 1.09), WHITE);
    }
  }
  const cap = Array.from({ length: sides }, (_, i) => rim(floors, i, 1.09));
  still.raw([[Math.sin(4.6) * 0.13, 0.22 + height, -0.12], ...cap], cap.flatMap((_, i) => [0, i + 1, ((i + 1) % sides) + 1]), SAND);
  still.tube(0.7, 0.76, 0.14, WHITE, [0, 0.15, -0.12], undefined, 14);
  // Sea in front, with foam, and palms along the walk.
  for (let i = 0; i < 9; i += 1) {
    const x = -0.72 + i * 0.18;
    const edge = Math.sqrt(0.9 - x * x);
    still.as({ sway: 0.012 }).quad([x - 0.09, 0.1, 0.56], [x + 0.09, 0.1, 0.56], [x + 0.09, 0.1, Math.min(edge, 0.9)], [x - 0.09, 0.1, Math.min(edge, 0.9)], i % 2 ? AQUA : '#39cbe0');
    still.as({ sway: 0.03, glow: 0.2 }).tri([x - 0.1, 0.11, 0.55], [x + 0.1, 0.11, 0.55], [x, 0.11, 0.66], WHITE);
  }
  still.sheet(plate(0.26, 0.3), COBALT, [0.02, 0.08, 0.5]);
  still.as({ glow: 0.8 }).sheet(plate(0.2, 0.25), LIT, [0.02, 0.08, 0.508]);
  awning(still, [0.02, 0.42, 0.46], 0.4, 0.18, 0.06, [CORAL, WHITE], 4);
  palm(still, [-0.72, 0.08, 0.36], 0.62, 0.08);
  palm(still, [0.74, 0.08, 0.32], 0.5, -0.07);
  const boat = mover([-0.13, 2.27, -0.12]);
  const hull: [number, number][] = [[-0.42, 0.18], [-0.3, 0], [0.26, 0], [0.5, 0.24], [0.3, 0.17], [-0.28, 0.14]];
  boat.pile.cut(hull, 0.24, VERMILION).cut([[-0.42, 0.18], [-0.38, 0.12], [0.4, 0.13], [0.5, 0.24], [0.3, 0.17], [-0.28, 0.14]], 0.28, MARIGOLD);
  boat.pile.box([0.18, 0.12, 0.16], COBALT, [-0.16, 0.21, 0]).box([0.22, 0.03, 0.2], WHITE, [-0.16, 0.285, 0]);
  boat.pile.tube(0.013, 0.013, 0.3, DARKWOOD, [0.08, 0.28, 0], undefined, 4, true);
  boat.pile.as({ sway: 0.012 }).tri([0.09, 0.42, 0], [0.09, 0.2, 0], [0.33, 0.24, 0], WHITE).tri([0.07, 0.42, 0], [0.07, 0.35, 0], [-0.08, 0.385, 0], PARROT);
  for (const x of [-0.16, 0.12]) boat.pile.at([x, 0.07, 0.146]).quad([0, -0.05, 0], [0.05, 0, 0], [0, 0.05, 0], [-0.05, 0, 0], CREAM);
  const lift = mover();
  lift.pile.as({ glow: 0.7 }).box([0.14, 0.17, 0.08], CORAL, [0, 0, 0]);
  lift.pile.box([0.17, 0.03, 0.1], WHITE, [0, 0.1, 0]);
  return (t) => {
    boat.part.rotation.z = Math.sin(t * 1.5) * 0.11;
    boat.part.rotation.x = Math.sin(t * 1.1) * 0.07;
    const u = 0.5 + 0.46 * Math.sin(t * 0.6);
    const width = (0.56 - 0.13 * Math.sin(u * Math.PI * 0.9) + 0.05 * u) * 0.78;
    lift.part.position.set(Math.sin(u * 4.6) * 0.13, 0.24 + u * 1.95, width - 0.03);
  };
};

export const karachi = [bunKabab, flat, tower] as const;
