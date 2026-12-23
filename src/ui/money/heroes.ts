import type { NoteValue } from '../../content/money';

/** The funny hero of each note, drawn in a box from -50 to 50 with a thick painted outline. */

export const INK = '#10211f';
const CREAM = '#fff3da';
const GOLD = '#f7a81b';
const RED = '#e4382b';
const GREEN = '#1fa35a';
const BLUE = '#2a5bd7';
const PINK = '#e5408b';

const dot = (x: number, y: number, r: number, fill: string, more = ''): string => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
const shape = (d: string, fill = 'none', more = ''): string => `<path d="${d}" fill="${fill}" ${more}/>`;
const line = (d: string, width: number, color = INK): string => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
const flat = 'stroke="none"';
const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i);

export const flower = (x: number, y: number, r: number, petal: string, heart: string, petals = 6): string =>
  range(petals)
    .map((i) => {
      const a = (i / petals) * Math.PI * 2;
      return dot(+(x + Math.cos(a) * r * 0.62).toFixed(1), +(y + Math.sin(a) * r * 0.62).toFixed(1), +(r * 0.42).toFixed(1), petal, flat);
    })
    .join('') + dot(x, y, +(r * 0.36).toFixed(1), heart, flat);

/** Goggly eyes that look the same way. */
const eyes = (x: number, y: number, gap: number, r: number, look = [0, 0]): string =>
  [x - gap, x + gap].map((ex) => dot(ex, y, r, '#fff', 'stroke-width="2"') + dot(ex + look[0], y + look[1], r * 0.52, INK, flat) + dot(ex + look[0] - r * 0.2, y + look[1] - r * 0.22, r * 0.18, '#fff', flat)).join('');

const horn = (side: number): string =>
  range(8)
    .reverse()
    .map((i) => {
      const t = i / 7;
      const x = side * (6 + 23 * t ** 0.85);
      return `<ellipse cx="${x.toFixed(1)}" cy="${(-19 - 31 * t).toFixed(1)}" rx="${(8.4 - 6 * t).toFixed(1)}" ry="4.1" transform="rotate(${side * -24} ${x.toFixed(1)} ${(-19 - 31 * t).toFixed(1)})" fill="${i % 2 ? '#8a5a34' : '#c08a56'}" stroke-width="1.8"/>`;
    })
    .join('');

const markhor =
  shape('M-13 8 L-25 48 H25 L13 8z', '#b87443') +
  range(9).map((i) => flower(-22 + i * 5.5, 33 + 9 * Math.sin((i / 8) * Math.PI), 5.6, i % 2 ? RED : GOLD, i % 2 ? GOLD : RED)).join('') +
  horn(-1) + horn(1) +
  shape('M-13 -14 Q-31 -21 -35 -11 Q-27 -2 -13 -5z', '#b87443') + shape('M13 -14 Q31 -21 35 -11 Q27 -2 13 -5z', '#b87443') +
  shape('M-9 18 L-7 37 L-3 31 L0 44 L3 31 L7 37 L9 18z', CREAM, 'stroke-width="2"') +
  shape('M-15 -20 Q0 -30 15 -20 L12 8 Q10 23 0 24 Q-10 23 -12 8z', '#d99b5f') +
  shape('M-10 9 Q0 3 10 9 Q9 22 0 22.5 Q-9 22 -10 9z', '#f8e3bf', flat) + line('M-4 11.5v1.5M4 11.5v1.5', 2.4) + line('M-5 17.5 Q3 21 7 15', 2) +
  line('M7 15.5 L21 12', 1.8, GREEN) +
  shape('M-19 -13 H-1.5 V-8 Q-3 2.5 -10 2.5 Q-18 2.5 -19 -8z M19 -13 H1.5 V-8 Q3 2.5 10 2.5 Q18 2.5 19 -8z', INK, `stroke="${GOLD}" stroke-width="2.2"`) +
  line('M-14.5 -9.5 L-11.5 -3.5 M-10 -10 L-8 -6 M6 -9.5 L9 -3.5 M10.5 -10 L12.5 -6', 1.8, '#9fd9f5');

const truck =
  '<rect x="-31" y="24" width="13" height="18" rx="4" fill="#14110f"/><rect x="18" y="24" width="13" height="18" rx="4" fill="#14110f"/>' +
  shape('M-32 -15 V-32 Q-32 -38 -24 -39 Q-14 -50 0 -50 Q14 -50 24 -39 Q32 -38 32 -32 V-15z', RED) +
  shape('M-27 -19 V-31 Q-22 -32 -20 -35 V-19z M27 -19 V-31 Q22 -32 20 -35 V-19z', GREEN, flat) + shape('M-16 -19 V-37 Q-9 -44 0 -44 Q9 -44 16 -37 V-19z', GOLD, flat) +
  flower(0, -30, 11, PINK, CREAM, 8) + flower(-23.5, -25, 4.2, CREAM, RED, 5) + flower(23.5, -25, 4.2, CREAM, RED, 5) +
  range(9).map((i) => dot(-30 + i * 7.5, -14.5, 2.5, i % 2 ? CREAM : GOLD, 'stroke-width="1.4"')).join('') +
  '<rect x="-29" y="-11" width="58" height="33" rx="5" fill="#2a5bd7"/><rect x="-25" y="-8" width="50" height="16" rx="5" fill="#d5f0ff"/>' +
  eyes(0, 0.5, 11.5, 7, [0, 2]) + shape('M-20 -2 Q-11.5 -12 -3 -2z M20 -2 Q11.5 -12 3 -2z', PINK, 'stroke-width="2"') +
  '<rect x="-15" y="11" width="30" height="9" rx="4" fill="#fff" stroke-width="2"/>' + line('M-9 11v9M-3 11v9M3 11v9M9 11v9', 1.6) +
  dot(-22, 15, 5, GOLD) + dot(22, 15, 5, GOLD) +
  '<rect x="-36" y="21" width="72" height="9" rx="3" fill="#1fa35a"/>' + shape('M-33 28.5l5-5.5 5 5.5zM-19 28.5l5-5.5 5 5.5zM-5 28.5l5-5.5 5 5.5zM9 28.5l5-5.5 5 5.5zM23 28.5l5-5.5 5 5.5z', CREAM, flat) +
  range(6).map((i) => line(`M${-12.5 + i * 5} 30v5`, 1.2) + dot(-12.5 + i * 5, 37, 2.2, i % 2 ? PINK : GOLD, 'stroke-width="1.2"')).join('');

const rickshaw =
  dot(-42, 27, 7, CREAM, 'stroke-width="2"') + dot(-33, 35, 5, CREAM, 'stroke-width="2"') + dot(-46, 15, 4.5, CREAM, 'stroke-width="2"') +
  '<g transform="rotate(-13 -18 32)">' +
  shape('M-34 22 V-8 Q-34 -33 -10 -33 H12 Q22 -33 27 -17 L38 10 V22z', GOLD) + shape('M-34 -9 Q-34 -33 -10 -33 H12 Q20 -33 24 -23 H-14 Q-24 -22 -25 -9z', RED, flat) +
  shape('M-20 -14 H5 V13 H-20z', '#183432') + shape('M-18 2 H-3 Q0 2 0 6 V13 H-18z', PINK, 'stroke-width="2"') +
  shape('M10 -19 H19 Q22 -13 25 -3 H10z', '#d5f0ff', 'stroke-width="2.2"') +
  shape('M-34 13 H38 V20 H-34z', GREEN, 'stroke-width="2"') + shape('M-31 19l4-5 4 5zM-19 19l4-5 4 5zM-7 19l4-5 4 5zM5 19l4-5 4 5zM17 19l4-5 4 5z', CREAM, flat) +
  range(5).map((i) => dot(-18 + i * 5.5, -12, 2.2, i % 2 ? CREAM : GOLD, 'stroke-width="1"')).join('') +
  dot(17, -11, 5.2, '#fff', 'stroke-width="1.8"') + dot(18.5, -10.5, 2.6, INK, flat) + dot(38, 6, 4.2, CREAM) + line('M24 5 Q29 9 33 3', 2.2) +
  flower(-28, 2, 5, CREAM, RED) +
  dot(-19, 26, 9.5, '#14110f') + flower(-19, 26, 6.5, GOLD, RED) + dot(28, 26, 9.5, '#14110f') + flower(28, 26, 6.5, GOLD, RED) +
  '</g>' + line('M-6 45 H30 M-30 45 H-14', 2.2, '#10211f');

const kettle =
  line('M-23 -14 Q-24 -46 0 -46 Q24 -46 23 -14', 9) + line('M-23 -14 Q-24 -46 0 -46 Q24 -46 23 -14', 4.5, GOLD) +
  shape('M22 6 Q34 4 35 -14 L45 -18 Q47 8 24 26z', BLUE) +
  shape('M-15 -19 Q-32 -8 -32 14 Q-32 36 -20 39 H20 Q32 36 32 14 Q32 -8 15 -19z', BLUE) +
  shape('M-28 6 Q-28 -7 -17 -14 Q-23 4 -22 26 Q-27 20 -28 6z', '#7fa4f5', flat) + shape('M-30 26 H30 Q28 36 20 39 H-20 Q-28 36 -30 26z', RED, 'stroke-width="2"') +
  range(6).map((i) => shape(`M${-25 + i * 9} 35l4-6 4 6z`, CREAM, flat)).join('') +
  shape('M-17 -18 Q-15 -29 0 -29 Q15 -29 17 -18z', PINK) + dot(0, -31, 4.5, GOLD) +
  line('M-17 0 Q-12 -7 -7 0 M7 0 Q12 -7 17 0', 3, CREAM) + dot(-20, 8, 4, PINK, flat) + dot(20, 8, 4, PINK, flat) +
  shape('M0 8 Q-7 1 -14 8 Q-20 14 -24 7 Q-22 21 -10 18 Q-3 17 0 12 Q3 17 10 18 Q22 21 24 7 Q20 14 14 8 Q7 1 0 8z', INK, flat) + line('M-5 20 Q0 24 5 20', 2.2, CREAM) +
  line('M42 -25 Q36 -31 42 -37 Q48 -43 42 -49', 5.5) + line('M42 -25 Q36 -31 42 -37 Q48 -43 42 -49', 2.8, '#fff');

const chakor =
  shape('M-20 -48 A19 19 0 1 0 -8 -16 A21 21 0 0 1 -20 -48z', GOLD, 'stroke-width="2"') +
  line('M-4 32 V42 M9 32 V42', 3.5, RED) + shape('M-9 41 H1 Q7 42 9 37 Q10 47 2 47 H-9z M4 41 H14 Q20 42 22 37 Q23 47 15 47 H4z', PINK, 'stroke-width="2"') +
  shape('M-26 8 L-44 2 L-41 16 L-25 23z', '#a9562e') +
  shape('M8 -10 Q30 0 28 16 Q25 35 2 35 Q-24 35 -29 16 Q-28 0 -6 -4z', '#d8cfc0') + shape('M27 14 Q26 34 2 34 Q-8 34 -15 31 Q14 30 27 14z', '#f0b878', flat) +
  shape('M-28 12 Q-20 -4 0 1 Q6 18 -12 24 Q-22 24 -28 12z', '#9c9aa6', 'stroke-width="2"') + line('M-21 13 Q-12 11 -5 6 M-17 18.5 Q-9 17 -3 12', 1.8, '#fff') +
  line('M7 13 Q12 21 8 30 M14 11 Q19 19 15 28 M20.5 9 Q25 15 22 24', 3.6, INK) + line('M10.5 12 Q15 20 11.5 29 M17.5 10 Q22 17 19 26', 2, '#a9562e') +
  dot(15, -17, 16, '#d8cfc0') + shape('M29 -24 Q12 -29 9 -16 Q9 -4 17 -1 Q28 -1 30 -12z', '#fffaf0', flat) + line('M27 -27 Q8 -30 6 -15 Q6 0 17 3 Q26 4 30 -5', 4.6) +
  shape('M28 -21 Q40 -21 44 -12 Q35 -9 28 -11z', RED, 'stroke-width="2.2"') + line('M30 -14 L42 -13', 1.4) +
  dot(20, -19, 6, '#fff', `stroke="${RED}" stroke-width="2.4"`) + dot(21.5, -20, 3, INK, flat) + dot(20.5, -21.3, 1.1, '#fff', flat) +
  shape('M4 -31 L2 -43 L9 -37 L14 -46 L18 -37 L26 -41 L23 -30 Q13 -35 4 -31z', GOLD, 'stroke-width="2.2"') + dot(14, -36, 2, RED, flat);

const lota =
  shape('M-24 8 Q-38 2 -43 -16 L-34 -19 Q-29 -7 -18 -4z', '#d98d0b') +
  shape('M-11 -14 L-13 -6 Q-31 2 -31 20 Q-31 42 0 42 Q31 42 31 20 Q31 2 13 -6 L11 -14z', GOLD) + shape('M-27 18 Q-27 5 -13 -1 Q-20 12 -18 30 Q-26 28 -27 18z', '#ffd985', flat) +
  shape('M-30.5 24 H30.5 Q28 33 22 36.5 H-22 Q-28 33 -30.5 24z', RED, 'stroke-width="2"') + range(5).map((i) => flower(-18 + i * 9, 30.5, 4, CREAM, GOLD, 5)).join('') +
  eyes(0, 7, 9, 6.5, [2.5, 1]) + shape('M-17 5 Q-9 -3 -1 4 L-1 1 Q-9 -5 -17 1z M17 5 Q9 -3 1 4 L1 1 Q9 -5 17 1z', INK, flat) + line('M-5 18 Q4 21 9 14', 2.6) +
  shape('M13 -28 Q18 -50 34 -46 L30 -40 L38 -36 L30 -32 L34 -25 Q24 -22 13 -22z', GREEN) + line('M18 -28 L30 -42 M19 -26 L33 -35 M20 -24 L30 -28', 1.5, GOLD) +
  shape('M-19 -12 Q-24 -34 0 -36 Q24 -34 19 -12 Q0 -19 -19 -12z', PINK) + line('M-18 -18 Q-2 -34 12 -33 M-14 -14.5 Q4 -30 19 -25 M-2 -16 Q10 -25 20 -18', 2, '#a01e5c') +
  dot(-1, -24, 4.5, GOLD, 'stroke-width="2"') + dot(-1, -24, 1.8, RED, flat);

const cooker =
  dot(-15, -36, 8, '#fff', 'stroke-width="2"') + dot(14, -38, 9, '#fff', 'stroke-width="2"') + dot(0, -44, 9, '#fff', 'stroke-width="2"') + dot(-25, -27, 5, '#fff', 'stroke-width="2"') + dot(26, -28, 5.5, '#fff', 'stroke-width="2"') + dot(0, -36, 10, '#fff', flat) +
  shape('M24 -10 H46 Q49 -10 49 -5.5 Q49 -1 46 -1 H24z', '#26302f') +
  shape('M-30 -4 H30 V28 Q30 40 18 40 H-18 Q-30 40 -30 28z', '#c8d2da') + shape('M-26 0 H-18 V34 Q-26 33 -26 26z', '#fff', flat) +
  shape('M-33 -13 Q-33 -3 -28 -3 H28 Q33 -3 33 -13z', RED) + shape('M-31 -13 Q-22 -25 0 -25 Q22 -25 31 -13z', '#9fb0bb') + shape('M-6 -25 V-33 Q0 -38 6 -33 V-25z', GOLD) + line('M-13 -33 L-10 -27 M13 -33 L10 -27', 2.4, RED) +
  eyes(0, 9, 10.5, 7.5, [0, 1]) + line('M-20 -1 L-5 5 M20 -1 L5 5', 3.6) + dot(-20, 21, 4.5, PINK, flat) + dot(20, 21, 4.5, PINK, flat) +
  shape('M-13 23 Q0 17 13 23 Q12 32 0 32 Q-12 32 -13 23z', '#fff', 'stroke-width="2.2"') + line('M-6.5 21.5v9 M0 20.5v11 M6.5 21.5v9 M-12 26 H12', 1.5);

export const HEROES: Record<NoteValue, string> = { 5000: markhor, 1000: truck, 500: rickshaw, 100: kettle, 50: chakor, 20: lota, 10: cooker };
