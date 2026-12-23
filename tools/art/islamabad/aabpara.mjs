// Aabpara: a passport photo studio. Borrowed coat, painted waterfall, and one job: do not blink.
import { Art, C, INK, at, c, coarse, dark, dots, during, e, head, light, ln, mix, motion, mv, n, p, person, poly, r, small, times, tufts } from '../kit-b.mjs';

const list = (count, f) => Array.from({ length: count }, (_, i) => f(i));
const NAVY = '#2c3f92';

/** The studio's coat, shirt and tie, worn over whatever you came in. Body units. */
const suit = (lw) => p('M-8 -65L0 -40L8 -65L4 -66H-4Z', '#fffdf4', lw * 0.6) + p('M-2.6 -62H2.6L1.6 -57.6L4 -42L0 -37L-4 -42L-1.6 -57.6Z', C.red, lw * 0.7) + ln('M-2 -55l4 2.6M-2.8 -50l5.8 3.4M-3 -45l5 3', 1.2, C.gold) + p('M-8 -66L-15 -58L-10 -55L-12 -52L0 -38L-5 -58ZM8 -66L15 -58L10 -55L12 -52L0 -38L5 -58Z', '#3c54b4', lw * 0.8) + c(0.6, -33, 1.5, C.gold, lw * 0.4) + c(0.6, -27, 1.5, C.gold, lw * 0.4) + p('M8 -50h6l-1 -5l-2 3l-1 -4l-1 4Z', '#fff', lw * 0.4);

function picture(egg = false) {
  const a = new Art('islamabad-aabpara', 9);
  // --- the wall, with everybody who blinked before him
  const paper = a.pattern(16, 16, r(0, 0, 16, 16, '#14807a') + p('M8 1Q10.6 4 8 7Q5.4 4 8 1ZM8 9Q10.6 12 8 15Q5.4 12 8 9ZM1 8Q4 5.4 7 8Q4 10.6 1 8ZM9 8Q12 5.4 15 8Q12 10.6 9 8Z', '#1d978d') + c(8, 8, 1, '#f2c45a') + c(0, 0, 1, '#f2c45a') + c(16, 0, 1, '#f2c45a') + c(0, 16, 1, '#f2c45a') + c(16, 16, 1, '#f2c45a'));
  let wall = r(0, 0, 240, 134, paper) + r(0, 0, 240, 134, a.glow([[0, '#fff0a8', 0.45], [1, '#0a3a4a', 0.5]], { cx: 0.5, cy: 0.4, r: 0.75 }));
  const face = (skin, extra) => c(0, 0, 5.4, skin, 1) + extra;
  const shut = ln('M-3.4 -1q1.4 1.6 2.6 0M.8 -1q1.4 1.6 2.6 0', 0.8);
  const people = [
    face(C.skin[0], p('M-5.4 -1Q-6 -7 0 -6.8Q6 -7 5.4 -1Q3 -4 0 -4Q-3 -4 -5.4 -1Z', INK) + shut + ln('M-2 2.8h4', 0.9)),
    face(C.skin[2], p('M-6.4 5C-9 -8 -3 -9 0 -9C3 -9 9 -8 6.4 5L4 3Q6 -5 0 -5Q-6 -5 -4 3Z', C.pink, 0.9) + shut + ln('M-1.6 2.4q1.6 1.4 3.2 0', 0.9, '#a3123a')),
    face(C.skin[1], p('M-6 -2.4Q-6 -8.6 0 -8.6Q6 -8.6 6 -2.4Q0 -4.6 -6 -2.4Z', '#fff3da', 0.9) + p('M-4 1.4Q0 -.4 4 1.4Q2 3.4 0 2.4Q-2 3.4 -4 1.4Z', INK) + shut),
    face(C.skin[0], p('M-5.6 0Q-8 -8 0 -8Q8 -8 5.6 0Q3 -4 0 -3.6Q-3 -4 -5.6 0Z', '#4a2a1a', 0.8) + ln('M-3.6 -1.6l2.4 1l-2.4 1M3.6 -1.6l-2.4 1l2.4 1', 0.8) + e(0, 3, 1.6, 2, '#6d1220', 0.6)),
  ].map((inner, i) => a.stamp(p('M-8 -10H8V11H-8Z', '#fff', 1.1) + p('M-6.6 -8.6H6.6V8H-6.6Z', ['#8ec9f0', '#f6a8c0', '#ffe08a', '#a8dfa0'][i]) + p('M-6 8Q-5 3.6 0 4Q5 3.6 6 8Z', ['#2a5bd7', '#d41f6a', '#8a4a22', '#1fa35a'][i], 0.8) + inner + c(0, -10, 1.2, C.red, 0.5)));
  const pin = (x, y, k, rot) => people[k](x, y, 1.02, rot);
  wall += [[14, 20, 0, -4], [34, 18, 2, 3], [54, 21, 1, -3], [13, 45, 3, 5], [10, 96, 2, -5], [12, 120, 1, 4], [190, 44, 2, 4], [226, 20, 1, 5], [232, 46, 3, -4], [213, 50, 0, 3], [234, 72, 2, -3], [232, 98, 0, 5]].map((q) => pin(...q)).join('');
  // a shelf of things to pose with
  wall += p('M178 88H242V92H178Z', '#a35a2a', 1.6) + ln('M180 89.4H240', 0.8, '#e8a05c');
  const props = at(218, 88, 0.8, 0, p('M-6 0L-4.6 -9H4.6L6 0Z', C.teal, 1.6) + ln('M0 -9V-20M-2 -9Q-6 -15 -7 -18M2 -9Q6 -15 7 -18', 1.4, '#2f8a4a') + [[0, -22, C.red], [-8, -19, C.gold], [8, -19, C.pink]].map(([x, y, col]) => c(x, y, 4, col, 1.3) + c(x, y, 1.4, '#fff3da')).join('')) + at(196, 82.6, 0.62, -6, p('M-14 -2C-10 -6 6 -7 12 -3L15 -8H18L17 1C10 5 -8 5 -14 -2Z', '#f4f6f8', 1.8) + p('M-2 0L-9 8H-5L6 1Z', C.red, 1.5) + dots([[-8, -2], [-4, -2.6], [0, -3], [4, -3]], 1.6, C.blue));
  wall += props;
  // string of bulbs
  wall += ln('M0 5Q60 14 120 7T240 6', 1) + [[14, 8, C.gold], [34, 9.6, C.pink], [56, 10.4, C.green], [186, 10.6, C.gold], [206, 9.8, C.pink], [226, 8, C.green]].map(([x, y, col]) => c(x, y, 5, col, 0, INK, { opacity: 0.3 }) + c(x, y, 2.4, col, 0.9)).join('');

  // --- the painted backdrop, soft-edged and proud of it
  const cloth = 'M66 12H178V120Q176 134 196 150H48Q68 134 66 120Z';
  let scene = r(40, 8, 160, 90, a.fade([[0, '#58b8e6'], [0.6, '#ffd9b0'], [1, '#ffb0a0']])) + c(96, 38, 9, '#ffe27a') + ln(times(12, (i) => { const t = (i * Math.PI) / 6; return `M${n(96 + Math.cos(t) * 12)} ${n(38 + Math.sin(t) * 12)}L${n(96 + Math.cos(t) * 17)} ${n(38 + Math.sin(t) * 17)}`; }), 1.6, '#ffe27a');
  scene += p('M60 86L84 48L98 66L116 38L138 70L152 52L182 88Z', '#7f8fd0') + p('M84 48L78 58L84 56L89 60L92 58ZM116 38L107 52L114 50L119 55L126 52ZM152 52L145 60L152 59L156 62L160 60Z', '#fff') + p('M60 84Q84 68 108 82T150 78T184 82V112H60Z', '#4fae6a') + p('M152 62L160 62L163 104H150Z', '#dff6ff') + ln('M154 64V102M157 64V102M160 66V102', 0.9, '#8ccbe8');
  scene += p('M44 100Q90 92 124 98T200 98V152H40Z', '#4aa8d8') + ln('M70 106q6 -3 12 0t12 0M140 110q6 -3 12 0t12 0M74 122q6 -3 12 0M150 126q6 -3 12 0t12 0', 1.3, '#cfeeff') + dots([[151, 104], [156, 106], [161, 104], [166, 106]], 6, '#eefaff');
  // painted palm, painted swan with painted sunglasses, painted fish
  scene += ln('M76 104Q80 84 74 66', 4.6, '#8a5a34') + ln('M74 66Q62 58 56 68M74 66Q66 52 58 52M74 66Q80 50 90 54M74 66Q88 60 92 72M74 66Q74 52 72 46', 3.6, '#2f8f4f') + dots([[73, 69], [77, 69]], 3.4, '#8a4a22');
  scene += at(166, 116, 0.8, 0, p('M-12 0Q-14 -9 -2 -8Q4 -8 6 -3Q10 -12 6 -18Q5 -24 10 -24Q15 -23 13 -17Q15 -6 8 2Q-4 7 -12 0Z', '#fff', 0.9, '#5a7fa8') + p('M13 -22l5 1.4l-5 2Z', '#ff9a2a') + p('M7 -22.4h6.6l-.6 3h-2.4l-.8 -1.4l-.8 1.4h-2Z', '#2b2140'));
  const backdrop = p('M58 7H186V13H58Z', '#8a4a22', 2) + dots([[58, 10], [186, 10]], 6, INK) + dots([[58, 10], [186, 10]], 4, C.gold) + a.clip(cloth, scene + p('M66 12H72V130L58 150H40Z', '#1b3a5a', 0, INK, { opacity: 0.16 }) + p('M172 12H180V120L200 150H184Z', '#1b3a5a', 0, INK, { opacity: 0.28 }) + ln('M88 12V96M112 12V92M160 12V96', 1, '#1b3a5a', { opacity: 0.12 })) + p(cloth, null, 2);

  // --- floor
  const tiles = p('M-2 132H242V182H-2Z', '#f4e6c8', 2) + p(times(5, (j) => times(9, (i) => { const y0 = 132 + j * 10, y1 = y0 + 10, f = (x, y) => 120 + (x - 120) * (1 + (y - 132) * 0.012); const x0 = -40 + i * 40 + (j % 2) * 20; return poly([[f(x0, y0), y0], [f(x0 + 20, y0), y0], [f(x0 + 20, y1), y1], [f(x0, y1), y1]]); })), '#b8433a') + ln('M60 170Q90 158 112 172T170 166T240 176', 2.2);
  // --- light on a stand, with an umbrella
  const lamp = (x, y, flip) => at(x, y, flip ? [-1, 1] : 1, 0, ln('M0 6V110', 3.6) + ln('M0 6V110', 1.6, '#c9d0d8') + ln('M0 96L-12 112M0 96L12 112', 3) + p('M-20 -8C-16 -24 14 -28 24 -12L2 4Z', '#fff', 2.4) + p('M2 4L24 -12C20 -19 12 -22 6 -22Z', '#cfd8ee') + ln('M2 4L-8 -17M2 4L4 -22M2 4L16 -18', 0.9) + p('M-4 -2L6 -4L8 8L-2 10Z', '#2b2f3f', 1.8) + c(0, 1, 3, '#fff3a8', 1) + p('M-22 -6L24 -13L8 6Z', '#fff6c0', 0, INK, { opacity: 0.35 }));
  const glow = c(202, 36, 34, a.glow([[0, '#fffbe0', 0.8], [1, '#fff0a8', 0]]));
  const boy = small(a, { x: 214, y: 156, s: 0.7, line: 2.2, kid: 1, cloth: C.gold, legs: '#3a5a8a', hair: 'curly', skin: C.skin[1], turn: -0.5, eyes: 'shut', mouth: 'ooh', tilt: 8, arms: { l: [-14, -72, 'fist'], r: [17, -30, 'fist'] } });

  // --- the customer
  const peg = (x, y, rot) => at(x, y, 1, rot, p('M-2.4 -6H2.4L1.6 6H-1.6Z', '#ffd36a', 1.2) + ln('M0 -5V5M-2.4 -1H2.4', 0.8));
  const stool = p('M106 133H152V139H106Z', '#a35a2a', 2) + ln('M112 139L108 170M146 139L150 170', 5) + ln('M112 139L108 170M146 139L150 170', 2.6, '#c98a45');
  const poser = person(a, { x: 129, y: 156, s: 1.12, line: 3.1, feet: 'chair', hem: -24, belly: 0.6, cloth: NAVY, legs: '#fff6e6', skin: C.skin[2], turn: 0, look: [0, 0], hair: 'short', stache: 'thin', eyes: 'wide', mouth: 'flat', brow: -1, ...(egg && { cls: 'ap', moods: [{ eyes: 'wide', mouth: 'sad', brow: -2.6, look: [-0.4, 0.3] }, { eyes: 'shut', mouth: 'ooh', brow: 2 }, { eyes: 'wide', mouth: 'shout', look: [-1.5, 0.2], turn: -0.4, brow: -2 }] }), arms: { l: [-13, -32, 'open', { turnHand: 60 }], r: [13, -32, 'open', { turnHand: -60 }] } });
  // the coat goes on before the hands
  const coat = suit(1.7) + ln('M-9 -52V-30M-12.6 -50V-34M9 -46V-30M12.6 -44V-34', 0.6, '#8fa0e8');
  const customer = poser.replace(/(<g transform="translate\(0 -80\))|(<g class="aph">)/, (m) => coat + m) + peg(97.6, 104, 118) + peg(160.4, 104, 62) + peg(100, 112, 100) + peg(158, 112, 80);
  const comb = at(140, 48, 1, 24, p('M-5 0H5V2H-5Z', C.pink, 0.8));

  // --- the photographer and his camera
  const camera = at(3, 5, 1, 0, ln('M72 92L54 160M72 92L92 160M72 92L73 164', 5.4) + ln('M72 92L54 160M72 92L92 160M72 92L73 164', 2.8, '#a35a2a') + ln('M61 136H84', 3) +
    a.solid('M50 62H74V94H50Z', '#a8602c', { w: 3, sh: '#5f2f18', hi: '#e8a05c', inside: ln('M50 70H74M50 86H74', 1, '#6d3b1a') + p('M55 74H69V83H55Z', '#c98a45', 0.8) + dots([[53, 65], [71, 65], [53, 91], [71, 91]], 2, C.gold) }) + p('M74 64L78 67V60L82 65V60L86 66V90L82 94V91L78 95V89L74 92Z', '#3a2a3a', 2) + ln('M78 66V90M82 65V92', 0.9, '#8a7a8a') + p('M86 66H92V90H86Z', '#a8602c', 2) + p('M92 71H100V85H92Z', C.gold, 2) + e(100, 78, 3.4, 7, '#1b2a3a', 1.8) + e(100.6, 76, 1.4, 3, '#8fd8ff') + p('M48 58H76L74 63H51Z', '#2b2140', 1.8));
  const shutter = ln('M62 100Q46 118 30 108', 1.6, '#2b2140');
  const HANDS = ['open'];
  const master = person(a, { x: 29, y: 157, s: 0.98, line: 2.7, cloth: '#e5408b', legs: '#3a3f6a', vest: '#5a2a8a', skin: C.skin[0], hair: 'quiff', glasses: 'clear', stache: 'thick', turn: 0.62, eyes: 'open', mouth: 'smile', brow: -1, back: 'l', ...(egg && { cls: 'am', moods: [{ eyes: 'happy', mouth: 'grin' }] }), arms: { l: [-10, -50, 'fist'], r: [26, -82, HANDS[0]] } });
  const scarf = at(29, 157, 0.98, 0, p('M-10 -66Q0 -58 11 -65L12 -60Q0 -53 -11 -60Z', C.gold, 2) + p('M5 -58L12 -60L17 -38L9 -36Z', C.gold, 2) + ln('M7 -52l7 -2M8 -46l7 -2M9 -41l7 -2', 1.6, C.red));
  // the studio cat believes in the painted fish
  const cat = at(172, 134, 0.7, 0, ln('M10 -3C22 -2 24 -14 18 -20', 6) + ln('M10 -3C22 -2 24 -14 18 -20', 3.2, '#ff9a3c') + a.solid(tufts([[-9, 0], [-12, -13], [-6, -22], [5, -22], [12, -13], [10, 0]], 5, 1.6), '#ff9a3c', { w: 2.4, sh: '#c25a1a', inside: ln('M4 -20l5 2M6 -15l6 1M6 -10l6 1', 1.6, '#a8480f') }) + ln('M-7 -12L-17 -22', 6.4) + ln('M-7 -12L-17 -22', 3.8, '#ff9a3c') + p('M-12 -26L-13 -39L-6 -33H2L8 -39L8 -26Q6 -18 -2 -18Q-10 -18 -12 -26Z', '#ff9a3c', 2.4) + dots([[-7.6, -28], [0.4, -28]], 5, '#fff') + dots([[-8.6, -28.4], [-0.6, -28.4]], 2.8, INK) + ln('M-6 -23.6q1.6 1.6 3 0', 1.2) + dots([[-4.2, -25]], 1.8, C.pink));
  const fish = p('M150 110q5 -5 10 0q-5 5 -10 0ZM160 110l4 -3v6Z', '#ff7a5a', 0.7, '#9a3a2a');
  return { a, wall, backdrop, tiles, lamp, glow, boy, stool, customer, comb, camera, shutter, master, scarf, cat, fish };
}

export function painting() {
  const q = picture();
  q.a.save(q.wall + q.tiles + q.backdrop + q.fish + q.glow + q.lamp(204, 40) + q.cat + q.stool + q.customer + q.comb + q.boy + q.camera + q.master + q.scarf + q.shutter);
}

/** The joke: three, two, one, do not blink, do not blink... Four copies of exactly the wrong moment. */
export function joke() {
  const q = picture(true), { a } = q, T = 2600, CLICK = 1240;
  const man = { skin: C.skin[2], hair: 'short', stache: 'thin', lw: 2 };
  const moods = [{ eyes: 'shut', mouth: 'ooh', brow: 2 }, { eyes: 'shut', mouth: 'shout', brow: -3, tilt: 14 }, { eyes: 'dizzy', mouth: 'tongue', brow: 2 }, { eyes: 'shut', mouth: 'smirk', brow: 3, tilt: -10 }];
  const bust = a.stamp(coarse(p('M-24 40C-24 24 -16 19 -8 18H8C16 19 24 24 24 40Z', NAVY, 2.4)) + p('M-8 18L0 38L8 18Z', '#fffdf4', 1.6) + p('M-2.6 20H2.6L4 38H-4Z', C.red, 1.4) + p('M-4.4 12h8.8v7Q0 22 -4.4 19Z', '#a8764a', 1.2));
  const box = 'M-21 -25H21V33H-21Z';
  const prints = moods.map((m, i) => at((i % 2) * 45, Math.floor(i / 2) * 61, 1, 0, p(box, '#7cc4f2', 0) + a.clip(box, bust(0, 0) + at(0, 0, 1, m.tilt ?? 0, head(a, { ...man, ...m }))) + p(box, null, 1.8))).join('');
  const sheet = p('M-26 -31H72V100H-26Z', '#fff', 3.2) + p('M66 -30H71V99H66Z', '#d9dcea') + prints;
  const strain = []; for (let t = 520, i = 0; t < CLICK - 40; t += 60, i++) strain.push([t, mv(i % 2 ? 0.7 : -0.7, 0, i % 2 ? 0.5 : -0.5)]);
  const drop = (x, y) => p(`M${x} ${y - 5}Q${x + 4} ${y + 1} ${x} ${y + 3}Q${x - 4} ${y + 1} ${x} ${y - 5}Z`, '#bff0ff', 1.2);
  // the other hands of the countdown: two fingers, one finger
  const count = (hand) => person(a, { x: 29, y: 157, s: 0.98, line: 2.7, cloth: '#e5408b', skin: C.skin[0], feet: null, cls: 'zz', arms: { r: [26, -82, hand] } }).match(/<g class="zzr">.*?<\/g><\/g>(?=<\/g>$)|<g class="zzr">.*(?=<\/g>$)/)[0].replace(' class="zzr"', '');
  const css = motion(T, {
    aph: { stops: during(0, 500) },
    aph1: { stops: during(500, CLICK) },
    aph2: { stops: during(CLICK, 1700) },
    aph3: { stops: during(1700) },
    asit: { origin: [129, 140], stops: [[0, mv()], [500, mv()], ...strain, [CLICK, mv()], [1690, mv()], [1780, mv(0, -7, 0, [0.96, 1.05])], [1900, mv()], [T, mv()]] },
    amh: { stops: during(0, 1500) },
    amh1: { stops: during(1500) },
    an5: { stops: during(0, 420) },
    an2: { stops: during(420, 760) },
    an1: { stops: during(760) },
    adrop: { stops: [[0, 'opacity:0;' + mv(0, -4)], [600, 'opacity:0;' + mv(0, -4)], [680, 'opacity:1;' + mv(0, -2)], [CLICK, 'opacity:1;' + mv(0, 9)], [CLICK + 60, 'opacity:0;' + mv(0, 9)], [T, 'opacity:0;' + mv(0, 9)]] },
    aflash: { stops: [[0, 'opacity:0'], [CLICK - 20, 'opacity:0'], [CLICK, 'opacity:.95'], [CLICK + 80, 'opacity:.95'], [CLICK + 330, 'opacity:0'], [T, 'opacity:0']] },
    acat: { origin: [172, 134], stops: [[0, mv()], [CLICK, mv()], [CLICK + 90, mv(3, -15, 12)], [CLICK + 260, mv()], [T, mv()]] },
    asheet: { origin: [70, 78], stops: [[0, 'opacity:0;' + mv(8, 30, 0, 0.1)], [1520, 'opacity:0;' + mv(8, 30, 0, 0.1)], [1530, 'opacity:1;' + mv(8, 10, 20, 0.2)], [1720, 'opacity:1;' + mv(0, 0, -9, 1.12)], [1840, 'opacity:1;' + mv(0, 0, -2, 0.97)], [1940, 'opacity:1;' + mv(0, 0, -5, 1)], [T, 'opacity:1;' + mv(0, 0, -5, 1)]] },
  });
  const master = q.master.replace(/<g class="amr">(.*)<\/g>$/, (_, arm) => `<g class="amr"><g class="an5">${arm.replace(/<\/g>$/, '')}</g><g class="an2">${count('vee')}</g><g class="an1">${count('point')}</g></g></g>`);
  a.joke(q.wall + q.tiles + q.backdrop + q.fish + q.glow + q.lamp(204, 40) + `<g class="acat">${q.cat}</g>` + q.stool + `<g class="asit">${q.customer}${q.comb}</g><g class="adrop">${drop(119, 72)}${drop(141, 73)}</g>` + q.boy + q.camera + master + q.scarf + q.shutter +
    r(0, 0, 240, 180, '#fffdf0', 0, INK, { class: 'aflash' }) + `<g class="asheet">${at(54, 48, 0.86, 0, sheet)}</g>`, css);
}
