// Big people and other pieces shared by the Lahore paintings.
import { C, HAIR, INK, SKIN, at, c, dark, dots, hand, head, l, limb, lite, p, r } from '../kit-a.mjs';

const angle = ([x1, y1], [x2, y2]) => (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
/**
 * A whole person about 118 tall at size 1: the head centre is 0, 0, shoulders at y 21, hem at `hem`, feet at y 104.
 * Everything looks right; dir -1 turns the figure round. Arms are { at: [[elbow], [hand]], hand, turn, hold, short }.
 * `inside` is cut to the shirt, `front` goes over it, `face` is passed to head().
 */
export function figure(s, o) {
  const { x, y, s: k = 1, dir = 1, light = -1, skin = SKIN.wheat, top = C.cream, shade = dark(top, 0.3), fill = top, bottom = lite(top, 0.2), hem = 74, wide = 0, fem = false, inside = '', front = '', vest, collar = top, neck = '', far, near, legs = true, shoes = '#5b2c14', behind = '', face = {}, w = 2.4, tilt = 0, sleeve = top, lead = 0 } = o;
  const lit = light * dir, ink = w / k;
  const arm = (a, sx, back) => {
    if (!a) return '';
    const [el, hd] = a.at, sh = [sx, 25];
    const width = a.w ?? (fem ? 8 : 9), cut = a.short ?? 0.8;
    const sk = a.skin ?? skin;
    const mid = [el[0] + (hd[0] - el[0]) * cut, el[1] + (hd[1] - el[1]) * cut];
    const col = back ? dark(a.col ?? sleeve, 0.14) : a.col ?? sleeve;
    const from = [el[0] + (hd[0] - el[0]) * cut * 0.7, el[1] + (hd[1] - el[1]) * cut * 0.7], line = `M${from} L${hd}`;
    const bare = l(line, INK, width * 0.72 + ink * 1.3) + l(line, sk[1], width * 0.72) + l(line, sk[0], width * 0.5, `transform="translate(${-lit * -0.6} -.4)"`);
    const cuff = a.cuff ? l(`M${mid[0] - (hd[1] - el[1]) * 0.16},${mid[1] + (hd[0] - el[0]) * 0.16} L${mid[0] + (hd[1] - el[1]) * 0.16},${mid[1] - (hd[0] - el[0]) * 0.16}`, a.cuff, 2) : '';
    return bare + limb(a.straight ? [sh, mid] : [sh, el, mid], width, col, { ink: ink * 0.72, shade: dark(col, 0.28), side: -lit }) + cuff + at(hd[0], hd[1], a.size ?? 0.95, a.turn ?? angle(el, hd), a.hold ?? '', hand(a.hand ?? 'grip', sk, 1.3), a.over ?? '');
  };
  const W = 20 + wide, H = 23 + wide * 1.3 + (fem ? 3 : 0);
  const SHIRT = fem ? `M-8,16 C-13,18 -16,21 -17,29 C-17,38 -14,44 -${14 + wide},50 L-${H},${hem} Q0,${hem + 5} ${H},${hem} L${14 + wide},50 C14,44 17,38 17,29 C16,21 13,18 8,16Z` : `M-9,16 C-15,18 -19,21 -${W},30 L-${H},${hem} Q0,${hem + 5} ${H},${hem} L${W},30 C19,21 15,18 9,16Z`;
  const dim = lit < 0 ? `M6,14 C12,30 10,54 14,${hem + 8} L40,${hem + 8} V14Z` : `M-6,14 C-12,30 -10,54 -14,${hem + 8} L-40,${hem + 8} V14Z`;
  const leg = (a, b, col) => p(`M${a},${hem - 6} C${a - 3},88 ${a + b - 1},92 ${a + b + 1},99 H${a + b + 11} C${a + b + 14},90 ${a + 16},84 ${a + 15},${hem - 6}Z`, col, ink) + l(`M${a + 6 + b * 0.5},${hem + 4} q${b * 0.3},9 0,17`, dark(col, 0.3), 1) + p(`M${a + b - 0.6},98.6 H${a + b + 11} q6,.6 5.6,5.4 H${a + b - 1} q-1.6,-3 .4,-5.4Z`, shoes, ink * 0.8) + l(`M${a + b + 1},101 h10`, C.gold, 0.8);
  return at(x, y, [k * dir, k], tilt * dir, behind, arm(far, fem ? 12 : 14, true), legs ? leg(1, 1 + lead, dark(bottom, 0.16)) + leg(-17, 1 - lead, bottom) : '',
    s.form(SHIRT, fill, [p(dim, shade, 0, INK, 'opacity=".6"'), l(`M-10,34 q-3,16 -4,${hem - 40} M9,40 q3,14 4,${hem - 46}`, shade, 1), inside], ink),
    vest ? s.form(`M-9,17 C-15,18 -18,21 -19,30 L-20,58 L-4,57 L-3.4,33Z M9,17 C15,18 18,21 19,30 L20,58 L5,57 L4.4,33Z`, vest, [p(dim, dark(vest, 0.4), 0, INK, 'opacity=".6"'), l('M-9,17 L-3.6,33 L-4.4,57 M9,17 L4.6,33 L5.4,57', C.gold, 1.6, 'stroke-dasharray="1.6 1"')], ink * 0.8) : '',
    p('M-6.6,9 H6.6 L8.4,17 Q0,24 -8.4,17Z', skin[1], ink * 0.7) + p('M-4,12 Q2,15 6.6,10.4 L7.8,17 Q0,22 -6,17.6Z', skin[0]), collar ? p('M-8.6,15.4 Q0,24 8.6,15.4 L10.4,18.4 L.6,27 L-10.4,18.4Z', collar, ink * 0.55) : '', neck, front,
    head(s, { x: 0, y: 0, dir: 1, light: lit, skin, fem, w: ink * 0.85, ...face }), arm(near, fem ? -11 : -13));
}
/** Scarf over the hair for head(): spread it into the options, `...scarf(...)`. */
export const scarf = (fill, shade, trim = C.gold, hairC = '#241512') => ({
  hairC,
  hair: (h) => p('M-7.6,4 C-10,-6 -7,-15 1,-15.4 C8,-15.4 11.6,-9 10.2,-3 C9.6,-7 6,-10 2.8,-11 C-2,-10 -6,-6 -7.6,4Z', h, 0.8) + l('M-6,-6 Q-3,-11 2,-12.6 M9.4,-7 Q7,-10.6 3.4,-12.4', lite(h, 0.35), 0.6),
  over: p('M10.8,-7 C10,-15.6 4,-18.8 -1.4,-18.4 C-10.8,-17.8 -15,-10 -14.4,0 C-14,9 -15,15 -16.4,22 L-6.4,22 C-5.4,14 -7.4,8 -8,2 C-8.6,-6 -5,-13 2.4,-13.2 C6.6,-13.2 9,-10.6 10.8,-7Z', fill, 2) + p('M-9,-13 C-14,-6 -12,8 -14.6,20 L-11,21 C-9.6,8 -11.6,-2 -7,-12Z', shade, 0, INK, 'opacity=".5"') + l('M10.4,-8 C8.4,-11.2 6.4,-13 2.4,-13 C-5,-12.8 -8.4,-6 -7.8,2 C-7.2,8 -5.4,14 -6.2,21', trim, 1.7) + l('M10.4,-8 C8.4,-11.2 6.4,-13 2.4,-13 C-5,-12.8 -8.4,-6 -7.8,2 C-7.2,8 -5.4,14 -6.2,21', dark(shade, 0.2), 0.7, 'stroke-dasharray=".1 1.7"') + c(-6.4, 7.6, 1, C.gold, 0.4) + p('M-8.8,11.4 Q-6.4,7 -4,11.4Z', C.gold, 0.6),
});
/** Long open hair: `under` falls behind the shoulders, `hair` frames the face. */
export const longHair = (hairC = '#2a1712', len = 26) => ({
  hairC,
  under: p(`M3,-15 C-8,-20 -16,-12 -15.4,-2 C-15,5 -18,10 -15.6,15 C-14,19 -18,${len - 3} -14,${len} Q-9,${len + 3} -6,${len - 2} Q-3,${len - 1} -2.6,${len - 7} C-5,12 -4,8 -4,4Z`, hairC, 1.8) + l(`M-12.4,-6 C-14,2 -14.6,8 -13,14 Q-11.4,18 -13.6,${len - 3} M-10,2 C-11,8 -12,12 -9.6,16 Q-8,19 -9,${len - 3} M-7,7 Q-7.6,12 -6,16`, lite(hairC, 0.32), 0.9),
  hair: (h) => p('M-9.6,9 C-13,1 -12.6,-10 -7,-15 C-2,-19 7,-18.4 10,-12.6 C13,-10 13.4,-4 12.4,2 Q12.6,8 14,11 Q10,10 10.2,3 C10.8,-3 9,-8 5,-11.4 C1,-7.6 -4,-6.4 -6.4,-1 C-7.6,3 -7.4,6 -9.6,9Z', h, 1.2) + l('M-9,-7 C-6,-13.6 -1,-16 4.6,-14.8 M-10.4,1 C-10.6,-4 -8,-8 -3,-11.4 M-8.2,2 C-8,-3 -5,-6.6 1,-10 M8,-12.6 Q11.4,-8 11.2,-2', lite(h, 0.35), 0.8),
});
export const HATS = {
  /** White or grey hair around a flat cap of short hair, with a beard under it. */
  beard: (h) => p('M-9.4,0 C-8.4,4 -7.6,6 -4,6.4 Q-1,7 .2,6.6 Q3.6,5 7.4,6.4 Q9.6,5 10,2.4 C11.4,9 9,18 3,19.4 C-4,20 -10,12 -9.4,0Z M1.4,8.6 Q3.6,10.6 6,8.4 Q3.6,7.6 1.4,8.6Z', h, 1.1) + l('M-5,9 q1,4 4,6 M-1,10 q1,4 3,6 M7,9 q-.4,4 -2.4,6', dark(h, 0.3), 0.7),
  cap: (a, b = dark(a, 0.3)) => (h) => HAIR.side(h) + p('M-10,-5.4 C-10.6,-15 -5,-19 1,-19 C8,-19 11.6,-14 10.6,-7.4 L18,-5 Q19,-2.6 15,-2.8 Q4,-8.6 -10,-5.4Z', a, 1.5) + p('M-10,-5.4 Q3,-9.6 10.6,-7.4 L18,-5 Q19,-2.6 15,-2.8 Q4,-8.6 -10,-5.4Z', b, 0.9) + l('M1,-19 Q-2,-13 -1,-7.6 M-7,-14 Q-3,-17.4 1,-17', lite(a, 0.4), 0.8),
  /** Tied turban with a loose end behind. `fan` adds the stiff fan on top. */
  turban: (a, fan) => (h) => HAIR.side(h) + p('M-9,-8 C-15,-4 -14,8 -17,18 L-12,19 C-10,10 -10,2 -7,-4Z', a, 1.2) + (fan ? p('M-3,-17 C-9,-24 -8,-33 -6,-34 L-3,-31.6 L-1,-35 L2,-32 L5,-34.6 L6,-31 C9,-28 6,-21 3,-17Z', fan, 1.3) + l('M-4,-29 L0,-19 M0,-31 L1,-19 M4,-30 L2,-19', C.gold, 0.8) : '') + p('M-11,-4 C-15,-12 -9,-21 1,-21 C11,-21 15.6,-13 11.4,-5 Q0,-12 -11,-4Z', a, 1.6) + l('M-11.6,-8 C-5,-17 5,-17 12.6,-9 M-9,-14 C-3,-20 6,-19 11,-14.6 M-7,-5.8 Q1,-13 8.4,-16.6', dark(a, 0.35), 1) + l('M-7,-16 Q-1,-20 5,-19', lite(a, 0.5), 0.9),
};
/** Dark glasses for head()'s `face`. */
export const shades = (col = '#1b1524') => p('M-4.6,-2.8 L2,-2.6 Q2.4,3 -1,3.2 Q-4.6,3 -4.6,-2.8Z M4,-2.6 L9.8,-3 Q10.4,2.6 7,2.9 Q4,2.8 4,-2.6Z', col, 0.9) + l('M2,-1.8 h2 M-4.6,-2 L-8.4,-2.6', INK, 1.1) + l('M-3,-1.2 l1.6,2.4 M5.6,-1.2 l1.4,2', '#a99ad0', 0.8);
export const glasses = (col = INK) => l('M1.8,-.6 h2 M-4.2,-1 L-8,-2', col, 1) + p('M-4.4,-2.6 h6 v5 q-3,1.4 -6,0Z M3.8,-2.8 h5.6 v5 q-3,1.4 -5.6,0Z', '#dff4ff', 1.1, col, 'fill-opacity=".25"');
/** Sweat, shock and shine marks. */
export const drops = (list) => list.map(([x, y, k = 1]) => at(x, y, k, 0, p('M0,-4 q3.4,4.4 0,6.4 q-3.4,-2 0,-6.4Z', '#8fe0ff', 0.8))).join('');
export const sparkle = (x, y, k = 1, col = '#fff8d8') => at(x, y, k, 0, p('M0,-5 Q.6,-.6 5,0 Q.6,.6 0,5 Q-.6,.6 -5,0 Q-.6,-.6 0,-5Z', col, 0.6));
/** Round tree crown made of leafy lumps, trunk foot at x, y. */
export function tree(s, x, y, k, col = '#2f8f4a', trunk = '#7a4a2a') {
  const D = dark(col, 0.35), L = lite(col, 0.28);
  return at(x, y, k, 0, p('M-4,0 C-2,-10 -4,-18 -8,-26 L-4,-27 L0,-20 L5,-29 L8,-27 C4,-18 3,-10 5,0Z', trunk, 1.6) + l('M-1,-3 q1,-8 -1,-14 M2,-6 q0,-6 1,-10', dark(trunk, 0.4), 0.8),
    s.form('M-20,-24 C-30,-26 -30,-40 -20,-42 C-22,-54 -8,-60 -1,-54 C6,-62 22,-56 20,-44 C30,-42 30,-27 19,-25 C12,-20 -10,-19 -20,-24Z', col, [p('M-30,-30 C-16,-24 8,-26 30,-44 V-16 H-30Z', D, 0, INK, 'opacity=".55"'), l('M-20,-42 q4,-4 8,-1 M-8,-52 q5,-4 9,0 M8,-48 q5,-3 9,1 M-14,-32 q4,-4 8,-1 M2,-38 q5,-4 9,0', L, 1.6), l('M-4,-28 q4,-3 7,0 M14,-34 q4,-3 6,1 M-22,-30 q3,-3 6,-1', D, 1.3)], 2));
}
/** A flat puff of cloud, 34 wide. */
export const puff = (x, y, k, col = '#fff', shade = '#cfe6f4') => at(x, y, k, 0, p('M0,0 C-6,0 -7,-7 -1,-7.6 C0,-14 9,-15 12,-9.6 C17,-15 26,-12 25.6,-5.6 C32,-6 34,0 28,.4Z', col, 0) + p('M-3,-1.6 C6,-3.6 22,-3 31,-2 C32,.4 30,.4 28,.4 L0,0 C-2,0 -3,-.6 -3,-1.6Z', shade));
export const plank = (x, y, w, h, col = C.woodL) => r(x, y, w, h, col, 1.6) + l(`M${x + 2},${y + h * 0.4} h${w * 0.4} M${x + w * 0.55},${y + h * 0.65} h${w * 0.36}`, dark(col, 0.3), 0.7);
export const drip = (x, y, len, col) => l(`M${x},${y} v${len}`, col, 1.6) + dots([[x, y + len + 2.6]], 1.6, col);
