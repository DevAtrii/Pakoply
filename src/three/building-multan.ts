import {
  AQUA, COBALT, CREAM, DARKWOOD, INK, LEAF, LIT, MARIGOLD, PARROT, RANI, STEEL, VERMILION, WHITE, WOOD,
  base, chhatri, flower, pane, person, plate, steam, string, wheel, type Builder, type Pile, type V3,
} from './building-kit';

const CLAY = '#e79a5a';
const TILE = '#1c9fc4';
const mangoSkin = (_x: number, y: number): string => (y > 0.03 ? '#ffc52e' : y > -0.03 ? '#ffab1f' : '#f77f2a');

function mango(p: Pile, where: V3, size: number, detail = 0): void {
  p.at(where, [0.3, where[0] * 9, 0.35], size).ball(0.1, (x, y) => mangoSkin(x, y), [0, 0, 0], detail, [0.92, 1.22, 0.86]);
}

/** Mango cart with one mango far too big to sell. The scales never agree. */
const aamThela: Builder = ({ still, mover }) => {
  base(still, '#f7d492', AQUA, COBALT);
  const cart = still.at([0, 0, 0.12]);
  cart.box([1.3, 0.24, 0.66], TILE, [0, 0.4, 0]);
  cart.box([1.38, 0.05, 0.74], WHITE, [0, 0.54, 0]).box([1.34, 0.05, 0.7], COBALT, [0, 0.28, 0]);
  for (let i = 0; i < 5; i += 1) flower(cart, [-0.5 + i * 0.25, 0.41, 0.338], 0.09, WHITE, COBALT);
  for (const x of [-0.42, 0.42]) for (const z of [-0.36, 0.36]) wheel(cart, [x, 0.26, z], 0.2, DARKWOOD, MARIGOLD);
  for (const z of [-0.22, 0.22]) cart.box([0.28, 0.05, 0.05], WOOD, [0.78, 0.5, z]);
  // Hill of mangoes on leaves.
  for (let i = 0; i < 9; i += 1) cart.at([-0.22, 0.575, 0], [0, i * 0.7, 0]).tri([0, 0, 0.3], [0.1, 0.01, 0.42], [-0.06, 0.03, 0.5], i % 2 ? PARROT : LEAF);
  const hill: [number, number, number, number][] = [[9, 0.32, 0.64, 0], [6, 0.19, 0.77, 0.4], [3, 0.08, 0.88, 0.2]];
  for (const [count, radius, y, twist] of hill) for (let i = 0; i < count; i += 1) mango(cart, [-0.22 + Math.sin((i / count) * 6.283 + twist) * radius, y, Math.cos((i / count) * 6.283 + twist) * radius * 0.85], 1.15);
  // The king of fruits, crowned.
  const king = still.at([0.42, 0.88, -0.26], [0.1, 0.2, -0.22], 2.7);
  king.ball(0.1, (x, y) => (x < -0.04 ? '#ff7a3a' : mangoSkin(x, y)), [0, 0, 0], 1, [0.95, 1.2, 0.88]);
  king.tube(0.008, 0.012, 0.05, DARKWOOD, [0, 0.135, 0], undefined, 4);
  king.as({ sway: 0.01 }).tri([0, 0.14, 0], [0.09, 0.17, 0.03], [0.05, 0.12, -0.02], PARROT).tri([0, 0.14, 0], [-0.08, 0.17, 0.02], [-0.04, 0.12, -0.02], LEAF);
  person(still, [-0.52, 0.08, -0.52], { shirt: CREAM, wears: 'pagri', hat: COBALT, scale: 1.4, turn: 0.3 });
  still.tube(0.022, 0.022, 0.4, STEEL, [0.4, 0.76, 0.3], undefined, 5, true);
  const scale = mover([0.4, 0.95, 0.3]);
  scale.pile.box([0.44, 0.03, 0.03], VERMILION, [0, 0, 0]);
  for (const side of [-1, 1]) {
    scale.pile.box([0.012, 0.17, 0.012], INK, [side * 0.2, -0.09, 0]);
    scale.pile.tube(0.1, 0.06, 0.035, STEEL, [side * 0.2, -0.18, 0], undefined, 8);
    mango(scale.pile, [side * 0.2, -0.11, 0], 0.7);
  }
  return (t) => {
    scale.part.rotation.z = Math.sin(t * 1.9) * 0.3;
  };
};

function mangoTree(p: Pile, where: V3, size: number): void {
  const q = p.at(where, [0, where[0] * 5, 0], size);
  q.tube(0.05, 0.09, 0.5, WOOD, [0, 0.25, 0], undefined, 5, true);
  const crown = q.as({ sway: 0.018 });
  crown.ball(0.34, (_x, y) => (y > 0.05 ? '#5fd05f' : PARROT), [0, 0.72, 0], 1, [1.1, 0.85, 1.1]);
  crown.ball(0.2, '#7ade6a', [0.2, 0.92, 0.08], 0).ball(0.2, LEAF, [-0.22, 0.84, 0.12], 0);
  for (let i = 0; i < 6; i += 1) mango(crown, [Math.sin(i * 1.05) * 0.35, 0.62 + ((i * 3) % 5) * 0.06, Math.cos(i * 1.05) * 0.35], 0.9);
}

/** Tiny walled orchard. One man guards it with his eyes shut, and the mangoes keep falling. */
const aamBagh: Builder = ({ still, mover }) => {
  base(still, '#7fce5a', TILE, WHITE);
  for (let i = 0; i < 9; i += 1) still.at([Math.sin(i * 2.4) * 0.6, 0.092, Math.cos(i * 2.4) * 0.6]).quad([-0.07, 0, 0], [0, 0, 0.07], [0.07, 0, 0], [0, 0, -0.07], i % 2 ? '#9be06a' : '#63b84a');
  // Clay wall in eight straight pieces, tiles along the top, a gate at the front.
  for (let i = 0; i < 8; i += 1) {
    if (i === 0) continue;
    const a = (i / 8) * Math.PI * 2;
    const wall = still.at([Math.sin(a) * 0.86, 0.08, Math.cos(a) * 0.86], [0, a, 0]);
    wall.box([0.72, 0.24, 0.09], CLAY, [0, 0.12, 0]).box([0.74, 0.05, 0.12], i % 2 ? TILE : WHITE, [0, 0.26, 0]);
    for (let k = 0; k < 3; k += 1) wall.sheet([[0, 0.03], [0.07, 0.11], [0, 0.19], [-0.07, 0.11]], k === 1 ? WHITE : COBALT, [(k - 1) * 0.21, 0, 0.05]);
  }
  for (const x of [-0.33, 0.33]) still.box([0.17, 0.62, 0.17], TILE, [x, 0.39, 0.82]).box([0.21, 0.05, 0.21], WHITE, [x, 0.72, 0.82]).ball(0.08, MARIGOLD, [x, 0.81, 0.82]);
  still.cut([[-0.42, 0], [-0.25, 0], [-0.17, 0.11], [0, 0.17], [0.17, 0.11], [0.25, 0], [0.42, 0], [0.42, 0.2], [0, 0.34], [-0.42, 0.2]], 0.12, COBALT, [0, 0.56, 0.82]);
  mango(still, [0, 0.84, 0.86], 1.35, 1);
  flower(still, [-0.24, 0.68, 0.885], 0.05, WHITE, MARIGOLD);
  flower(still, [0.24, 0.68, 0.885], 0.05, WHITE, MARIGOLD);
  mangoTree(still, [-0.44, 0.08, -0.26], 1.12);
  mangoTree(still, [0.42, 0.08, -0.34], 1.3);
  // Guard on his charpai, hat over his face.
  const bed = still.at([-0.02, 0.08, 0.34], [0, 0.35, 0]);
  bed.box([0.62, 0.04, 0.28], RANI, [0, 0.16, 0]);
  for (const z of [-0.14, 0.14]) bed.box([0.66, 0.04, 0.04], WOOD, [0, 0.17, z]);
  for (const x of [-0.29, 0.29]) for (const z of [-0.12, 0.12]) bed.box([0.04, 0.15, 0.04], DARKWOOD, [x, 0.075, z]);
  bed.at([0.24, 0.24, 0], [0, 0, Math.PI / 2]).tube(0.06, 0.1, 0.34, CREAM, [0, 0.17, 0], undefined, 6);
  bed.ball(0.08, '#c98a5b', [-0.17, 0.26, 0]).tube(0.09, 0.09, 0.05, VERMILION, [-0.2, 0.31, 0], [0, 0, 0.7], 6);
  still.tube(0.13, 0.1, 0.12, WOOD, [0.52, 0.14, 0.42], undefined, 8);
  for (let i = 0; i < 4; i += 1) mango(still, [0.52 + Math.sin(i * 1.6) * 0.05, 0.22 + (i === 3 ? 0.05 : 0), 0.42 + Math.cos(i * 1.6) * 0.05], 0.7);
  for (const x of [-0.05, 0.05]) still.box([0.025, 0.75, 0.025], MARIGOLD, [0.76 + x * 0, 0.42, -0.16 + x * 1.6], [0, 0, 0.3]);
  for (let i = 0; i < 4; i += 1) still.box([0.025, 0.02, 0.17], MARIGOLD, [0.82 - i * 0.045, 0.2 + i * 0.15, -0.16]);
  const falling = mover([-0.2, 0.8, 0.1]);
  mango(falling.pile, [0, 0, 0], 1.05, 1);
  const parrot = mover([0.42, 1.42, -0.34]);
  parrot.pile.ball(0.075, '#39d353', [0, 0.05, 0], 0, [0.9, 1.3, 0.9]).ball(0.055, '#6cf07a', [0, 0.16, 0.02]);
  parrot.pile.cone(0.025, 0.06, VERMILION, [0, 0.155, 0.08], [Math.PI / 2 + 0.4, 0, 0], 4).cone(0.035, 0.17, PARROT, [0, -0.04, -0.07], [-2.5, 0, 0], 4);
  return (t) => {
    const u = (t * 0.42) % 1;
    const fall = Math.min(1, u / 0.3);
    const hop = u > 0.3 ? Math.abs(Math.sin(((u - 0.3) / 0.7) * Math.PI * 3)) * (1 - u) * 0.22 : 0;
    falling.part.position.y = 0.8 - fall * fall * 0.62 + hop;
    falling.part.rotation.z = u * 5;
    falling.part.scale.setScalar(Math.min(1, u * 14, (1 - u) * 9));
    parrot.part.rotation.y = Math.sin(t * 0.9) * 1.1;
    parrot.part.position.y = 1.43 + Math.abs(Math.sin(t * 3.2)) * 0.04;
  };
};

/** A tiled band: white ground with cobalt and turquoise diamonds. */
function tiles(p: Pile, where: V3, width: number, count: number, size: number, turn = 0): void {
  const q = p.at(where, [0, turn, 0]);
  q.sheet(plate(width, size * 1.15), WHITE, [0, 0, 0.006]);
  for (let i = 0; i < count; i += 1) {
    const r = size * 0.48;
    q.sheet([[0, 0], [r, r], [0, r * 2], [-r, r]], i % 2 ? COBALT : AQUA, [((i + 0.5) / count - 0.5) * width, size * 0.09, 0.012]);
  }
}

/** Blue-tiled family mansion around a courtyard, with a painted pot on top and a flock that never lands. */
const haveli: Builder = ({ still, mover }) => {
  base(still, '#f6d79b', COBALT, WHITE);
  const block = (x: number, z: number, w: number, h: number, d: number, wall: string): void => {
    still.box([w, h, d], wall, [x, 0.08 + h / 2, z]).box([w + 0.07, 0.06, d + 0.07], WHITE, [x, 0.08 + h, z]);
  };
  block(0, -0.52, 1.16, 1.62, 0.44, '#29b3cc');
  block(-0.6, 0.0, 0.32, 0.8, 0.84, '#3f86ea');
  block(0.6, 0.0, 0.32, 0.8, 0.84, '#3f86ea');
  tiles(still, [0, 0.62, -0.3], 1.12, 8, 0.11);
  tiles(still, [0, 1.55, -0.3], 1.12, 8, 0.11);
  tiles(still, [0, 1.55, -0.74], 1.12, 8, 0.11, Math.PI);
  for (const x of [-0.3, 0.3]) for (const y of [0.4, 1.0]) pane(still, [x, y, -0.74], 0.2, 0.32, MARIGOLD, LIT, Math.PI);
  // Carved wooden balcony, wide enough for the whole family to watch the street.
  const bay = still.at([0, 0.8, -0.2]);
  bay.box([0.74, 0.19, 0.24], WOOD, [0, 0.09, 0]).box([0.8, 0.04, 0.28], MARIGOLD, [0, 0.2, 0]);
  for (let i = 0; i < 5; i += 1) bay.sheet([[0, 0.02], [0.05, 0.09], [0, 0.16], [-0.05, 0.09]], i % 2 ? MARIGOLD : VERMILION, [(i - 2) * 0.145, 0, 0.126]);
  bay.as({ glow: 0.75 }).sheet(plate(0.68, 0.32), LIT, [0, 0.2, -0.08]);
  for (let i = 0; i < 4; i += 1) bay.box([0.04, 0.34, 0.04], WOOD, [-0.33 + i * 0.22, 0.38, 0.1]);
  bay.cut([[-0.46, 0], [0.46, 0], [0.32, 0.12], [0, 0.17], [-0.32, 0.12]], 0.32, VERMILION, [0, 0.54, 0]);
  person(bay, [0.12, 0.16, -0.02], { shirt: RANI, wears: 'dupatta', hat: MARIGOLD, scale: 0.55, arms: false });
  for (const side of [-1, 1]) {
    pane(still, [side * 0.47, 0.98, -0.3], 0.17, 0.32, MARIGOLD);
    tiles(still, [side * 0.6, 0.66, 0.42], 0.32, 3, 0.1);
    pane(still, [side * 0.6, 0.27, 0.42], 0.21, 0.3, MARIGOLD);
    for (const z of [-0.14, 0.2]) pane(still, [side * 0.76, 0.36, z], 0.2, 0.32, MARIGOLD, LIT, side * Math.PI / 2);
    chhatri(still, [side * 0.42, 1.74, -0.52], 0.32, WHITE, VERMILION, MARIGOLD);
    still.tube(0.07, 0.05, 0.1, COBALT, [side * 0.6, 0.96, 0.28], undefined, 6).ball(0.09, LEAF, [side * 0.6, 1.05, 0.28]);
  }
  still.sheet(plate(0.34, 0.42), MARIGOLD, [0, 0.09, -0.296]);
  still.as({ glow: 0.75 }).sheet(plate(0.25, 0.36), LIT, [0, 0.09, -0.288]);
  // The roof pot, blue pottery at the size this family thinks is normal.
  const glaze = (_x: number, y: number): string => (y < 0.12 || (y > 0.3 && y < 0.4) ? COBALT : y > 0.5 ? AQUA : WHITE);
  still.lathe([[0.1, 0], [0.13, 0.05], [0.23, 0.2], [0.24, 0.3], [0.15, 0.45], [0.09, 0.52], [0.09, 0.58], [0.15, 0.66]], glaze, [0, 1.74, -0.52], 10);
  for (let i = 0; i < 4; i += 1) flower(still.at([0, 1.74, -0.52], [0, i * Math.PI / 2, 0]), [0, 0.24, 0.235], 0.065, AQUA, MARIGOLD);
  // Wooden street gate, always open.
  for (const side of [-1, 1]) {
    still.box([0.22, 0.42, 0.1], '#3f86ea', [side * 0.33, 0.29, 0.6]).box([0.13, 0.36, 0.03], WOOD, [side * 0.2, 0.26, 0.7], [0, side * 1.1, 0]);
    flower(still, [side * 0.33, 0.33, 0.655], 0.075, WHITE, MARIGOLD);
    still.tube(0.06, 0.045, 0.09, VERMILION, [side * 0.46, 0.13, 0.78], undefined, 6).ball(0.08, LEAF, [side * 0.46, 0.23, 0.78]);
  }
  still.box([0.96, 0.09, 0.15], WHITE, [0, 0.54, 0.6]).box([1.0, 0.05, 0.19], MARIGOLD, [0, 0.61, 0.6]);
  // Fountain in the middle.
  still.tube(0.2, 0.22, 0.09, WHITE, [0, 0.13, 0.16], undefined, 8);
  still.as({ glow: 0.25 }).tube(0.16, 0.16, 0.01, '#5fe0f5', [0, 0.18, 0.16], undefined, 8);
  steam(still, [0, 0.2, 0.16], 0.05, 0.4, '#a9f1ff', 3);
  person(still, [0.12, 0.08, 0.82], { shirt: MARIGOLD, wears: 'pagri', hat: VERMILION, scale: 0.68 });
  string(still, [-0.56, 1.46, -0.28], [0.56, 1.46, -0.28], 6, [LIT, '#ff8ec2', '#8fe3ff'], 'bulbs', 0.06);
  const flock = mover([0, 2.1, -0.3]);
  for (let i = 0; i < 6; i += 1) {
    const a = i * 0.42;
    const bird = flock.pile.at([Math.sin(a) * 0.66, (i % 3) * 0.12, Math.cos(a) * 0.66], [0, a, 0], 1.15).as({ sway: 0.006 });
    bird.raw([[-0.08, 0, 0], [0.08, 0.01, 0], [0, 0.035, 0], [0, 0, 0.02], [0, 0, -0.02]], [0, 3, 2, 3, 1, 2, 0, 2, 4, 4, 2, 1], WHITE);
    bird.tri([-0.03, 0.01, 0], [0.04, 0.01, 0], [-0.02, 0.07, 0.11], '#dff4ff').tri([-0.03, 0.01, 0], [0.04, 0.01, 0], [-0.02, 0.07, -0.11], '#dff4ff');
  }
  return (t) => {
    flock.part.rotation.y = t * 0.75;
    flock.part.rotation.x = Math.sin(t * 0.5) * 0.1;
    flock.part.position.y = 2.1 + Math.sin(t * 0.9) * 0.08;
  };
};

export const multan = [aamThela, aamBagh, haveli] as const;
