import { BRIGHTS, COBALT, CREAM, GLASS, INK, MARIGOLD, PARROT, pick, RANI, SKINS, STEEL, TURQUOISE, VERMILION, WOOD, type Pile, type Tint, type V3 } from './karachi-multan-kit';
import { goat, person } from './karachi-multan-life';

export interface BusPaint {
  body: string;
  roof: string;
  trim: string;
}
export const BUS_PAINTS: BusPaint[] = [
  { body: VERMILION, roof: MARIGOLD, trim: PARROT },
  { body: COBALT, roof: RANI, trim: MARIGOLD },
  { body: PARROT, roof: VERMILION, trim: CREAM },
  { body: RANI, roof: TURQUOISE, trim: MARIGOLD },
  { body: '#ff7a1f', roof: COBALT, trim: CREAM },
];

/**
 * An original painted Karachi bus: mirror work, a crown over the driver, tassels and streamers.
 * Faces +X, stands on y = 0, about 5.4 long and 3.3 tall. `plain` leaves out the small parts for buses far away.
 */
export function bus(p: Pile, at: V3, turn: number, paint: BusPaint, options: { plain?: boolean; lights?: boolean; scale?: number; riders?: boolean } = {}): void {
  const { plain = p.low, lights = false, scale = 1, riders = true } = options;
  const { body, roof, trim } = paint;
  const mirror: Tint = ['#f4fbff', lights ? 0.8 : 0.35];
  const lamp: Tint = ['#fff0b0', lights ? 1 : 0.4];
  p.at(at, turn, scale, () => {
    p.box([4.7, 0.3, 1.5], INK, [0, 0.52, 0]);
    p.box([4.9, 0.85, 1.75], body, [0, 1.02, 0]);
    p.box([4.7, 0.7, 1.62], CREAM, [-0.08, 1.75, 0]);
    p.box([5, 0.16, 1.86], roof, [-0.02, 2.15, 0]);
    p.box([4.94, 0.12, 1.8], trim, [0, 1.42, 0]);
    // Bonnet, grille and bumper.
    p.box([0.5, 0.72, 1.5], body, [2.6, 0.94, 0]);
    p.box([0.08, 0.42, 0.9], STEEL, [2.87, 0.98, 0]);
    p.box([0.16, 0.18, 1.86], STEEL, [2.88, 0.56, 0]);
    p.card([1.4, 0.58], GLASS, [2.29, 1.76, 0], [0, Math.PI / 2, 0]);
    for (const z of [-0.6, 0.6]) p.ball([0.08, 0.17, 0.17], lamp, [2.86, 1.05, z], 0);
    // The crown.
    for (let i = 0; i < 5; i += 1) {
      const [z, tall] = [(i - 2) * 0.38, 0.62 - Math.abs(i - 2) * 0.13];
      p.disc([0.27, tall], pick([RANI, MARIGOLD, TURQUOISE, MARIGOLD, RANI], i), [2.42 - Math.abs(i - 2) * 0.04, 2.3, z], [0, Math.PI / 2, 0], plain ? 6 : 10, true);
      p.disc(0.12, mirror, [2.47, 2.52, z], [0, Math.PI / 2, 0], 6);
    }
    p.box([0.5, 0.14, 1.9], VERMILION, [2.2, 2.28, 0]);
    for (const side of [1, -1]) {
      const face = side > 0 ? 0 : Math.PI;
      const out = (y: number, far: number): number => side * (y > 1.4 ? 0.815 + far : 0.88 + far);
      for (let i = 0; i < 6; i += 1) {
        const x = -1.95 + i * 0.72;
        p.card([0.52, 0.44], lights ? ['#ffd873', 0.85] : '#2b4c86', [x, 1.79, out(1.79, 0.01)], [0, face, 0]);
        if (riders && (i + (side > 0 ? 0 : 1)) % 2 === 0) p.ball(0.17, pick(SKINS, i), [x + 0.05, 1.76, side * 0.76], 0);
      }
      const flowers = plain ? 3 : 5;
      for (let i = 0; i < flowers; i += 1) {
        const x = -1.9 + (i * 3.9) / (flowers - 1);
        if (plain) p.disc(0.3, pick([MARIGOLD, CREAM, RANI], i), [x, 1.02, out(1, 0.02)], [0, face, 0], 8);
        else p.flower(0.32, pick([MARIGOLD, CREAM, RANI], i), mirror, [x, 1.02, out(1, 0.02)], [0, face, 0]);
        if (!plain && i < flowers - 1) p.disc([0.13, 0.26], mirror, [x + 0.49, 1.02, out(1, 0.02)], [0, face, 0], 4);
      }
      p.box([4.9, 0.08, 0.04], MARIGOLD, [0, 0.66, out(1, 0.01)]);
      if (!plain) {
        for (let i = 0; i < 14; i += p.low ? 2 : 1) p.move({ axis: [1, 0, 0], by: 0.45, speed: 5, phase: i * 0.6 }, [-2.2 + i * 0.34, 0.6, out(1, 0)], () => p.bead([0.05, 0.13, 0.05], pick([STEEL, MARIGOLD, RANI], i), [-2.2 + i * 0.34, 0.46, out(1, 0)]));
        for (let i = 0; i < 9; i += p.low ? 3 : 1) p.bead(0.06, i % 2 ? mirror : [pick(BRIGHTS, i), lights ? 1 : 0.3], [-2.2 + i * 0.55, 2.27, side * 0.93]);
      }
      for (const x of [-1.5, 1.75]) {
        p.tube(0.44, 0.44, 0.26, INK, [x, 0.44, side * 0.72], [Math.PI / 2, 0, 0], 10);
        p.tube(0.24, 0.24, 0.3, trim, [x, 0.44, side * 0.72], [Math.PI / 2, 0, 0], 6);
      }
      // Streamers flutter from the crown and the tail.
      for (const [x, far] of plain ? [[2.3, 0]] : [[2.3, 0], [2.3, 0.3], [-2.4, 0], [-2.4, 0.3]]) {
        const tint = pick(BRIGHTS, x + far * 10 + side + 6);
        p.move({ axis: [0.3, 1, 0], by: 0.45, speed: 6, phase: x + far * 5 + side }, [x, 2.5 + far, side * 0.92], () => p.at([x, 2.5 + far, side * 0.92], [0, side * 0.35, 0.12], 1, () => {
          p.box([1.05, 0.12, 0.025], tint, [-0.55, 0, 0]);
          p.box([0.5, 0.1, 0.025], pick(BRIGHTS, x + far * 10 + side + 8), [-1.25, 0.03, 0]);
        }));
      }
    }
    // Roof rack with luggage.
    for (const z of [-0.8, 0.8]) p.rod([-2.3, 2.42, z], [1.8, 2.42, z], 0.035, STEEL, 4);
    p.box([0.8, 0.42, 0.62], TURQUOISE, [-1.75, 2.44, 0.3]);
    p.box([0.62, 0.34, 0.5], VERMILION, [-0.85, 2.4, -0.4]);
    p.box([0.66, 0.08, 0.54], MARIGOLD, [-0.85, 2.48, -0.4]);
    p.ball([0.42, 0.3, 0.36], RANI, [-0.95, 2.45, 0.38], 0);
    p.box([1, 0.1, 0.6], WOOD, [-1.7, 2.7, 0.25], [0, 0.2, 0.05]);
    if (!plain) goat(p, [0.35, 2.22, 0.15], 0.4, '#ffffff', INK, 0.95);
    // The conductor hangs from the door and waves.
    if (!plain) person(p, [1.15, 0.72, 0.98], 0.4, { shirt: TURQUOISE, trouser: CREAM, hat: 'cap', hatColor: VERMILION, pose: 'wave', scale: 0.95 });
  });
}
