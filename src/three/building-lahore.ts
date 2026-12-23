import {
  AQUA, COBALT, CREAM, DARKWOOD, INK, LEAF, LIT, MARIGOLD, PARROT, RANI, STEEL, VERMILION, WOOD,
  arch, archWindow, awning, base, chhatri, fire, flower, person, plate, steam, string, umbrella, wheel, type Builder, type Pile, type V3,
} from './building-kit';

const BRICK = '#c9492f';
const BRICKS = ['#dd6040', '#b03a26', '#e8794f'];

/** A few lighter and darker bricks painted on a wall that faces +Z. */
function bricks(p: Pile, where: V3, width: number, height: number, count: number, turn = 0): void {
  const q = p.at(where, [0, turn, 0]);
  const rows = Math.max(2, Math.round(height / 0.1));
  for (let i = 0; i < count; i += 1) {
    const row = (i * 5) % rows;
    const x = (((i * 0.381 + (row % 2) * 0.09) % 1) - 0.5) * (width - 0.16);
    q.sheet(plate(0.13, 0.055), BRICKS[i % 3], [x, (row + 0.25) * (height / rows), 0.006]);
  }
}

/** A deep pan of curry with two ring handles. */
function karahi(p: Pile, where: V3, radius: number, food: string): void {
  const q = p.at(where);
  q.lathe([[radius * 0.45, 0], [radius * 0.85, radius * 0.22], [radius, radius * 0.5], [radius * 0.9, radius * 0.5]], '#3a3f4a', [0, 0, 0], 12);
  q.tube(radius * 0.9, radius * 0.8, 0.02, food, [0, radius * 0.42, 0], undefined, 12);
  for (const side of [-1, 1]) q.ring(radius * 0.2, radius * 0.06, STEEL, [side * radius * 1.12, radius * 0.46, 0], [Math.PI / 2, 0, 0], 6);
  for (let i = 0; i < 5; i += 1) q.ball(radius * 0.17, ['#8f2d16', LEAF, '#ffb347', '#8f2d16', '#e4382b'][i], [Math.sin(i * 2.3) * radius * 0.5, radius * 0.5, Math.cos(i * 2.3) * radius * 0.5]);
}

/** Food cart. The striped umbrella turns while the pan steams. */
const thela: Builder = ({ still, mover }) => {
  base(still, '#f0b86a', VERMILION, CREAM);
  const cart = still.at([0.05, 0, 0.22]);
  cart.box([1.3, 0.24, 0.62], VERMILION, [0, 0.4, 0]);
  cart.box([1.38, 0.05, 0.7], MARIGOLD, [0, 0.54, 0]);
  cart.box([1.34, 0.05, 0.66], COBALT, [0, 0.29, 0]);
  [-0.45, -0.15, 0.15, 0.45].forEach((x, i) => flower(cart, [x, 0.41, 0.318], 0.085, i % 2 ? MARIGOLD : CREAM, i % 2 ? RANI : PARROT));
  for (const x of [-0.42, 0.42]) for (const z of [-0.34, 0.34]) wheel(cart, [x, 0.27, z], 0.2, DARKWOOD, MARIGOLD);
  for (const z of [-0.2, 0.2]) cart.box([0.3, 0.05, 0.05], WOOD, [-0.78, 0.5, z]);
  karahi(cart, [0.38, 0.57, 0.02], 0.24, '#ff8c1a');
  steam(cart, [0.38, 0.72, 0.02], 0.07, 0.42);
  cart.tube(0.36, 0.34, 0.03, STEEL, [-0.32, 0.575, 0.05], undefined, 10);
  // Samosas, stacked the way every stall stacks them.
  ([[-0.5, 0, 0.12], [-0.32, 0, 0.12], [-0.14, 0, 0.12], [-0.41, 0, -0.05], [-0.23, 0, -0.05], [-0.41, 0.13, 0.06], [-0.23, 0.13, 0.06]] as V3[]).forEach(([x, y, z], i) =>
    cart.cone(0.115, 0.17, i % 2 ? '#d9822b' : '#ef9f3c', [x, 0.665 + y, z], [0, i * 0.7, 0], 3));
  for (let i = 0; i < 3; i += 1) cart.tube(0.035, 0.045, 0.16, [VERMILION, PARROT, MARIGOLD][i], [0.02 + i * 0.09, 0.64, -0.2], undefined, 5);
  string(cart, [-0.65, 0.53, 0.36], [0.65, 0.53, 0.36], 8, [LIT, '#ff7ab0', '#7ee08a'], 'bulbs', 0.03);
  person(still, [0.42, 0.06, -0.42], { shirt: '#4fb3e8', wears: 'pagri', hat: RANI, scale: 1.35 });
  still.tube(0.025, 0.025, 0.95, CREAM, [-0.3, 0.5, -0.3], undefined, 5);
  const top = mover([-0.3, 0.92, -0.3]);
  top.part.rotation.z = 0.12;
  umbrella(top.pile, [0, 0, 0], 0.56, 0.26, [VERMILION, CREAM, MARIGOLD, CREAM], 12);
  return (t) => {
    top.part.rotation.y = t * 0.7;
  };
};

/** Brick eatery with a giant karahi on the roof. The cook flips a roti. */
const dhaba: Builder = ({ still, mover }) => {
  base(still, '#eeb676', MARIGOLD, VERMILION);
  still.box([1.4, 0.72, 0.72], BRICK, [0, 0.45, -0.38]);
  bricks(still, [0, 0.1, -0.02], 1.4, 0.66, 14);
  bricks(still, [0.7, 0.1, -0.38], 0.72, 0.66, 8, Math.PI / 2);
  bricks(still, [-0.7, 0.1, -0.38], 0.72, 0.66, 8, -Math.PI / 2);
  still.box([1.5, 0.07, 0.82], CREAM, [0, 0.84, -0.38]);
  for (let i = 0; i < 7; i += 1) still.box([0.13, 0.1, 0.05], i % 2 ? MARIGOLD : VERMILION, [-0.66 + i * 0.22, 0.92, 0]);
  still.sheet(arch(0.36, 0.56), CREAM, [-0.38, 0.09, -0.012]);
  still.as({ glow: 0.7 }).sheet(arch(0.26, 0.49), '#ffb84d', [-0.38, 0.09, -0.004]);
  archWindow(still, [0.36, 0.3, -0.02], 0.3, 0.36, AQUA);
  awning(still, [0, 0.76, -0.01], 1.44, 0.36, 0.14, [VERMILION, CREAM, PARROT, CREAM], 9);
  // The sign you can see from the far side of the board.
  still.box([0.5, 0.12, 0.42], BRICKS[1], [0, 0.94, -0.42]);
  fire(still, [0, 0.98, -0.2], 0.1, 5);
  karahi(still, [0, 1.06, -0.42], 0.42, '#ff7a1a');
  steam(still, [0, 1.3, -0.42], 0.1, 0.4);
  // Tandoor, cook and customers.
  still.lathe([[0.22, 0], [0.24, 0.16], [0.15, 0.3], [0.11, 0.3]], '#d98245', [0.52, 0.08, 0.36], 9);
  still.as({ glow: 0.9 }).tube(0.12, 0.12, 0.01, '#ff7a1f', [0.52, 0.36, 0.36], undefined, 8);
  person(still, [0.2, 0.08, 0.3], { shirt: CREAM, wears: 'pagri', hat: VERMILION, scale: 0.95, turn: 0.9 });
  still.box([0.5, 0.05, 0.2], COBALT, [-0.42, 0.26, 0.52]);
  for (const x of [-0.62, -0.22]) still.box([0.05, 0.18, 0.16], DARKWOOD, [x, 0.16, 0.52]);
  for (const z of [0.3, 0.74]) still.box([0.5, 0.04, 0.09], MARIGOLD, [-0.42, 0.17, z]);
  still.tube(0.06, 0.07, 0.05, STEEL, [-0.5, 0.31, 0.52], undefined, 6).tube(0.05, 0.05, 0.04, RANI, [-0.32, 0.31, 0.52], undefined, 6);
  person(still, [-0.5, 0.12, 0.3], { shirt: RANI, scale: 0.72, hat: CREAM });
  string(still, [-0.72, 0.8, 0.02], [-0.78, 0.5, 0.52], 4, [LIT, '#ff9ecb'], 'bulbs', 0.04);
  string(still, [0.72, 0.8, 0.02], [0.8, 0.5, 0.48], 4, [LIT, '#8fe3ff'], 'bulbs', 0.04);
  const roti = mover([0.36, 0.5, 0.42]);
  roti.pile.tube(0.13, 0.13, 0.025, '#f3d08c', [0, 0, 0], undefined, 9);
  for (let i = 0; i < 4; i += 1) roti.pile.box([0.035, 0.03, 0.035], '#b8742f', [Math.sin(i * 1.8) * 0.07, 0, Math.cos(i * 1.8) * 0.07]);
  return (t) => {
    const u = (t * 0.75) % 1;
    roti.part.position.y = 0.42 + Math.sin(u * Math.PI) * 0.5;
    roti.part.rotation.x = u * Math.PI * 4;
  };
};

/** One painted old-city house front, three floors of carved balconies. */
function house(p: Pile, outer: -1 | 1, x: number, width: number, floors: number, wall: string, trim: string, shutter: string): number {
  const storey = 0.56;
  const height = floors * storey;
  const depth = 0.72;
  const q = p.at([x, 0.08, -0.36]);
  q.box([width, height, depth], wall, [0, height / 2, 0]);
  for (let f = 1; f <= floors; f += 1) q.box([width + 0.07, 0.055, depth + 0.07], trim, [0, f * storey, 0]);
  for (let f = 1; f < floors; f += 1) {
    const y = f * storey + 0.04;
    // The jharokha: a box that hangs over the street, with a small roof and brackets.
    const bay = q.at([0, y, depth / 2 + 0.09]);
    bay.box([width * 0.74, 0.17, 0.2], shutter, [0, 0.09, 0]);
    for (let i = 0; i < 3; i += 1) bay.sheet([[0, 0.02], [0.04, 0.09], [0, 0.16], [-0.04, 0.09]], trim, [(i - 1) * width * 0.23, 0, 0.106]);
    for (const side of [-1, 0, 1]) bay.box([0.035, 0.26, 0.035], trim, [side * width * 0.34, 0.29, 0.08]);
    bay.as({ glow: 0.8 }).sheet(plate(width * 0.68, 0.25), f % 2 ? '#ffc04d' : '#ff9a5c', [0, 0.17, -0.07]);
    bay.cut([[-width * 0.42, 0], [width * 0.42, 0], [width * 0.3, 0.09], [-width * 0.3, 0.09]], 0.26, trim, [0, 0.42, 0]);
    bay.cone(0.09, 0.16, trim, [0, -0.07, 0.01], [Math.PI, 0, 0], 4);
    archWindow(q, [outer * width * 0.505, y + 0.06, 0], 0.24, 0.34, shutter, LIT, outer * Math.PI / 2);
  }
  for (let i = 0; i < 4; i += 1) q.cut([[-0.05, 0], [0.05, 0], [0.05, 0.08], [0, 0.15], [-0.05, 0.08]], 0.05, trim, [(i - 1.5) * width * 0.27, height + 0.02, depth / 2]);
  return height + 0.08;
}

/** Tall carved houses over a row of grills. A child on the roof flies a kite. */
const foodStreet: Builder = ({ still, mover }) => {
  base(still, '#e5853f', VERMILION, LIT);
  const left = house(still, -1, -0.36, 0.7, 4, '#1fb5ad', CREAM, VERMILION);
  const right = house(still, 1, 0.37, 0.72, 3, '#f0568f', MARIGOLD, COBALT);
  chhatri(still, [-0.36, left - 0.02, -0.4], 0.38, CREAM, VERMILION);
  still.as({ glow: 0.7 }).sheet(arch(0.44, 0.44), '#ffb84d', [-0.36, 0.08, 0.008]);
  still.as({ glow: 0.7 }).sheet(arch(0.44, 0.44), '#ffd98a', [0.37, 0.08, 0.008]);
  awning(still, [0, 0.62, 0.02], 1.44, 0.34, 0.14, [VERMILION, CREAM, MARIGOLD, CREAM], 10);
  // Grills along the street.
  for (const [x, color] of [[-0.5, COBALT], [0.02, PARROT], [0.54, COBALT]] as const) {
    still.box([0.42, 0.2, 0.22], color, [x, 0.18, 0.5]);
    still.box([0.46, 0.03, 0.26], CREAM, [x, 0.29, 0.5]);
    fire(still, [x, 0.3, 0.5], 0.085, 4);
  }
  for (let i = 0; i < 3; i += 1) still.box([0.34, 0.03, 0.035], ['#8f2d16', '#c2491d', '#8f2d16'][i], [0.02, 0.36, 0.44 + i * 0.06]);
  person(still, [-0.24, 0.08, 0.44], { shirt: CREAM, wears: 'pagri', hat: MARIGOLD, scale: 0.72 });
  person(still, [0.3, 0.08, 0.76], { shirt: '#4fb3e8', wears: 'topi', hat: CREAM, scale: 0.62, turn: Math.PI, arms: false });
  string(still, [-0.74, 1.24, 0.12], [0.78, 1.24, 0.12], 9, [LIT, '#ff8ec2', '#8fe3ff', '#a8f0a0'], 'bulbs', 0.2);
  // The child and the spool.
  person(still, [0.3, right, -0.32], { shirt: MARIGOLD, hat: COBALT, scale: 0.6 });
  const sign = mover([0.4, right + 0.42, -0.02]);
  sign.pile.as({ glow: 0.55 }).tube(0.25, 0.25, 0.07, VERMILION, [0, 0, 0], [Math.PI / 2, 0, 0], 14);
  for (const z of [0.045, -0.045]) {
    const q = sign.pile.at([0, 0, z], [0, z < 0 ? Math.PI : 0, 0]).as({ glow: 0.6 });
    q.sheet([[-0.15, 0.02], [0.15, 0.02], [0.1, -0.1], [-0.1, -0.1]], CREAM);
    for (let i = 0; i < 3; i += 1) q.sheet([[-0.028, 0.03], [0.028, 0.03], [0, 0.15]], LIT, [(i - 1) * 0.085, 0, 0]);
  }
  for (let i = 0; i < 12; i += 1) sign.pile.bulb([Math.sin((i / 12) * Math.PI * 2) * 0.255, Math.cos((i / 12) * Math.PI * 2) * 0.255, 0], LIT, i / 12 + 0.02, 0.028);
  still.tube(0.02, 0.02, 0.22, INK, [0.4, right + 0.1, -0.02], undefined, 4, true);
  const kite = mover([0.62, 2.35, -0.3]);
  kite.pile.sheet([[0, -0.2], [0.16, 0], [0, 0.17]], RANI).sheet([[0, -0.2], [0, 0.17], [-0.16, 0]], MARIGOLD);
  kite.pile.sheet([[0, -0.19], [0.06, -0.31], [-0.06, -0.31]], PARROT);
  return (t) => {
    sign.part.rotation.y = Math.sin(t * 0.8) * 0.55;
    kite.part.position.set(0.55 + Math.sin(t * 0.9) * 0.16, 2.36 + Math.sin(t * 1.7) * 0.09, -0.32);
    kite.part.rotation.set(-0.35, Math.sin(t * 0.7) * 0.4, Math.sin(t * 1.3) * 0.45);
  };
};

export const lahore = [thela, dhaba, foodStreet] as const;
