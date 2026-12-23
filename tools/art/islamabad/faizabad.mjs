// Faizabad: every road in the twin cities meets here, and at dusk they all stop to talk. The bus has been leaving since four.
import { Art, C, INK, at, bird, c, cloud, coarse, dark, dots, during, e, head, light, limb, ln, mass, mix, motion, mv, n, p, person, pigeon, poly, r, small, times, tufts } from '../kit-b.mjs';

const list = (count, f) => Array.from({ length: count }, (_, i) => f(i));
const TAU = Math.PI * 2;

function picture(egg = false) {
  const a = new Art('islamabad-faizabad', 33);
  // --- dusk, mostly made of diesel
  let sky = r(0, 0, 240, 132, a.fade([[0, '#3a2a6a'], [0.35, '#b0487a'], [0.62, '#ff8a4a'], [0.85, '#ffc86a'], [1, '#e8a070']]));
  const sun = c(26, 62, 17, '#ffe08a') + c(26, 62, 27, a.glow([[0, '#ffe08a', 0.7], [1, '#ff9a4a', 0]]));
  sky += ln('M-4 56H30M8 63H52M-4 70H22M196 40H244M206 47H232M186 20H214M2 24H30', 3.4, '#6a3a78', { opacity: 0.35 }) + bird(14, 20, 0.7, '#3a2348') + bird(24, 15, 0.8, '#3a2348') + bird(34, 21, 0.6, '#3a2348');
  // the interchange, looping over itself like a dropped shoelace
  const road = (d, w) => ln(d, w + 3, '#4a2c4e') + ln(d, w, '#8a5a78') + ln(d, 0.8, '#ffd9a0', { 'stroke-dasharray': '4 4' });
  let loops = p('M-4 88L10 78L24 84L40 74L60 82H180L198 72L214 80L228 70L244 78V130H-4Z', '#7a4470', 0) + ln(times(10, (i) => `M${2 + i * 4.4} ${86 - (i % 3) * 3}v3M${194 + i * 5} ${84 - (i % 3) * 3}v3`), 1.4, '#ffd36a');
  loops += [[6, 92], [34, 90], [200, 72], [226, 78]].map(([x, y]) => p(`M${x - 3} ${y}h6l1 40h-8Z`, '#6a3f62', 1, '#3a2040')).join('') + road('M-6 100Q40 78 80 92', 7) + road('M150 50Q200 58 246 88', 8) + road('M246 58Q214 70 176 98', 6);
  const lamps = (d) => dots(d, 4.4, '#ff3b30') + dots(d, 1.8, '#ffd0b0');
  loops += [[186, 55], [198, 58.6], [210, 63.4], [222, 69.4], [234, 77]].map(([x, y], i) => at(x, y - 3, 0.8, 18, p('M-5 0Q-5 -4 -2 -4.4L0 -7H4Q6 -4 7 -3V1H-5Z', [C.gold, C.teal, '#fff', C.pink, C.green][i], 1, '#3a2040') + dots([[-4.6, -1.6]], 2, '#ff3b30'))).join('') + lamps([[6, 95], [10, 94], [20, 90.6], [24, 89.6], [34, 87], [38, 86.4]]);
  loops += [[192, 22], [230, 34]].map(([x, y]) => ln(`M${x} ${y + 40}V${y}q0 -5 -8 -5`, 2, '#3a2040') + c(x - 8, y - 3, 8, a.glow([[0, '#fff3b0', 0.9], [1, '#ffb050', 0]])) + e(x - 8, y - 4.4, 3, 1.6, '#fff3b0', 0.8)).join('');

  // --- the bus: front on, from about the height of a rickshaw seat
  const B = 106, W = '#109080', L = 3.2;
  const rose = a.stamp(times(7, (i) => at(0, 0, 1, (i * 360) / 7, p('M0 0C-3 -2 -3 -7 0 -8C3 -7 3 -2 0 0Z', C.pink, 0.7))) + c(0, 0, 2.6, C.gold, 0.8) + c(0, 0, 1, C.red));
  const leaf = a.stamp(p('M0 0C-4 -3 -4 -9 0 -12C4 -9 4 -3 0 0Z', '#7be08a', 0.8) + ln('M0 -1V-9', 0.6, '#1c6b4a'));
  const eyelet = a.stamp(c(0, 0, 2.6, C.red, 0.8) + c(0, 0, 1.2, '#fff'));
  const peacock = a.stamp(times(7, (i) => at(-4, 2, 1, -84 + i * 20, p('M0 0L-2.6 -14Q0 -19 2.6 -14Z', i % 2 ? '#29a35f' : '#1c7f8a', 0.8) + c(0, -13.4, 1.9, C.gold, 0.4) + c(0, -13.4, 0.9, C.blue))) + p('M-6 6C-8 0 0 -1 2 -5C3 -9 3 -12 6 -12C9 -12 9 -8 8 -6C8 2 2 8 -6 6Z', C.blue, 1.1) + p('M9 -10l4 1l-4 1.4Z', C.gold, 0.6) + dots([[6.6, -9.6]], 1.4, '#fff') + ln('M5 -12l-1 -3M6.4 -12.4v-3.4M7.6 -12l1.6 -3', 0.7, C.blue) + ln('M-3 6v5M0 6v5', 1, C.gold));
  // the crown: painted lake, two peacocks, and enough flowers for a wedding
  const crownD = 'M28 52L34 22Q40 8 62 11Q72 -1 106 -1Q140 -1 150 11Q172 8 178 22L184 52Z';
  let bus = a.solid(crownD, C.red, { w: L, sh: '#8f1a33', hi: '#ff9a5a', dy: -4, dx: -2, inside: p('M36 48L41 25Q46 15 64 17Q76 6 106 6Q136 6 148 17Q166 15 171 25L176 48Z', '#ffd23a', 1.4) + p('M42 45L46 28Q50 21 66 22Q78 12 106 12Q134 12 146 22Q162 21 166 28L170 45Z', '#1f63c8', 1.2) });
  bus += a.clip('M42 45L46 28Q50 21 66 22Q78 12 106 12Q134 12 146 22Q162 21 166 28L170 45Z', p('M78 45Q82 14 106 13Q130 14 134 45Z', '#ffe9b0') + p('M80 36L94 22L102 30L112 18L122 30L134 38V46H78Z', '#7a8fe0', 0.8) + p('M112 18l-4 5l4 -1l3 2.4l2 -1Z M94 22l-3.4 3.6l3.4 -.8l2.6 1.6Z', '#fff') + p('M78 38Q106 34 134 38V46H78Z', '#38b0e0', 0.8) + ln('M90 41q3 -1.4 6 0t6 0M112 42q3 -1.4 6 0', 0.9, '#fff') + p('M100 38h14l-3 4h-8Z', C.red, 0.8) + p('M107 27v10h7Z', '#fff', 0.7)) + peacock(62, 37, 0.86) + at(150, 37, [-0.86, 0.86], 0, peacock(0, 0));
  bus += rose(38, 41, 0.6) + rose(174, 41, 0.6) + rose(78, 21, 0.5) + rose(134, 21, 0.5) + list(17, (i) => { const t = i / 16; return eyelet(32 + t * 148, 50, 0.72); }).join('');
  bus += ln(times(18, (i) => `M${30 + i * 8.95} 53v4`), 0.8) + list(18, (i) => p(`M${n(28 + i * 8.95)} 56h4l-.6 5l-1.4 2l-1.4 -2Z`, [C.gold, C.pink, C.green, C.blue][i % 4], 0.7)).join('');
  // body, windscreen
  const body = a.solid('M36 52H176L178 134H34Z', W, { w: L, sh: '#075a5c', hi: '#8af0c8', dy: -3, dx: -3 }) + p('M42 56H170V98H42Z', '#ffd23a', 2) + ln('M44.6 58.6H167.4V95.4H44.6Z', 1.6, C.red, { 'stroke-dasharray': '3 2.4' });
  const glass = p('M48 61H103V93H48ZM109 61H164V93H109Z', a.fade([[0, '#3a4a78'], [1, '#c87a6a']]), 2.2);
  // inside: driver on the right-hand side, tinsel, a fan, and the front row asleep
  const passenger = (x, y, skin, col, extra) => p(`M${x - 10} ${y + 24}q0 -13 10 -13t10 13Z`, col, 1.3) + at(x, y, 0.62, 0, extra) + '';
  const row = a.clip('M109 61H164V93H109Z', passenger(123, 78, 0, C.blue, head(a, { skin: C.skin[0], eyes: 'shut', mouth: 'ooh', tilt: 0, hat: 'topi', lw: 2, turn: 0.5 })) + passenger(147, 79, 0, C.gold, head(a, { skin: C.skin[3], eyes: 'shut', mouth: 'flat', hair: 'curly', lw: 2, turn: -0.6 })));
  const driver = a.clip('M48 61H103V93H48Z', person(a, { x: 75, y: 148, s: 0.92, line: 2.6, feet: null, cloth: '#fff3da', vest: '#3a2a6a', skin: C.skin[1], hat: 'cap', hatColor: C.green, stache: 'thick', turn: 0, look: [0, 0.2], eyes: 'narrow', mouth: 'flat', brow: 2, ...(egg && { cls: 'fd', moods: [{ hairColor: '#f4f2ee', eyes: 'shut', mouth: 'smile', stache: 'thick', beard: 'full', brow: 3 }] }) }));
  const steering = ln('M58 101A20 16 0 0 1 92 101', 4.4) + ln('M58 101A20 16 0 0 1 92 101', 2.2, '#5a4a5a') + [[61, 92.6], [89, 92.6]].map(([x, y]) => p(`M${x - 4} ${y - 3}q4 -3 8 0v6q-4 2.6 -8 0Z`, C.skin[1], 1.6) + ln(`M${x - 1.6} ${y - 3}v5M${x + 1.2} ${y - 3}v5`, 0.7)).join('');
  const tinsel = ln('M48 61q7 7 14 0t14 0t14 0t13 0M109 61q7 7 14 0t14 0t14 0t13 0', 2.6, C.pink) + ln('M48 61q7 7 14 0t14 0t14 0t13 0M109 61q7 7 14 0t14 0t14 0t13 0', 1.2, '#ffd0e8', { 'stroke-dasharray': '1 1.4' }) + ln('M100 61V69M112 61v8', 0.8) + p('M97.4 69h5.2l1 5h-7.2Z', C.red, 0.9) + c(112, 71.6, 2.8, C.gold, 0.9) + ln('M51 90L62 63M55 91L64 69M154 91L162 72', 1.6, '#fff', { opacity: 0.35 });
  const wipers = ln('M80 96L58 89M140 96L118 89', 1.6);
  // grille, lamps, bumper
  let face = p('M42 101H170V128H42Z', '#e5408b', 1.8) + p('M84 101H128V128H84Z', '#2b2140', 1.8) + ln(times(7, (i) => `M${88 + i * 6} 103V126`), 2, '#c9d0dc') + p('M96 107H116L112 120H100Z', C.gold, 1.4) + rose(106, 113.6, 0.62);
  const lamp = (x) => c(x, 114, 17, a.glow([[0, '#fff6c0', 0.9], [1, '#ffd36a', 0]])) + c(x, 114, 10, '#dfe5ea', 2.4) + c(x, 114, 7.4, '#fff3b0', 1) + ln(`M${x - 3} 108v12M${x + 3} 108v12M${x - 7} 114h14`, 0.7, '#e0a83a') + p(`M${x - 10} 107Q${x} 98 ${x + 10} 107Q${x} 103 ${x - 10} 107Z`, C.blue, 1.4) + ln(times(5, (i) => `M${x - 6 + i * 3} ${103.6 - (i === 2 ? 1 : 0)}v-3.6`), 1.2);
  face += lamp(62) + lamp(150) + leaf(47, 126, 0.8) + leaf(77, 126, 0.8) + leaf(135, 126, 0.8) + leaf(165, 126, 0.8);
  face += a.solid('M30 128H182V140H30Z', '#c9d0dc', { w: 2.8, sh: '#7a8296', hi: '#fff', dy: -3, dx: 0, inside: ln(times(20, (i) => `M${32 + i * 8} 140l5 -12`), 3, C.red) }) + p('M88 130h36v8.4h-36Z', '#ffe27a', 1.4) + ln('M92 134.2h5M100 134.2h5M109 134.2h3M114 134.2h6', 2, INK);
  face += ln(times(13, (i) => `M${36 + i * 11.6} 141v6`), 1.2) + times(13, (i) => p(`M${n(33.4 + i * 11.6)} 147h5.2l-1.4 6h-2.4Z`, i % 2 ? C.gold : '#c9d0dc', 0.9)) + p('M46 141h22v26h-22ZM144 141h22v26h-22Z', '#2a2630', 2.4) + ln('M50 146h14M50 151h14M50 156h14M148 146h14M148 151h14M148 156h14', 1, '#5a5464');
  const mirror = (x, k) => ln(`M${x} 66L${x + k * 12} 60V66`, 2.6) + p(`M${x + k * 12 - 5} 64h10v18h-10Z`, C.gold, 2.2) + p(`M${x + k * 12 - 2.8} 66.4h5.6v13h-5.6Z`, '#a8d8f0', 0.9) + ln(`M${x + k * 12} 82v3`, 0.9) + p(`M${x + k * 12 - 2} 85h4l-1 6h-2Z`, C.pink, 0.8);
  // on the roof: the feet of a man who has accepted it
  const sole = (x, rot) => at(x, 17, 0.8, rot, p('M-5 6C-8 0 -7 -8 -5 -12Q0 -16 5 -12C7 -8 7 0 5 6Z', C.skin[0], 2.2) + dots([[-4.6, -13], [-1.6, -14.8], [1.6, -14.6], [4.4, -13]], 4.4, INK) + dots([[-4.6, -13], [-1.6, -14.8], [1.6, -14.6], [4.4, -13]], 2.6, C.skin[0]) + ln('M-3 -8q3 1.6 6 0', 0.9, dark(C.skin[0], 0.4)));
  const roof = sole(161, -8) + sole(172, 14);
  // --- the conductor: two fingers, two minutes, since the asr of last week
  const conductor = person(a, { x: 193, y: 142, s: 0.98, line: 2.8, lean: 7, cloth: '#ff8a2a', legs: '#ff8a2a', vest: '#2a4a9a', skin: C.skin[2], hair: 'quiff', stache: 'thin', turn: 0.2, eyes: 'happy', mouth: 'grin', brow: -2, ...(egg && { cls: 'fc', moods: [{ hairColor: '#f4f2ee', beard: 'full', eyes: 'happy', mouth: 'grin', stache: 'thick' }] }), arms: { l: [-26, -76, 'fist'], r: [21, -88, 'vee'] } });
  const towel = at(193, 142, 0.98, 7, p('M-9 -66Q0 -60 10 -66L13 -60Q2 -53 -11 -59Z', C.red, 2) + p('M-10 -60L-3 -58L-5 -38L-13 -40Z', C.red, 2) + ln('M-11 -45l7 1.4M-10.6 -49l7 1.4', 1.4, '#fff'));
  const rail = ln('M177 58V124', 4.6) + ln('M177 58V124', 2.2, '#e8edf2');

  // --- foreground: two of the ten thousand
  const car = a.solid('M-14 182V126Q-12 118 -2 116L4 96Q6 92 12 92H34Q39 92 42 97L50 116Q58 118 59 127V182Z', '#4a6ad0', { w: 3.2, sh: '#26357e', hi: '#a8c0ff', dy: -4, dx: -3, inside: p('M2 115L8 97H37L46 115Z', '#2a3560', 2) + ln('M8 113L18 98M14 113L22 99', 2, '#8aa4e8') }) + c(4, 129, 13, a.glow([[0, '#ff5a40', 0.8], [1, '#ff3b30', 0]])) + c(48, 129, 13, a.glow([[0, '#ff5a40', 0.8], [1, '#ff3b30', 0]])) + p('M-6 123H12V134H-6ZM40 123H56V134H40Z', '#ff3b30', 2) + ln('M-3 126H9M43 126H53', 1.8, '#ffc0a0') + p('M15 130H37V139H15Z', '#ffe27a', 1.4) + ln('M18 134.6h4M25 134.6h3M31 134.6h3', 1.8) + p('M-14 150H62V160H-14Z', '#c9d0dc', 2.4);
  const snail = at(30, 91.5, 0.95, 0, p('M-12 0C-13 -4 -8 -4 -4 -3H8Q10 -10 13 -9Q16 -8 14 -2Q12 1 8 1H-10Z', '#ffd9a0', 1.7) + ln('M11.6 -9l-1 -5M14 -9l2 -4.6', 1.2) + dots([[10.6, -14], [16, -13.6]], 2, INK) + c(0, -7, 7, C.pink, 1.8) + ln('M4 -7a4 4 0 1 0 -4 4a2 2 0 1 0 -1 -3.4', 1.2) + ln('M11 -4q1.4 1 2.6 0', 0.8));
  const rick = a.solid('M200 184L203 132Q204 116 216 114H250V184Z', '#1fa35a', { w: 3.2, sh: '#0d5a3c', hi: '#8af0a8', dy: -4, dx: 2 }) + p('M205 131Q207 120 217 118H246V131Z', '#2b2140', 2) + ln('M212 129l6 -9M219 129l5 -10', 1.6, '#8aa4e8') + p('M206 137q9 -7 18 0q-9 7 -18 0ZM228 137q9 -7 18 0q-9 7 -18 0Z', '#fff', 1.5) + dots([[215, 137], [237, 137]], 5.4, C.blue) + dots([[215, 137], [237, 137]], 2.4, INK) + ln('M206 133q9 -8 18 -1', 1.6);
  const ground = p('M-2 126H242V182H-2Z', '#5a4660') + ln('M66 172l10 -40M150 172l-8 -40', 2.4, '#ffe9b0', { opacity: 0.5 }) + p('M30 150Q106 142 184 150Q196 176 106 176T30 150Z', '#2a1e38', 0, INK, { opacity: 0.6 });
  const haze = r(0, 70, 240, 62, a.fade([[0, '#ffb070', 0], [1, '#ffc890', 0.35]]));
  const fumes = [[62, 152, 1], [80, 156, 0.7]].map(([x, y, s]) => at(x, y, s, 0, p(tufts([[-10, 4], [-12, -3], [-4, -9], [6, -8], [12, -2], [9, 5]], 6, 2.4), '#b89ab0', 1.4, '#6a4a68', { opacity: 0.8 }))).join('');
  return { a, sky, sun, loops, ground, haze, roof, bus, body, glass, row, driver, steering, tinsel, wipers, face, mirrors: mirror(36, -1) + mirror(176, 1), rail, conductor, towel, car, snail, rick, fumes, rose, leaf };
}

export function painting() {
  const q = picture();
  q.a.save(q.sky + q.sun + q.loops + q.haze + q.ground + q.roof + q.mirrors + q.body + q.glass + q.row + q.driver + q.steering + q.tinsel + q.wipers + q.face + q.bus + q.rail + q.conductor + q.towel + q.car + q.snail + q.rick);
}

/** The joke: two more minutes, he said. The sun has heard that one before. */
export function joke() {
  const q = picture(true), { a, rose, leaf } = q, T = 2600, A = 420, Z = 1900, TURNS = 3;
  const moon = c(186, 202, 12, '#f4f2dc') + c(186, 202, 20, a.glow([[0, '#f4f2dc', 0.7], [1, '#f4f2dc', 0]])) + dots([[182, 199], [189, 205], [187, 197]], 3.4, '#cfcdb8');
  // a beard: x across the chin, long enough to need a passport of its own
  const beard = (w, len, seed) => {
    const wave = Math.sin(seed) * 3;
    return a.solid(`M${-w} -6C${-w - 4} ${n(len * 0.3)} ${n(-w * 0.9 + wave)} ${n(len * 0.7)} ${n(-w * 0.3 + wave)} ${len}Q${n(wave)} ${n(len * 0.86)} ${n(w * 0.3 + wave)} ${n(len * 0.96)}C${n(w * 0.9 + wave)} ${n(len * 0.7)} ${w + 4} ${n(len * 0.3)} ${w} -6Q0 6 ${-w} -6Z`, '#fbfaf4', { w: 2.6, sh: '#c4bfd8', dx: -2.4, dy: -1, inside: ln(`M${-w * 0.5} 4Q${-w * 0.7} ${n(len * 0.5)} ${n(-w * 0.2 + wave)} ${n(len * 0.86)}M0 6Q2 ${n(len * 0.5)} ${n(wave)} ${n(len * 0.8)}M${w * 0.5} 4Q${w * 0.8} ${n(len * 0.5)} ${n(w * 0.2 + wave)} ${n(len * 0.84)}`, 1, '#a8a2c0') });
  };
  const web = (x, y, s, rot) => at(x, y, s, rot, ln('M0 0H26M0 0L22 12M0 0L12 22M0 0V26M9 0Q9 4 7.6 4.2Q6 7 4.2 7.6Q3 9 0 9M17 0Q16 7 14 8Q11 13 8 14Q5 17 0 17M24 0Q23 10 20 11Q16 18 11 20Q6 24 0 24', 0.9, '#f4f2ff'));
  const vine = (d, pts) => ln(d, 4) + ln(d, 2.2, '#3f9a4a') + pts.map(([x, y, rot]) => leaf(x, y, 1.05, rot)).join('');
  const grass = (x, y, s = 1) => at(x, y, s, 0, p('M-9 2C-9 -4 -12 -8 -14 -10C-8 -9 -6 -5 -5 -1C-5 -8 -6 -13 -8 -17C-2 -13 -1 -7 0 -2C1 -9 3 -14 6 -18C6 -11 5 -6 5 -1C7 -5 10 -8 14 -9C11 -5 10 -1 9 2Z', '#5cc45a', 1.8));
  const tree = at(28, 98, 1, 0, ln('M0 0Q-3 -16 2 -34M0 -14Q8 -22 12 -26M-1 -20Q-8 -26 -12 -28', 8) + ln('M0 0Q-3 -16 2 -34M0 -14Q8 -22 12 -26M-1 -20Q-8 -26 -12 -28', 4.4, '#a35a2a') + a.solid(tufts([[-22, -28], [-26, -42], [-12, -58], [8, -60], [22, -48], [22, -32], [8, -26], [-8, -24]], 7, 3), '#4fbf5a', { w: 2.4, sh: '#24803f', hi: '#a8f08a', dy: -4, dx: 2 }) + dots([[-14, -40], [-2, -50], [10, -42], [0, -34], [14, -52]], 7, INK) + dots([[-14, -40], [-2, -50], [10, -42], [0, -34], [14, -52]], 4.6, '#ff8a2a'));
  const nest = at(150, 103, 1, 0, p('M-13 -4H13Q11 5 0 5T-13 -4Z', '#b87a3a', 2) + ln('M-11 -2l8 5M-4 -3l9 6M4 -3l7 4M-9 2l10 -5', 1, '#6d3b1a') + at(0, -5, 1.1, 0, p('M-6 1C-6 -7 5 -8 7 -3L11 -2L7 0Q4 4 -6 1Z', '#aab4c8', 1.4) + dots([[4.6, -3.4]], 1.6, INK) + ln('M-4 -2q3 2 6 0', 0.8, '#5a6480')));
  const steps = TURNS * 8;
  const phase = (i) => A + ((Z - A) * i) / steps;
  const css = motion(T, {
    forb: { origin: [106, 132], stops: [[0, mv()], [A, mv()], [Z, mv(0, 0, 360 * TURNS + 62)], [T, mv(0, 0, 360 * TURNS + 66)]] },
    fnight: { stops: [[0, 'opacity:0'], ...list(steps, (i) => [phase(i), `opacity:${i % 8 >= 3 && i % 8 <= 5 ? 0.62 : 0}`]), [Z, 'opacity:0'], [T, 'opacity:0']] },
    fday: { stops: [[0, 'opacity:0'], [Z - 300, 'opacity:0'], [Z, 'opacity:1'], [T, 'opacity:1']] },
    fdh: { stops: during(0, 900) }, fdh1: { stops: during(900) },
    fch: { stops: during(0, 1100) }, fch1: { stops: during(1100) },
    fcr: { origin: [12.5, -57], stops: [[0, mv()], [110, mv(0, 0, 10)], [220, mv(0, 0, -6)], [330, mv(0, 0, 8)], [A, mv()], [Z + 60, mv()], [Z + 170, mv(0, 0, 10)], [Z + 290, mv(0, 0, -6)], [Z + 410, mv(0, 0, 8)], [Z + 520, mv()], [T, mv()]] },
    fb1: { origin: [75, 86], stops: [[0, 'opacity:0;' + mv(0, 0, 0, [0.7, 0.1])], [890, 'opacity:0;' + mv(0, 0, 0, [0.7, 0.1])], [900, 'opacity:1;' + mv(0, 0, 0, [0.8, 0.2])], [1800, 'opacity:1;' + mv(0, 0, 0, [1, 1.06])], [1900, 'opacity:1;' + mv()], [T, 'opacity:1;' + mv()]] },
    fb2: { origin: [202, 74], stops: [[0, 'opacity:0;' + mv(0, 0, 0, [0.7, 0.1])], [1090, 'opacity:0;' + mv(0, 0, 0, [0.7, 0.1])], [1100, 'opacity:1;' + mv(0, 0, 0, [0.8, 0.2])], [1850, 'opacity:1;' + mv(0, 0, 0, [1, 1.06])], [1940, 'opacity:1;' + mv()], [T, 'opacity:1;' + mv()]] },
    ftree: { origin: [28, 98], stops: [[0, 'opacity:0;' + mv(0, 0, 0, 0.05)], [980, 'opacity:0;' + mv(0, 0, 0, 0.05)], [990, 'opacity:1;' + mv(0, 0, 0, 0.1)], [1500, 'opacity:1;' + mv(0, 0, 0, 0.7)], [1820, 'opacity:1;' + mv(0, 0, 0, 1.05)], [1920, 'opacity:1;' + mv()], [T, 'opacity:1;' + mv()]] },
    fg1: { stops: during(860) }, fg2: { stops: during(1180) }, fg3: { stops: during(1480) }, fg4: { stops: during(1720) },
    fsnail: { stops: [[0, mv()], [A, mv()], [Z, mv(18, 24.5)], [T, mv(20, 24.5)]] },
  });
  const old = beard(8, 15, 1);
  a.joke(q.sky + `<g class="fday">${r(0, 0, 240, 132, a.fade([[0, '#4ab0e8'], [0.6, '#bfe8f0'], [1, '#fff0b8']]))}</g><g class="forb">${q.sun}${moon}</g>` + q.loops + q.haze + q.ground + r(0, 0, 240, 180, '#0a1440', 0, INK, { class: 'fnight' }) + q.roof + q.mirrors + q.body + q.glass + q.row +
    `<g class="fg3">${at(123, 86, 0.8, 0, old)}${at(147, 87, 0.8, 0, old)}</g>` + q.driver + q.steering + q.tinsel + q.wipers + q.face + q.bus +
    `<g class="fg1">${web(48, 61, 0.9, 0)}${web(164, 61, 0.9, 90)}</g><g class="fg2">${vine('M182 128C192 108 172 100 180 84C186 70 172 62 180 50', [[184, 116, 60], [178, 102, -60], [179, 88, 70], [181, 72, -50], [177, 60, 60]])}${nest}</g>` +
    `<g class="fg3">${vine('M30 52C44 40 40 26 56 22C74 20 78 8 96 9C114 12 124 2 142 12', [[37, 44, -50], [43, 32, 60], [56, 22, -20], [68, 20, 170], [82, 13, -30], [97, 9, 160], [112, 10, -10], [127, 6, 170], [141, 11, 40]])}${rose(48, 26, 1.1)}${rose(104, 10, 1.2)}${rose(140, 12, 1)}</g>` +
    `<g class="fb1">${at(75, 86, 1, 0, beard(13, 48, 2))}</g>` + q.rail + q.conductor + q.towel + `<g class="fb2">${at(202, 74, 1, 3, beard(12, 46, 4))}</g>` + q.car + `<g class="ftree">${tree}</g><g class="fsnail">${q.snail}<g class="fg3">${at(43, 88, 0.4, 0, old)}</g></g>` + q.rick +
    `<g class="fg1">${grass(80, 142, 0.9)}${grass(214, 116, 0.8)}</g><g class="fg2">${grass(118, 144, 1.1)}${grass(8, 96, 0.7)}${grass(232, 115, 0.9)}</g><g class="fg4">${grass(156, 143, 1.2)}${web(204, 119, 0.8, 0)}${web(0, 118, 0.9, 0)}</g>`, css);
}
