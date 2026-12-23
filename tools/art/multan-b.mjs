// Eleven Multan places and their jokes. Run: node tools/art/multan-b.mjs [part of a name]
import { C, INK, at, bird, c, cloud, coarse, comb, dark, dots, e, g, head, light, limb, ln, mix, motorbike, n, p, patang, person, poly, r, small, times, tube, tufts } from './kit-b.mjs';
import { FALL, JUMP, K, Pic, TAU, act, arch, bricks, bulbs, bunting, burst, cat, crow, dove, drop, fringe, goat, heart, hide, list, m, mango, pop, sack, show, sparrow, swag, tiles, wheel, wire } from './kit-e.mjs';

const wanted = process.argv[2] ?? '';
/** Draws a place twice: the painting, then the same painting with its joke. */
const place = (name, seed, draw) => {
  if (!`multan-${name}`.includes(wanted)) return;
  for (const egg of [false, true]) draw(new Pic(`multan-${name}`, seed), egg);
};

// ===== Haram Gate: a morning shave at the old gate, and a tonga horse that loves malai =====
place('haram-gate', 11, (a, egg) => {
  const W = (cls, inner) => (egg ? m(cls, inner) : inner);
  // --- morning sky
  const sky = r(0, 0, 240, 130, a.fade([[0, '#1fa9cf'], [0.35, '#8fe0de'], [0.8, '#fff0bd']])) + cloud(a, 40, 14, 0.62, '#ffffff', '#4aa7b8') + cloud(a, 226, 12, 0.5, '#ffffff', '#4aa7b8') + bird(66, 9, 0.9) + bird(74, 14, 0.7) + patang(18, 30, 0.6, 20, C.pink, C.gold) + ln('M18 36Q22 50 12 62', 0.5);

  // --- the gate: old brick, plaster panels and one row of blue tiles
  const old = bricks(a, 9, 4.2, ['#dd7a4c', '#cf6640', '#e88f5f', '#c2573a'], '#f6cfa0');
  const inBrick = bricks(a, 9, 4.2, ['#a84a3e', '#97403a', '#b55745'], '#c9805e');
  const tile = tiles(a, 'star', 9, { y: 25.4 });
  const merlon = (x, y, w, h) => p(`M${x} ${y}V${y - h * 0.5}L${x + w / 2} ${y - h}L${x + w} ${y - h * 0.5}V${y}Z`, '#ef9a68', 1.5) + p(`M${n(x + w * 0.62)} ${y}V${n(y - h * 0.86)}L${x + w} ${y - h * 0.5}V${y}Z`, '#c2573a') + p(`M${x + w * 0.35} ${y - 1.4}v-2.6h${w * 0.3}v2.6Z`, '#5b2a3a');
  let gate = times(3, (i) => merlon(222 + i * 9, 34, 8, 8)) + p('M218 34H244V130H218Z', old, 2.2) + p('M218 34H244V130H218Z', '#7a2f5a', 0, INK, { opacity: 0.22 });
  gate += times(6, (i) => merlon(9 + i * 10.6, 35, 9.4, 9)) + p('M10 35H74V130H10Z', old, 2.4) + p('M10 35H22V130H10Z', '#ffe2a0', 0, INK, { opacity: 0.35 }) + p('M56 35H74V130H56Z', '#7a2f5a', 0, INK, { opacity: 0.28 }) + ln('M22 36V128M56 36V128', 1, '#8a3a34') + p('M7 34H77V39H7Z', '#fbe6bf', 1.6) + ln(times(14, (i) => `M${10 + i * 5} 39v2.4`), 1.6, '#b5553a');
  gate += times(12, (i) => merlon(79 + i * 11.7, 22, 10.4, 9.6)) + p('M76 22H220V130H76Z', old, 2.8) + p('M74 20.4H222V25.4H74Z', '#fbe6bf', 1.8) + p('M76 25.4H220V34.4H76Z', tile, 1.6) + p('M76 25.4H220V28H76Z', K.deep, 0, INK, { opacity: 0.3 }) + p('M74 34.4H222V37.4H74Z', '#fbe6bf', 1.4);
  // panels with painted flowerpots
  const panel = (x) => p(arch(x, x + 13, 62, 48, 42), '#fbe6bf', 1.5) + p(arch(x + 1.8, x + 11.2, 60.4, 49, 44.4), K.turq, 0.8) + p(`M${x + 4} 60h5l1 -4.6h-7Z`, C.gold, 0.7) + ln(`M${x + 6.5} 55.6V49M${x + 6.5} 53q-3 -.6 -3 -3M${x + 6.5} 53q3 -.6 3 -3`, 0.9, '#0f6a4c') + dots([[x + 6.5, 48.4], [x + 3.4, 50], [x + 9.6, 50]], 2.8, C.red) + dots([[x + 6.5, 48.4], [x + 3.4, 50], [x + 9.6, 50]], 1, '#ffe27a');
  gate += panel(79) + panel(203);
  // --- through the arch: the bazaar street and its jam
  const open = arch(101, 197, 130, 68, 33);
  let street = r(98, 30, 104, 100, a.fade([[0, '#fff3c4'], [0.4, '#ffd9a0'], [1, '#f3b57c']]));
  street += p('M98 30H122V96L110 130H98Z', '#eaa884', 0.9, '#a8504a') + p('M176 30H200V130H190L176 92Z', '#e0a0a0', 0.9, '#a8504a') + p('M128 48H146V84H128Z', '#f7cf9c', 0.8, '#b8685a') + p('M146 42H164V84H146Z', '#f2bd94', 0.8, '#b8685a') + p('M164 50H178V84H164Z', '#f9d8a8', 0.8, '#b8685a');
  street += p('M131 52h3.4v5h-3.4ZM138 52h3.4v5h-3.4ZM131 62h3.4v5h-3.4ZM138 62h3.4v5h-3.4ZM150 48h4v5.6h-4ZM157 48h4v5.6h-4ZM150 60h4v5.6h-4ZM157 60h4v5.6h-4ZM167 54h3v5h-3ZM172.4 54h3v5h-3Z', '#8a5a7a', 0.6, '#8a3f5c') + p('M103 46l7 1.4v9l-7 -1.4ZM112 48l6 1.2v8l-6 -1.2ZM182 49l6 -1.4v9l-6 1.4Z', '#7ab8b0', 0.7, '#8a3f5c');
  street += p('M100 70L124 66L128 72L104 79Z', C.green, 0.9, '#5a3a4a') + p('M106 69L112 68L116 75.4L110 77.2Z', '#fff3da') + p('M198 66L176 63L171 69L194 76Z', C.pink, 0.9, '#5a3a4a') + p('M190 65L184 64L180 71.6L187 73.8Z', '#fff3da') + bunting([112, 44], [182, 42], 5, 11, [C.red, C.green, C.gold, C.blue], 4.6);
  // a camel who has seen worse jams, a cart loaded to the sky, a shouting driver
  const camel = at(113, 97, 1, 0, p('M-6 6C-8 -8 -6 -20 -2 -30C2 -36 9 -34 10 -28C8 -16 11 -6 13 8Z', '#d9a05c', 1.4) + p('M-3 -38C-4 -44 2 -47 6 -44C11 -43 17 -39 20 -35C22 -30 18 -28 13 -29C8 -28 2 -29 -1 -32Z', '#e8b36c', 1.4) + p('M-2 -43l-3 -5l5 2Z', '#d9a05c', 1) + ln('M12 -32q4 1.4 7.4 -.6M17 -36.6l1.4 .6', 0.9) + p('M4.6 -40.4q3.4 -1.4 6 .8q-3 1.8 -6 -.8Z', '#fff', 0.8) + c(8, -39.8, 0.9, INK) + ln('M4 -41.4q3.4 -1.4 7 1.4', 1.3) + ln('M-4 -22Q3 -18 10 -21', 2.4, C.pink) + dots([[-2, -20], [2, -19], [6, -19.4]], 2, C.gold) + ln('M0 -33L-2 -44M13 -29L4 -44', 1, C.red) + p('M-1 -45q3 -4 7 -1.4l-1.4 2.4q-3 -1.4 -4.4 .4Z', '#8a5a2c', 0.8));
  const load = at(181, 88, 1, 0, p('M-13 0H13L11 10H-11Z', '#8a4a22', 1.3) + p('M-12 -7H12V0H-12Z', C.blue, 1.2) + p('M-9 -14H11V-7H-9Z', '#fff3da', 1.2) + ln('M-9 -11H11M-4 -14V-7M2 -14V-7M7 -14V-7', 0.8, C.red) + p('M-11 -21L9 -23V-14L-11 -14Z', C.gold, 1.2) + ln('M-6 -21L-3 -14M0 -22L3 -14', 0.9, C.red) + ln('M-7 -22L-10 -32M6 -23L10 -33M-9 -28L9 -29', 1.6, '#8a4a22') + ln('M-13 0L11 -23M13 0L-11 -21', 0.7, '#5a3a24') + p('M-3 -24L0 -31L4 -24Z', C.pink, 1));
  const shouter = at(146, 122, 0.8, 0, p('M-15 -6H15L12 2H-12Z', C.blue, 1.5) + dots([[-10, -9], [-3, -10], [4, -9], [11, -9], [-6, -14], [1, -15], [8, -14], [-2, -19], [5, -19]], 7.6, INK) + dots([[-10, -9], [-3, -10], [4, -9], [11, -9], [-6, -14], [1, -15], [8, -14], [-2, -19], [5, -19]], 6.2, K.mango) + dots([[-11, -10], [-4, -11], [3, -10], [10, -10], [-7, -15], [0, -16], [7, -15], [-3, -20], [4, -20]], 2, '#fff2b0') + c(-9, 4, 4, '#8a4a22', 1.4) + c(9, 4, 4, '#8a4a22', 1.4)) + small(a, { x: 122, y: 127, s: 0.37, line: 1.4, hat: 'pagri', hatColor: C.gold, cloth: '#f2ead6', vest: C.green, turn: -0.4, mouth: 'shout', brow: 2, stache: 'thick', arms: { l: [-26, -82, 'open'], r: [28, -76, 'open'] } });
  street += camel + load + p('M98 98H200V130H98Z', '#e8a873') + ln('M100 104h18M124 108h20M150 103h26', 0.8, '#fbd9a8') + shouter + p('M101 130V66C101 52 122 40 149 33C176 40 197 52 197 66V74C194 60 176 48 149 42C122 48 108 60 108 76V130Z', '#7a2f4a', 0, INK, { opacity: 0.42 });
  gate += a.clip(open, street) + p(open + arch(107, 191, 130, 70, 40), inBrick, 0, INK, { 'fill-rule': 'evenodd', opacity: 1 }) + ln(arch(107, 191, 130, 70, 40), 1.6) + ln(open, 7.4) + ln(open, 4.6, '#fbe6bf') + ln(open, 1.4, K.turq, { 'stroke-dasharray': '2.4 2.4' });
  gate += p('M143 27.6h12l-1 7.4l-5 4l-5 -4Z', '#fff3da', 1.4) + c(149, 33, 3.2, C.gold, 0.9) + dots([[149, 33]], 2, C.red);
  gate += swag([103, 60], [149, 38], 6, 13, 3.4) + swag([149, 38], [195, 60], 6, 13, 3.4) + bulbs([12, 46], [101, 40], 5, 9, undefined, 2.8);
  // wall life
  gate += p('M26 46H50V64H26Z', '#8a4a22', 1.8) + a.clip('M28 48H48V62H28Z', r(28, 48, 20, 14, '#3a1f4a') + p('M27 47H36Q35 56 29 63H27Z', C.pink, 1) + p('M49 47H42Q43 56 47 63H49Z', C.pink, 1)) + p('M23 64H53V68H23Z', '#c98a45', 1.4) + ln('M27 68l2 4M38 68v4M49 68l-2 4', 1.8) + at(33, 64, 0.62, 0, cat(a)(0, 0));
  gate += p('M60 74l4 1l-2 2l3 2l-4 2l-3 -3Z', '#f6cfa0') + ln('M206 74l3 5l-2 4l4 6M84 76l-2 5l3 4', 0.8, '#8a3a34');

  // --- ground
  let floor = p('M-2 126H242V182H-2Z', a.fade([[0, '#f5c987'], [1, '#e29a55']]), 2.2) + ln('M-2 137H242M-2 151H242M-2 168H242M20 126L8 137M58 126L50 137M96 126L92 137M136 126V137M176 126L180 137M214 126L222 137M30 137L14 151M78 137L68 151M126 137L124 151M170 137L176 151M212 137L224 151M48 151L30 168M104 151L98 168M156 151L162 168M204 151L220 168', 0.9, '#b5743c') + ln('M24 130h14M66 132h18M150 130h16M190 144h20M40 144h16M100 159h24M176 160h16M16 174h30M130 175h26', 0.9, '#fff0c4');
  floor += ln('M112 146l5 -2M118 149l4 2M124 144l5 1M130 150l-4 3M203 132l5 -1', 1, '#c98a2c');
  const dv = dove(a);

  // --- the tonga: a wheel, a painted side, a driver with a sore throat
  const cart = p('M186 92H244V102H190Z', C.red, 2.6) + p('M190 84H244V93H188Z', C.gold, 2) + ln('M192 88.6h50', 1.4, C.green, { 'stroke-dasharray': '4 3' }) + p('M206 60H244V85H206Z', '#8a1f3a', 2.4) + ln('M212 62V84M220 62V84M228 62V84', 1, '#e8607a') + ln('M192 97q4 -4 8 0t8 0t8 0t8 0t8 0', 1.4, '#ffe27a') + ln('M150 104L214 100', 4.6) + ln('M150 104L214 100', 2.2, '#c98a45') + wheel(a, 25, 10)(216, 122);
  const driver = person(a, { x: 199, y: 106, s: 0.66, line: 2.4, feet: null, cloth: '#fff3da', vest: C.blue, hat: 'pagri', hatColor: '#fff', stache: 'thick', turn: -0.5, look: [-1, 0.6], eyes: 'narrow', mouth: 'flat', brow: -1, skin: C.skin[3], belly: 0.6, arms: { l: [-22, -36, 'fist'], r: [6, -78, 'open'] } });

  // --- the horse
  const HIDE = '#7a4430', DEEP = '#4a2430', LIT = '#a8643e';
  const leg = (x, y1, far) => p(tube([[x, 108], [x - 1, 124], [x + 1, y1 - 5]], [5.6, 3.8, 3.4]), far ? DEEP : HIDE, 2.2) + p(`M${x - 4} ${y1 - 7}h9l1.6 7h-12.4Z`, '#2b1b22', 1.8) + (far ? '' : p(`M${x - 4.6} ${y1 - 13}h10l.4 5h-11Z`, '#fff3da', 1.4));
  const horseBody = leg(160, 143, 1) + leg(192, 142, 1) + ln('M206 88C216 90 216 108 210 118', 6.4) + ln('M206 88C216 90 216 108 210 118', 3.4, '#2f1c2c') + a.solid('M150 88C152 76 170 74 184 76C200 75 210 82 209 96C208 110 198 114 186 113C172 116 154 116 149 104Z', HIDE, { w: 3, sh: DEEP, hi: LIT, dx: -3, dy: -4 }) + leg(153, 148) + leg(200, 147) +
    p('M172 74L194 74L197 98L170 99Z', C.green, 2) + p('M171.4 92L196.6 91L197 98L170 99Z', C.gold, 1.2) + dots([[177, 81], [184, 81], [191, 81], [180.4, 86.4], [187.6, 86.4]], 3, C.red) + dots([[177, 81], [184, 81], [191, 81], [180.4, 86.4], [187.6, 86.4]], 1.2, '#fff3da') + ln(times(7, (i) => `M${172 + i * 4} 98.6v4`), 1.4, C.pink);
  const neck = a.solid('M142 44C156 36 176 50 184 80C184 96 174 108 160 108C150 106 146 96 147 84L136 76Z', HIDE, { w: 3, sh: DEEP, hi: LIT, dx: -3, dy: 0, inside: ln('M158 70q4 8 3 18M151 86q2 8 6 12', 1.2, DEEP) });
  const mane = p(tufts([[146, 34], [158, 38], [170, 50], [180, 66], [184, 82], [176, 78], [168, 64], [158, 54], [146, 48]], 6, 3), '#2f1c2c', 1.8) + ln('M152 40q8 4 10 12M162 47q8 6 9 15M171 58q6 8 6 16', 1.1, '#7a5a70');
  const ears = p('M150 40C150 30 155 24 160 21C162 28 161 36 157 42Z', DEEP, 2.2) + p('M141 40C138 31 140 24 143 19C149 24 151 32 150 40Z', HIDE, 2.4) + p('M142.6 37C141.4 31 142 27 143.6 24Q147.4 29 147.4 37Z', '#e89a8a');
  const skull = 'M150 39C142 36 134 41 129 50C123 60 117 65 111 67C104 70 101 77 104 83C106 90 112 92 118 91C123 90 126 88 130 88C141 90 152 86 156 76C160 64 160 46 150 39Z';
  const plume = p('M146 32C140 22 144 12 152 8C150 13 156 13 157 8C162 14 158 26 151 33Z', C.pink, 1.8) + ln('M149 31Q148 20 152 13M151 30Q155 22 156 14', 0.9, '#ffc0dc') + c(148.4, 33.6, 3.4, C.gold, 1.3);
  const headTop = ears + a.solid(skull, HIDE, { w: 3.2, sh: DEEP, hi: LIT, dx: -3, dy: -3, inside: p('M143 38C134 44 126 58 118 66C122 68 128 64 132 58C138 50 144 46 147 41Z', '#fff3da') + p('M112 66C104 68 100 76 103 84C106 92 114 92 119 91C124 84 122 70 112 66Z', '#e3a596') + p('M119 91C124 84 122 72 116 68L121 66C128 74 128 84 125 90Z', DEEP, 0, INK, { opacity: 0.4 }) }) + p('M140 36C132 40 130 46 131 52C135 49 137 47 140 47C140 50 141 52 142 53C146 48 149 42 148 36Z', '#2f1c2c', 1.6) + ln('M136 42q-2 4 -3 7M143 40q0 5 -.6 9', 0.9, '#7a5a70');
  const nose = p('M107.6 73.4q3.4 -2.6 5 1.4q-1.4 3 -4 1.6Z', '#6d2a35', 1.1) + ln('M106.6 85.4Q113 88.6 120 84.6Q122 83.6 122 81.4', 1.8) + ln('M105 79q1 1.4 .6 2.6M109 89.6l1 -2M113 90.6l.6 -2.2', 0.8);
  const eyeOpen = e(134.6, 57.6, 6, 6.4, '#fffaf0', 1.8) + c(131.8, 59, 3.5, '#4a2216') + c(131.4, 59, 2, INK) + c(130.6, 57.4, 1.2, '#fff') + p('M127.6 56.4Q134 50.6 141.4 55.6Q138 49.6 134 50.4Q129.6 50.8 127.6 56.4Z', HIDE) + ln('M127.8 55.8Q134 50.4 141.4 55.6l2 -1.6', 2.2);
  const bridle = ln('M126 63L133 88M124 65Q130 66 134 62L146 48Q150 44 156 46M146 50Q148 66 143 86', 4.6) + ln('M126 63L133 88M124 65Q130 66 134 62L146 48Q150 44 156 46M146 50Q148 66 143 86', 2.4, C.red) + ln('M126 63L133 88M146 50Q148 66 143 86', 1, C.gold, { 'stroke-dasharray': '.1 3' }) + [[126, 65], [133.4, 87], [146.6, 58], [144, 82]].map(([x, y]) => c(x, y, 3, C.gold, 1.2) + c(x, y, 1.2, '#dff6ff')).join('') + c(148, 71, 4.4, C.pink, 1.4) + ln('M145 74l-1.6 4M148 75.4v4M151 74.4l1 4', 1.2, C.pink);
  const horseHead = headTop + nose + bridle + eyeOpen + plume;
  const collar = ln('M160 46C174 60 182 84 172 110', 9.6) + ln('M160 46C174 60 182 84 172 110', 6, C.red) + ln('M160 46C174 60 182 84 172 110', 1.6, C.gold, { 'stroke-dasharray': '4 3' }) + [[176, 78], [177.6, 88], [176.4, 98], [173.6, 107]].map(([x, y]) => p(`M${x - 3} ${y + 3}Q${x - 3} ${y - 3} ${x} ${y - 3}Q${x + 3} ${y - 3} ${x + 3} ${y + 3}Z`, C.gold, 1.2) + dots([[x, y + 4]], 1.8, INK)).join('');

  // --- the customer, already asleep
  const stripe = a.pattern(12, 12, r(0, 0, 12, 12, '#f4fbff') + r(0, 0, 5, 12, '#7ac3e8') + ln('M8.4 0V12', 0.9, C.red), { patternTransform: 'rotate(4)' });
  const chair = p('M58 92H104V97H58Z', '#8a4a22', 2.2) + ln('M62 96L58 146M100 96L105 146M61 124H102', 6) + ln('M62 96L58 146M100 96L105 146M61 124H102', 3, '#c98a45') + p('M56 74Q54 90 60 98H66Q61 88 62 74ZM106 74Q108 90 102 98H96Q101 88 100 74Z', '#c98a45', 1.8);
  const shins = [[72, 136, -1], [91, 138, 1]].map(([x, y, k]) => p(`M${x - 6} 110H${x + 7}L${x + 5} ${y}H${x - 4}Z`, '#fff3da', 2.2) + ln(`M${x - 2} 118q3 4 2 14`, 0.9, '#b58a6a') + p(`M${x - 5 * k} ${y - 1}Q${x + 4 * k} ${y - 3} ${x + 11 * k} ${y + 4}Q${x + 13 * k} ${y + 8} ${x + 7 * k} ${y + 7}H${x - 5 * k}Z`, C.red, 1.9) + ln(`M${x - 2 * k} ${y + 3}q5 0 9 2`.replace('q5', `q${5 * k}`).replace(' 9 2', ` ${9 * k} 2`), 1, C.gold)).join('');
  const cape = a.solid('M74 74C64 78 57 90 53 116Q62 122 70 118Q80 124 90 119Q100 123 109 116C106 92 100 78 91 74Q82 80 74 74Z', '#f4fbff', { w: 3, sh: '#a8b8dc', dx: -3, inside: `<path d="M74 74C64 78 57 90 53 116Q62 122 70 118Q80 124 90 119Q100 123 109 116C106 92 100 78 91 74Q82 80 74 74Z" fill="${stripe}"/>` + ln('M69 86Q63 100 63 118M97 88Q100 102 99 118M82 84Q80 100 81 119', 1, '#6a7ab0') + p('M96 80Q112 100 108 120L100 124Q102 100 92 78Z', '#5a5aa0', 0, INK, { opacity: 0.25 }) }) + p('M73 73Q82 80 92 73L93 77.4Q82 84.6 72 77.4Z', C.pink, 1.5);
  const him = { skin: C.skin[2], hair: 'bald', lw: 1.7, look: [0, 0] };
  const face = (o) => at(82.4, 60, 1.34, 4, head(a, { ...him, ...o }));
  const foamD = 'M67 59a4.4 4.4 0 0 0 -2.6 6a4.8 4.8 0 0 0 -.6 7a5 5 0 0 0 3.6 6.6a5.4 5.4 0 0 0 7.4 4.6a5.6 5.6 0 0 0 9 .4a5.2 5.2 0 0 0 7.8 -4a4.8 4.8 0 0 0 4.4 -6.4a4.6 4.6 0 0 0 .4 -7.2a4.2 4.2 0 0 0 -3.6 -5.6Q93 66 88.6 67.4Q83 64 76 67.4Q71 66 67 59Z';
  const foam = a.solid(foamD, '#ffffff', { w: 2.2, sh: '#a9c8ee', dx: -2, dy: -2.4, inside: ln('M69 66a3 3 0 0 1 4.6 2.6M66.6 74a3 3 0 0 1 5 1M75 80a3.4 3.4 0 0 1 5.4 -1.4M86 81a3 3 0 0 1 4.6 -2.6M92 73a3 3 0 0 1 4 -2.4M80 73.4a3 3 0 0 1 5 0', 1.2, '#8fb4e0') });
  // --- the barber, telling the whole street a story
  const barber = (o, arms) => person(a, { x: 45, y: 146, s: 1.02, line: 2.8, cloth: '#fff3da', legs: '#e9d9b8', apron: '#2f9fd0', hair: 'quiff', stache: 'thin', skin: C.skin[0], shoe: '#5a2a3a', arms, cls: egg ? 'hgb' : undefined, ...o });
  const brush = (x, y, rot) => at(x, y, 1, rot, p('M-2 9Q-3.4 3 -1.8 0H1.8Q3.4 3 2 9Z', C.red, 1.4) + p('M-2.6 0Q-5 -7 0 -10.6Q5 -7 2.6 0Z', '#fff', 1.4) + ln('M-1 -2v-5M1.4 -2v-4', 0.7, '#8fb4e0'));
  const cup = at(43, 98, 1, -6, p('M-5.6 -5H5.6L4.6 5H-4.6Z', K.white, 1.6) + ln('M-5 -1H5', 1.6, K.cobalt) + p('M-6.4 -5a3 3 0 0 1 3.6 -4a3.6 3.6 0 0 1 6 -.4a3 3 0 0 1 3.4 4.4Z', '#fff', 1.4));
  const said = barber({ turn: -0.55, look: [-1.2, -0.8], mouth: 'grin', eyes: 'open', brow: 2, tilt: -6 }, { l: [-6, -46, 'fist'], r: [17, -66, 'fist'] });
  // --- the next customer has been to this barber before
  const next = at(17, 160, 1.02, 0, goat(a)(0, 0)) + dots([[25, 134.6], [30, 132.6], [35, 133.4], [28.6, 129.6], [33, 129.4]], 6, INK) + [[25, 134.6, C.pink], [30, 132.6, C.gold], [35, 133.4, C.pink], [28.6, 129.6, C.green], [33, 129.4, C.gold]].map(([x, y, col]) => dots([[x, y]], 4.4, col) + ln(`M${x - 1.6} ${y}h3.2`, 0.7, '#fff')).join('');
  // mirror and bottles
  const kit = p('M4 104H30V108H4Z', '#c98a45', 1.6) + p('M7 104V95q0 -2 1.4 -2v-4h3v4q1.4 0 1.4 2v9Z', K.turq, 1.3) + p('M15 104V97h6v7Z', C.pink, 1.3) + p('M16.4 97v-3h3.2v3Z', '#fff', 1) + p('M23 104V92h5v12Z', C.gold, 1.3) + ln('M8.4 99h3M16 100.6h4M24 97h3', 1.1, '#fff') + p('M12 66H28V86H12Z', C.gold, 1.7) + p('M14.4 68.4H25.6V83.6H14.4Z', '#c9f0f5', 1) + ln('M16 80L24 71M20 82L25 76', 1.4, '#fff') + dots([[13.2, 67.2], [26.8, 67.2], [13.2, 84.8], [26.8, 84.8]], 1.6, C.red) + ln('M20 66V60', 0.8);

  const shadow = e(82, 148, 34, 5, '#a85f3a', 0, INK, { opacity: 0.5 }) + e(184, 148, 46, 6, '#a85f3a', 0, INK, { opacity: 0.5 }) + e(46, 148, 20, 4, '#a85f3a', 0, INK, { opacity: 0.5 });
  const birds = dv(208, 20, 0.8) + dv(96, 20.4, 0.8) + dv(196, 20.4, [-0.75, 0.75]) + dv(128, 160, 0.95) + dv(144, 166, [-0.95, 0.95]);
  const before = sky + gate + kit + floor, horse = horseBody + cart + driver;
  /** Everybody in front stands a little lower than the gate, so its arch can be seen over their heads. */
  const near = (inner) => at(15, 18.6, 0.88, 0, inner);
  if (!egg) {
    a.save(before + near(shadow + horse + neck + mane + horseHead + collar + chair + shins + cape + face({ eyes: 'shut', mouth: 'smile' }) + foam + said + brush(64, 73, 58) + cup) + next + birds);
    return;
  }
  // The joke: thick white foam looks like malai to a hungry horse.
  const tongue = p('M106 84C101 85 95 80 90 72C87 66 92 63 96 68C101 76 106 80 112 82Z', '#f2707a', 2) + ln('M95 70q4 7 10 12', 1.1, '#b8384a');
  const wet = m('hgw', drop(68, 46, 0.8, -40) + drop(64, 58, 0.7, -70) + drop(98, 44, 0.8, 40));
  const horseFoam = m('hgy', a.solid('M101 80a5 5 0 0 0 -3 7a5.4 5.4 0 0 0 2 8a6 6 0 0 0 5 7a6 6 0 0 0 9 3a6.4 6.4 0 0 0 9 -4a6 6 0 0 0 5 -8a5 5 0 0 0 -1 -9a4 4 0 0 0 -5 -2Q113 88 101 80Z', '#fff', { w: 2, sh: '#a9c8ee', dx: -1.6, dy: -2, inside: ln('M105 90a3 3 0 0 1 4.6 1.4M112 95a3 3 0 0 1 4.6 -1.8M118 89a2.6 2.6 0 0 1 3.6 -.6', 1.1, '#8fb4e0') }) + p('M103 72a3 3 0 0 1 4 -3.4a3 3 0 0 1 4 3.4q-4 2.4 -8 0Z', '#fff', 1.2));
  const winkEye = e(134.6, 57.6, 6.6, 6.8, LIT, 1.8) + ln('M128 58Q134 65 141 57.6', 3) + ln('M129.6 61.6l-1.8 2.4M134.4 63v3M139 61.6l1.6 2.4', 1.5) + ln('M129 48.6Q134 45.6 141 48.6', 2.4, DEEP);
  const css = act(2600, {
    hgbl: { o: [-12.5, -57], k: [[0, { r: 0 }]] },
    hgn: { o: [172, 96], k: [[0, { r: 0, x: 0 }], [260, { r: 0 }], [420, { r: 2.4 }], [540, { r: 1 }], [640, { r: 2.6 }], [800, { r: 1 }], [960, { r: -5, x: -9 }], [1080, { r: 3, x: -9 }], [1200, { r: -6, x: -10 }], [1330, { r: 4, x: -10 }], [1450, { r: -6, x: -10 }], [1600, { r: 5, x: -9 }], [1820, { r: 3, x: 3 }], [2000, { r: 1, x: 2 }]] },
    hgt: { k: [[0, { o: 0 }], [900, { o: 0 }], [910, { o: 1 }], [1640, { o: 1 }], [1650, { o: 0 }]] },
    hgf: { o: [82, 70], k: [[0, { r: 0, y: 0, o: 1 }], [960, { r: 0 }], [1080, { r: -5, y: -4 }], [1200, { r: 1, y: 0 }], [1330, { r: -5, y: -5 }], [1450, { r: 1, y: 0 }], [1600, { r: -6, y: -5 }], [1610, { o: 0 }]] },
    hgk: { o: [82, 70], k: [[0, { o: 0, r: -6, y: -5 }], [1600, { o: 0 }], [1610, { o: 1 }], [1800, { r: 3, y: 1 }], [1950, { r: 0, y: 0 }]] },
    hgfo: { o: [82, 74], k: [[0, { s: 1, o: 1 }], [1060, { s: 1 }], [1100, { sx: 0.86, sy: 0.9 }], [1320, { sx: 0.84, sy: 0.88 }], [1360, { sx: 0.6, sy: 0.66 }], [1580, { sx: 0.58, sy: 0.6 }], [1600, { o: 0 }]] },
    hgy: { o: [112, 88], k: [[0, { o: 0, s: 0.3 }], [1080, { o: 0 }], [1100, { o: 1, s: 0.5 }], [1330, { s: 0.55 }], [1380, { s: 0.85 }], [1600, { s: 0.85 }], [1660, { s: 1.12 }], [1760, { s: 1 }]] },
    hgw: pop(1640, [82, 56]),
    hgg: hide(1840), hgh: show(1840), hge: hide(2180), hgz: show(2180),
    hgj: { k: [[0, { y: 0 }], [1840, { y: 0 }], [1960, { y: -9, e: FALL }], [2080, { y: 0 }], [2180, { y: -4, e: FALL }], [2270, { y: 0 }]] },
    hgr: { o: [58, 78], k: [[0, { r: 0 }], [160, { r: 10, y: 2 }], [320, { r: -4, y: -2 }], [480, { r: 10, y: 2 }], [640, { r: -4, y: -2 }], [800, { r: 4, y: 0 }], [1850, { r: 4, y: 0, x: 0, e: JUMP }], [2040, { r: 200, y: -34, x: 8, e: FALL }], [2360, { r: 470, y: 78, x: 12 }], [2440, { y: 72, r: 480 }], [2520, { y: 78 }]] },
    hgs: pop(1960, [40, 24], 8),
    hgp: { k: [[0, { x: 0, y: 0 }], [1850, { x: 0, y: 0 }], [2300, { x: 16, y: -12 }]] },
  });
  const shocked = barber({ turn: 0.6, look: [1.3, 0.3], mouth: 'shout', eyes: 'wide', brow: 0, tilt: 4 }, { l: [-29, -80, 'open'], r: [14, -97, 'open'] }).replaceAll('hgb', 'hgx');
  const spark = ln('M41 20l-4 -7M50 17l0 -8M59 20l4 -7M34 28l-7 -4M66 28l7 -4', 4.4) + ln('M41 20l-4 -7M50 17l0 -8M59 20l4 -7M34 28l-7 -4M66 28l7 -4', 2, C.gold);
  a.save(
    before + near(shadow + horse + chair + shins + cape + m('hgf', face({ eyes: 'shut', mouth: 'smile' })) + m('hgk', face({ eyes: 'happy', mouth: 'grin' }) + ln('M97 47l4 -3M99 53h5M68 47l-4 -3', 1.6, '#fff') + ln('M91 74q4 -2 5 -7M88 77q7 -2 9 -8', 1.3, '#8fe4f2')) + m('hgfo', foam) +
      m('hgn', neck + mane + m('hgt', tongue) + horseFoam + headTop + nose + bridle + m('hge', eyeOpen) + m('hgz', winkEye) + plume) + collar + wet +
      m('hgg', said + cup) + m('hgr', brush(64, 73, 58)) + m('hgh', m('hgj', shocked)) + m('hgs', at(2, 15, 0.8, 0, spark))) + next + m('hgp', birds),
    css,
  );
});

// ===== Bohar Gate: dusk under the banyan, and a story that gets out of hand =====
place('bohar-gate', 23, (a, egg) => {
  const PLUM = '#4a1f5c', WARM = '#ffb648';
  // --- last light
  let back = r(0, 0, 240, 130, a.fade([[0, '#2b1f78'], [0.38, '#8a3aa0'], [0.66, '#f0607a'], [0.95, '#ffb45a']])) + dots([[204, 8], [222, 16], [190, 14], [234, 6], [178, 6], [213, 26], [229, 34]], 1.2, '#fff4c4') + c(221, 21, 0, '#fff') + p('M226 10a8 8 0 1 0 5 13a7 7 0 0 1 -5 -13Z', '#fff0b8', 0.8, '#c9803a');
  back += bird(196, 24, 0.9, PLUM) + bird(206, 32, 0.7, PLUM) + bird(184, 27, 0.6, PLUM);

  // --- the gate: plaster, two round towers, a wooden balcony, light pouring out of the arch
  const plaster = '#d9729a', far = '#8f3f86';
  const tower = (x, w, top) => a.solid(`M${x} 126V${top + 8}H${x + w}V126Z`, plaster, { w: 2.4, sh: far, dx: -w * 0.34, dy: 0, inside: ln(`M${x} ${top + 26}h${w}M${x} ${top + 30}h${w}M${x} 92h${w}`, 1, '#ffb0c0') + times(3, (i) => p(arch(x + w / 2 - 3, x + w / 2 + 3, top + 48 + i * 17, top + 42 + i * 17, top + 37 + i * 17), i === 1 ? WARM : '#4a1f5c', 1)) + ln(`M${x + 3} ${top + 60}l3 4l-2 5M${x + w - 5} 100l-2 6l3 4`, 0.7, PLUM) }) + p(`M${x - 3} ${top + 8}Q${x + w / 2} ${top + 13} ${x + w + 3} ${top + 8}V${top + 2}Q${x + w / 2} ${top + 7} ${x - 3} ${top + 2}Z`, '#ff9db4', 1.8) + times(5, (i) => p(`M${n(x - 2 + (i * (w + 4)) / 5)} ${n(top + 3 + Math.sin((i / 4) * Math.PI) * 1.6)}v-6a${n(w / 11)} 3 0 0 1 ${n(w / 5.6)} 0v6.4Z`, i > 2 ? far : plaster, 1.3));
  let gate = p('M104 126V26H206V126Z', plaster, 2.6) + p('M176 26H206V126H176Z', far, 0, INK, { opacity: 0.45 }) + times(8, (i) => p(`M${105 + i * 12.7} 26v-7q5 -5 10 0v7Z`, i > 5 ? far : '#ee88a8', 1.4)) + p('M101 26H209V31H101Z', '#ff9db4', 1.7) + ln(times(17, (i) => `M${106 + i * 6} 31v3`), 1.8, far);
  gate += ln('M108 46l6 0M108 56h9M110 70h6M108 84h5M109 98h7M196 50h7M198 64h5M195 80h8M197 104h6M112 112h5M194 116h8', 1.2, '#ffb0c0') + ln('M200 88l-3 5l3 4l-2 6M110 62l3 5l-2 4', 0.8, PLUM);
  const mouth = arch(117, 193, 126, 74, 43);
  const glow = a.glow([[0, '#fff6c0'], [0.5, '#ffd15a'], [1, '#ff9038']], { cy: 0.66, r: 0.7 });
  let lane = r(114, 40, 82, 90, glow) + p('M117 126V58L132 66V110Z', '#f08a4a', 0.8, '#a84a3a') + p('M193 126V58L178 66V110Z', '#e0703f', 0.8, '#a84a3a') + p('M132 66H146V104H132ZM164 64H178V104H164Z', '#ffbf6a', 0.8, '#b8583a') + p('M121 68l5 2.4v9l-5 -1ZM121 84l5 1v9l-5 .6ZM189 68l-5 2.4v9l5 -1ZM189 84l-5 1v9l5 .6ZM135 72h3v6h-3ZM140.6 72h3v6h-3ZM167 72h3v6h-3ZM172.6 72h3v6h-3Z', '#fff6c8', 0.7, '#a84a3a');
  lane += p('M117 82L134 86L130 92L117 92Z', C.pink, 0.8, '#8a2a4a') + p('M193 82L176 86L180 92L193 92Z', C.green, 0.8, '#1a5a3a') + bunting([118, 62], [192, 62], 8, 13, [C.red, '#fff3da', C.pink, C.gold], 4.4) + [[143, 104, 0.9], [150, 101, 0.75], [161, 102, 0.8], [168, 106, 1]].map(([x, y, z], i) => at(x, y, z, 0, p('M-2.6 0L-2 -9Q0 -11.4 2 -9L2.6 0Z', ['#a83a5a', '#7a3f9a', '#b8502a', '#8a2a5a'][i], 0.7, '#6a2440') + c(0, -12, 2, '#a85a3a', 0.6, '#6a2440'))).join('') + p('M117 126L143 104H168L193 126Z', '#ffcf7a') + ln('M126 118h58M134 111h42M150 104L140 126M158 104L166 126', 0.7, '#e08a3c');
  gate += a.clip(mouth, lane) + ln(mouth, 8) + ln(mouth, 5, '#ff9db4') + ln(mouth, 1.3, C.gold, { 'stroke-dasharray': '.1 3' }) + ln('M121 124V75C121 62 138 52 154 47', 1, '#fff0b0');
  // the great wooden doors stand open, studded with brass
  const leafDoor = (x0, x1) => p(`M${x0} 126V72Q${(x0 + x1) / 2} 56 ${x1} ${x1 > x0 ? 60 : 60}V130Z`, '#7a3a24', 2) + ln(`M${(x0 * 2 + x1) / 3} 68V127M${(x0 + x1 * 2) / 3} 63V128`, 0.9, '#3f1a1c') + dots(list(12, (i) => [x0 + ((i % 2) * 0.5 + 0.25) * (x1 - x0), 74 + Math.floor(i / 2) * 9.4]), 2.6, INK) + dots(list(12, (i) => [x0 + ((i % 2) * 0.5 + 0.25) * (x1 - x0), 74 + Math.floor(i / 2) * 9.4]), 1.6, C.gold);
  gate += leafDoor(192, 206) + tower(203, 26, 24);
  // balcony with a lady shaking out a cloth
  gate += p('M141 34H169V48H141Z', '#5b2a3a', 1.6) + p('M143.6 36.4H151V46H143.6ZM152.6 36.4H158V46H152.6ZM159.6 36.4H166.6V46H159.6Z', WARM, 1) + p('M137 34L141 28H169L173 34Z', C.green, 1.6) + ln('M145 28.6l-3 5M151 28.6l-1.6 5M157 28.6l1 5M163 28.6l3 5', 0.8, '#0c5a36') + p('M138 47H172V52H138Z', '#c9743a', 1.5) + ln(times(10, (i) => `M${140 + i * 3.4} 47.4v4`), 0.8, '#5b2a3a') + p('M146 52l2 4h14l2 -4Z', '#8a4a2a', 1.3);
  gate += bulbs([108, 58], [141, 40], 5, 5, undefined, 3) + bulbs([170, 40], [204, 56], 5, 5, undefined, 3);

  // --- ground, warm where the gate light falls
  let floor = p('M-2 124H242V182H-2Z', a.fade([[0, '#c65a7a'], [0.4, '#a5487f'], [1, '#6a2f7a']]), 2.2) + p('M117 125H193L226 182H84Z', '#ffb45a', 0, INK, { opacity: 0.5 }) + ln('M-2 134H242M-2 147H242M-2 164H242M26 124L16 134M66 124L60 134M104 124L100 134M144 124V134M184 124L188 134M220 124L226 134M42 134L30 147M84 134L78 147M126 134L124 147M168 134L172 147M208 134L218 147M12 147L-2 164M56 147L44 164M104 147L98 164M152 147L156 164M200 147L214 164', 0.8, '#7a2f6a');

  // --- the banyan
  const BARK = '#8a4a6a', LITB = '#d9826a', DB = '#4a2450';
  const trunkD = 'M-6 130C4 122 14 110 16 92C18 70 10 54 -4 40L30 20C44 26 56 26 70 14L96 22C88 36 84 52 86 72C88 94 96 110 112 124C100 130 92 122 84 124C74 134 62 122 52 128C40 136 32 124 22 130C12 136 4 126 -6 130Z';
  let tree = a.solid(trunkD, BARK, { w: 3.4, sh: DB, hi: LITB, dx: 5, dy: 0, inside: ln('M24 126C32 104 34 72 20 42M36 130C42 108 40 66 34 30M50 128C52 100 50 66 52 24M64 126C62 100 64 60 74 22M76 124C70 100 72 60 84 26M92 122C80 104 78 80 80 56', 1.8, DB) + ln('M29 124C37 104 38 72 26 44M44 128C48 104 46 66 42 32M58 126C58 100 56 66 60 26M71 124C67 100 68 62 78 26M86 118C78 104 76 84 77 62', 1.1, LITB) + ln('M10 118q6 -3 8 -9M100 120q-6 -4 -8 -10', 1.2, LITB) });
  const HOLE = [60, 68];
  tree += at(...HOLE, 1, -4, p('M-15 2C-17 -10 -10 -19 1 -19C12 -19 17 -9 15 3C13 14 7 19 -1 19C-9 19 -14 12 -15 2Z', LITB, 2.2) + p('M-11.6 2C-13 -8 -8 -15 1 -15C10 -15 13 -7 11.6 3C10 12 5 15.4 -1 15.4C-7 15.4 -11 10 -11.6 2Z', '#1c0f33', 1.8));
  // roots that came down for a look and stayed
  const root = (x, y0, y1, w, bendy = 2) => limb([[x, y0], [x + bendy, (y0 + y1) / 2], [x - bendy * 0.4, y1]], [w, w * 0.8, w * 1.1], BARK, 1.8, ln(`M${x - w * 0.3} ${y0}Q${x + bendy - w * 0.3} ${(y0 + y1) / 2} ${x - bendy * 0.4 - w * 0.3} ${y1}`, 0.9, LITB));
  const thin = (x, y0, len, k = 2) => `M${x} ${y0}q${k} ${len / 2} 0 ${len}l-1.4 4M${x} ${y0 + len}l1.6 3.4`;
  tree += root(108, 30, 126, 3.2, -3) + root(12, 30, 100, 2.6, 2);
  const HANG = ln(thin(96, 34, 26) + thin(101, 34, 40, -2) + thin(118, 36, 14, 1) + thin(28, 34, 26, -2) + thin(6, 36, 34, 2) + thin(136, 30, 8, 1), 2.4) + ln(thin(96, 34, 26) + thin(101, 34, 40, -2) + thin(118, 36, 14, 1) + thin(28, 34, 26, -2) + thin(6, 36, 34, 2) + thin(136, 30, 8, 1), 1.1, LITB);
  // the crown
  const leaf = a.stamp(p('M0 0C3 -5 9 -5 12 -1L15 0L12 1.4C9 5 3 4 0 0Z', '', 0.9) + ln('M1 0H12', 0.5, '#123f3a'));
  const crownD = tufts([[-12, -8], [-14, 30], [2, 44], [18, 36], [34, 46], [54, 36], [72, 42], [90, 34], [104, 42], [122, 33], [138, 34], [150, 22], [158, 10], [150, -10]], 8, 4);
  let crown = a.solid(crownD, '#1d6a5c', { w: 3.2, sh: '#0f3f4a', hi: '#3f9a6a', dx: 0, dy: -7, inside: p(tufts([[-12, -8], [-10, 18], [16, 24], [40, 20], [60, 26], [84, 18], [110, 22], [134, 12], [140, -10]], 8, 3), '#2f8a5e') });
  crown += ln(comb(a, 40, 16, 60, 22, 60, 5, 70) + comb(a, 110, 10, 42, 18, 34, 5, 70), 1.2, '#4fae62') + ln(comb(a, 40, 28, 60, 14, 40, 5, 70) + comb(a, 110, 16, 36, 14, 24, 5, 70), 1.2, '#1c5a56');
  const fills = ['#2f8a5e', '#4fae62', '#8ecb5a', '#1c5a56', '#e58a4a'];
  for (let i = 0; i < 74; i++) { const x = a.between(-6, 150), top = 46 - Math.max(0, x - 100) * 0.42, y = a.between(-2, top - 4), low = y > top - 15; crown += leaf(x, y, a.between(0.6, 0.95), a.between(20, 160), { fill: low && a.rand() > 0.55 ? fills[4] : fills[Math.floor(a.rand() * 4)] }); }
  // one bough reaches over the gate
  const bough = limb([[132, 4], [168, 13], [196, 11], [220, 16]], [5, 3.8, 3, 1.6], BARK, 2.2, ln('M136 3Q168 10 214 13', 1, LITB)) + [[166, 8, 20, 1], [172, 17, 70, 2], [205, 8, -30, 2], [212, 17, 60, 0], [219, 15, 10, 1], [184, 8, -60, 0], [150, 14, 80, 1], [158, 16, 50, 4]].map(([x, y, t, k]) => leaf(x, y, 0.8, t, { fill: fills[k] })).join('');
  // lamps and a kite that lost
  const lantern = (x, y, s, col) => at(x, y, s, 0, c(0, 13, 17, a.glow([[0, col, 0.7], [1, col, 0]])) + ln('M0 0V6', 1.2) + p('M-3.4 6H3.4L5.6 9H-5.6Z', C.red, 1.3) + p('M-5 9H5L4 19H-4Z', '#ffe79a', 1.4) + p('M-1.6 16Q-2 12 0 10.6Q2 12 1.6 16Z', '#ff7a2e') + ln('M-1.9 9.4L-1.6 19M1.9 9.4L1.6 19', 0.8) + p('M-5 19H5V21.6H-5Z', C.red, 1.2));
  const lamps = lantern(24, 42, 0.86, WARM) + lantern(99, 38, 0.8, WARM) + at(130, 24, 0.7, 24, patang(0, 0, 1, 0, C.red, C.gold));
  const jugnu = [[36, 100], [16, 72], [196, 112], [228, 92], [88, 104], [172, 34], [112, 58]];
  const fire = ln(jugnu.map(([x, y]) => `M${x} ${y}h0`).join(''), 6, '#eaff6a', { opacity: 0.35 }) + dots(jugnu, 1.8, '#f6ffb0');

  // --- the storyteller's bed, with a patchwork quilt
  const ralli = a.pattern(16, 16, r(0, 0, 16, 16, '#fff3da') + p('M0 0H8V8H0Z', C.red) + p('M8 8H16V16H8Z', '#1f4fc4') + p('M12 1l3 3l-3 3l-3 -3Z', C.gold, 0.4) + p('M4 9l3 3l-3 3l-3 -3Z', C.green, 0.4) + p('M4 1.6L6.4 4L4 6.4L1.6 4Z', '#fff3da') + p('M12 9.6L14.4 12L12 14.4L9.6 12Z', C.gold) + ln('M0 0H16V16H0ZM8 0V16M0 8H16', 0.5), { patternTransform: 'translate(3 2)scale(.8)' });
  const leg = (x, y) => p(`M${x - 3.6} ${y - 24}H${x + 3.6}L${x + 2.4} ${y - 17}L${x + 3.8} ${y - 12}L${x + 1.8} ${y}H${x - 1.8}L${x - 3.8} ${y - 12}L${x - 2.4} ${y - 17}Z`, C.red, 1.8) + ln(`M${x - 2.6} ${y - 17}h5M${x - 3} ${y - 12}h6`, 1.2, C.gold) + ln(`M${x - 1.6} ${y - 22}v4`, 1, '#ffb0a0');
  const bed = leg(112, 135) + leg(190, 135) + p('M100 113H200V120H100Z', '#c9743a', 2.4) + ln('M102 116H198', 1, '#ffc98a') + p('M107 108Q150 104 195 108L198 127Q190 130 184 126Q176 131 168 127Q160 131 152 127Q144 131 136 127Q128 131 120 127Q112 131 104 127Z', ralli, 2.6) + p('M176 107L195 108L198 127Q190 130 184 126Z', PLUM, 0, INK, { opacity: 0.35 }) + ln('M106 110Q150 106 196 110', 1, '#fff');
  const lit = lantern(188, 87, 1.02, '#ffd24a');
  // hiding under the bed
  const pup = at(150, 142, 1, 0, a.solid('M-15 0C-18 -10 -8 -14 2 -13C14 -13 20 -8 19 0Z', '#e8b36c', { w: 2, sh: '#a8653a' }) + p('M-18 0C-22 -9 -16 -15 -9 -14C-2 -14 1 -8 -2 0Z', '#f2c98a', 1.9) + p('M-18 -8C-23 -9 -23 -2 -20 0C-17 -1 -17 -5 -16 -8ZM-3 -10C2 -11 4 -4 1 -1C-2 -2 -3 -6 -5 -9Z', '#a8653a', 1.6) + p('M-16 1Q-17 -7 -13 -8Q-10 -7 -11 1ZM-8 1Q-9 -7 -5 -8Q-2 -7 -3 1Z', '#fbe3b8', 1.5) + ln('M-14.6 -4v3M-12.6 -4v3M-6.6 -4v3M-4.6 -4v3', 0.8) + dots([[-9.4, -1.6]], 2.6, INK));
  // --- people
  const elder = { skin: C.skin[0], beard: 'full', beardColor: '#f6f1ea', hairColor: '#f6f1ea', stache: 'thick', stacheColor: '#fff', nose: 1.2 };
  const oldMan = person(a, { x: 151, y: 110, s: 0.94, line: 2.9, feet: 'sit', cloth: '#fff3da', legs: '#ffe3b0', vest: '#c62f5a', hat: 'pagri', hatColor: '#f7a81b', turn: 0.1, look: [-0.4, 0.4], eyes: 'wide', mouth: 'shout', brow: 1.4, belly: 0.4, arms: { l: [-33, -78, 'open'], r: [33, -76, 'open'] }, cls: egg ? 'bgo' : undefined, ...elder });
  const kid = (x, y, s, o) => person(a, { x, y, s, line: 2.2, kid: 1, feet: 'sit', ...o });
  const crew = (glad) => {
    const mood = (scared) => (glad ? { eyes: 'happy', mouth: 'grin', blush: true } : scared);
    return kid(72, 145, 0.66, { cloth: C.green, legs: '#fff3da', turn: 0.6, look: [1.2, -0.7], hair: 'curly', skin: C.skin[1], arms: { l: [-7, -40, 'fist'], r: glad ? [25, -72, 'point'] : [6, -38, 'fist'] }, ...mood({ eyes: 'wide', mouth: 'ooh' }) }) +
      kid(98, 154, 0.66, { cloth: '#ff7ab0', legs: '#7a3fc0', lady: 1, hair: 'bunches', ribbon: C.gold, turn: 0.45, look: [1.1, -0.9], skin: C.skin[2], arms: glad ? { l: [-14, -40, 'fist'], r: [6, -38, 'open'] } : { l: [-15, -70, 'open'], r: [15, -70, 'open'] }, ...mood({ eyes: 'wide', mouth: 'shout' }) }) +
      kid(212, 148, 0.7, { cloth: '#2fb0e0', legs: '#fff3da', hat: 'topi', hatColor: C.red, turn: -0.6, look: [-1.2, -0.7], skin: C.skin[0], arms: { l: glad ? [-27, -66, 'point'] : [-9, -46, 'fist'], r: [10, -42, 'fist'] }, ...mood({ eyes: 'wide', mouth: 'sad' }) });
  };
  // tea nobody remembers to drink, a slipper each
  const bits = at(128, 152, 0.8, 0, p('M-6 -8H6L4.6 0H-4.6Z', K.white, 1.6) + p('M-5.6 -6H5.6L5.2 -3.6H-5.2Z', K.cobalt) + e(0, -8, 6, 1.8, '#b8643a', 1.3) + ln('M6 -6q4 0 3 3q-1 1.6 -3.4 1', 1.3)) + at(176, 156, 0.8, 0, p('M-10 0Q-12 -4 -7 -4.6Q2 -4 8 -2.6Q11 0 8 1Z', C.green, 1.5) + p('M-5 -4.4Q-2 -9 3 -3.4', null, 2, C.gold)) + at(191, 159, 0.8, 14, p('M-10 0Q-12 -4 -7 -4.6Q2 -4 8 -2.6Q11 0 8 1Z', C.green, 1.5) + p('M-5 -4.4Q-2 -9 3 -3.4', null, 2, C.gold));

  /** The one in the hollow. 44 tall, feet on 0,0. */
  const owl = (open) => {
    const wing = (k) => p(open ? `M${k * 10} -25C${k * 20} -34 ${k * 28} -46 ${k * 32} -52L${k * 33} -42L${k * 37} -43L${k * 34} -34L${k * 37} -33L${k * 32} -25L${k * 33} -22C${k * 25} -14 ${k * 16} -10 ${k * 10} -11Z` : `M${k * 10} -26C${k * 17} -22 ${k * 17} -8 ${k * 10} -3L${k * 7} -8Z`, '#8a5230', 2.2) + (open ? ln(`M${k * 15} -24Q${k * 24} -30 ${k * 30} -44M${k * 17} -19Q${k * 27} -24 ${k * 33} -34M${k * 17} -15Q${k * 25} -17 ${k * 31} -25`, 1, '#e8b36c') : '');
    return wing(-1) + wing(1) + ln('M-5 -2V0M-7 0h5M5 -2V0M2 0h5', 2, C.gold) + a.solid('M-13 -10C-14 -20 -13 -26 -13 -32L-14 -44L-5 -39Q0 -40 5 -39L14 -44L13 -32C13 -26 14 -20 13 -10C11 0 -11 0 -13 -10Z', '#b5733f', { w: 2.4, sh: '#6b3530', hi: '#e8b36c', dx: -2, inside: p('M-8 -22C-10 -8 -4 0 0 0C4 0 10 -8 8 -22Z', '#fbe3b8') + ln('M-5 -17q1.6 2.4 3.2 0M.6 -17q1.6 2.4 3.2 0M-6 -12q1.6 2.4 3.2 0M-1.4 -12q1.6 2.4 3.2 0M3 -12q1.6 2.4 3.2 0M-4 -7q1.6 2.4 3.2 0M1 -7q1.6 2.4 3.2 0', 1, '#8a5230') }) + [-6, 6].map((x) => c(x, -30, 6.6, '#fff0c0', 1.6) + c(x, -30, 4.6, '#ffc21c', 1) + c(x, -30, 2.4, INK) + c(x - 1.2, -31.2, 1, '#fff')).join('') + p('M-2 -27L2 -27L0 -21.6Z', '#ff8a1f', 1.2);
  };
  const eyes = [-5.6, 5.6].map((x) => c(HOLE[0] + x, HOLE[1] - 1, 4.4, '#ffd22e', 1.2) + c(HOLE[0] + x, HOLE[1] - 1, 1.8, INK) + c(HOLE[0] + x - 1, HOLE[1] - 2, 0.8, '#fff')).join('');
  if (!egg) {
    a.save(back + gate + floor + tree + HANG + bough + crown + lamps + pup + bed + lit + oldMan + fire + crew(false) + bits + [-3, 3].map((x) => c(HOLE[0] + x, HOLE[1] + 4, 1.5, '#ffd22e') + c(HOLE[0] + x, HOLE[1] + 4, 0.6, INK)).join(''));
    return;
  }
  // The joke: the monster in the tree turns out to be an owl, but the storyteller does not wait to find out.
  const ROPE = [188, 13];
  const hanging = person(a, { x: ROPE[0], y: 95, s: 0.95, line: 2.8, cloth: '#fff3da', legs: '#ffe3b0', vest: '#c62f5a', hair: 'bald', turn: -0.35, look: [-1, 1.2], eyes: 'wide', mouth: 'ooh', feet: [[-9, -8], [10, -12]], knees: [1, -1], arms: { l: [-19, -85, 'fist'], r: [19, -85, 'fist'] }, ...elder });
  const pagri = at(0, 0, 1, 0, p('M9 -8C17 -4 20 6 17 15L12.6 13C14 6 12 0 8 -3Z', '#c07a1a', 1.4) + p('M-14.4 -5C-18.6 -12 -13 -22 -1 -24C12 -25 19 -15 14.6 -5C9 -10.4 -8 -10.6 -14.4 -5Z', C.gold, 2) + ln('M-15 -8Q0 -19 16 -10M-14 -12Q-2 -22 13 -16M-15 -5Q4 -14 12 -22M-9 -20Q2 -14 15 -14', 1, '#a85a10'));
  const css = act(2600, {
    bgol: { o: [-12.5, -35], k: [[0, { r: 0 }], [150, { r: -14 }], [300, { r: 10 }], [450, { r: -14 }], [600, { r: 10 }], [800, { r: 0 }]] },
    bgor: { o: [12.5, -35], k: [[0, { r: 0 }], [150, { r: 14 }], [300, { r: -10 }], [450, { r: 14 }], [600, { r: -10 }], [800, { r: 0 }]] },
    bgm: { o: [150, 108], k: [[0, { x: 0, y: 0, sx: 1, sy: 1, o: 1 }], [1200, { sx: 1, sy: 1 }], [1300, { sx: 1.12, sy: 0.8, e: JUMP }], [1420, { sx: 0.8, sy: 1.25, y: -26, x: 10 }], [1430, { o: 0 }]] },
    bge: { o: HOLE, k: [[0, { o: 0, sy: 0 }], [500, { o: 0 }], [510, { o: 1, sy: 0.05 }], [600, { sy: 1 }], [820, { sy: 1 }], [860, { sy: 0.05 }], [900, { sy: 1 }], [1180, { sx: 1, sy: 1 }], [1240, { sx: 1.25, sy: 1.25 }], [1250, { o: 0 }]] },
    bgu: { k: [[0, { o: 0, x: 60, y: 92, sx: 0.4, sy: 0.4 }], [1240, { o: 0 }], [1250, { o: 1, e: JUMP }], [1420, { x: 74, y: 88, sx: 1.05, sy: 1.05 }], [1700, { x: 112, y: 66, e: FALL }], [1960, { x: 150, y: 109, sx: 1.12, sy: 0.9 }], [2060, { sx: 0.98, sy: 1.06 }], [2150, { sx: 1.04, sy: 1.04 }]] },
    bgup: hide(1980), bgdn: hide(1250),
    bgh: { o: ROPE, k: [[0, { o: 0, x: -20, y: 40, r: -20 }], [1420, { o: 0 }], [1430, { o: 1, e: JUMP }], [1600, { x: 0, y: -4, r: 8 }], [1760, { y: 6, r: -8 }], [1940, { y: 0, r: 6 }], [2120, { r: -5 }], [2320, { r: 3 }], [2500, { r: 0 }]] },
    bgt: { k: [[0, { o: 0, x: 150, y: 48, r: 0 }], [1420, { o: 0 }], [1430, { o: 1, e: JUMP }], [1680, { x: 160, y: 14, r: 200, e: FALL }], [2100, { x: 150, y: 76, r: 372 }], [2180, { y: 80, r: 356 }], [2260, { y: 78, r: 362 }]] },
    bgs: { k: [[0, { o: 1, x: 0, y: 0 }], [620, { y: 0 }], [700, { y: -4 }], [780, { y: 0 }], [1240, { y: 0 }], [1320, { y: -8 }], [1420, { y: 0 }], [2090, { o: 1 }], [2100, { o: 0 }]] },
    bgl: { k: [[0, { o: 0, y: 0 }], [2090, { o: 0 }], [2100, { o: 1, y: -4 }], [2200, { y: 0 }], [2300, { y: -4 }], [2400, { y: 0 }], [2500, { y: -3 }], [2600, { y: 0 }]] },
    bgq: pop(1270, [84, 50], 10),
    bgqq: hide(1540),
    bgw: { o: [150, 109], k: [[0, { r: 0 }], [2280, { r: 0 }], [2360, { r: 6 }], [2440, { r: -6 }], [2520, { r: 5 }], [2600, { r: 0 }]] },
  });
  const shout = m('bgqq', m('bgq', burst(64, 66, 34, 24, 11, '#ffe27a', 2.6, 0.2)));
  a.save(
    back + gate + floor + tree + m('bge', eyes) + shout + HANG + bough + m('bgh', hanging) + crown + lamps + pup + bed + lit + m('bgm', oldMan) + m('bgw', m('bgu', owl(true)) + m('bgt', pagri)) + fire + m('bgs', crew(false)) + m('bgl', crew(true)) + bits,
    css,
  );
});

// ===== Ghalla Mandi: noon among the sacks, and a trader who sleeps in his own scale =====
place('ghalla-mandi', 37, (a, egg) => {
  const FAINT = '#a06a3a', WHEAT = '#f3b53a';
  // --- the store rooms: a sea-blue wall with deep arches, in the white light of noon
  let back = r(0, 0, 240, 130, a.fade([[0, '#fff3c4'], [1, '#ffe08a']])) + p('M-2 26H242V126H-2Z', a.fade([[0, '#39b9c4'], [1, '#1f8fa8']]), 1.8, '#1b5a6a');
  back += p('M-2 20H242V28H-2Z', '#f7e6bd', 1.6, '#1b5a6a') + ln(times(31, (i) => `M${2 + i * 8} 28v3`), 2.2, '#187688') + p(times(16, (i) => `M${-1 + i * 16} 20v-7h9v7Z`), '#f7e6bd', 1.3, '#1b5a6a');
  const flake = [[30, 40], [96, 36], [150, 44], [206, 38], [120, 60], [66, 34]].map(([x, y]) => p(`M${x} ${y}l6 -2l5 3l-1 5l-6 2l-5 -3Z`, '#e8b98a', 0.7, '#1b5a6a') + ln(`M${x} ${y + 2.4}h8M${x + 3} ${y}v5`, 0.5, '#b5744a')).join('');
  const store = (x, w, col) => p(arch(x, x + w, 126, 66, 40), '#2a2250', 1.8) + p(arch(x + 3, x + w - 3, 126, 67, 44), '#1c1740') + p(`M${x} 126V66Q${x} 56 ${x + w * 0.2} 51V124Z`, col, 1.3) + p(`M${x + w} 126V66Q${x + w} 56 ${x + w * 0.8} 51V124Z`, dark(col, 0.2), 1.3) + ln(`M${x + 2.4} 74h${n(w * 0.15)}M${x + 2.4} 92h${n(w * 0.15)}M${x + w - 2.4} 74h${n(-w * 0.15)}M${x + w - 2.4} 92h${n(-w * 0.15)}`, 1, light(col, 0.4)) + ln(arch(x - 3, x + w + 3, 126, 65, 36), 2.4, '#f7e6bd');
  // a tiled frieze, faded painted flowerpots, and things on nails
  back += p('M-2 31H242V39H-2Z', tiles(a, 'flower', 8, { y: 31 }), 1.2, '#1b5a6a') + p('M-2 31H242V33H-2Z', '#0f3f6a', 0, INK, { opacity: 0.35 });
  const mural = (x, one, two) => at(x, 92, 1, 0, p('M-7 0H7L5 -10H-5Z', '#f7e6bd', 1, '#1b5a6a') + ln('M-6 -3h12M-5.4 -7h10.8', 1, one) + ln('M0 -10V-32M0 -14q-8 0 -9 -8M0 -14q8 0 9 -8M0 -22q-6 -1 -7 -6M0 -22q6 -1 7 -6', 1.3, '#0d5f5a') + [[0, -35, 4.6], [-9, -25, 3.6], [9, -25, 3.6], [-7, -31, 2.8], [7, -31, 2.8]].map(([u, v, q], i) => p(times(5, (k) => { const t = (k * TAU) / 5 - 1.57; return `M${u} ${v}Q${n(u + Math.cos(t - 0.6) * q * 1.3)} ${n(v + Math.sin(t - 0.6) * q * 1.3)} ${n(u + Math.cos(t) * q * 1.1)} ${n(v + Math.sin(t) * q * 1.1)}Q${n(u + Math.cos(t + 0.6) * q * 1.3)} ${n(v + Math.sin(t + 0.6) * q * 1.3)} ${u} ${v}Z`; }), i % 2 ? two : one, 0.6, '#1b5a6a') + c(u, v, q * 0.34, C.gold)).join(''));
  back += mural(75, '#ffb0b8', '#ffd98a') + mural(165, '#ffd98a', '#ffb0b8');
  back += flake + store(8, 44, C.green) + store(98, 44, C.red) + store(188, 44, C.green);
  // a shaft of light with dust in it
  back += p('M60 0H116L70 130H-10Z', '#fff6c8', 0, INK, { opacity: 0.25 }) + p('M150 0H176L146 130H92Z', '#fff6c8', 0, INK, { opacity: 0.2 });

  // --- mountains of sacks
  const cols = ['#e2b06a', '#d49b58', '#eabf80', '#c98c50'], marks = [C.red, C.blue, '#1f8a4c', '#b8347a'];
  const lie = cols.map((col, i) => a.stamp(a.solid('M-15 -1C-19 -3 -20 -7 -17 -10C-19 -13 -16 -15 -13 -13C-6 -16 6 -16 13 -13C16 -15 19 -13 17 -10C20 -7 19 -3 15 -1C6 1.4 -6 1.4 -15 -1Z', col, { w: 1.5, sh: mix(col, '#7a3a3a', 0.4), hi: light(col, 0.5), dx: -1, dy: -3, inside: ln('M-15 -11Q-13 -7 -15 -2M15 -11Q13 -7 15 -2M-9 -14Q-7 -7 -9 0M9 -14Q11 -7 9 0', 0.5, mix(col, '#7a3a3a', 0.4)) + p('M-3.6 -7L0 -11L3.6 -7L0 -3Z', marks[i]) + c(0, -7, 1.2, '#fff3da') }) + ln('M-13.6 -12.6v11M13.6 -12.6v11', 0.8, '#fff0c8', { 'stroke-dasharray': '1.4 1.2' })));
  const pile = (x0, base, wide, high, s, k = 0) => times(high, (j) => times(wide - j, (i) => lie[(i * 3 + j * 2 + k) % 4](x0 + (i + j * 0.5) * 31 * s + ((i * 7 + j * 5) % 3) - 1, base - j * 13.4 * s, s, ((i * 5 + j * 3) % 5) - 2)));
  let hills = pile(56, 126, 5, 6, 0.86) + pile(-8, 128, 3, 3, 0.9, 1) + pile(196, 128, 3, 4, 0.9, 2);
  hills += at(121, 58.4, 0.6, 0, cat(a, '#fff6ea', '#8a6a6a')(0, 0));

  // --- floor with spilt grain, chaff and a heap for every taste
  const speck = a.pattern(9, 7, r(0, 0, 9, 7, WHEAT) + dots([[1, 1], [5, 2], [3, 4.4], [7.6, 5], [0.6, 6]], 1.3, '#ffdf86') + dots([[3, 1.4], [7, 1], [1.4, 3.4], [5.4, 4], [8.6, 3], [3.6, 6.4]], 1.1, '#c97a1c'));
  const hot = a.pattern(9, 7, r(0, 0, 9, 7, '#c92a20') + ln('M1 2q2 -1.4 3 .4M5 1q2 .6 3 -.4M2 5q2 1 3.4 0M6 4.4q1.4 1.4 2.6 .4', 1.5, '#ff6a48') + dots([[4.2, 2.6], [1.6, 4.6]], 0.9, '#3f8a3a'));
  let floor = p('M-2 124H242V182H-2Z', a.fade([[0, '#f6d191'], [1, '#e0a45c']]), 2) + ln('M-2 138H242M-2 156H242M30 124L16 138M80 124L74 138M160 124L168 138M212 124L226 138M46 138L34 156M112 138L108 156M196 138L208 156M20 156L4 182M84 156L76 182M156 156L164 182M222 156L240 182', 0.8, '#bb7f43');
  const scatter = (x, y, rx, ry, count) => dots(list(count, () => { const t = a.between(0, TAU), q = Math.sqrt(a.rand()); return [x + Math.cos(t) * rx * q, y + Math.sin(t) * ry * q]; }), 1.5, '#c97a1c');
  floor += scatter(120, 152, 100, 14, 90) + ln(times(18, (i) => `M${8 + ((i * 53) % 226)} ${132 + ((i * 17) % 40)}l${3 - (i % 5)} ${(i % 3) - 1}`), 0.8, '#fff0b8');
  const heap = (x, y, w, h, fill, sh) => { const d = `M${x - w} ${y}C${x - w * 0.6} ${y - h * 0.4} ${x - w * 0.3} ${y - h} ${x} ${y - h}C${x + w * 0.3} ${y - h} ${x + w * 0.6} ${y - h * 0.4} ${x + w} ${y}Q${x} ${y + 5} ${x - w} ${y}Z`; return p(d, fill, 2.2) + p(`M${x + w * 0.1} ${y - h}C${x + w * 0.3} ${y - h} ${x + w * 0.6} ${y - h * 0.4} ${x + w} ${y}Q${x + w * 0.6} ${y + 2.4} ${x + w * 0.3} ${y + 2.4}Q${x + w * 0.4} ${y - h * 0.4} ${x + w * 0.1} ${y - h}Z`, sh, 0, INK, { opacity: 0.35 }) + ln(`M${x - w * 0.62} ${y - h * 0.32}Q${x - w * 0.4} ${y - h * 0.66} ${x - w * 0.2} ${y - h * 0.88}`, 1.4, '#fff6c8'); };
  const basket = (x, y, s, fill) => at(x, y, s, 0, p('M-15 -11Q0 -25 15 -11Z', fill, 1.8) + p('M-16 -11H16L12 0Q0 3 -12 0Z', '#c98a45', 2) + ln('M-14.6 -7H14.6M-13 -3H13M-9 -11L-7 1M-3 -11L-2 2M3 -11L2 2M9 -11L7 1', 0.9, '#7a4422') + ln('M-16 -11H16', 1.4, '#ffd08a'));
  const goods = heap(196, 164, 44, 30, speck, '#8a3a2a') + at(206, 142, 1, 28, p('M-2 -20H2V-6H-2Z', '#8a4a22', 1.3) + p('M-6 -7H6L5 5Q0 8 -5 5Z', '#c9d4dc', 1.6) + p('M-4.6 -3Q0 -6 4.6 -3L4 4H-4Z', WHEAT, 0.6)) + basket(34, 164, 1.1, hot) + basket(66, 171, 0.86, '#e8c86a') + dots([[56, 158.6], [60, 156], [65, 155], [70, 156], [75, 158.6], [62, 159], [68, 159]], 3.4, INK) + dots([[56, 158.6], [60, 156], [65, 155], [70, 156], [75, 158.6], [62, 159], [68, 159]], 2.6, '#ffe9a0');

  // --- the scale, painted like a truck
  const HUB = [120, 24], ARM = 64, PAN = 86;
  const beam = p('M-70 -4C-50 -9 -20 -11 0 -13C20 -11 50 -9 70 -4L70 4C50 5 20 7 0 8C-20 7 -50 5 -70 4Z', C.red, 3.2) + p('M4 -11.6C24 -10 50 -8 69 -3V3C50 4 24 6 4 7Z', '#7a1030', 0, INK, { opacity: 0.4 }) + ln('M-66 0H66', 2.4, C.gold, { 'stroke-dasharray': '.1 6' }) + ln('M-62 -5.6C-40 -9 -20 -10 0 -11.4C20 -10 40 -9 62 -5.6', 0.9, '#ffb09a') + [-46, -24, 24, 46].map((x) => p(times(6, (i) => { const t = (i * TAU) / 6; return `M${x} -1Q${n(x + Math.cos(t - 0.5) * 5)} ${n(-1 + Math.sin(t - 0.5) * 5)} ${n(x + Math.cos(t) * 6)} ${n(-1 + Math.sin(t) * 5.4)}Q${n(x + Math.cos(t + 0.5) * 5)} ${n(-1 + Math.sin(t + 0.5) * 5)} ${x} -1Z`; }), '#fff3da', 0.6) + c(x, -1, 1.8, C.blue)).join('') + [-ARM, ARM].map((x) => c(x, 0, 5, C.gold, 2) + c(x, 0, 1.8, INK)).join('') + c(0, -2, 9, K.turq, 2.4) + c(0, -2, 5.4, '#fff3da', 1.2) + p('M-1.8 -2L0 -24L1.8 -2Z', C.gold, 1.4) + c(0, -2, 2, C.red, 0.8);
  const hook = p('M-12 -2H252V9H-12Z', '#8a4a22', 2.8) + ln('M-2 2.4H242M8 6h40M80 5.6h34M150 6h44', 0.8, '#c98a45') + p('M111 6H129L126 13H114Z', C.gold, 1.6) + ln('M112 12L116 24M128 12L124 24', 3.6) + ln('M112 12L116 24M128 12L124 24', 1.6, '#c9d4dc');
  /** One pan hanging from 0,0. */
  const pan = (load, wide = 37) => ln(`M0 0L${-wide} ${PAN}M0 0L${wide} ${PAN}`, 3.4) + ln(`M0 0L${-wide} ${PAN}M0 0L${wide} ${PAN}`, 1.6, '#e8c07a', { 'stroke-dasharray': '3 1.6' }) + load + p(`M${-wide - 4} ${PAN - 2}H${wide + 4}Q${wide * 0.7} ${PAN + 11} 0 ${PAN + 11}Q${-wide * 0.7} ${PAN + 11} ${-wide - 4} ${PAN - 2}Z`, K.turq, 3) + p(`M4 ${PAN - 1}H${wide + 2}Q${wide * 0.7} ${PAN + 9} 8 ${PAN + 9.4}Z`, K.deep, 0, INK, { opacity: 0.35 }) + ln(`M${-wide + 2} ${PAN + 3}Q0 ${PAN + 10} ${wide - 2} ${PAN + 3}`, 1.5, '#fff', { 'stroke-dasharray': '4 3' }) + ln(`M0 0L-4 ${PAN * 0.4}M0 0L4 ${PAN * 0.4}`, 0.01);
  const bagA = sack(a, '#e8b566', C.red, 2.2), bagB = sack(a, '#d49b58', C.blue, 2.2);
  const nib = (x, y, s, run) => at(x, y, s, 0, ln('M-8 -1Q-15 1 -14 -6', 2.6) + ln('M-8 -1Q-15 1 -14 -6', 1.1, '#f3a8b0') + p('M-9 0C-11 -8 -3 -11 3 -9C8 -9 12 -5 13 -3Q12 0 8 0Z', '#b9b4cc', 1.6) + c(2, -9.6, 3.8, '#b9b4cc', 1.4) + c(2, -9.6, 2, '#f3b8b8') + c(7.6, -5.6, 1, INK) + dots([[12.8, -3]], 2.2, C.pink) + ln(run ? 'M-4 0l-3 2M5 0l3 2' : 'M-4 0v1.6M5 0v1.6', 1.1) + p('M9 -1.4h2.4v2h-2.4Z', '#fff', 0.5));
  const left = (hole) => pan(at(14, PAN - 2, 0.92, 4, bagB(0, 0)) + at(-15, PAN - 1, 0.98, -5, bagA(0, 0)) + at(1, PAN - 33, 0.8, 6, lie[2](0, 0)) + (hole ? '' : at(-31, PAN - 1, 0.62, 0, nib(0, 0, 1))));

  /** The trader, flat on his back on 0,0. */
  const seth = at(0, 0, 1, 0,
    p('M-37 -1C-41 -8 -38 -17 -31 -17C-24 -17 -21 -8 -24 -1Z', C.pink, 2) + ln('M-35 -13q4 4 9 0M-36 -6q5 3 11 0', 1, '#ffd0e4') +
    limb([[13, -9], [27, -17], [33, 4]], [8, 7, 4.6], '#fff3da', 2.4, ln('M22 -18q3 3 7 3M27 -10h7', 0.9, '#a88a8a')) + p('M29 6C28 10 32 15 38 14Q44 12 40 9L37 5Z', C.skin[1], 1.9) + ln('M38 13.6l1 -2M41 12l0 -1.6', 0.8) +
    limb([[8, -8], [22, -13], [25, 6]], [8, 7, 4.6], '#fff3da', 2.4, ln('M17 -14q3 3 7 3', 0.9, '#a88a8a')) + p('M20 8C18 13 22 18 30 18C35 19 40 16 38 14C34 15 30 13 29 8Z', C.red, 1.9) + ln('M22 14q5 2 13 1', 1.1, C.gold) +
    g(a.solid('M-25 -1C-27 -16 -17 -33 -1 -34C14 -35 22 -18 20 -1Q-2 3 -25 -1Z', '#fff3da', { w: 2.8, sh: '#cbb0a6', dx: -3, dy: -2, inside: p('M-26 0C-27 -18 -18 -34 -8 -36C-14 -26 -14 -12 -11 1ZM21 0C22 -18 16 -33 6 -36C12 -26 11 -12 9 1Z', '#1f8a5c', 1.6) + ln('M-19 -6h6M12 -8h6M-18 -18q2 -7 7 -12', 1, '#9fe0b0') + ln('M-1 -34V1', 0.9, '#b89a9a') + dots([[-1, -29], [-1, -22], [-1, -15], [-1, -8]], 2.2, INK) + ln('M1 -26l4 -1M1 -19l5 0M1 -12l5 1M-3 -26l-4 -1M-3 -19l-5 0', 0.8, '#b89a9a') }), egg ? { class: 'gmb' } : undefined) +
    limb([[-19, -18], [-12, -5], [2, -12]], [6, 5.6, 4.4], '#fff3da', 2.2, ln('M-15 -8q3 0 4 3', 0.9, '#a88a8a')) + p('M1 -16Q8 -18 10 -14Q11 -9 4 -8Q0 -8 0 -12Z', C.skin[1], 1.8) + ln('M5 -16.4q3 2 2 5M8 -15.6q2 2 1 4', 0.8) +
    at(-28, -22, 1.12, -22, head(a, { skin: C.skin[1], hat: 'pagri', hatColor: '#ff8a2a', stache: 'handlebar', eyes: 'shut', mouth: 'ooh', turn: 0.35, lw: 1.9 })));
  const snore = (x, y) => c(x, y, 4, '#dff6ff', 1.2, INK, { 'fill-opacity': 0.7 }) + ln(`M${x - 2} ${y - 0.6}q.4 -1.6 2 -2`, 0.9, '#fff');
  const zed = (x, y, s, rot) => at(x, y, s, rot, ln('M-5 -5H5L-5 5H5', 4.6) + ln('M-5 -5H5L-5 5H5', 2.4, '#fff'));

  // --- the porter, and what the mandi rests on
  const porter = (o, bend = 0) => {
    const body = person(a, { x: 0, y: 0, s: 0.63, line: 2.3, cloth: '#e8505a', legs: '#fff3da', hem: -26, skin: C.skin[3], stache: 'thick', turn: -0.35, nose: 1.1, belly: -0.1, shoe: '#4a2a22', ...o });
    return at(0, bend, 1, 0, at(0, -51, 0.94, 0, a.solid('M-27 6C-33 2 -34 -14 -29 -20C-31 -26 -26 -28 -22 -25C-8 -29 8 -29 22 -25C26 -28 31 -26 29 -20C34 -14 33 2 27 6C10 10 -10 10 -27 6Z', '#e8b566', { w: 2.4, sh: '#b5743c', hi: '#ffe0a0', dx: -2, dy: -4, inside: ln('M-25 -20Q-21 -8 -25 5M25 -20Q21 -8 25 5M-14 -26Q-10 -8 -14 7M14 -26Q18 -8 14 7M-31 -8Q0 -4 31 -8', 0.6, '#b5743c') + p(times(6, (i) => { const t = (i * TAU) / 6; return `M0 -17Q${n(Math.cos(t - 0.5) * 6)} ${n(-17 + Math.sin(t - 0.5) * 6)} ${n(Math.cos(t) * 7)} ${n(-17 + Math.sin(t) * 7)}Q${n(Math.cos(t + 0.5) * 6)} ${n(-17 + Math.sin(t + 0.5) * 6)} 0 -17Z`; }), '#1f8a4c', 0.6) }) + ln('M-23.4 -23.6V5M23.4 -23.6V5', 1, '#fff0c8', { 'stroke-dasharray': '1.8 1.6' })) + body);
  };
  const up = { l: [-20, -80, 'fist'], r: [20, -80, 'fist'] };
  const busy = porter({ eyes: 'narrow', mouth: 'flat', brow: -1, look: [-1, 0.6], arms: up }) + drop(-13, -63, 0.55, 20) + drop(14, -60, 0.46, -20);
  // --- birds who think this is all theirs
  const sp = sparrow(a);
  const flock = sp(20, 137, 1.05) + sp(38, 142, [-1.05, 1.05]) + sp(84, 144, 1.05) + sp(150, 146, [-1.05, 1.05]) + sp(212, 134, 0.95);
  const front = sp(104, 163, 1.25) + sp(130, 168, [-1.25, 1.25]) + sp(154, 164, 1.2);
  const END = (k, tilt) => [HUB[0] + Math.cos((tilt * Math.PI) / 180) * ARM * k, HUB[1] + Math.sin((tilt * Math.PI) / 180) * ARM * k];
  // the bookkeeper counts from the top of the heap, a boy counts sparrows
  hills += g(small(a, { x: 36, y: 88, s: 0.36, line: 1.5, feet: 'sit', cloth: '#fff3da', vest: '#6a4ab0', hat: 'topi', hatColor: C.green, glasses: 'clear', turn: 0.4, look: [0.6, 1], mouth: 'flat', arms: { l: [-4, -34, 'fist'], r: [12, -38, 'fist'] } }).replace(/<\/g>$/, `${p('M-13 -14L2 -10L17 -14V-2L2 3L-13 -2Z', '#fff8dc', 2.4)}${ln('M2 -10V3M-9 -9l8 2M-9 -5l8 2M6 -7l8 -2M6 -3l8 -2', 1.6, C.red)}</g>`) +
    small(a, { x: 207, y: 87, s: 0.36, line: 1.5, kid: 1, feet: 'sit', cloth: C.gold, legs: '#fff3da', hair: 'curly', turn: -0.4, look: [-0.8, 0.8], mouth: 'grin', arms: { l: [-24, -58, 'point'], r: [12, -34, 'fist'] } }), { stroke: INK });
  const shade1 = e(56, 134, 40, 5, '#9a5a2a', 0, INK, { opacity: 0.4 }) + e(184, 134, 40, 5, '#9a5a2a', 0, INK, { opacity: 0.4 });
  const base = back + g(hills, { stroke: '#5a3024' }) + floor + shade1;
  if (!egg) {
    const TILT = 3;
    a.save(base + hook + at(...END(-1, TILT), 1, 0, left(false)) + at(...END(1, TILT), 1, 0, pan(at(2, PAN - 1, 1.02, 0, seth))) + at(...HUB, 1, TILT, beam) + snore(163, 100) + zed(150, 54, 0.62, -8) + zed(143, 45, 0.44, 8) + flock + goods + e(112, 158, 20, 4, '#9a5a2a', 0, INK, { opacity: 0.5 }) + at(112, 157, 1, 0, busy) + front);
    return;
  }
  // The joke: a mouse lets the grain out, the scale does the rest, and the porter gets one more sack. It snores.
  const T0 = 3, T2 = 17, T3 = 6;
  const swing = [[0, T0], [820, T0], [1300, T2], [1400, T2 - 3], [1480, T2], [1640, T3 - 12], [1840, -4], [2040, -9], [2240, -6]];
  const way = (k) => swing.map(([ms, t]) => { const [x, y] = END(k, t), [x0, y0] = END(k, 0); return [ms, { x: x - x0, y: y - y0 }]; });
  const stream = p('M-32 86C-34 100 -36 116 -37 130H-25C-26 116 -28 100 -28 86Z', speck, 1.6) + ln('M-31 92l-1.6 34M-29 98l-.6 28', 1, '#ffeeb0');
  const css = act(2600, {
    gmbeam: { o: HUB, k: swing.map(([ms, t]) => [ms, { r: t }]) },
    gml: { k: way(-1) },
    gmr: { k: way(1) },
    gmb: { o: [0, 0], k: [[0, { sx: 1, sy: 1 }], [250, { sx: 1.03, sy: 1.09 }], [500, { sx: 1, sy: 1 }], [750, { sx: 1.03, sy: 1.09 }], [1000, { sx: 1, sy: 1 }], [1300, { sx: 1.12, sy: 0.8 }], [1440, { sx: 0.95, sy: 1.12 }], [1900, { sx: 1, sy: 1 }], [1980, { sx: 1.14, sy: 0.76 }], [2100, { sx: 0.96, sy: 1.1 }], [2220, { sx: 1, sy: 1 }], [2420, { sx: 1.03, sy: 1.1 }], [2600, { sx: 1, sy: 1 }]] },
    gmhole: show(430),
    gmpour: { o: [-30, 86], k: [[0, { sy: 0, o: 0 }], [440, { o: 0 }], [450, { o: 1 }], [640, { sy: 1 }]] },
    gmheap: { o: [26, 141], k: [[0, { s: 0 }], [640, { s: 0 }], [1300, { s: 0.8 }], [2600, { s: 1.3 }]] },
    gmsack: { o: [-15, 86], k: [[0, { sx: 1, sy: 1 }], [500, { sx: 1, sy: 1 }], [2300, { sx: 1.05, sy: 0.6 }]] },
    gmfly: { o: [188, 92], k: [[0, { x: 0, y: 0, r: 0 }], [1440, { x: 0, y: 0, r: 0, e: JUMP }], [1690, { x: -34, y: -52, r: -170, e: FALL }], [1960, { x: -70, y: -26, r: -360 }], [2060, { y: -19 }], [2180, { y: -22 }]] },
    gmp: { o: [112, 157], k: [[0, { x: 9, y: 0, sy: 1 }], [150, { x: 7.5, y: -3 }], [300, { x: 6, y: 0 }], [450, { x: 4.5, y: -3 }], [600, { x: 3, y: 0 }], [750, { x: 1.5, y: -3 }], [900, { x: 0, y: 0 }], [1950, { sy: 1 }], [2030, { sy: 0.86 }], [2150, { sy: 0.97 }], [2250, { sy: 0.93 }]] },
    gmp1: hide(1500), gmp2: show(1500),
    gmz: { o: [-32, -24], k: [[0, { o: 1, s: 1 }], [250, { s: 0.6 }], [500, { s: 1.1 }], [750, { s: 0.6 }], [1000, { s: 1.1 }], [1400, { o: 1 }], [1410, { o: 0 }], [2240, { o: 0, s: 0.4 }], [2250, { o: 1 }], [2450, { s: 1.35 }], [2600, { s: 1.2 }]] },
    gmboom: pop(1300, [184, 134]), gmboomh: hide(1700),
    gmm: { k: [[0, { x: 0, y: 0 }], [120, { x: 1.4 }], [200, { x: 0 }], [280, { x: 1.4 }], [360, { x: 0 }], [440, { x: 1.4 }], [560, { x: -3, y: 0 }]] },
    gmbird: { k: [[0, { x: 0, y: 0 }], [700, { x: 0 }], [900, { x: 10, y: -14 }], [1100, { x: 6, y: 2 }], [2600, { x: 6, y: 2 }]] },
    gmgasp: pop(2060, [120, 30], 6),
  });
  const loadL = at(14, PAN - 2, 0.92, 4, bagB(0, 0)) + m('gmsack', at(-15, PAN - 1, 0.98, -5, bagA(0, 0))) + at(1, PAN - 33, 0.8, 6, lie[2](0, 0));
  const shocked = porter({ eyes: 'wide', mouth: 'shout', brow: 0, look: [0, -1.2], turn: -0.1, arms: up }) + drop(-17, -62, 0.7, 30) + drop(18, -60, 0.7, -30) + drop(-21, -52, 0.5, 50);
  const L0 = END(-1, 0), R0 = END(1, 0);
  a.save(
    base + hook + m('gmheap', heap(26, 142, 30, 18, speck, '#8a3a2a')) + `<g class="gml">${at(...L0, 1, 0, m('gmpour', stream) + pan(loadL + m('gmm', at(-31, PAN - 1, 0.62, 0, nib(0, 0, 1)))))}</g>` + `<g class="gmr">${at(...R0, 1, 0, pan(''))}</g>` + m('gmbeam', at(...HUB, 1, 0, beam)) +
      m('gmboomh', m('gmboom', ln('M150 132l-9 -5M154 139l-10 2M218 132l9 -5M214 139l10 2', 4) + ln('M150 132l-9 -5M154 139l-10 2M218 132l9 -5M214 139l10 2', 1.8, C.gold))) + m('gmbird', flock) + goods + e(112, 158, 20, 4, '#9a5a2a', 0, INK, { opacity: 0.5 }) +
      m('gmp', at(112, 157, 1, 0, m('gmp1', busy) + m('gmp2', shocked))) +
      `<g class="gmr2">${m('gmfly', at(R0[0] + 2, R0[1] + PAN - 1, 1.02, 0, seth + m('gmz', snore(-27, -10) + zed(-36, -26, 0.62, -8) + zed(-43, -36, 0.44, 8))))}</g>` + front,
    css + act(2600, { gmr2: { k: way(1).filter(([ms]) => ms <= 1480).concat([[1960, { x: 0, y: 0 }]]) } }),
  );
});

// ===== Chungi No. 9: everybody goes round, nobody gets out =====
place('chungi-no-9', 41, (a, egg) => {
  const MID = [120, 95], RX = 80, RY = 35;
  const mug = (x, y, s, o) => { a.lite = true; const out = coarse(head(a, { lw: 3.4, blush: false, ...o })); a.lite = false; return at(x, y, s, o.tilt ?? 0, out); };
  const tyre = a.stamp(c(0, 0, 6.4, '#2a2430', 1.4) + c(0, 0, 3.4, '#d9dee6', 0.8) + ln('M-2.4 -2.4L2.4 2.4M2.4 -2.4L-2.4 2.4', 0.8, '#6a7080') + c(0, 0, 1.2, C.red, 0.5));
  const rosette = a.stamp(p(times(6, (i) => { const t = (i * TAU) / 6; return `M0 0Q${n(Math.cos(t - 0.55) * 4)} ${n(Math.sin(t - 0.55) * 4)} ${n(Math.cos(t) * 4.4)} ${n(Math.sin(t) * 4.4)}Q${n(Math.cos(t + 0.55) * 4)} ${n(Math.sin(t + 0.55) * 4)} 0 0Z`; }), '', 0.6) + c(0, 0, 1.4, C.gold, 0.4));
  const flower = (x, y, s, col) => rosette(x, y, s, 0, { fill: col });

  // --- hot dusty afternoon
  let back = r(0, 0, 240, 100, a.fade([[0, '#ff9a4a'], [0.4, '#ffc56a'], [0.7, '#ffe6ac']])) + c(176, 15, 17, '#fff0b0', 0, INK, { opacity: 0.5 }) + c(176, 15, 10, '#fffbe0') + bird(150, 9, 0.8, '#8a4a3a') + bird(160, 14, 0.6, '#8a4a3a') + bird(74, 8, 0.7, '#8a4a3a');
  const PL = '#8a4a5a';
  const shop = (x, w, h, col, awn, k) => p(`M${x} 62V${62 - h}H${x + w}V62Z`, col, 1.2, PL) + p(`M${x + w * 0.72} 62V${62 - h}H${x + w}V62Z`, PL, 0, INK, { opacity: 0.18 }) + p(`M${x - 1} ${62 - h - 2.6}H${x + w + 1}V${62 - h + 0.6}H${x - 1}Z`, light(col, 0.4), 1, PL) + p(times(Math.floor(w / 8), (i) => `M${x + 3 + i * 8} ${62 - h + 5}h4v5.6h-4Z`), k % 2 ? '#5a7fa0' : '#fff0b8', 0.8, PL) + p(`M${x + 2} 62V52H${x + w - 2}V62Z`, '#5a2f4a', 0.8, PL) + p(`M${x} 51H${x + w}L${x + w + 2} 56H${x - 2}Z`, awn, 1, PL) + ln(times(Math.floor(w / 6), (i) => `M${x + 3 + i * 6} 51.4l-.6 4.4`), 1.4, '#fff3da') + dots(list(Math.floor(w / 5), (i) => [x + 4 + i * 5, 60]), 2.6, [C.gold, C.red, K.turq, C.pink][k % 4]);
  back += shop(-6, 34, 26, '#f3a88a', C.green, 0) + shop(28, 26, 33, '#f7d08a', C.red, 1) + shop(54, 32, 24, '#a8d8c8', C.blue, 2) + shop(86, 24, 36, '#f0b0b8', C.gold, 3) + shop(130, 28, 30, '#f7d9a0', C.pink, 1) + shop(158, 30, 21, '#b8cfe8', C.red, 0) + shop(214, 32, 30, '#f3a88a', C.blue, 2);
  // a water tank, a dish, washing, and the old octroi post with its bar and its sleeper
  back += p('M92 24V17H104V24ZM94 17V14H102V17Z', C.blue, 1, PL) + ln('M94 24v-2M102 24v-2', 1, PL) + ln('M34 26V19M30 19a6 5 0 0 0 9 4Z', 1.1, PL) + ln('M60 35Q72 39 84 35', 0.7, PL) + p('M63 36h5v6h-5ZM70 37.4h4v7h-4ZM76 36.6h5v5h-5Z', '#fff', 0.7, PL) + wire([-4, 20], [92, 12], 5, 0.6, PL) + wire([104, 14], [244, 22], 7, 0.6, PL) + wire([104, 16], [244, 27], 8, 0.6, PL);
  back += p('M190 62V40H210V62Z', '#fff3da', 1.4) + p('M187 40H213L208 33H192Z', C.green, 1.4) + p('M193 44H207V54H193Z', '#3a2a4a', 1) + mug(200, 50, 0.3, { eyes: 'shut', mouth: 'ooh', hat: 'topi', hatColor: '#fff', tilt: 24 }) + p('M192 54H208V56.4H192Z', '#c98a45', 0.9) + p('M190 58L156 47L156.6 44.6L191 55Z', '#fff', 1) + p('M184 56.2l-6 -2l.6 -2.4l6 2ZM172 52.2l-6 -2l.6 -2.4l6 2Z', C.red);
  const palm = (x, y, s) => at(x, y, s, 0, ln('M0 0Q3 -18 0 -34', 4.4, PL) + ln('M0 0Q3 -18 0 -34', 2.4, '#b87a4a') + p('M0 -34C6 -42 16 -40 20 -32C13 -35 6 -35 0 -34ZM0 -34C-6 -42 -16 -40 -20 -32C-13 -35 -6 -35 0 -34ZM0 -34C8 -36 15 -30 15 -22C10 -29 5 -32 0 -34ZM0 -34C-8 -36 -15 -30 -15 -22C-10 -29 -5 -32 0 -34ZM0 -34C-2 -42 3 -48 8 -48C5 -43 3 -39 0 -34Z', '#4a9a5a', 1.1, PL));
  back += palm(20, 62, 0.8) + palm(150, 62, 0.62) + palm(224, 64, 0.9);
  // the number everybody knows
  const nine = ln('M54 56V24', 5) + ln('M54 56V24', 2.6, '#d5dde3') + c(54, 22, 14, '#fff', 2.6) + c(54, 22, 11.4, C.blue, 1.2) + ln('M58.4 20A4.4 4.4 0 1 1 58.4 18.4C58.6 24 56 28 51 29', 5, INK) + ln('M58.4 20A4.4 4.4 0 1 1 58.4 18.4C58.6 24 56 28 51 29', 3.2, '#fff');

  // --- the road, the ring and the island
  let road = p('M-2 61H242V182H-2Z', a.fade([[0, '#d9a88a'], [0.3, '#b98a94'], [1, '#8a6a92']]), 1.6, PL) + p('M-2 61H44L-2 84ZM242 61H196L242 84ZM-2 124Q30 150 60 182H-2ZM242 124Q210 150 180 182H242Z', '#f0c07a', 1.4, PL) + e(MID[0], MID[1] + 3, RX + 34, RY + 19, null, 1.4, '#ffe9b8', { 'stroke-dasharray': '7 5' }) + ln('M120 156V182M84 153L70 180M156 153L170 180', 1.8, '#ffe9b8', { 'stroke-dasharray': '6 5' });
  road += ln('M6 66q8 0 12 4M222 68q6 -1 14 2M8 140q8 6 12 14M230 142q-8 6 -10 14M104 164q6 -2 14 0M196 176h14M22 172h14', 1, '#fff0c0') + e(MID[0], MID[1], 41, 17, '#5a3a5a', 0, INK, { opacity: 0.35 }) + e(MID[0], MID[1] - 2, 38, 15, '#fff', 2.4) + e(MID[0], MID[1] - 2, 38, 15, null, 4.4, C.gold) + e(MID[0], MID[1] - 2, 38, 15, null, 4.4, INK, { 'stroke-dasharray': '6 6', 'stroke-linecap': 'butt' }) + e(MID[0], MID[1] - 4, 35, 13, '#6cc05a', 1.8) + ln(comb(a, 120, 90, 30, 9, 34, 3, -90), 0.9, '#2f8a4a') + list(12, (i) => { const t = (i * TAU) / 12 + 0.2; return flower(MID[0] + Math.cos(t) * 29, MID[1] - 4 + Math.sin(t) * 10, 0.7, [C.pink, C.red, '#fff', C.gold][i % 4]); }).join('');
  // arrows, a pothole and dust
  road += p('M174 140Q156 148 138 150L138.4 146L128 152.4L139 157L138.6 153.4Q158 151 176.4 142.6ZM90 151Q72 148 56 140L57.6 136.6L47 137L52.4 146L54 143Q70 151.6 89.4 154.4Z', '#fff3da', 0, INK, { opacity: 0.75 }) + p('M136 163q6 -5 14 -3q9 -1 9 4q-2 5 -11 4q-12 1 -12 -5Z', '#5a3a5a', 1.2, PL) + p('M139 163.6q6 -3 12 -1.6q6 0 6 2q-3 2.6 -9 2q-8 .6 -9 -2.4Z', '#8fd0dc') + ln('M76 134q10 5 22 7M26 118q3 8 10 14M206 126q6 -4 8 -10M100 60q10 -3 22 -2', 0.9, '#6f4a72');
  road += [[88, 116, 1], [218, 118, 0.9], [94, 134, 0.8], [30, 116, 0.8]].map(([x, y, s]) => at(x, y, s, 0, p('M-7 0a3.4 3.4 0 0 1 2 -6a4.6 4.6 0 0 1 8 -1a3.6 3.6 0 0 1 4 7Z', '#ffe9c0', 0, INK, { opacity: 0.6 }))).join('');
  const stand = p('M104 86V94Q120 101 136 94V86Z', '#fff', 2) + p('M108 87.6V96L113.4 98V89ZM119 89.6V99.2L125 99V89.4ZM130.6 88.6V97L136 94V86Z', C.red) + p('M104 86V94Q120 101 136 94V86Z', null, 2) + e(120, 86, 16, 5, '#ffe9b8', 2);

  // --- traffic. Everyone faces left and stands on 0,0
  const luggage = p('M-10 -58h9v7h-9Z', C.blue, 1.1) + p('M0 -60h12v9h-12Z', '#c98a45', 1.1) + ln('M3 -60v9M9 -60v9M-6 -58v7', 0.8, '#fff3da') + p('M14 -57q5 -4 10 0v6h-10Z', C.pink, 1.1);
  const bus = a.def((id) => `<g id="${id}">${p('M-37 -10V-38Q-37 -48 -27 -48H33Q37 -48 37 -43V-8H-36Z', C.red, 2.6) + p('M-37 -22H37V-8H-36L-37 -10Z', C.gold, 1.2) + p('M-34.6 -42Q-34 -46 -28 -46H-25V-26H-35Z', '#bfeaf2', 1.4) + p('M-21 -44H-9V-27H-21ZM-6 -44H6V-27H-6ZM9 -44H21V-27H9ZM24 -44H34V-27H24Z', '#3a2550', 1.2) + mug(-15, -34, 0.38, { mouth: 'shout', hat: 'pagri', hatColor: '#fff', stache: 'thick', brow: 1.6, turn: -0.6 }) + mug(0.6, -33, 0.36, { lady: 1, dupatta: C.green, mouth: 'flat', turn: -0.4 }) + mug(15, -33, 0.36, { mouth: 'grin', hair: 'curly', turn: -0.6 }) + mug(29, -33, 0.36, { eyes: 'shut', mouth: 'ooh', glasses: 0, tilt: 16 }) + ln('M-22 -27H35', 1.6, '#fff3da') + [-24, -10, 4, 18, 31].map((x, i) => flower(x, -15.4, 0.95, [C.blue, C.red, '#1f8a4c', C.pink, C.blue][i])).join('') + ln('M-17 -15h1M-3 -15h1M11 -15h1M24.6 -15h1', 2.4, C.green) + p('M-39 -50H38V-47H-38Z', K.turq, 1.3) + ln('M-30 -50V-54H34V-50M-14 -54v4M2 -54v4M18 -54v4', 1.2) + luggage + p('M-40 -12H-34V-7H-40Z', '#d5dde3', 1.2) + c(-37, -17, 2.6, '#fff3b0', 1.2) + p('M-37 -38l-4 -1v7l4 1Z', '#d5dde3', 1) + ln(times(12, (i) => `M${-34 + i * 6} -8v3`), 0.9, C.gold) + tyre(-22, -6) + tyre(22, -6)}</g>`);
  const roofRider = small(a, { x: -22, y: -52, s: 0.32, line: 1.5, feet: 'sit', cloth: C.green, turn: -0.5, mouth: 'grin', eyes: 'happy', arms: { l: [-25, -74, 'open'], r: [24, -74, 'open'] } });
  const rick = p('M-20 -8C-21 -18 -16 -22 -13 -36Q-12 -40 -7 -40H17Q24 -40 24 -33V-7H-8Z', K.turq, 2.6) + p('M-15 -26L-12 -36H3V-20H-16Z', '#3a2550', 1.4) + p('M7 -36H20V-18H7Z', '#3a2550', 1.4) + mug(-5, -27, 0.44, { hat: 'cap', hatColor: C.pink, stache: 'handlebar', mouth: 'shout', brow: 2, turn: -0.7 }) + mug(13.6, -26, 0.4, { lady: 1, dupatta: C.gold, mouth: 'ooh', eyes: 'wide', turn: -0.4 }) + p('M-20 -16H24V-10H-20Z', C.gold, 1.1) + ln('M-16 -13l3 -2l3 2l3 -2l3 2l3 -2l3 2l3 -2l3 2l3 -2l3 2l3 -2l3 2', 1.1, C.red) + p('M-13 -40Q-10 -44 -4 -44H16Q24 -44 24 -39V-37H-14Z', C.red, 1.6) + ln('M-10 -40.4H22', 1.1, C.gold, { 'stroke-dasharray': '.1 3' }) + c(-20, -15, 2.4, '#fff3b0', 1.1) + p('M-22 -4Q-21 -11 -15 -11Q-10 -10 -9 -5Z', C.pink, 1.4) + tyre(-15, -5.4, 0.86) + tyre(15, -5.6, 0.92) + ln('M24 -30l5 -1M24 -26l4 1', 1.4, C.pink);
  const donkey = p('M-4 -16L32 -20L33 -8L0 -8Z', '#c98a45', 1.8) + ln('M-2 -12L33 -14M8 -17.4v9M20 -18.6v10', 0.9, '#7a4422') + dots([[2, -20], [9, -21], [16, -22], [23, -22], [29, -22], [5, -26], [12, -27], [19, -28], [26, -27], [9, -32], [16, -33], [22, -32]], 8, INK) + dots([[2, -20], [9, -21], [16, -22], [23, -22], [29, -22], [5, -26], [12, -27], [19, -28], [26, -27], [9, -32], [16, -33], [22, -32]], 6.4, K.mango) + dots([[1, -21], [8, -22], [15, -23], [22, -23], [28, -23], [4, -27], [11, -28], [18, -29], [25, -28], [8, -33], [15, -34], [21, -33]], 2, '#fff2b0') + tyre(20, -6.4, 1.05) +
    ln('M-26 -14V-1M-22 -13V0M-10 -13V-1M-6 -14V0', 4) + ln('M-26 -14V-2M-22 -13V-1M-10 -13V-2M-6 -14V-1', 2, '#a8a0b8') + ln('M-2 -13L-24 -15', 2.6) + ln('M-2 -13L-24 -15', 1.2, C.red) + p('M-29 -17C-29 -23 -22 -23 -15 -22C-6 -23 -3 -20 -4 -13C-8 -9 -20 -9 -26 -11Z', '#a8a0b8', 2) + p('M-20 -23H-9V-13H-20Z', C.pink, 1.2) + ln('M-20 -15.6h11M-20 -20.6h11', 1, C.gold) + p('M-27 -18C-30 -24 -30 -30 -28 -33L-25 -42Q-22 -37 -24 -32C-21 -28 -22 -21 -23 -17Z', '#a8a0b8', 1.8) + p('M-31 -34L-33 -43Q-28 -40 -28 -34Z', '#a8a0b8', 1.5) + p('M-24 -33C-28 -37 -33 -35 -36 -30L-41 -25Q-43 -20 -39 -19.4Q-33 -19 -28 -23Z', '#a8a0b8', 1.8) + p('M-36 -28L-41 -25Q-43 -20 -39 -19.4L-35 -20Q-37 -24 -36 -28Z', '#f3e6da', 0.8) + p('M-34 -31q3 -2 5 0q-2 2.4 -5 0Z', '#fff', 0.7) + dots([[-31.6, -30.4]], 1.3, INK) + ln('M-35 -32.6l6 .4', 1.3) + dots([[-40, -23.6]], 1.2, INK) + ln('M-30 -34q2 -3 5 -2', 2, C.red);
  const sleeper = small(a, { x: 14, y: -31, s: 0.36, line: 1.6, feet: 'sit', cloth: '#fff3da', vest: C.blue, hat: 'pagri', hatColor: C.pink, eyes: 'shut', mouth: 'ooh', tilt: -16, stache: 'thick', arms: { l: [-6, -36, 'fist'], r: [8, -36, 'fist'] } });
  const bike = at(0, 0, [-0.62, 0.62], 0, motorbike(a, { tank: C.green }) + small(a, { x: -24, y: -22, s: 0.5, line: 2.2, lady: 1, dupatta: C.pink, cloth: '#7a4fd0', turn: 0.6, mouth: 'flat', feet: [[4, 2], [9, 2]] }) + small(a, { x: -6, y: -20, s: 0.62, line: 2.4, cloth: '#fff3da', hat: 'helmet', hatColor: C.gold, turn: 0.7, stache: 'thick', mouth: 'shout', brow: 1.4, feet: [[4, 4], [16, 6]], arms: { r: [30, -36, 'fist'], l: [24, -38, 'fist'] } }) + small(a, { x: 9, y: -26, s: 0.36, line: 2, kid: 1, cloth: C.blue, hair: 'curly', turn: 0.7, mouth: 'grin', arms: { r: [26, -70, 'open'] } }) + at(-38, -34, 0.9, -8, goat(a)(0, 0)));
  const car = p('M-26 -7V-17Q-25 -20 -19 -21L-13 -32H11L20 -21Q27 -20 27 -15V-7Z', '#ff9ac0', 2.4) + p('M-15 -21.6L-10.6 -29.4H-2V-21.6ZM1 -21.6V-29.4H9.6L15 -21.6Z', '#bfeaf2', 1.3) + mug(-6, -23.6, 0.34, { glasses: 'dark', mouth: 'smirk', hair: 'quiff', turn: -0.6 }) + ln('M-26 -14H27', 1.2, '#fff') + ln('M-.6 -21V-8M4 -17h4', 0.9) + c(-24.6, -16, 2.2, '#fff3b0', 1) + p('M-28 -9H28V-6H-28Z', '#d5dde3', 1.1) + tyre(-15, -5.6, 0.92) + tyre(16, -5.6, 0.92) + p('M-15 -35Q-18 -42 -13 -43Q-9 -43 -9 -39H9Q9 -43 13 -43Q18 -42 15 -35Q0 -32 -15 -35Z', '#7a4fd0', 1.8) + p('M-10 -39V-46Q0 -49 10 -46V-39Z', '#9a6ff0', 1.6) + dots([[-5, -43], [0, -44], [5, -43]], 1.5, C.gold) + ln('M-12 -35L-9 -22M12 -35L14 -22', 0.9, '#fff3da');
  const truck = p('M-34 -8V-24H-18V-8Z', C.green, 2.2) + p('M-36 -24V-34Q-34 -40 -18 -41V-24Z', C.gold, 1.8) + p('M-33 -23H-24V-15H-33Z', '#bfeaf2', 1.3) + mug(-28, -18.6, 0.26, { hat: 'pakol', hatColor: '#c98a45', stache: 'thick', turn: -0.6 }) + p('M-18 -43H34V-8H-18Z', C.blue, 2.4) + p('M-15 -40H31V-14H-15Z', '#fff3da', 1.2) + p('M8 -36C2 -37 -2 -33 -4 -29L-12 -27C-8 -25 -4 -24 -1 -25C4 -20 14 -20 18 -25C24 -26 28 -31 28 -36C24 -34 19 -34 16 -31C14 -34 11 -36 8 -36Z', C.pink, 1.1) + dots([[13, -28], [18, -29], [23, -32], [8, -26]], 3, K.turq) + dots([[13, -28], [18, -29], [23, -32], [8, -26]], 1.4, C.gold) + c(1, -31, 1.1, INK) + ln('M-14 -17q3 -3 6 0t6 0t6 0t6 0t6 0t6 0t6 0', 1.2, C.green) + p('M-20 -46H36V-42H-20Z', C.red, 1.4) + dots(list(9, (i) => [-16 + i * 6, -44]), 1.8, C.gold) + ln(times(10, (i) => `M${-16 + i * 5.4} -8v3.4`), 0.9, C.gold) + tyre(-26, -6) + tyre(12, -6) + tyre(26, -6);
  const BUS = `<use href="#${bus}"/>` + roofRider;

  const order = [[90, donkey + sleeper, 1.04], [32, BUS, 0.92], [148, rick, 1.06], [206, truck, 1.1], [243, car, 1.14], [299, bike, 1.24]];
  const spot = (deg) => { const t = (deg * Math.PI) / 180, near = Math.sin(t); return { x: MID[0] + Math.cos(t) * RX, y: MID[1] + near * RY, size: 0.79 + near * 0.21, turn: Math.max(-1, Math.min(1, near * 2.1)) }; };
  const shades = (list1) => list1.map(([deg]) => { const q = spot(deg); return e(q.x, q.y, 30 * q.size, 4.6 * q.size, '#4a2a52', 0, INK, { opacity: 0.35 }); }).join('');
  const horn = (x, y, k) => ln(`M${x} ${y}l${k * 5} -3M${x + k * 1} ${y + 4}l${k * 6} 0M${x} ${y + 8}l${k * 5} 3`, 3) + ln(`M${x} ${y}l${k * 5} -3M${x + k * 1} ${y + 4}l${k * 6} 0M${x} ${y + 8}l${k * 5} 3`, 1.4, C.gold);

  // --- the man in the middle
  const cop = (o) => person(a, { x: 120, y: 87, s: 0.62, line: 2.7, cloth: '#cfe6f5', legs: '#2b4a7a', shoe: '#2a2030', hem: -30, hat: 'cap', hatColor: '#2b4a7a', stache: 'handlebar', skin: C.skin[0], pocket: 1, nose: 1.1, sash: '#fff', ...o }) ;
  const whistle = (x, y) => p(`M${x} ${y}h4a2.2 2.2 0 1 1 -2 2.4h-2Z`, C.gold, 0.9);
  const busy = cop({ turn: 0.35, look: [1, 0.3], brow: 1.8, eyes: 'wide', mouth: 'ooh', arms: { l: [-31, -60, 'open'], r: [20, -88, 'open'] } }) + whistle(121.6, 43.8) + ln('M130 40l5 -3M131 44h6M130 48l5 2', 1.3, '#fff');
  const pole = ln('M120 86V22', 3.6) + ln('M120 86V22', 1.8, '#d5dde3');
  const brolly = p('M84 27C88 13 104 8 120 8C136 8 152 13 156 27Q150 23.6 144 27Q138 23.6 132 27Q126 23.6 120 27Q114 23.6 108 27Q102 23.6 96 27Q90 23.6 84 27Z', C.red, 2.8) + p('M96 27Q99 13 120 8Q109 14 108 27Q102 23.6 96 27ZM132 27Q131 14 120 8Q141 13 144 27Q138 23.6 132 27Z', '#fff3da', 1) + p('M120 8C136 8 152 13 156 27Q150 23.6 144 27Q141 13 120 8Z', '#7a1030', 0, INK, { opacity: 0.3 }) + c(120, 7, 2, C.gold, 1.2);

  // --- in front: a cow with time, a boy with flowers, one lost slipper
  const cow = at(46, 172, 0.95, 0, ln('M28 -8Q38 -10 36 2', 3) + a.solid('M-14 -2C-18 -14 -8 -23 6 -22C22 -23 34 -14 30 -1C24 5 -8 5 -14 -2Z', '#fff6ea', { w: 2.4, sh: '#c9a8b8', inside: p('M4 -24q12 2 8 12q-8 4 -14 -2q-2 -8 6 -10ZM24 -20q8 4 8 12l-8 -2Z', '#b5643a') }) + p('M-2 2q8 -5 16 0q-2 5 -8 4q-6 1 -8 -4Z', '#fff6ea', 1.8) + p('M-30 -20l-7 -2l5 7ZM-10 -20l7 -2l-5 7Z', '#f3b8a8', 1.5) + ln('M-28 -24q-4 -4 -2 -9M-12 -24q4 -4 2 -9', 2.4, '#8a7a7a') + p('M-29 -24C-27 -28 -13 -28 -11 -24L-13 -10C-14 -5 -26 -5 -27 -10Z', '#fff6ea', 2.2) + p('M-27 -11C-27 -16 -13 -16 -13 -11C-13 -4 -27 -4 -27 -11Z', '#f3a8a0', 1.5) + dots([[-23, -11], [-17, -11]], 1.8, INK) + ln('M-25 -7q3 3 6 .4q3 1.4 5 -1', 1) + ln('M-26 -19q2 1.6 4 0M-18 -19q2 1.6 4 0', 1.3) + dots([[-24, -27], [-20, -28], [-16, -27]], 3.6, C.gold) + dots([[-22, -28], [-18, -28]], 3.6, C.pink) + ln('M-15 -7l7 3M-8 -4l3 -2M-8 -4l2 2', 1, '#4a9a3a'));
  const seller = small(a, { x: 203, y: 173, s: 0.5, line: 2, kid: 1, cloth: C.gold, legs: '#7a4fd0', hair: 'curly', turn: -0.4, mouth: 'shout', arms: { l: [-24, -72, 'fist'], r: [24, -58, 'fist'] } }) + [[190, 139], [186, 146], [215.6, 146]].map(([x, y], i) => c(x, y, 4.4, null, 4.2) + c(x, y, 4.4, null, 2.8, '#fff') + dots([[x, y + 4.4]], 2.6, i % 2 ? C.red : C.pink)).join('');
  const slipper = at(112, 166, 0.9, -20, p('M-9 1Q-11 -3 -6 -3.6Q2 -3 8 -2Q10 1 7 2Z', C.blue, 1.4) + p('M-4 -3.4Q-1 -8 4 -2.6', null, 1.8, '#fff'));
  const front = cow + seller + slipper;
  if (!egg) {
    const put = ([deg, v, k]) => { const q = spot(deg); return at(q.x, q.y, [q.size * k * Math.sign(q.turn), q.size * k], 0, v); };
    const far = order.slice(3).sort((u, v) => spot(u[0]).y - spot(v[0]).y), near = order.slice(0, 3).sort((u, v) => spot(u[0]).y - spot(v[0]).y);
    a.save(back + nine + road + shades(order) + far.map(put).join('') + pole + stand + busy + brolly + near.map(put).join('') + horn(16, 92, -1) + horn(222, 78, 1) + horn(64, 118, -1) + front);
    return;
  }
  // The joke: if everybody goes round anyway, one may as well sell tickets.
  const T = 2600, START = 850, STOP = 2250;
  const ride = (deg, k, i) => {
    const keys = [[0, 0], [START, 0]];
    for (let j = 1; j <= 20; j++) keys.push([START + ((STOP - START) * j) / 20, j / 20]);
    return keys.map(([ms, u]) => {
      const turned1 = deg + 360 * (u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u)), q = spot(turned1);
      const lift = ms <= 640 ? 0 : 5 + (i % 2 ? 1 : -1) * 5 * Math.cos(u * Math.PI * 4);
      return [ms, { x: q.x, y: q.y - lift, sx: Math.round(q.size * k * (Math.abs(q.turn) < 0.08 ? 0.08 : q.turn) * 100) / 100, sy: Math.round(q.size * k * 100) / 100 }];
    });
  };
  const sides = (deg) => {
    // which half of the ring it is on, switched where it passes the ends
    const keys = [], N = 140; let last = null;
    for (let j = 0; j <= N; j++) { const u = j / N, t = deg + 360 * (u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u)); const near = Math.sin((t * Math.PI) / 180) >= 0; if (near !== last) { const ms = START + (STOP - START) * u; if (last !== null) keys.push([ms - 6, near]); keys.push([ms, near, 1]); last = near; } }
    return keys;
  };
  const parts = {}, nearOnes = [], farOnes = [], rod = a.stamp(ln('M4 -100V3', 5) + ln('M4 -100V3', 3, C.gold) + ln('M4 -100V3', 3, '#fff3da', { 'stroke-dasharray': '3 5' }));
  order.forEach(([deg, v, k], i) => {
    parts[`cnr${i}`] = { e: 'linear', k: ride(deg, k, i) };
    const flips = sides(deg), first = flips[0][1];
    const track = (wantNear) => { const out = [[0, { o: first === wantNear ? 1 : 0 }]]; flips.slice(1).forEach(([ms, near, now]) => out.push([ms, { o: (now ? near : !near) === wantNear ? 1 : 0 }])); return out; };
    parts[`cnn${i}`] = { e: 'linear', k: track(true) };
    parts[`cnf${i}`] = { e: 'linear', k: track(false) };
    const id = a.def((q) => `<g id="${q}">${v}</g>`);
    const one = (side) => m(`cnr${i}`, m(`cn${side}${i}`, m('cnpole', rod(0, 0)) + `<use href="#${id}"/>`));
    nearOnes.push([spot(deg).y, one('n')]); farOnes.push([spot(deg).y, one('f')]);
  });
  const EDGE = 21, bulbRow = list(17, (i) => [24 + i * 12, EDGE + 6.8]);
  const big = p(`M20 ${EDGE}C40 4 84 -5 120 -5C156 -5 200 4 220 ${EDGE}Z`, C.red, 3.4) + p(times(5, (i) => { const at1 = [40, 74, 108, 146, 180][i], w = [16, 17, 24, 17, 16][i]; const to = (x) => 120 + (x - 120) * 0.2; return `M${at1} ${EDGE}Q${n(120 + (at1 - 120) * 0.8)} 4 ${n(to(at1))} -6H${n(to(at1 + w))}Q${n(120 + (at1 + w - 120) * 0.8)} 4 ${at1 + w} ${EDGE}Z`; }), '#fff3da', 1.4) + p(`M120 -5C156 -5 200 4 220 ${EDGE}H190Q170 2 120 -5Z`, '#7a1030', 0, INK, { opacity: 0.28 }) + p(times(17, (i) => `M${18 + i * 12} ${EDGE}h12v6a6 5 0 0 1 -12 0Z`), K.turq, 2) + dots(bulbRow, 4, INK) + dots(bulbRow, 2.8, '#fff0a0') + p(`M16 ${EDGE - 4}H224V${EDGE + 1}H16Z`, C.gold, 2) + dots(list(26, (i) => [20 + i * 8, EDGE - 1.5]), 2, C.red);
  const dizzy = cop({ turn: 0, eyes: 'dizzy', mouth: 'tongue', tilt: 9, arms: { l: [-31, -52, 'open'], r: [31, -60, 'open'] } });
  const swirl = m('cnst', [[-20, 2], [20, 0], [25, 14]].map(([x, y], i) => at(120 + x, 36 + y, 0.8, i * 30, p('M0 -5L1.5 -1.6L5 -1.4L2.3 1L3.2 4.6L0 2.6L-3.2 4.6L-2.3 1L-5 -1.4L-1.5 -1.6Z', C.gold, 1.2))).join(''));
  const css = act(T, {
    ...parts,
    cnpole: { o: [4, 0], k: [[0, { sy: 0, o: 0 }], [640, { sy: 0, o: 0 }], [650, { o: 1 }], [800, { sy: 1.05 }], [860, { sy: 1 }]] },
    cnbig: { o: [120, 24], k: [[0, { o: 0, s: 0.34 }], [560, { o: 0, s: 0.34 }], [570, { o: 1, e: JUMP }], [760, { s: 1.12 }], [860, { s: 0.96 }], [940, { s: 1 }]] },
    cnsmall: { o: [120, 24], k: [[0, { o: 1, s: 1 }], [380, { s: 1 }], [470, { sx: 0.86, sy: 1.1 }], [560, { s: 1.1 }], [570, { o: 0 }]] },
    cnc: { o: [120, 87], k: [[0, { sx: 1, o: 1, r: 0 }], [150, { r: -3 }], [300, { r: 3 }], [450, { r: -3 }], [600, { r: 0 }], [START + 60, { sx: 1 }], ...list(9, (i) => [START + 180 + i * 120, { sx: i % 2 ? 1 : -1 }]), [2010, { o: 1 }], [2020, { o: 0 }]] },
    cnd: { o: [120, 87], k: [[0, { o: 0, r: -10 }], [2010, { o: 0 }], [2020, { o: 1 }], [2160, { r: 9 }], [2300, { r: -7 }], [2450, { r: 5 }], [2600, { r: -3 }]] },
    cnst: pop(2080, [120, 35], 40), cntix: pop(2260, [190, 140], 8),
    cnhorn: { k: [[0, { o: 1 }], [130, { o: 0 }], [260, { o: 1 }], [390, { o: 0 }], [520, { o: 1 }], [640, { o: 0 }]] },
    cnlamp: { e: 'step-end', k: [[0, { o: 0 }], [900, { o: 1 }], [1300, { o: 0.2 }], [1700, { o: 1 }], [2100, { o: 0.2 }], [2400, { o: 1 }]] },
    cncow: { o: [24, 150], k: [[0, { r: 0 }], [1500, { r: 0 }], [1700, { r: -7 }], [2300, { r: -7 }], [2450, { r: 0 }]] },
  });
  const line = (rows) => rows.sort((u, v) => u[0] - v[0]).map((q) => q[1]).join('');
  a.save(back + nine + road + line(farOnes) + pole + stand + m('cnc', busy) + m('cnd', dizzy) + swirl + m('cnsmall', brolly) + line(nearOnes) + m('cnbig', big + m('cnlamp', dots(bulbRow, 7, '#fff6b0'))) + m('cnhorn', horn(16, 92, -1) + horn(222, 78, 1) + horn(64, 118, -1)) + front + m('cntix', p('M176 128l9 -3l2 6l-9 3ZM178 135l9 -3l2 6l-9 3ZM181 142l9 -3l2 6l-9 3ZM185 149l9 -3l2 6l-9 3Z', '#ffe27a', 1.6) + ln('M180 129.6l3 -1M182 136.6l3 -1M185 143.6l3 -1M189 150.6l3 -1', 1.4, C.red)), css);
});

// ===== Gulgasht Colony: tea time, seen from the drawing room, while the street plays its final over =====
place('gulgasht-colony', 53, (a, egg) => {
  const PL = '#6a4a6a';
  const WIN = { x0: 106, x1: 222, y0: 14, y1: 101 };
  // --- outside: a quiet street in late sun
  let out = r(100, 8, 126, 60, a.fade([[0, '#6fc6e8'], [0.6, '#d8efe0'], [1, '#fff0b8']])) + cloud(a, 136, 22, 0.42, '#ffffff', '#6aa7c8') + bird(160, 20, 0.7, PL) + bird(167, 24, 0.5, PL);
  const tall = (x, y, s) => at(x, y, s, 0, ln('M0 0Q2 -20 0 -40M0 -18L7 -28M0 -24L-6 -33', 3.4, PL) + ln('M0 0Q2 -20 0 -40M0 -18L7 -28M0 -24L-6 -33', 2, '#e8c8a8') + p(tufts([[-4, -52], [-12, -44], [-13, -34], [-6, -29], [1, -33], [8, -26], [14, -32], [12, -44], [5, -53]], 5, 2), '#5fae6a', 1.2, PL) + ln(comb(a, 0, -40, 9, 9, 14, 4, 80), 0.9, '#b8e08a'));
  out += tall(113, 72, 0.9) + tall(219, 74, 1) + tall(196, 70, 0.7);
  // the house across the road
  out += p('M124 74V36H176V74Z', '#fff3da', 1.4, PL) + p('M176 74V46H200V74Z', '#f3cfa8', 1.4, PL) + p('M121 34H179V38H121Z', '#ff9a7a', 1.2, PL) + p('M174 44H203V47.6H174Z', '#ff9a7a', 1.2, PL) + p('M140 34V27H158V34Z', '#fff3da', 1.2, PL) + p('M143 26V20H155V26ZM144.4 20V17.6H153.6V20Z', '#2fa0c8', 1, PL) + p('M130 42H140V52H130ZM160 42H170V52H160Z', '#5a8fb0', 1, PL) + ln('M135 42V52M130 47H140M165 42V52M160 47H170', 0.7, '#fff') + p('M144 40H156V54H144Z', '#7a3f5a', 1, PL) + p('M141 52H159V57H141Z', K.turq, 1, PL) + ln(times(8, (i) => `M${142.6 + i * 2.2} 52.6v4`), 0.6, '#fff') + p('M181 52H195V62H181Z', '#5a8fb0', 1, PL) + ln('M188 52V62M181 57H195', 0.7, '#fff') + p('M127 62H138V74H127Z', '#c98a5a', 1, PL);
  out += p('M100 66H226V80H100Z', '#f7dcb0', 1.3, PL) + p('M100 64H226V67.4H100Z', '#ff9a7a', 1, PL) + p('M142 62H168V80H142Z', '#2f8a5e', 1.4, PL) + ln('M155 62V80M145 65V77M148.4 65V77M151.8 65V77M158.4 65V77M161.8 65V77M165 65V77', 0.8, '#9fe0b0') + c(140, 61.6, 2.4, '#fff3b0', 0.9, PL) + c(170, 61.6, 2.4, '#fff3b0', 0.9, PL);
  const bloomy = (x, y, w, h) => p(tufts([[x - w, y], [x - w * 0.6, y - h], [x, y - h * 1.3], [x + w * 0.7, y - h], [x + w, y], [x + w * 0.6, y + h], [x, y + h * 0.7], [x - w * 0.7, y + h * 1.1]], 4.4, 2), '#3f9a5a', 1.1, PL) + dots(list(Math.round(w * 1.7), () => { const t = a.between(0, TAU), q = Math.sqrt(a.rand()); return [x + Math.cos(t) * w * 0.86 * q, y + Math.sin(t) * h * q]; }), 3.4, C.pink) + dots(list(Math.round(w * 0.8), () => { const t = a.between(0, TAU), q = Math.sqrt(a.rand()); return [x + Math.cos(t) * w * 0.8 * q, y + Math.sin(t) * h * q]; }), 2, '#ffb0d4');
  out += bloomy(115, 66, 13, 7) + bloomy(196, 65, 17, 7);
  out += p('M100 80H226V110H100Z', '#d8a88a', 1.2, PL) + p('M100 80H226V84H100Z', '#f3e0b8', 0.8, PL) + ln('M104 88h16M132 92h12M196 90h20M150 98h20M112 98h10', 0.9, '#f0c8a0');
  // stumps made of bricks, a goat at silly mid-off
  const wicket = p('M187 92V79H197V92Z', '#c8553a', 1.3) + ln('M187 83.4h10M187 87.6h10M192 79v4.4M190 83.4v4.2M194.6 83.4v4.2M192 87.6V92', 0.8, '#ffd0a0');
  const nanny = goat(a)(214, 98, [-0.62, 0.62]);
  const batsman = small(a, { x: 176, y: 97, s: 0.44, line: 1.9, kid: 1, cloth: '#ff7a35', legs: '#3a5bc0', hat: 'cap', hatColor: C.blue, turn: -0.5, look: [-1, -0.6], eyes: 'wide', mouth: 'grin', arms: { l: [22, -70, 'fist'], r: [26, -66, 'fist'] } }).replace(/<\/g>$/, `${at(24, -68, 1, 34, p('M-2.6 0V-12H2.6V0ZM-6 -12Q-6 -15 -3 -16H3Q6 -15 6 -12V-40Q0 -44 -6 -40Z', '#f3c98a', 2.6) + ln('M-2 -20V-38', 1.6, '#fff0c8'))}</g>`);
  const bowler = small(a, { x: 121, y: 95, s: 0.42, line: 1.9, kid: 1, cloth: C.green, legs: '#fff3da', hair: 'curly', turn: 0.2, look: [0.4, -1], eyes: 'wide', mouth: 'shout', skin: C.skin[1], arms: { l: [-12, -92, 'open'], r: [12, -92, 'open'] } });
  const little = small(a, { x: 150, y: 90, s: 0.38, line: 1.8, kid: 1, lady: 1, cloth: C.gold, legs: C.pink, hair: 'bunches', turn: -0.3, look: [-0.6, -0.8], eyes: 'wide', mouth: 'ooh', skin: C.skin[2], arms: { l: [-24, -84, 'point'], r: [9, -62, 'open'] } });
  const team = little + bowler + batsman;

  // --- the ball in its coat of red tape
  const ball = a.solid('M-8 0A8 8 0 1 1 8 0A8 8 0 1 1 -8 0Z', C.red, { w: 2.2, sh: '#8a1230', hi: '#ff9a80', inside: ln('M-8 -2Q0 -6 8 -1M-7 3Q0 0 7.6 4M-2 -8Q-4 0 -1 8', 1.1, '#ffb8a0') + c(-3, -4, 1.6, '#ffd8c8') });
  const trail = ln('M190 50C178 37 162 33 148 37M188 57C176 44 162 40 150 43.6M186 64C176 52 164 48 151 50', 3) + ln('M190 50C178 37 162 33 148 37M188 57C176 44 162 40 150 43.6M186 64C176 52 164 48 151 50', 1.5, '#fff');

  // --- the window: carved frame, glass, printed curtains
  const { x0, x1, y0, y1 } = WIN, xm = (x0 + x1) / 2;
  const glass = ln(`M${x0 + 8} ${y0 + 34}L${x0 + 30} ${y0 + 6}M${x0 + 8} ${y0 + 42}L${x0 + 36} ${y0 + 6}M${xm + 10} ${y1 - 10}L${xm + 40} ${y0 + 40}`, 2, '#fff', { opacity: 0.45 });
  const toran = list(8, (i) => { const w = (x1 - x0) / 8, x = x0 + i * w; return p(`M${n(x)} ${y0}H${n(x + w)}V${y0 + 8}A${n(w / 2)} ${n(w / 2.4)} 0 0 0 ${n(x)} ${y0 + 8}Z`, [C.gold, K.turq, C.pink, C.green][i % 4], 1.2); }).join('');
  const frame = toran + p(`M${x0 - 5} ${y0 - 5}H${x1 + 5}V${y1 + 4}H${x0 - 5}ZM${x0} ${y0}V${y1}H${xm - 2}V${y0}ZM${xm + 2} ${y0}V${y1}H${x1}V${y0}Z`, '#a8602f', 2.4, INK, { 'fill-rule': 'evenodd' }) + ln(`M${x0 - 2.6} ${y0 - 2.6}H${x1 + 2.6}V${y1}`, 1, '#f0b070', { 'stroke-dasharray': '4 2.4' }) + p(`M${x0 - 9} ${y1 + 1}H${x1 + 9}V${y1 + 7}H${x0 - 9}Z`, '#c98045', 2.2) + ln(`M${x0 - 7} ${y1 + 3}H${x1 + 7}`, 0.9, '#ffd8a0');
  const print = a.pattern(13, 13, r(0, 0, 13, 13, '#2f9fd0') + p(times(5, (i) => { const t = (i * TAU) / 5; return `M4 4Q${n(4 + Math.cos(t - 0.6) * 4)} ${n(4 + Math.sin(t - 0.6) * 4)} ${n(4 + Math.cos(t) * 3.8)} ${n(4 + Math.sin(t) * 3.8)}Q${n(4 + Math.cos(t + 0.6) * 4)} ${n(4 + Math.sin(t + 0.6) * 4)} 4 4Z`; }), '#fff3da') + c(4, 4, 1.3, C.gold) + p('M10 9q2 -2 3 0q-1 3 -3 3q-2 -1 -1.6 -3Z', C.pink) + ln('M7 11q2 0 3 -1.6', 0.9, '#0c5a7a'));
  const curtain = (d, fold) => `<path d="${d}" fill="${print}" stroke-width="2.4"/>` + ln(fold, 1.3, '#0c4a78', { opacity: 0.6 });
  const drapes = curtain('M93 7H122C120 34 116 52 106 66C102 72 103 76 105 80C108 90 106 98 107 106H92C95 88 91 72 94 56Z', 'M100 8C100 34 98 50 99 66M108 8C108 30 105 48 101 64M115 8C113 32 110 48 103 66M99 80C101 90 99 98 100 105') + p('M92 66Q99 70 107 65L107 71Q99 76 92 72Z', C.gold, 1.6) +
    curtain('M240 7H210C212 34 216 50 226 64C230 70 230 76 228 80C225 90 227 98 226 106H242V7Z', 'M232 8C232 30 232 48 234 64M224 8C224 30 228 48 232 64M217 8C218 30 222 48 230 66M234 80C232 90 234 98 233 105') + p('M224 64Q233 70 242 66V72Q233 76 225 70Z', C.gold, 1.6) + p('M88 3H244V9H88Z', '#a8602f', 2) + c(88, 6, 4, C.gold, 1.6);

  // --- the room: papered wall, tiled dado, pictures that have seen it all
  const paper = a.pattern(18, 18, r(0, 0, 18, 18, '#ffdf9e') + p('M4 9C2 5 6 3 6 0C8 3 10 5 8 9Q6 11 4 9Z', '#ffc56a') + ln('M6 9v5M6 12q-3 0 -4 -3M6 12q3 0 4 -3', 0.9, '#e8a04a') + dots([[14, 5], [14, 14], [15.6, 6], [12.4, 6]], 1.8, '#ff9a8a'));
  const tile = tiles(a, 'star', 15, { x: 4, y: 111 });
  let room = r(-2, -2, 244, 114, paper) + p('M-2 0H60L20 112H-2Z', '#fff6d0', 0, INK, { opacity: 0.35 }) + p('M-2 111H242V142H-2Z', tile, 2) + p('M-2 108H242V112H-2Z', '#a8602f', 1.8) + p('M-2 141H242V182H-2Z', '#b5483a', 2) + dots(list(70, (i) => [((i * 47) % 244), 144 + ((i * 29) % 38)]), 1.8, '#f0b088') + dots(list(50, (i) => [((i * 71) % 244), 143 + ((i * 17) % 38)]), 1.4, '#7a2430');
  const rugD = 'M14 160Q120 150 226 160L240 182H0Z';
  room += p(rugD, '#1f4fc4', 2.2) + p('M22 163Q120 154 218 163L228 180H12Z', C.gold, 1) + p('M28 165.6Q120 157 212 165.6L220 180H20Z', '#c62f5a', 1) + ln('M34 172q8 -6 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0', 1.8, '#fff3da') + dots(list(12, (i) => [42 + i * 16, 172.6]), 4, C.gold) + dots(list(12, (i) => [42 + i * 16, 172.6]), 1.6, K.cobalt) + fringe(4, 238, 178, 6, 6, '#fff3da', 1.6);
  const art = p('M22 12H58V38H22Z', C.gold, 2.2) + p('M25.6 15.6H54.4V34.4H25.6Z', '#8fdbe6', 1.2) + p('M25.6 34.4V28Q34 24 40 28T54.4 27V34.4Z', C.green, 0.8) + mango(a)(38, 18, 0.8, -8) + ln('M22 12L40 4L58 12', 0.9);
  const clockFace = c(0, 0, 12, '#a8602f', 2.4) + c(0, 0, 8.8, '#fffdf0', 1.4) + dots([[0, -6.6], [6.6, 0], [0, 6.6], [-6.6, 0]], 1.8, INK) + ln('M0 0L0 -5.4M0 0L4.4 2', 1.5) + c(0, 0, 1.2, C.red) + p('M-3 -12L0 -16L3 -12Z', C.gold, 1.4) + p('M-6 11L-4 21H4L6 11Z', '#a8602f', 1.8) + ln('M0 11V18', 1) + c(0, 18.4, 2.2, C.gold, 1);
  // sideboard: radio in a crochet hat, vase of plastic flowers
  const cabinet = p('M112 128H228V136H112Z', '#c98045', 2.4) + p('M116 136H224V166H116Z', '#8a4a22', 2.4) + ln('M170 136V166', 1.4) + p('M121 140H165V162H121ZM175 140H219V162H175Z', '#a8602f', 1.3) + p('M143 143l8 8l-8 8l-8 -8ZM197 143l8 8l-8 8l-8 -8Z', K.turq, 1.2) + dots([[143, 151], [197, 151]], 4, C.gold) + ln('M124 143h9M124 146h6M153 159h9M156 156h6M178 143h9M178 146h6M207 159h9M210 156h6M130 157q3 -5 6 -3M150 145q3 5 6 3M184 157q3 -5 6 -3M204 145q3 5 6 3', 1, '#e0a05c') + ln('M116 132H222M120 130h30M180 134h34', 0.8, '#8a4a22') + dots([[128, 154], [158, 148], [182, 154], [212, 148]], 3, C.pink) + dots([[166.6, 151], [173.4, 151]], 3, C.gold);
  const radio = p('M126 128V112Q126 109 129 109H161Q164 109 164 112V128Z', '#d98a3a', 2.2) + c(136, 119, 6.6, '#f7e0b0', 1.4) + ln('M131 116h10M130 119h12M131 122h10', 0.8, '#a8602f') + p('M146 113H160V119H146Z', '#bfeaf2', 1.1) + ln('M152 113V119', 0.9, C.red) + dots([[148.6, 123.6], [157.4, 123.6]], 4, INK) + dots([[148.6, 123.6], [157.4, 123.6]], 2.4, C.gold) + p('M124 109H166L163 113.6L159 110.6L155 113.6L151 110.6L147 113.6L143 110.6L139 113.6L135 110.6L131 113.6L127 110.6Z', '#fff', 1.3);
  const vase = at(208, 128, 1, 0, ln('M0 -22C-4 -34 -12 -38 -14 -40M0 -22C0 -36 0 -42 1 -46M0 -22C4 -32 10 -36 14 -37', 1.6, '#2f8a4e') + [[-14, -40, C.pink], [1, -47, C.gold], [14, -38, C.red]].map(([x, y, col]) => p(times(6, (i) => { const t = (i * TAU) / 6; return `M${x} ${y}Q${n(x + Math.cos(t - 0.5) * 7)} ${n(y + Math.sin(t - 0.5) * 7)} ${n(x + Math.cos(t) * 7.4)} ${n(y + Math.sin(t) * 7.4)}Q${n(x + Math.cos(t + 0.5) * 7)} ${n(y + Math.sin(t + 0.5) * 7)} ${x} ${y}Z`; }), col, 1.2) + c(x, y, 2, '#fff3da', 0.7)).join('') + a.solid('M-5 -22H5C4 -18 6 -16 9 -13C13 -8 10 0 6 0H-6C-10 0 -13 -8 -9 -13C-6 -16 -4 -18 -5 -22Z', K.white, { w: 2, sh: K.shade, inside: ln('M-12 -13H12M-12 -3H12', 1.6, K.turq) + p('M0 -12L4 -8L0 -4L-4 -8ZM-9 -11L-6 -8L-9 -5ZM9 -11L6 -8L9 -5Z', K.cobalt) + ln('M-6 -20H6', 1.4, K.cobalt) }));
  const puss = (o = '') => at(164, 101.6, 0.82, 0, ln('M9 -1C18 0 20 8 15 14', 5) + ln('M9 -1C18 0 20 8 15 14', 2.8, '#8d8aa0') + p('M-9 0C-11 -8 -8 -14 -4 -16H5C9 -13 12 -7 10 0Z', '#8d8aa0', 1.9) + ln('M8 -11q-3 1 -4 3M10 -6q-3 1 -4 3', 1.2, '#5b5670') + p('M-9 -17L-9.6 -26L-4 -22.6Q0 -23.6 4 -22.6L9.4 -26L9 -17C8 -11 -8 -11 -9 -17Z', '#8d8aa0', 1.8) + dots([[-3.8, -18], [3.8, -18]], 4.8, INK) + dots([[-3.8, -18], [3.8, -18]], 3.6, '#ffe27a') + ln('M-4.6 -19.6v2.4M3 -19.6v2.4', 1.4) + p('M-1 -15h2l-1 1.2Z', C.pink) + ln('M-1.4 -13q1.4 1 2.8 0', 0.8) + o);

  // --- the armchair and the happiest man in the colony
  const velvet = '#c62f5a';
  const chairBack = a.solid('M22 150V74C20 52 38 46 62 46C86 46 104 52 102 74V150Z', velvet, { w: 3.2, sh: '#7a1648', hi: '#ff8ab0', dx: -4, inside: ln('M34 60Q62 52 90 60M34 60V120M90 60V120', 1.2, '#ff9ab8') + dots([[44, 62], [62, 58], [80, 62], [38, 78], [86, 78]], 2.6, '#7a1648') }) + p('M40 45H84V60Q79 66 73.4 60Q68 66 62.6 60Q57 66 51.6 60Q46 66 40 60Z', '#fff', 1.6) + dots([[46, 50], [54, 52], [62, 50], [70, 52], [78, 50], [50, 57], [58, 57], [67, 57], [75, 57]], 1.7, K.shade);
  const chairArms = [-1, 1].map((k) => at(62, 0, [k, 1], 0, a.solid('M30 104C30 96 48 94 50 104C52 116 50 140 49 158H30Z', velvet, { w: 3, sh: '#7a1648', hi: k < 0 ? '#ff8ab0' : undefined, dx: -3 }) + c(40, 105, 6, '#ff8ab0', 1.6) + c(40, 105, 2.2, velvet))).join('');
  const knees = p('M34 124C36 116 58 116 61 126L58 164H38Z', '#fff3da', 2.4) + p('M90 124C88 116 66 116 63 126L66 164H86Z', '#e8d5c0', 2.4) + ln('M42 130q6 3 12 0M70 130q6 3 12 0M46 140q2 10 0 20M76 140q2 10 0 20', 1, '#b8957a') + p('M34 164Q36 157 47 158Q58 158 60 164V169H34Z', C.green, 2) + p('M64 164Q66 157 77 158Q88 158 90 164V169H64Z', C.green, 2) + ln('M38 163q9 -4 18 0M68 163q9 -4 18 0', 1.1, C.gold);
  const news = at(54, 124, 1, -5, p('M-24 -14L0 -10L24 -15V12L0 17L-24 13Z', '#fffdf0', 2.2) + ln('M0 -10V17', 1.2) + p('M-20 -9.6L-5 -7V1L-20 -1.4Z', '#8fdbe6', 1) + p('M-20 -3.6l5 -2.6l3 2.2l3 -1l4 2.4V1L-20 -1.4Z', C.green) + ln('M-20 3l15 2.4M-20 7l15 2.4M5 -7l15 -3M5 -3l15 -3M5 1l8 -1.6M5 5l8 -1.6M5 9l8 -1.6', 1.1, '#8a8a9a') + p('M15 -1.6l6 -1.2v8l-6 1.2Z', INK) + p('M15 -1.6l3 -.6v4l-3 .6ZM18 1.8l3 -.6v4l-3 .6Z', '#fff'));
  const looks = { x: 62, y: 137, s: 1.06, line: 2.9, feet: null, cloth: '#fff3da', vest: '#1f8a5c', hair: 'bald', hairColor: '#8a8296', stache: 'thick', glasses: 'clear', skin: C.skin[2], belly: 0.9, nose: 1.2 };
  const body = person(a, { ...looks, eyes: 'happy', mouth: 'smile', turn: 0.3, tilt: 0, arms: { l: [-19, -22, 'fist'], r: [32, -56, 'fist'] }, cls: egg ? 'glu' : undefined });
  const cupAt = [101, 76];
  const cup = p('M-10 -8H10C10 1 6 5 0 5C-6 5 -10 1 -10 -8Z', K.white, 2.2) + p('M2 -7H9C9 0 6 4 1 4Z', K.shade) + p('M-6 -3l3 3l3 -3l3 3l3 -3', null, 1.5, K.cobalt) + e(0, -8, 10, 2.8, '#c97a3a', 1.6) + ln('M-6 -8.4q3 -1 6 -.4', 0.9, '#f3b87a') + ln('M-10 -5q-6 -1 -5 4q1 3 7 1', 2, INK) + p('M-9 5.6Q0 9 9 5.6L7 8.6H-7Z', K.turq, 1.6);
  const steam = ln('M97 60q-4 -5 0 -9t0 -9M104 61q4 -5 0 -9t0 -8', 2.4, '#fff', { opacity: 0.85 });
  const biscuits = at(28, 108, 0.9, 0, e(0, -8, 11, 3.6, K.white, 1.6) + e(-3, -11, 5, 2.4, '#e0a050', 1.3) + e(4, -11.6, 5, 2.4, '#e8b566', 1.3) + e(0, -14.4, 5, 2.4, '#e0a050', 1.3) + dots([[-1, -14.6], [1.6, -14]], 1, '#8a4a22'));

  const WINDOW = p(`M${x0} ${y0}H${x1}V${y1}H${x0}Z`, '#6fc6e8');
  const clipWin = (inner) => a.clip(`M${x0} ${y0}H${x1}V${y1}H${x0}Z`, inner);
  if (!egg) {
    a.save(room + art + at(84, 30, 0.9, 0, clockFace) + WINDOW + clipWin(out + nanny + wicket + team) + clipWin(trail) + at(136, 42, 1.05, 0, ball) + glass + frame + puss() + drapes + cabinet + radio + vase + chairBack + body + knees + chairArms + news + biscuits + at(...cupAt, 1, 0, cup) + steam);
    return;
  }
  // The joke: window, clock, head, tea. And then the sweetest smile in the street.
  const HIT = [134, 50];
  const crack = m('glc', p(`M${list(14, (i) => { const t = (i * TAU) / 14 + 0.2, q = i % 2 ? 7.6 : 14 + ((i * 5) % 6); return `${n(HIT[0] + Math.cos(t) * q)} ${n(HIT[1] + Math.sin(t) * q)}`; }).join('L')}Z`, '#e8fbff', 2) + p(`M${list(14, (i) => { const t = (i * TAU) / 14 + 0.2, q = i % 2 ? 6 : 10 + ((i * 5) % 5); return `${n(HIT[0] + Math.cos(t) * q)} ${n(HIT[1] + Math.sin(t) * q)}`; }).join('L')}Z`, '#ffd59a', 1) + ln(list(9, (i) => { const t = (i * TAU) / 9 + 0.5, q = 24 + ((i * 7) % 9); return `M${n(HIT[0] + Math.cos(t) * 15)} ${n(HIT[1] + Math.sin(t) * 15)}l${n(Math.cos(t + 0.3) * (q - 15) * 0.5)} ${n(Math.sin(t + 0.3) * (q - 15) * 0.5)}l${n(Math.cos(t - 0.2) * (q - 15) * 0.6)} ${n(Math.sin(t - 0.2) * (q - 15) * 0.6)}`; }).join(''), 1.6, '#fff') + ln(list(6, (i) => { const t = (i * TAU) / 6 + 0.2; return `M${n(HIT[0] + Math.cos(t) * 18)} ${n(HIT[1] + Math.sin(t) * 18)}L${n(HIT[0] + Math.cos(t + 1) * 19)} ${n(HIT[1] + Math.sin(t + 1) * 19)}`; }).join(''), 1, '#fff'));
  const shard = (cls, x, y, rot) => m(cls, at(x, y, 1, rot, p('M-3 -5L4 -3L1 6Z', '#dff8ff', 1.3)));
  const splash = m('gls', a.solid('M88 62C84 50 74 44 66 46C62 36 72 34 76 38C80 28 92 32 92 40C98 28 110 34 106 44C116 42 118 54 110 58C112 64 106 68 100 66C96 70 90 68 88 62Z', '#c97a3a', { w: 2, sh: '#8a4a1a', hi: '#f3b87a' }));
  const wetFace = m('gluw', at(62, 137 - 80 * 1.06, 1.06, 0, head(a, { ...looks, lw: 2.9 / 1.06 / 1.6, eyes: 'narrow', brow: -2.6, mouth: 'flat', turn: 0.3, look: [1, 0.3], glasses: undefined }) + p('M-13 -8C-10 -15 -4 -13 0 -16C5 -13 11 -15 13 -8C13 -4 10 -6 9 -2C7 -7 4 -8 2 -4C0 -8 -4 -8 -5 -3C-8 -8 -10 -4 -13 -8Z', '#c97a3a', 1.5) + ln('M-8 -11q4 -2 8 -1', 1.1, '#f3b87a')) + ln('M47 56l2 5l12 3l3 -4M66 62l3 5l12 -1l2 -6M61 63l5 -1', 1.6, '#5a3414') + drop(48, 72, 0.7, 0, '#c97a3a') + drop(57, 79, 0.6, 0, '#c97a3a') + drop(79, 73, 0.75, 0, '#c97a3a'));
  const inCup = m('glin', at(cupAt[0], cupAt[1] - 11, 0.94, 0, ball));
  const beggar = m('glk', at(0, 0, 1, 0, person(a, { x: 141, y: 146, s: 0.86, line: 2.5, kid: 1, feet: null, cloth: C.gold, hair: 'bunches', lady: 1, turn: -0.45, look: [-1, 0.1], eyes: 'happy', mouth: 'grin', skin: C.skin[2], arms: { l: [-28, -62, 'open', { turnHand: -20 }] }, cls: 'glq' })));
  const dust = (cls, x, y) => m(cls, at(x, y, 1, 0, p('M-10 0a5 5 0 0 1 1 -9a7 7 0 0 1 12 -3a6 6 0 0 1 8 8a4 4 0 0 1 -2 4Z', '#fff0d0', 1.4, PL)));
  const left = p('M171 98L174 78Q178 75 182 78L184 97Q178 101 171 98ZM175.6 77L176.4 68H179.6L180.4 77Z', '#f3c98a', 1.6) + at(120, 97, 0.6, 0, p('M-9 1Q-11 -3 -6 -3.6Q2 -3 8 -2Q10 1 7 2Z', C.blue, 1.6)) + at(136, 99, 0.6, 14, p('M-9 1Q-11 -3 -6 -3.6Q2 -3 8 -2Q10 1 7 2Z', C.blue, 1.6));
  const B0 = [136, 42], to = (x, y) => ({ x: x - B0[0], y: y - B0[1] });
  const css = act(2600, {
    glball: { o: B0, e: 'linear', k: [[0, { x: 0, y: 0, s: 0.9, r: 0, o: 1 }], [440, { ...to(134, 50), s: 1.3, r: 160 }], [640, { ...to(86, 32), s: 1.15, r: 300, e: JUMP }], [800, { ...to(72, 6), r: 420, e: FALL }], [980, { ...to(62, 27), r: 560, e: JUMP }], [1140, { ...to(84, 12), r: 660, e: FALL }], [1320, { ...to(...[cupAt[0], cupAt[1] - 10]), r: 780 }], [1330, { o: 0 }]] },
    gltrail: hide(120),
    glc: pop(440, HIT, 0),
    glsa: { o: [128, 54], k: [[0, { o: 0, x: 0, y: 0, r: 0 }], [440, { o: 0 }], [450, { o: 1, e: FALL }], [900, { x: -14, y: 60, r: 260 }], [2600, { r: 260 }]] },
    glsb: { o: [140, 56], k: [[0, { o: 0, x: 0, y: 0, r: 0 }], [440, { o: 0 }], [450, { o: 1, e: FALL }], [960, { x: 8, y: 62, r: -300 }]] },
    glsc: { o: [134, 60], k: [[0, { o: 0, x: 0, y: 0, r: 0 }], [440, { o: 0 }], [450, { o: 1, e: FALL }], [880, { x: -2, y: 58, r: 190 }]] },
    glt: { o: [84, 14], k: [[0, { r: 0 }], [640, { r: 0, e: JUMP }], [760, { r: -48 }], [960, { r: 34 }], [1160, { r: -22 }], [1360, { r: 13 }], [1560, { r: -6 }], [1800, { r: 14 }]] },
    gluh: { o: [62, 64], k: [[0, { r: 0, y: 0, o: 1 }], [150, { r: 3 }], [300, { r: -2 }], [440, { r: 0 }], [980, { r: 0 }], [1030, { y: 6 }], [1130, { y: -2 }], [1220, { y: 0 }], [1340, { o: 1 }], [1350, { o: 0 }]] },
    gluw: { o: [62, 64], k: [[0, { o: 0, x: 0 }], [1340, { o: 0 }], [1350, { o: 1, y: 3 }], [1450, { y: 0 }], [1900, { x: 0, r: 0 }], [2050, { r: 5 }]] },
    gls: { o: [96, 68], k: [[0, { o: 0, s: 0.2 }], [1320, { o: 0 }], [1330, { o: 1, e: JUMP }], [1450, { s: 1.25, y: -4 }], [1600, { s: 1, y: 6, o: 1 }], [1700, { o: 0, y: 20 }]] },
    glin: { o: cupAt, k: [[0, { o: 0, y: 0 }], [1330, { o: 0 }], [1340, { o: 1, y: 6 }], [1480, { y: -2 }], [1580, { y: 1 }], [1700, { y: 0 }]] },
    glsteam: hide(1320),
    glteam: { o: [150, 97], k: [[0, { x: 0, y: 0, o: 1 }], [440, { y: 0 }], [520, { y: -5 }], [600, { y: 0 }], [1330, { y: 0 }], [1410, { y: -5 }], [1490, { y: 0, sx: 1, e: FALL }], [1640, { x: 60, sx: 1.3 }], [1650, { o: 0 }]] },
    gld1: pop(1480, [122, 94]), gld2: pop(1540, [150, 90]), gld3: pop(1580, [178, 94]),
    gldd: { k: [[0, { o: 1 }], [1950, { o: 1 }], [2150, { o: 0 }]] },
    glleft: show(1500),
    glk: { k: [[0, { y: 76, o: 0 }], [1880, { y: 76, o: 0 }], [1890, { o: 1, e: JUMP }], [2080, { y: -4 }], [2180, { y: 0 }]] },
    glql: { o: [-12.5, -57], k: [[0, { r: 0 }], [2200, { r: 0 }], [2290, { r: 9 }], [2380, { r: -5 }], [2470, { r: 9 }], [2600, { r: 0 }]] },
    glcat: { o: [164, 101], k: [[0, { sx: 1, sy: 1, y: 0 }], [440, { sx: 1 }], [500, { y: -9, sx: 0.94, sy: 1.12 }], [620, { y: 0, sx: 1, sy: 1 }]] },
    glgoat: { o: [214, 98], k: [[0, { x: 0 }], [1700, { x: 0 }], [2000, { x: -10, y: -2 }], [2200, { x: -16, y: 0 }]] },
  });
  a.save(
    room + art + m('glt', at(84, 30, 0.9, 0, clockFace)) + WINDOW + clipWin(out + wicket + m('glleft', left) + m('glgoat', nanny) + m('glteam', team) + m('gldd', dust('gld1', 122, 96) + dust('gld2', 150, 93) + dust('gld3', 178, 96))) + clipWin(m('gltrail', trail)) + clipWin(beggar) + glass + crack + frame + m('glcat', puss()) + drapes + cabinet + radio + vase + shard('glsa', 128, 54, 20) + shard('glsb', 140, 56, 80) + shard('glsc', 134, 60, 200) +
      chairBack + body + wetFace + knees + chairArms + news + biscuits + inCup + at(...cupAt, 1, 0, cup) + m('glsteam', steam) + splash + m('glball', at(...B0, 1, 0, ball)),
    css,
  );
});

// ===== Ghanta Ghar Chowk: the first rain after a long summer, looking up at the tower from the wet street =====
place('ghanta-ghar-chowk', 67, (a, egg) => {
  const DUSK = '#3a2f78';
  // --- rain clouds with a gap of gold
  let back = r(0, 0, 240, 130, a.fade([[0, '#2a4bb0'], [0.2, '#4aa3d8'], [0.4, '#ffc9a0'], [0.58, '#ffe39a']]));
  const heavy = (x, y, s, col) => at(x, y, s, 0, p('M-46 10C-58 10 -58 -6 -45 -7C-46 -20 -28 -24 -20 -14C-14 -30 12 -28 15 -13C26 -22 42 -14 39 -4C54 -6 58 10 44 11Z', col, 2.2 / s, '#1b1f56') + ln('M-38 2a6 6 0 1 1 8 4M-12 0a8 8 0 1 1 11 5M22 2a6.4 6.4 0 1 1 9 4', 1.6 / s, mix(col, '#1b1f56', 0.45)) + ln('M-42 -10Q-36 -18 -27 -16M-14 -18Q-4 -24 6 -19', 1.8 / s, light(col, 0.5)));
  back += heavy(34, 18, 0.82, '#5f78c0') + heavy(206, 14, 0.9, '#5468b4') + heavy(126, 6, 0.8, '#7a92d0') + heavy(4, 40, 0.5, '#7a92d0') + heavy(236, 42, 0.5, '#7f9ad4');

  // --- the market arcades on both sides, seen from the pavement
  const brick2 = bricks(a, 7, 3.4, ['#c9604c', '#b85044', '#d97a5a'], '#e8b48c');
  const wing = (k) => {
    const X = (u) => 120 + k * (30 + u * 98), top = (u) => 70 + u * 13, low = 128, at1 = (u, v) => `${n(X(u))} ${n(top(u) + (low - top(u)) * v)}`;
    let q = p(`M${at1(0, 0)}L${at1(1, 0)}V${low}H${n(X(0))}Z`, brick2, 2) + (k > 0 ? p(`M${at1(0, 0)}L${at1(1, 0)}V${low}H${n(X(0))}Z`, DUSK, 0, INK, { opacity: 0.32 }) : '') + p(`M${at1(0, -0.1)}L${at1(1, -0.12)}L${at1(1, 0.04)}L${at1(0, 0.04)}Z`, '#ffe6b8', 1.6) + p(times(9, (i) => `M${at1(0.04 + i * 0.11, -0.1)}L${at1(0.04 + i * 0.11, -0.24)}L${at1(0.075 + i * 0.11, -0.3)}L${at1(0.11 + i * 0.11, -0.24)}L${at1(0.11 + i * 0.11, -0.1)}Z`), '#f3b48a', 1.2);
    for (let i = 0; i < 3; i++) { const u = 0.17 + i * 0.29, w = 0.21; const hole = (g1) => `M${at1(u - g1, 1)}L${at1(u - g1, 0.5)}Q${at1(u - g1, 0.27)} ${at1(u + w / 2, 0.15 + 0.105 - g1)}Q${at1(u + w + g1, 0.27)} ${at1(u + w + g1, 0.5)}L${at1(u + w + g1, 1)}Z`; q += p(hole(0.022), '#ffe6b8', 1.3) + p(hole(0), ['#ffb84a', '#ff8f6a', '#ffd26a'][i], 1.3) + ln(`M${at1(u + 0.02, 0.62)}L${at1(u + w - 0.02, 0.62)}M${at1(u + 0.02, 0.8)}L${at1(u + w - 0.02, 0.8)}`, 1, '#a84a2a') + dots(list(8, (j) => { const uu = u + 0.035 + (j % 4) * 0.047; return [X(uu), top(uu) + (low - top(uu)) * (j < 4 ? 0.56 : 0.74)]; }), 3.4, ['#e4382b', '#1fa35a', '#7a4fd0'][i]) + p(`M${at1(u - 0.03, 0.42)}L${at1(u + w + 0.03, 0.42)}L${at1(u + w + 0.06, 0.55)}L${at1(u - 0.06, 0.55)}Z`, [C.green, C.pink, C.blue][i], 1.4) + ln(times(4, (j) => `M${at1(u + 0.02 + j * 0.05, 0.43)}L${at1(u + 0.01 + j * 0.056, 0.54)}`), 1.6, '#fff3da'); }
    return q;
  };
  back += wing(-1) + wing(1);

  // --- the tower: eight-sided, cream and sea blue, leaning back as towers do when you look up
  const HALF = (z) => 39 - 15 * z, Y = (z) => 122 - 103 * z;
  const pt = (u, z, k = 1) => [120 + u * HALF(z) * k, Y(z) + (Math.max(0, Math.abs(u) - 0.46) / 0.54) * (2 + 9 * z) * k];
  const us = (u0, u1) => [u0, ...[-0.46, 0.46].filter((q) => q > u0 && q < u1), u1];
  const strip = (z0, z1, u0 = -1, u1 = 1, k0 = 1, k1 = k0) => poly([...us(u0, u1).map((u) => pt(u, z0, k0)), ...us(u0, u1).reverse().map((u) => pt(u, z1, k1))]);
  const window = (u0, u1, z0, z1) => { const mid = (u0 + u1) / 2, zs = z0 + (z1 - z0) * 0.62; const q = (u, z) => pt(u, z).map(n).join(' '); return `M${q(u0, z0)}L${q(u0, zs)}Q${q(u0, z1 - (z1 - z0) * 0.12)} ${q(mid, z1)}Q${q(u1, z1 - (z1 - z0) * 0.12)} ${q(u1, zs)}L${q(u1, z0)}Z`; };
  const LIT = '#fff0cf', MIDC = '#f7d7a4', SH = '#b987b0', SEA = '#27a9c0';
  let tower = p(strip(0, 0.94), MIDC, 3.8) + p(strip(0, 0.94, -1, -0.46), LIT) + p(strip(0, 0.94, 0.46, 1), SH);
  for (const z of [0.05, 0.12, 0.19, 0.26, 0.33, 0.4, 0.62, 0.83]) tower += p(strip(z, z + 0.032, -1, -0.46), light(SEA, 0.25)) + p(strip(z, z + 0.032, -0.46, 0.46), SEA) + p(strip(z, z + 0.032, 0.46, 1), dark(SEA, 0.4));
  tower += ln([-0.46, 0.46].map((u) => poly([pt(u, 0), pt(u, 0.94)], false)).join(''), 1.4) + [[-0.88, -0.58], [-0.3, 0.3], [0.58, 0.88]].map(([u0, u1], i) => p(window(u0 - 0.05, u1 + 0.05, 0.075, 0.39), i === 2 ? '#d9a8b8' : '#fff7e0', 1.3) + p(window(u0, u1, 0.09, 0.365), i === 1 ? '#ffc24a' : '#4a3a8a', 1.2) + (i === 1 ? ln(`M${pt(0, 0.09).map(n).join(' ')}L${pt(0, 0.36).map(n).join(' ')}M${pt(-0.3, 0.17).map(n).join(' ')}L${pt(0.3, 0.17).map(n).join(' ')}M${pt(-0.3, 0.25).map(n).join(' ')}L${pt(0.3, 0.25).map(n).join(' ')}`, 1.3, '#a84a2a') : '')).join('');
  // small lit windows beside the dial
  tower += [[-0.84, -0.62], [0.62, 0.84]].map(([u0, u1], i) => p(window(u0, u1, 0.67, 0.81), i ? '#4a3a8a' : '#ffc24a', 1.2)).join('');
  // balcony on brackets, seen from underneath
  tower += p(strip(0.44, 0.5, -1, 1, 1, 1.36), '#8a5a8a', 2) + ln(list(9, (i) => { const u = -0.96 + i * 0.24; return `M${pt(u, 0.44).map(n).join(' ')}L${pt(u, 0.5, 1.33).map(n).join(' ')}`; }).join(''), 2.4, '#f3c48a') + p(strip(0.5, 0.53, -1, 1, 1.38), LIT, 1.8) + p(strip(0.53, 0.595, -1, 1, 1.36), '#e86a5a', 1.8) + ln(list(17, (i) => { const u = -0.96 + i * 0.12; return `M${pt(u, 0.535, 1.36).map(n).join(' ')}L${pt(u, 0.59, 1.36).map(n).join(' ')}`; }).join(''), 1.5, '#ffe6b8') + p(strip(0.595, 0.615, -1, 1, 1.4), LIT, 1.5);
  // cornice, crown and a tin rooster
  tower += p(strip(0.93, 0.955, -1, 1, 1, 1.3), '#8a5a8a', 1.6) + p(strip(0.955, 0.985, -1, 1, 1.32), LIT, 2) + list(9, (i) => { const u0 = -0.99 + i * 0.22; return p(poly([pt(u0, 0.985, 1.3), pt(u0, 1.03, 1.3), pt(u0 + 0.09, 1.055, 1.3), pt(u0 + 0.18, 1.03, 1.3), pt(u0 + 0.18, 0.985, 1.3)]), i < 3 ? LIT : i > 5 ? SH : MIDC, 1.4); }).join('');
  const rooster = at(120, 12, 0.62, 0, ln('M0 6V0M-11 3H11', 2.6) + p('M-10 -2C-14 -10 -10 -14 -6 -12C-6 -6 0 -5 3 -8C3 -13 7 -15 10 -13L13 -10L9 -8.6C9 -2 4 1 -2 1C-6 1 -9 0 -10 -2Z', C.gold, 2.2) + p('M4 -13q1 -4 3 -2q1 -3 3 0q2 -1 1 2Z', C.red, 1.4) + dots([[8, -11]], 1.8, INK));
  tower += rooster;
  // the dial: a big painted plate
  const D = [120, 47.6], R = 16.5;
  const petals = (rad, wide, count, off = 0) => list(count, (i) => { const t = ((i + off) * TAU) / count, [q, w] = [Math.cos(t), Math.sin(t)]; return `M0 0C${n(q * rad * 0.5 - w * wide)} ${n(w * rad * 0.5 + q * wide)} ${n(q * rad - w * wide)} ${n(w * rad + q * wide)} ${n(q * rad)} ${n(w * rad)}C${n(q * rad + w * wide)} ${n(w * rad - q * wide)} ${n(q * rad * 0.5 + w * wide)} ${n(w * rad * 0.5 - q * wide)} 0 0Z`; }).join('');
  const plate = c(0, 0, R + 2.6, C.gold, 2.6) + c(0, 0, R, K.white, 1.6) + c(0, 0, R - 2, null, 2.8, K.cobalt, { 'stroke-dasharray': `${n(((R - 2) * TAU) / 24)} ${n(((R - 2) * TAU) / 24)}` }) + p(petals(11, 2.4, 12), K.turq, 0.6) + p(petals(7, 1.8, 12, 0.5), K.cobalt, 0.5) + dots(list(12, (i) => [Math.cos((i * TAU) / 12) * (R - 2), Math.sin((i * TAU) / 12) * (R - 2)]), 2.4, C.red) + ln('M-12 -8Q-8 -13 -2 -14', 1.6, '#fff');
  const hands = (cls) => { const one = (k, deg, d) => (cls ? m(`gc${k}`, p(d, INK, 1)) : at(0, 0, 1, deg, p(d, INK, 1))); return one('h', 60, 'M-1.6 2L-1.8 -5L0 -9.4L1.8 -5L1.6 2Z') + one('m', 330, 'M-1.2 3L-1.3 -9L0 -13.6L1.3 -9L1.2 3Z') + c(0, 0, 2.2, C.red, 1); };

  // --- the wet street, with the lights standing on their heads in it
  let road = p('M-2 124H242V182H-2Z', a.fade([[0, '#4a5aa0'], [0.5, '#3a4a92'], [1, '#2a2f70']]), 2.2);
  const mirror = [[8, C.gold, 5], [22, '#ff8f6a', 6], [40, '#ffd26a', 5], [98, LIT, 10], [120, '#ffc24a', 9], [142, SH, 9], [196, '#ff8f6a', 6], [214, '#ffd26a', 5], [231, C.gold, 5]];
  road += mirror.map(([x, col, w]) => ln(`M${x} 127v7M${x + 1} 138v5M${x - 1} 147v7M${x} 159v5M${x + 1} 170v6`, w, col, { opacity: 0.5 })).join('') + ln('M0 134q12 -3 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0M-6 150q14 -3 28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0M4 168q16 -3 32 0t32 0t32 0t32 0t32 0t32 0t32 0', 1, '#a8c8f0', { opacity: 0.55 });
  const ring = (x, y, w) => e(x, y, w, w * 0.32, null, 1.1, '#dff4ff') + e(x, y, w * 0.5, w * 0.16, null, 0.8, '#dff4ff') + ln(`M${x - 1.6} ${y - 1}l-2 -4M${x + 1.6} ${y - 1}l2 -4M${x} ${y - 1.4}v-4.6`, 1, '#dff4ff');
  road += ring(14, 140, 6) + ring(92, 142, 5) + ring(150, 136, 5) + ring(226, 144, 6) + ring(66, 170, 7) + ring(168, 172, 7) + ring(30, 164, 5) + ring(210, 168, 5);

  // --- wires, crows who saw this coming
  const cr = crow(a);
  const lines = wire([-4, 58], [86, 38], 7, 1) + wire([154, 40], [244, 60], 7, 1) + wire([-4, 64], [84, 44], 8, 0.8) + cr(38, 53, 0.86) + cr(54, 50.4, 0.8) + at(38, 53, 0.86, 0, ln('M3 -8L-1 -24', 1.6) + p('M-14 -22C-12 -31 10 -33 13 -23Q9 -26 6 -23Q3 -26 -1 -23Q-5 -26 -8 -22.6Q-11 -25 -14 -22Z', C.gold, 1.6)) + cr(196, 53.6, [-0.86, 0.86]);
  const lampPost = (x, k) => ln(`M${x} 128V74Q${x} 66 ${x + k * 8} 66`, 4.6) + ln(`M${x} 128V74Q${x} 66 ${x + k * 8} 66`, 2, '#6a8ab8') + c(x + k * 9, 71, 13, a.glow([[0, '#ffe79a', 0.8], [1, '#ffe79a', 0]])) + p(`M${x + k * 9 - 4} 66H${x + k * 9 + 4}L${x + k * 9 + 5} 73H${x + k * 9 - 5}Z`, '#fff3b0', 1.5) + p(`M${x + k * 9 - 5} 66Q${x + k * 9} 61 ${x + k * 9 + 5} 66Z`, C.green, 1.5);

  // --- rain, near and far
  const streaks = (count, len, slant, seed) => list(count, (i) => { const x = ((i * 61 + seed * 17) % 262) - 8, y = ((i * 37 + seed * 29) % 190) - 10; return `M${x} ${y}l${n(-slant)} ${len}`; }).join('');
  const farRain = ln(streaks(70, 8, 2.4, 1), 0.7, '#dff0ff', { opacity: 0.6 }), nearRain = ln(streaks(34, 15, 4.6, 5), 1.3, '#eefaff', { opacity: 0.75 });

  // --- umbrellas
  const brolly = (one, two, rib = INK) => p('M-30 0C-28 -17 -14 -25 0 -25C14 -25 28 -17 30 0Q25 -5 20 0Q15 -5 10 0Q5 -5 0 0Q-5 -5 -10 0Q-15 -5 -20 0Q-25 -5 -30 0Z', one, 2.8) + p('M-20 0Q-17 -18 0 -25Q-7 -16 -10 0Q-15 -5 -20 0ZM0 0Q4 -14 0 -25Q9 -16 10 0Q5 -5 0 0ZM20 0Q18 -18 0 -25C14 -25 28 -17 30 0Q25 -5 20 0Z', two, 1.1, rib) + p('M8 -24C20 -21 28 -13 30 0Q25 -5 20 0Q19 -14 8 -24Z', '#3a1050', 0, INK, { opacity: 0.28 }) + ln('M-24 -8Q-20 -17 -9 -21', 1.8, '#fff') + ln('M0 -25v-4', 2.4);
  const stick = (x, y, y2) => ln(`M${x} ${y}V${y2}`, 3.6) + ln(`M${x} ${y}V${y2}`, 1.6, '#e8c07a');
  const flowerTop = (one, dot) => brolly(one, light(one, 0.35)) + dots([[-22, -8], [-13, -14], [-4, -18], [7, -17], [16, -11], [-15, -6], [-5, -9], [5, -8], [14, -5], [24, -6]], 3, dot);

  // --- people who waited four months for this
  const lady = (o) => person(a, { x: 52, y: 157, s: 0.8, line: 2.6, lady: 1, dupatta: C.pink, cloth: '#ffb21c', legs: C.pink, turn: 0.4, look: [0.8, -0.9], mouth: 'grin', eyes: 'open', skin: C.skin[2], arms: { l: [-20, -30, 'fist'], r: [15, -62, 'fist'] }, ...o });
  const sir = (o) => person(a, { x: 192, y: 158, s: 0.84, line: 2.6, cloth: '#eaf4ff', legs: '#cfe0f5', vest: '#7a4fd0', turn: -0.4, look: [-0.8, -0.9], stache: 'thick', hair: 'short', mouth: 'smile', eyes: 'open', belly: 0.5, skin: C.skin[1], arms: { l: [-16, -62, 'fist'], r: [22, -32, 'fist'] }, ...o });
  const kid = (o) => person(a, { x: 122, y: 163, s: 0.72, line: 2.5, kid: 1, cloth: '#ff5a4a', legs: '#fff3da', hair: 'curly', turn: 0, look: [0, -1], mouth: 'tongue', eyes: 'happy', skin: C.skin[0], shoe: C.gold, feet: [[-9, 0], [9, -8]], arms: { l: [-30, -72, 'open'], r: [30, -76, 'open'] }, ...o });
  const puddle = e(122, 164, 32, 7, '#8fc4e8', 1.8) + e(118, 163, 20, 3.6, '#dff4ff') + drop(92, 154, 0.9, -40) + drop(98, 146, 0.7, -20) + drop(150, 152, 0.9, 40) + drop(145, 143, 0.7, 25) + drop(86, 162, 0.7, -70) + drop(158, 161, 0.7, 70);
  const nanny = at(222, 170, 0.92, 0, goat(a)(0, 0, [-1, 1]) + p('M-24 -20Q-22 -32 -14 -33Q-4 -34 -2 -21Q-12 -27 -24 -20Z', '#5fc0e8', 1.8) + ln('M-20 -26q6 -4 12 -2', 1.2, '#fff'));
  const lost = at(88, 172, 0.9, 0, p('M-9 1Q-11 -3 -6 -3.6Q2 -3 8 -2Q10 1 7 2Z', C.green, 1.4) + p('M-4 -3.4Q-1 -8 4 -2.6', null, 1.8, '#fff')) + at(20, 158, 1.1, 0, p('M-9 0L-6 -1H7L10 0L6 5H-6Z', '#fff', 1.6) + p('M0 -1L-1 -10L7 -1Z', '#fff', 1.4) + ln('M-6 2h12', 0.8, K.shade));
  const shade2 = e(52, 158, 22, 4.4, '#1b1f56', 0, INK, { opacity: 0.4 }) + e(192, 159, 22, 4.4, '#1b1f56', 0, INK, { opacity: 0.4 });
  if (!egg) {
    a.save(back + lines + lampPost(74, -1) + lampPost(168, 1) + tower + at(...D, 1, 0, plate + hands()) + farRain + road + shade2 + puddle + stick(64, 84, 118) + lady({}) + at(64, 86, 1.08, 5, flowerTop('#1fb5c9', '#fff3da')) + stick(178, 80, 116) + sir({}) + at(178, 84, 1.12, -5, brolly('#e4382b', '#ffc93a')) + kid({}) + nanny + lost + nearRain);
    return;
  }
  // The joke: rain in Multan rings one bell only. The clock opens and out comes the man with the pakoras.
  const pakora = a.stamp(p('M-6 1C-8 -3 -5 -6 -2 -5C0 -8 5 -7 5 -4C8 -4 8 1 5 2C4 5 -1 5 -2 4C-4 5 -6 4 -6 1Z', '#e08a24', 1.7) + p('M0 4C3 2 5 -2 4 -5C8 -4 8 1 5 2C4 4 2 5 0 4Z', '#a84a12') + ln('M-4 -1q1 -2 3 -2M-1 2q1 -1 2 0', 1.3, '#ffd37a') + dots([[2, -2], [-3, 2]], 1.3, '#4a9a3a'));
  const chacha = person(a, { x: 0, y: 0, s: 0.86, line: 2.9, feet: null, cloth: '#fff3da', vest: '#c62f5a', hat: 'topi', hatColor: '#1f8a5c', stache: 'handlebar', beard: 'stubble', skin: C.skin[1], turn: -0.2, look: [-0.4, 0.8], eyes: 'wide', mouth: 'shout', belly: 0.6, nose: 1.2, arms: { l: [-24, -34, 'fist'], r: [24, -34, 'fist'] } });
  const tray = e(0, -24, 31, 9, '#d5dde3', 2.8) + e(0, -25, 26, 6.4, '#8a94a8', 1.2) + [[-18, -26], [-9, -23], [2, -22], [12, -23], [20, -26], [-13, -31], [-3, -30], [8, -31], [16, -32], [-7, -37], [3, -38], [11, -38], [-1, -44]].map(([x, y], i) => pakora(x, y, 1.1, i * 47)).join('') + ln('M-27 -40q-4 -5 0 -9t0 -8M-21 -46q-4 -5 0 -9M27 -40q4 -5 0 -9t0 -8', 2.6, '#fff', { opacity: 0.8 });
  const coil = ln(list(9, (i) => { const t = i / 8, x = D[0] + 20 * t, y = D[1] + 44 * t, w = 5 + 7 * t; return `M${n(x - w)} ${n(y)}a${n(w)} ${n(w * 0.4)} 0 1 0 ${n(w * 2)} 0a${n(w)} ${n(w * 0.4)} 0 1 0 ${n(-w * 2)} 0`; }).join(''), 4) + ln(list(9, (i) => { const t = i / 8, x = D[0] + 20 * t, y = D[1] + 44 * t, w = 5 + 7 * t; return `M${n(x - w)} ${n(y)}a${n(w)} ${n(w * 0.4)} 0 1 0 ${n(w * 2)} 0a${n(w)} ${n(w * 0.4)} 0 1 0 ${n(-w * 2)} 0`; }).join(''), 1.8, '#e8f0f5');

  const FALLS = [[30, 1150], [46, 1300], [60, 1220], [72, 1450], [88, 1180], [100, 1380], [156, 1240], [170, 1420], [184, 1200], [200, 1340], [214, 1260], [228, 1460], [16, 1420], [122, 1500]];
  const parts = {};
  const shower = FALLS.map(([x, ms], i) => { parts[`gcp${i}`] = { o: [x, 0], e: 'linear', k: [[0, { o: 0, y: -14, r: 0 }], [ms - 10, { o: 0 }], [ms, { o: 1 }], [ms + 420, { y: 150 + (i % 4) * 8, r: i % 2 ? 300 : -260, o: 1 }], [ms + 440, { o: i % 3 ? 0 : 1 }]] }; return m(`gcp${i}`, pakora(x, 0, 1.15)); }).join('');
  const css = act(2600, {
    gch: { k: [[0, { r: 60 }], [120, { r: 60 }], [520, { r: 120 }]] },
    gcm: { k: [[0, { r: -30 }], [120, { r: -30 }], [520, { r: 360 }]] },
    gctow: { o: [120, 124], k: [[0, { sx: 1, sy: 1 }], [520, { sx: 1, sy: 1 }], [600, { sx: 1.06, sy: 0.94 }], [690, { sx: 0.95, sy: 1.06 }], [780, { sx: 1.05, sy: 0.95 }], [900, { sx: 0.99, sy: 1.02 }], [1010, { sx: 1, sy: 1 }]] },
    gcdoor: { o: [D[0] - 18, D[1]], k: [[0, { sx: 1 }], [690, { sx: 1, e: JUMP }], [840, { sx: -0.42 }], [920, { sx: -0.3 }], [1000, { sx: -0.36 }]] },
    gchole: show(690),
    gccoil: { o: D, k: [[0, { o: 0, sy: 0.1 }], [740, { o: 0 }], [750, { o: 1, e: JUMP }], [950, { sy: 1.15 }], [1070, { sy: 0.86 }], [1190, { sy: 1.06 }], [1320, { sy: 1 }], [1900, { sy: 1.04 }], [2250, { sy: 0.97 }]] },
    gcman: { o: [147, 104], k: [[0, { o: 0, x: -27, y: -56, s: 0.2, r: 0 }], [740, { o: 0 }], [750, { o: 1, e: JUMP }], [950, { x: 0, y: 8, s: 1.1, r: 6 }], [1070, { y: -8, s: 0.96, r: -5 }], [1190, { y: 3, s: 1.02, r: 3 }], [1320, { y: 0, s: 1, r: 0 }], [1900, { y: 2, r: -2 }], [2250, { y: -2, r: 2 }], [2600, { y: 0, r: 0 }]] },
    gcrain: { k: [[0, { o: 1, x: 0, y: 0 }], [260, { x: -5, y: 16 }], [270, { x: 0, y: 0 }], [530, { x: -5, y: 16 }], [540, { x: 0, y: 0 }], [800, { x: -5, y: 16 }], [810, { x: 0, y: 0 }], [1080, { x: -5, y: 16, o: 1 }], [1500, { o: 0.45 }]] },
    gcu1: { o: [64, 107], k: [[0, { r: 0, y: 0 }], [1150, { r: 0, e: JUMP }], [1330, { r: 188, y: -4 }], [1420, { r: 180, y: 0 }], [1700, { y: 3 }], [1900, { y: 0 }]] },
    gcu2: { o: [178, 106], k: [[0, { r: 0, y: 0 }], [1210, { r: 0, e: JUMP }], [1390, { r: -188, y: -4 }], [1480, { r: -180, y: 0 }], [1760, { y: 3 }], [1960, { y: 0 }]] },
    gcfill1: { o: [64, 126], k: [[0, { s: 0, o: 0 }], [1560, { s: 0, o: 0 }], [1570, { o: 1 }], [2050, { s: 1 }]] },
    gcfill2: { o: [178, 126], k: [[0, { s: 0, o: 0 }], [1620, { s: 0, o: 0 }], [1630, { o: 1 }], [2120, { s: 1 }]] },
    gca: hide(1000), gcb: show(1000),
    gckid: { o: [122, 163], k: [[0, { y: 0, sx: 1, sy: 1 }], [160, { y: -7 }], [320, { y: 0 }], [480, { y: -7 }], [640, { y: 0 }], [1500, { y: 0 }], [1620, { y: -14, e: FALL }], [1760, { y: 0, sx: 1.08, sy: 0.92 }], [1860, { sx: 1, sy: 1 }], [2050, { y: -9, e: FALL }], [2180, { y: 0 }], [2380, { y: -6, e: FALL }], [2500, { y: 0 }]] },
    gcbite: pop(1700, [122, 113]),
    gcding: { o: D, k: [[0, { o: 0, s: 0.8 }], [530, { o: 0 }], [540, { o: 1 }], [700, { s: 1.25 }], [900, { s: 1.4, o: 0 }]] },
    ...parts,
  });
  const heapOf = (x, y) => at(x, y, 1, 0, [[-18, -1], [-9, 1], [0, 2], [9, 1], [18, -1], [-13, -6], [-4, -6], [5, -6], [13, -6], [-7, -13], [2, -13], [9, -12], [0, -19]].map(([u, v], i) => pakora(u, v, 1.05, i * 61)).join(''));

  const ringing = ln('M96 30l-9 -6M92 46h-11M96 62l-9 6M144 30l9 -6M148 46h11M144 62l9 6', 4.4) + ln('M96 30l-9 -6M92 46h-11M96 62l-9 6M144 30l9 -6M148 46h11M144 62l9 6', 2, C.gold);
  a.save(
    back + lines + lampPost(74, -1) + lampPost(168, 1) + m('gctow', tower + at(...D, 1, 0, plate) + m('gchole', c(...D, R + 1, '#2a1a4a', 2) + c(D[0], D[1], R - 4, '#ff9a3a', 0, INK, { opacity: 0.5 })) + m('gcdoor', at(...D, 1, 0, plate + hands(true)))) + m('gcding', ringing) + farRain + road + shade2 + puddle +
      m('gccoil', coil) + m('gcman', at(147, 113, 1, 0, chacha + tray)) +
      m('gca', lady({}) + sir({})) + m('gcb', lady({ eyes: 'happy', mouth: 'shout', look: [0.6, -1] }) + sir({ eyes: 'wide', mouth: 'grin', look: [-0.8, -1] })) + m('gcfill1', heapOf(65, 124)) + m('gcu1', stick(64, 84, 118) + at(64, 86, 1.08, 5, flowerTop('#1fb5c9', '#fff3da'))) + m('gcfill2', heapOf(178, 124)) + m('gcu2', stick(178, 80, 116) + at(178, 84, 1.12, -5, brolly('#e4382b', '#ffc93a'))) +
      m('gckid', kid({ mouth: 'shout' }) + m('gcbite', pakora(122, 113, 1.35, 20))) + nanny + lost + shower + m('gcrain', nearRain),
    css,
  );
});

// ===== Shah Shams Park: a spring morning on the lake, and love at first sight =====
place('shah-shams-park', 71, (a, egg) => {
  const PL = '#4a6a8a';
  // --- mint and rose sky, the big wheel, blossom trees
  let back = r(0, 0, 240, 100, a.fade([[0, '#8fdcf0'], [0.5, '#d9f4e4'], [0.85, '#ffd9e0']])) + cloud(a, 42, 16, 0.6, '#ffffff', '#ff9ab8') + cloud(a, 226, 20, 0.5, '#ffffff', '#ff9ab8') + cloud(a, 122, 9, 0.4, '#ffffff', '#ff9ab8') + bird(66, 30, 0.8, PL) + bird(76, 35, 0.6, PL);
  const W0 = [180, 45], R = 35;
  const spoke = (k, rad) => [W0[0] + Math.cos((k * TAU) / 12) * rad, W0[1] + Math.sin((k * TAU) / 12) * rad];
  const cabin = (k, col) => { const [x, y] = spoke(k, R); return at(x, y, 1, 0, ln('M0 0V3', 1.6, PL) + p('M-6 5Q0 -1 6 5Z', light(col, 0.3), 1.1, PL) + p('M-6 7.6H6Q6 13.6 0 13.6Q-6 13.6 -6 7.6Z', col, 1.1, PL) + ln('M-5 5V8M5 5V8', 0.8, PL) + dots([[-2.4, 6.4], [2.4, 6.4]], 2.6, '#a8683a')); };
  const cols = [C.red, C.gold, C.green, C.blue, C.pink, '#8a5fe0'];
  const big = ln(`M${W0[0]} ${W0[1]}L156 92M${W0[0]} ${W0[1]}L204 92`, 4.4, PL) + ln(`M${W0[0]} ${W0[1]}L156 92M${W0[0]} ${W0[1]}L204 92`, 2.2, '#ffb0c8') + c(...W0, R, null, 3.4, PL) + c(...W0, R, null, 1.6, '#ff8fb0') + c(...W0, R - 5, null, 1.2, PL) + ln(list(12, (k) => `M${W0.join(' ')}L${spoke(k, R).map(n).join(' ')}`).join(''), 1.1, PL) + ln(list(12, (k) => `M${spoke(k, R - 5).map(n).join(' ')}L${spoke(k + 0.5, R).map(n).join(' ')}L${spoke(k + 1, R - 5).map(n).join(' ')}`).join(''), 0.7, PL) + dots(list(24, (k) => spoke(k / 2, R)), 2.4, '#fff3a0') + c(...W0, 6, C.gold, 1.6, PL) + c(...W0, 2.6, C.red, 1, PL) + list(12, (k) => cabin(k, cols[k % 6])).join('');
  const blossom = (x, y, s, one, two) => at(x, y, s, 0, ln('M0 0Q-2 -12 1 -20M0 -12l-7 -8M0 -14l8 -8', 4.4, PL) + ln('M0 0Q-2 -12 1 -20M0 -12l-7 -8M0 -14l8 -8', 2.4, '#b87a5a') + p(tufts([[-18, -22], [-20, -34], [-10, -44], [2, -46], [14, -42], [21, -32], [17, -20], [4, -16], [-8, -16]], 6, 2.4), one, 1.4, PL) + dots(list(26, () => { const t = a.between(0, TAU), q = Math.sqrt(a.rand()); return [Math.cos(t) * 17 * q, -31 + Math.sin(t) * 12 * q]; }), 3.2, two) + dots(list(12, () => { const t = a.between(0, TAU), q = Math.sqrt(a.rand()); return [Math.cos(t) * 15 * q, -34 + Math.sin(t) * 9 * q]; }), 2, '#fff'));
  back += p('M-2 78Q40 66 96 74T242 72V100H-2Z', '#a8dca0', 1.2, PL) + big + blossom(12, 84, 0.96, '#ff9ac0', '#ffd0e0') + blossom(112, 82, 0.62, '#8fd08a', '#c8f0a0') + blossom(228, 82, 0.8, '#ff9ac0', '#ffd0e0') + blossom(138, 81, 0.54, '#ffc06a', '#ffe6a0');
  // a long slide for short legs
  back += p('M34 82V48H47V82', null, 2.2, PL) + p('M34 82V48M47 82V48M34 56H47M34 64H47M34 72H47', null, 1.6, C.red) + p('M32 48L40.5 39L49 48Z', C.gold, 1.3, PL) + p('M46 50C56 52 56 66 66 70C74 73 78 78 80 83L74 84C70 78 66 76 60 74C50 70 52 58 45 56Z', K.turq, 1.4, PL) + ln('M48 52C56 55 55 68 65 72C71 74 74 78 76 82', 1, '#fff') + small(a, { x: 60, y: 76, s: 0.23, line: 1, kid: 1, feet: 'sit', cloth: C.red, mouth: 'shout', arms: { l: [-24, -76, 'open'], r: [24, -76, 'open'] } });
  // the far bank: flowerbeds, a picnic, the balloon man
  let bank = p('M-2 82Q60 77 120 80T242 79V98H-2Z', '#7fcf7a', 1.6, PL) + ln(comb(a, 120, 87, 124, 5, 60, 3, -90), 0.9, '#3f9a5a') + [6, 18, 90, 102, 206, 218].map((x, i) => dots([[x, 86], [x + 4, 88], [x + 8, 86], [x + 2, 90], [x + 6, 91]], 3.2, cols[i % 6]) + dots([[x, 86], [x + 4, 88], [x + 8, 86], [x + 2, 90], [x + 6, 91]], 1.1, '#fff3a0')).join('');
  bank += p('M-2 93Q60 89 120 92T242 91V97Q180 95 120 97T-2 98Z', '#f0dcb0', 1.3, PL) + ln(list(24, (i) => `M${4 + i * 10} ${92.4 - Math.sin(i / 3) * 1}v3.6`).join(''), 0.8, '#b8946a');
  bank += small(a, { x: 234, y: 92, s: 0.36, line: 1.4, cloth: '#fff3da', hat: 'topi', hatColor: C.red, turn: -0.5, stache: 'thick', arms: { l: [-18, -78, 'fist'] } }) + ln('M228 64L214 44M228 64L220 38M228 64L228 36M228 64L234 42M228 64L222 48', 0.7, PL) + [[213, 40, C.red], [220, 34, C.gold], [229, 31, C.blue], [236, 38, C.pink], [222, 45, C.green]].map(([x, y, col]) => e(x, y, 4.6, 5.4, col, 1.1) + ln(`M${x - 2} ${y - 2}q.4 -1.6 1.6 -2`, 0.9, '#fff')).join('');

  // --- the lake
  const water = a.fade([[0, '#8fe4dc'], [0.4, '#3fbfd0'], [1, '#1f8fb8']]);
  let lake = p('M-2 96Q60 92 120 95T242 94V182H-2Z', water, 1.8) + p('M150 97H210L200 120H160Z', '#ffb0c8', 0, INK, { opacity: 0.35 }) + p('M-2 98H34L26 114H4Z', '#ff9ac0', 0, INK, { opacity: 0.4 });
  lake += ln(list(22, (i) => { const x = (i * 71) % 236, y = 102 + ((i * 31) % 74); return `M${x} ${y}q4 -2.4 8 0t8 0`; }).join(''), 1.2, '#d9fbf4', { opacity: 0.8 }) + ln(list(14, (i) => { const x = (i * 53 + 20) % 232, y = 106 + ((i * 43) % 70); return `M${x} ${y}q3 2 6 0t6 0`; }).join(''), 1.2, '#147a9a', { opacity: 0.55 });
  const glint = (d) => p(d, '#ffffff', 0, INK, { opacity: 0.45 });
  lake += glint('M22 131H86L80 135H84L74 139H80L66 144H36L28 139H34L24 135H30Z') + glint('M92 133H208L200 138H206L190 143H198L176 149H124L108 143H116L98 138H106Z') + p('M92 136q-4 6 2 8t-1 9q4 5 9 0t-1 -8q4 -5 0 -9Z', '#fff', 0, INK, { opacity: 0.45 });

  // --- feathers
  const FEA = '#c3d3ee';
  const neckOf = (pts, half) => a.solid(tube(pts, half), '#ffffff', { w: 3, sh: FEA, dx: -2.4, dy: -0.6 });
  /** The real one, looking right, waterline on 0,0. */
  const cobBody = a.solid('M-36 0C-44 -10 -44 -22 -50 -31C-40 -32 -34 -30 -28 -27C-16 -34 2 -33 14 -26C26 -20 30 -8 24 0C10 5 -22 5 -36 0Z', '#ffffff', { w: 3.2, sh: FEA, dx: -3, dy: -4, inside: ln('M-42 -28q4 3 6 8M-38 -29q4 4 5 9', 1, '#8fa8d0') }) + p('M12 -20C2 -30 -16 -30 -26 -24C-32 -28 -38 -30 -44 -29C-40 -25 -38 -22 -36 -18C-38 -18 -40 -18 -42 -17C-36 -13 -32 -9 -26 -7C-14 -2 6 -4 12 -20Z', '#ffffff', 2) + ln('M8 -18Q-4 -10 -20 -11M4 -23Q-10 -17 -28 -18M-4 -26Q-16 -23 -30 -25M-14 -6q-4 1 -8 -1', 1.2, '#8fa8d0');
  const cobNeck = neckOf([[14, -10], [27, -22], [25, -38], [16, -50], [16, -64], [27, -71]], [9, 8, 6.6, 6, 6, 6.6]) + p('M4 -24C10 -28 20 -26 25 -18C24 -8 16 -4 8 -8Z', '#fff');
  const cobHead = (mode) => a.solid('M18 -70C18 -79 28 -83 35 -79C40 -76 41 -70 38 -66C33 -62 20 -61 18 -70Z', '#ffffff', { w: 2.8, sh: FEA, dx: -2, dy: -2 }) + p('M37 -76C43 -76 50 -73 53 -69Q53 -66 48 -66C43 -65 38 -65 36 -67Z', '#ff8a2a', 2) + p('M35 -77Q39 -80 41 -76L38 -70Q34 -70 35 -77Z', INK) + ln('M39 -69.4Q45 -70.4 51 -68.6', 1.1) + e(28, -68, 3, 2, C.pink, 0, INK, { opacity: 0.55 }) + (mode === 'love' ? heart(31, -74.6, 0.52, 0, C.red, 1.6) : ln('M27 -73Q30.6 -78 34 -74', 2.2)) + ln('M27 -80q3 -3 7 -1.6', 1.6);
  /** The other one: fibreglass, pedals, one careful owner. Looks left, waterline on 0,0. */
  const featherOf = (x, y, w, h, one, two) => p(`M${x} ${y}C${x + w * 0.5} ${y - h * 0.7} ${x + w} ${y - h * 0.5} ${x + w * 1.1} ${y}C${x + w} ${y + h * 0.4} ${x + w * 0.5} ${y + h * 0.5} ${x} ${y}Z`, one, 1.3) + ln(`M${x + w * 0.2} ${y - 0.4}Q${x + w * 0.6} ${y - h * 0.3} ${x + w} ${y - 0.2}`, 1.1, two);
  const hullD = 'M-52 -8C-54 -22 -46 -32 -34 -32H44C50 -36 58 -42 66 -42C64 -34 64 -28 62 -20C60 -8 52 2 40 3H-34C-46 3 -52 0 -52 -8Z';
  const hull = a.solid(hullD, '#ffffff', { w: 3.6, sh: FEA, dx: -3, dy: -4, inside: p('M-56 -5H66V6H-56Z', C.red) + ln('M-56 -5.6H66', 1.8, C.gold) + ln('M-54 0q3 -3 6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0', 1.3, '#ffd9a0') }) + [[16, -13, 34, 16, C.blue, '#bfe0ff'], [4, -13, 34, 17, '#1fa35a', '#bff0c0'], [-10, -13, 34, 18, C.gold, '#fff0b0'], [-24, -13, 34, 20, C.pink, '#ffd0e4'], [-36, -13, 32, 21, K.turq, '#d9fbff']].map((q) => featherOf(...q)).join('') + c(-32, -13, 5, C.gold, 1.6) + c(-32, -13, 2, C.red, 0.7) + ln('M-46 -27H40', 1.1, K.cobalt, { 'stroke-dasharray': '.1 3.4' });
  const boatNeck = neckOf([[-42, -20], [-52, -36], [-47, -54], [-38, -66], [-38, -80], [-48, -87]], [11, 9, 7.6, 7, 6.8, 7]) + ln('M-52 -26L-36 -22M-59 -36L-43 -36', 1.8, K.turq) + dots([[-48, -30], [-52, -31], [-44, -29.4]], 2, C.red);
  const boatHead = (mode) => a.solid('M-38 -86C-37 -96 -48 -101 -56 -97C-62 -94 -63 -87 -60 -82C-54 -77 -39 -76 -38 -86Z', '#ffffff', { w: 3, sh: FEA, dx: -2, dy: -2 }) + p('M-58 -93C-65 -93 -73 -90 -76 -85Q-76 -82 -71 -82C-65 -81 -60 -81 -57 -83Z', '#ff8a2a', 2.2) + p('M-56 -94Q-60 -97 -62 -93L-59 -86Q-55 -86 -56 -94Z', INK) + ln('M-60 -86.4Q-67 -87.4 -74 -84.6', 1.2) + e(-48, -84, 3.4, 2.2, C.pink, 0, INK, { opacity: 0.6 }) + (mode === 'shy' ? ln('M-54 -89Q-50 -85 -46 -89.6M-53.6 -88l-2 2M-50 -86.6v2.4M-46.4 -88.4l2 1.6', 1.8) : e(-50, -90, 3.8, 4.2, '#fff', 1.6) + c(-51.4, -89.6, 2.3, K.cobalt) + c(-51.8, -89.8, 1.2, INK) + c(-52.4, -91, 0.7, '#fff') + ln('M-54 -92Q-50 -96.6 -46 -92.6M-46 -92.8l3 -1.4M-47 -94.6l2.4 -2.4M-50 -95.4l.6 -3', 1.6)) +
    p('M-55 -98L-58 -108L-52 -103.4L-48.6 -110L-45.6 -103L-39.6 -106.4L-42 -96Q-48 -100 -55 -98Z', C.gold, 1.8) + dots([[-58, -108], [-48.6, -110.4], [-39.6, -106.6]], 2.8, INK) + dots([[-58, -108], [-48.6, -110.4], [-39.6, -106.6]], 1.7, C.red);

  // --- the family that only wanted a round of the lake
  const family = (scared) => {
    const mood = (o) => (scared ? { eyes: 'wide', mouth: 'shout', brow: 0 } : o);
    const floss = p(tufts([[-9, -8], [-11, -18], [-4, -26], [6, -25], [11, -16], [8, -7], [0, -4]], 5, 2), '#ff9ad0', 1.7) + ln('M-5 -14q3 -4 6 0t6 0M-3 -20q3 -3 6 0', 1.2, '#fff');
    return person(a, { x: 42, y: 1, s: 0.5, line: 2.1, kid: 1, feet: null, cloth: C.gold, hair: 'curly', turn: -0.4, look: [-1, 0], skin: C.skin[0], arms: { l: scared ? [-24, -84, 'open'] : [-15, -40, 'fist'], r: [24, -66, 'fist'] }, ...mood({ eyes: 'happy', mouth: 'grin' }) }) + at(56, -34, 0.84, 0, ln('M0 6V-6', 2) + floss) +
      person(a, { x: 15, y: 3, s: 0.62, line: 2.4, lady: 1, dupatta: '#1fb58a', feet: null, cloth: '#ff6a5a', turn: -0.45, look: [-1, 0], skin: C.skin[2], arms: { l: scared ? [-22, -82, 'open'] : [-14, -44, 'fist'], r: scared ? [22, -82, 'open'] : [15, -38, 'fist'] }, ...mood({ eyes: 'open', mouth: 'smile' }) }) +
      person(a, { x: -14, y: 3, s: 0.64, line: 2.4, feet: null, cloth: '#5b7fe0', hair: 'quiff', stache: 'thick', turn: -0.5, look: [-1, 0], belly: 0.5, skin: C.skin[1], arms: { l: scared ? [-27, -80, 'open'] : [-27, -44, 'fist'], r: scared ? [25, -80, 'open'] : [18, -36, 'fist'] }, ...(scared ? { eyes: 'wide', mouth: 'shout' } : { glasses: 'dark', mouth: 'grin' }) });
  };
  const wheelSpray = drop(64, -8, 0.8, 50) + drop(70, -15, 0.7, 40) + drop(72, -4, 0.7, 70) + ln('M58 -2q8 -6 14 0M60 4q8 -3 14 1', 1.8, '#fff');
  const splashLine = (x0, x1, y) => ln(`M${x0} ${y}${list(Math.round((x1 - x0) / 8), () => 'q2 -2.6 4 0t4 0').join('')}`, 2.2, '#fff');

  // --- ducks, lilies and the old gossips of the lake
  const duck = a.stamp(a.solid('M-11 0C-13 -5 -15 -7 -17 -10C-12 -10 -9 -9 -6 -9C-2 -9 1 -10 3 -12C2 -18 6 -21 10 -20C14 -19 15 -15 13 -12C16 -7 14 0 8 1C2 2 -7 2 -11 0Z', '#ffd84a', { w: 1.8, sh: '#e0952a', hi: '#fff6b8', dx: -1.4, dy: -1.6 }) + p('M13.6 -17Q18 -17 20 -14.4Q18 -13 13.4 -13.4Z', '#ff7a2a', 1.3) + c(10, -16.4, 1.1, INK) + p('M-6 -6Q0 -8 4 -5Q2 -1 -4 -2Z', '#ffb52e', 1.1));
  const pad = (x, y, s) => at(x, y, s, 0, p('M1 0L13 -2.8A14 5.6 0 1 0 13 2.8Z', '#3fae62', 1.6) + p('M-10 -2Q-4 -5 4 -4.4Q-4 -2.6 -10 -2Z', '#8fe08a') + ln('M0 0L-9 0M0 0L-6 3M0 0L-3 -3.4M0 0L3 3.6', 0.9, '#1f7a4a'));
  const lotus = (x, y, s) => at(x, y, s, 0, p('M0 0C-12 1 -15 -5 -14 -8C-9 -8 -4 -4 0 0ZM0 0C12 1 15 -5 14 -8C9 -8 4 -4 0 0Z', '#ff8fc0', 1.6) + p('M0 0C-9 -3 -10 -11 -7 -14C-3 -11 0 -6 0 0ZM0 0C9 -3 10 -11 7 -14C3 -11 0 -6 0 0Z', '#ffb0d4', 1.6) + p('M0 0C-6 -5 -5 -13 0 -17C5 -13 6 -5 0 0Z', '#ffe0ee', 1.6) + dots([[0, -3]], 2.4, C.gold));
  const frog = at(37, 158, 1, 0, p('M-10 0C-12 -7 -7 -11 0 -11C7 -11 12 -7 10 0Q0 3 -10 0Z', '#7fd04a', 1.9) + c(-5, -11.4, 3.4, '#7fd04a', 1.6) + c(5, -11.4, 3.4, '#7fd04a', 1.6) + dots([[-4.4, -11.6], [5.6, -11.6]], 2.4, INK) + ln('M-6 -5Q0 -1 6 -5', 1.4) + p('M-9 1Q-14 1 -14 -2Q-11 -3 -8 -1ZM9 1Q14 1 14 -2Q11 -3 8 -1Z', '#7fd04a', 1.4) + dots([[-7, -4], [7, -4]], 2, '#ff9ab0'));
  const front = pad(37, 159, 1.3) + frog + pad(66, 170, 1.1) + lotus(66, 168, 0.8) + pad(206, 166, 1.3) + lotus(206, 163, 0.95) + pad(226, 152, 0.9) + pad(12, 172, 1) + p('M140 166C134 160 142 154 150 158C156 150 166 156 162 163L168 160L167 169L161 166C154 172 146 171 140 166Z', '#ff8a3a', 1.8) + dots([[146, 162]], 1.8, INK) + ln('M152 160q2 3 0 6M156 159q2 3 0 7', 1, '#ffd0a0');
  const COB = [44, 128], BOAT = [148, 131];
  const cobS = 0.98, boatS = 0.98;
  const hearts = heart(74, 38, 0.95, -10) + heart(66, 24, 0.62, 10, C.red);
  const ducks = duck(20, 143, 0.78) + duck(-2, 146, 0.7);
  if (!egg) {
    a.save(back + bank + lake + at(...BOAT, boatS, 0, family(false) + hull + boatNeck + boatHead('open') + wheelSpray) + splashLine(98, 206, 134) + at(...COB, cobS, 0, cobBody + cobNeck + cobHead('love')) + splashLine(8, 72, 130) + hearts + ducks + front);
    return;
  }
  // The joke: he has waited all spring. There will be a wedding, and nobody asked the family in the boat.
  const garlandOf = (cx, cy, rx, ry, count, from = 0, to = TAU) => { const q = list(count, (i) => { const t = from + ((to - from) * i) / (count - 1); return [cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]; }); return dots(q, 7, INK) + dots(q.filter((_, i) => i % 3 !== 0), 5.4, C.gold) + dots(q.filter((_, i) => i % 3 === 0), 5.4, '#ff5a3a') + dots(q.map(([x, y]) => [x - 0.8, y - 0.9]), 1.6, '#fff0a0'); };
  const haar = garlandOf(0, 0, 13, 17, 18) + p('M-3 17h6l2 9l-5 -3l-5 3Z', C.red, 1.5);
  const veil = a.solid('M-34 -78C-32 -96 -42 -108 -54 -104C-62 -101 -62 -94 -58 -91C-52 -96 -46 -94 -45 -86C-44 -72 -30 -62 -28 -44C-24 -40 -18 -44 -16 -50C-24 -58 -34 -66 -34 -78Z', '#e0243a', { w: 2.6, sh: '#8a0f2a', hi: '#ff8a80', inside: dots([[-40, -96], [-47, -101], [-38, -86], [-36, -76], [-30, -66], [-26, -56], [-22, -48]], 2, C.gold) }) + ln('M-58 -91C-52 -96 -46 -94 -45 -86C-44 -72 -30 -62 -28 -44', 2, C.gold, { 'stroke-dasharray': '.1 2.8' }) + c(-55, -96.6, 2, C.gold, 1) + c(-55, -96.6, 0.8, C.red);
  const groom = p('M17 -76C12 -88 22 -97 31 -95C41 -94 44 -84 39 -77C33 -82 24 -82 17 -76Z', C.red, 2.4) + ln('M16 -80Q28 -92 41 -82M18 -86Q30 -94 40 -88M22 -92Q32 -92 38 -80', 1.2, C.gold) + p('M35 -94C33 -104 38 -109 43 -109C42 -105 43 -98 38 -92Z', '#fff', 1.7) + c(36, -91, 2.6, C.gold, 1.2) + ln('M22 -78v12M25 -80v15M36 -79v5M39.6 -77v4', 2.6) + ln('M22 -78v12M25 -80v15M36 -79v5M39.6 -77v4', 1.4, C.gold, { 'stroke-dasharray': '.1 2' });
  const dhol = (inner) => inner + p('M4 -8L16 -11L18 -2L6 1Z', C.red, 1.5) + e(17, -6.4, 2.4, 4.8, '#fff3da', 1.4) + ln('M7 -8.6l2 8.4M11 -9.8l2 8.6', 0.9, C.gold);
  const party = [[26, 144, 1], [4, 149, 1.05], [-18, 145, 0.95]].map(([x, y, s], i) => m(`ssd${i}`, at(x, y, s, 0, (i === 1 ? dhol(duck(0, 0)) : duck(0, 0)) + (i === 0 ? ln('M20 -14.6L31 -18', 2.4) + ln('M20 -14.6L31 -18', 1.2, C.gold) + p('M29 -21L38 -24L38 -14L31 -15.6Z', C.gold, 1.5) : '') + (i === 2 ? p('M4 -19Q3 -25 9 -26Q15 -25 14.6 -19Q9 -22 4 -19Z', C.pink, 1.4) : '')))).join('');
  const parts = {};
  const petals = list(16, (i) => { const x = 14 + ((i * 47) % 214), t0 = 1500 + ((i * 97) % 600); parts[`ssp${i % 16}`] = { o: [x, 0], e: 'linear', k: [[0, { o: 0, y: -8, x: 0, r: 0 }], [t0, { o: 0 }], [t0 + 8, { o: 1 }], [2600, { y: 26 + ((i * 29) % 96), x: i % 2 ? 9 : -9, r: i % 2 ? 220 : -160 }]] }; return m(`ssp${i}`, at(x, 0, 0.9, i * 50, p('M-5 0Q-2 -5 4 -3Q5 2 0 4Q-4 4 -5 0Z', [C.pink, C.red, C.gold, '#fff'][i % 4], 1.2))); }).join('');
  const css = act(2600, {
    ssc: { o: COB, k: [[0, { r: 0, x: 0 }], [200, { r: 2 }], [420, { r: -2 }], [560, { r: -7, x: -4 }], [720, { r: 6, x: 3, e: JUMP }], [900, { r: 0, x: 0 }], [1700, { r: 0 }], [1850, { r: 3, y: -2 }], [2000, { r: -2, y: 0 }], [2150, { r: 3, y: -2 }], [2300, { r: -2, y: 0 }], [2450, { r: 3, y: -2 }], [2600, { r: 1, y: 0 }]] },
    ssh: { o: [70, 34], k: [[0, { s: 1 }], [150, { s: 1.25 }], [300, { s: 1 }], [450, { s: 1.25 }], [600, { s: 1 }], [1300, { s: 1, x: 0, y: 0 }], [1420, { x: -28, y: -14 }], [1900, { s: 1 }], [2050, { s: 1.4 }], [2200, { s: 1.1 }], [2350, { s: 1.4 }], [2600, { s: 1.2 }]] },
    ssg: { o: [0, 0], k: [[0, { o: 0, x: 80, y: 60, r: -30, s: 0.5 }], [540, { o: 0 }], [550, { o: 1, s: 1 }], [700, { x: 84, y: 54, r: -30, e: JUMP }], [860, { x: 94, y: 14, r: 120, e: FALL }], [1020, { x: 104, y: 79, r: 356 }], [1100, { y: 86 }], [1180, { y: 82, r: 368 }], [1260, { r: 360 }]] },
    ssb: { o: BOAT, k: [[0, { r: 0, y: 0 }], [300, { r: 0.8, y: 1 }], [600, { r: 0, y: 0 }], [1020, { r: 0 }], [1110, { r: -3, y: 2 }], [1230, { r: 2, y: 0 }], [1360, { r: 0 }], [1900, { r: -1.4 }], [2250, { r: 1.2 }], [2600, { r: 0 }]] },
    ssa: hide(1040), ssz: show(1040), ssf: hide(1080), ssF: show(1080),
    ssv: { o: [-46, -92], k: [[0, { o: 0, y: -50 }], [1230, { o: 0, y: -50 }], [1240, { o: 1, e: FALL }], [1410, { y: 2 }], [1480, { y: -3 }], [1550, { y: 0 }]] },
    sst: { o: [30, -80], k: [[0, { o: 0, y: -50 }], [1400, { o: 0, y: -50 }], [1410, { o: 1, e: FALL }], [1580, { y: 2 }], [1650, { y: -3 }], [1720, { y: 0 }]] },
    sso: { k: [[0, { x: 0, o: 1 }], [1200, { x: 0, o: 1 }], [1210, { o: 0 }]] },
    ...Object.fromEntries(list(3, (i) => [`ssd${i}`, { k: [[0, { x: -70, y: 0 }], [1450, { x: -70 }], ...list(9, (j) => [1450 + (j + 1) * 125, { x: -70 + (72 * Math.min(6, j + 1)) / 6, y: (j + i) % 2 ? -5 : 0 }])] }])),
    ...parts,
  });
  a.save(
    back + bank + lake + m('ssb', at(...BOAT, boatS, 0, m('ssf', family(false)) + m('ssF', family(true)) + hull + boatNeck + m('ssa', boatHead('open')) + m('ssz', boatHead('shy')) + m('ssv', veil) + wheelSpray)) + splashLine(98, 206, 134) + m('ssg', haar) +
      m('ssc', at(...COB, cobS, 0, cobBody + cobNeck + cobHead('love') + m('sst', groom))) + splashLine(8, 72, 130) + m('ssh', hearts) + m('sso', ducks) + party + front + petals,
    css,
  );
});

// ===== Qila Kohna: noon on the old rampart. Even the sun has had enough =====
place('qila-kohna', 83, (a, egg) => {
  const HAZE = '#a8325a';
  const S0 = [84, 46];
  // --- a sky like the back of a truck
  const fan = (one, two) => p(list(18, (i) => { const t = (i * TAU) / 18, w = TAU / 72; return `M${S0.join(' ')}L${n(S0[0] + Math.cos(t - w) * 260)} ${n(S0[1] + Math.sin(t - w) * 260)}L${n(S0[0] + Math.cos(t + w) * 260)} ${n(S0[1] + Math.sin(t + w) * 260)}Z`; }).join(''), one, 0, INK, { opacity: two });
  const sky = r(0, 0, 240, 130, a.fade([[0, '#d81f3c'], [0.35, '#ff6a2a'], [0.75, '#ffc23a']])) + fan('#ffe27a', 0.3);
  const coolSky = r(0, 0, 240, 130, a.fade([[0, '#1f6fd0'], [0.45, '#5fc6ec'], [0.75, '#dff8f0']])) + fan('#ffffff', 0.28);
  const kites = patang(28, 22, 1.25, -18, C.blue, '#fff3da') + patang(148, 18, 1.05, 24, C.green, C.gold) + patang(172, 40, 0.8, -10, C.pink, '#fff3da') + ln('M28 34q-6 12 -2 24t-8 28M146 28q4 10 0 20M171 48q-3 7 1 13', 0.8, INK);

  // --- the hot town far below
  let town = p('M-2 92L20 84L52 87L90 82L130 86L170 80L242 84V126H-2Z', '#ff9a5a', 1.2, HAZE);
  const house = (x, y, w, h, one, two) => p(`M${x} ${y}V${y - h}H${x + w}V${y}Z`, one, 1.1, HAZE) + p(`M${x + w * 0.66} ${y}V${y - h}H${x + w}V${y}Z`, two) + p(`M${x + 2} ${y - h + 3}h2.6v3.6h-2.6ZM${x + w * 0.4} ${y - h + 3}h2.6v3.6h-2.6Z`, HAZE);
  town += [[0, 98, 14, 13, '#ffd08a', '#f0a070'], [13, 99, 11, 9, '#ffb8a0', '#e88878'], [24, 100, 16, 15, '#ffe6b0', '#f0b080'], [41, 100, 12, 10, '#ffc08a', '#e89068'], [52, 101, 15, 14, '#ffb0a0', '#e08080'], [68, 101, 13, 9, '#ffe0a0', '#f0b070'], [82, 101, 16, 13, '#ffc890', '#e89870'], [99, 101, 12, 10, '#ffb8a0', '#e88878'], [112, 101, 15, 15, '#ffe6b0', '#f0b080'], [128, 101, 14, 10, '#ffc08a', '#e89068'], [143, 101, 16, 14, '#ffb0a0', '#e08080'], [160, 101, 14, 11, '#ffe0a0', '#f0b070']].map((q) => house(...q)).join('');
  town += p('M29 85h6v-5h-6ZM88 88h6v-5h-6ZM148 87h6v-5h-6Z', C.blue, 0.9, HAZE) + ln('M17 90v-5l4 -3M60 87v-6l4 -3M118 86v-6l4 -3M166 90v-6l4 -3', 1.4, HAZE) + p(tufts([[70, 100], [66, 95], [70, 90], [76, 90], [80, 95], [77, 100]], 3, 1.4), '#5a9a4a', 0.9, HAZE) + p(tufts([[2, 104], [0, 98], [6, 94], [12, 97], [12, 104]], 3, 1.4), '#5a9a4a', 0.9, HAZE) + ln('M4 78q3 -3 6 0t6 0M108 78q3 -3 6 0t6 0M136 78q3 -3 6 0t6 0', 1.1, '#fff3c0', { opacity: 0.8 });

  // --- the sun, straight off a truck
  const petal = (rad, r0, wide, count, off = 0) => list(count, (i) => { const t = ((i + off) * TAU) / count, [q, w] = [Math.cos(t), Math.sin(t)], P1 = (u, v) => `${n(q * u - w * v)} ${n(w * u + q * v)}`; return `M${P1(r0, -wide)}Q${P1(rad * 0.86, -wide * 1.15)} ${P1(rad, 0)}Q${P1(rad * 0.86, wide * 1.15)} ${P1(r0, wide)}Z`; }).join('');
  const rays = p(petal(45, 24, 3.6, 14, 0.5), '#ff3f5a', 2.4) + p(petal(41, 24, 1.5, 14, 0.5), '#ffb0a0') + p(petal(39, 24, 4.2, 14), C.gold, 2.4) + p(petal(35, 24, 1.8, 14), '#fff3b0');
  const disc = a.solid(`M-28 0A28 28 0 1 1 28 0A28 28 0 1 1 -28 0Z`, '#ff8a1f', { w: 3.2, sh: '#d8401f', hi: '#ffe27a', dx: -2, dy: -2 }) + dots(list(28, (i) => [Math.cos((i * TAU) / 28) * 24.8, Math.sin((i * TAU) / 28) * 24.8]), 2.6, '#fff3da') + a.solid('M-22 0A22 22 0 1 1 22 0A22 22 0 1 1 -22 0Z', '#ffd23a', { w: 2, sh: '#ffa02a', hi: '#fff3a0', dx: -3, dy: -3 });
  const crest = p('M0 -21C4 -19 5 -15 0 -12C-5 -15 -4 -19 0 -21Z', C.red, 1.4) + dots([[-6, -17], [6, -17], [-10.6, -14], [10.6, -14]], 2, C.red);
  const cheeks = e(-14, 5, 4.6, 3.4, '#ff5a4a', 0, INK, { opacity: 0.75 }) + e(14, 5, 4.6, 3.4, '#ff5a4a', 0, INK, { opacity: 0.75 });
  const mooch = p('M0 5C-4 1.6 -9 2.6 -11 6C-13 9.6 -18 8 -18 3.6C-20.6 9 -17 13.6 -11 12.4C-6.6 11.4 -3 10 0 7.6C3 10 6.6 11.4 11 12.4C17 13.6 20.6 9 18 3.6C18 8 13 9.6 11 6C9 2.6 4 1.6 0 5Z', '#7a2a1a', 1.8) + ln('M-12 9.6Q-7 9 -4 7M12 9.6Q7 9 4 7', 0.9, '#d8784a');
  const nose = p('M-2.6 -2C-3 1 -5 2.6 -4 4.6Q0 7 4 4.6C5 2.6 3 1 2.6 -2', '#ff9a2a', 1.6);
  const eye = (lid, px, py) => [-8.6, 8.6].map((x) => e(x, -4, 6, 6.2, '#fff', 1.8) + c(x + px, -4 + py, 3, INK) + c(x + px - 1, -5 + py, 1, '#fff') + p(`M${x - 6.4} -4C${x - 6.4} -12 ${x + 6.4} -12 ${x + 6.4} -4Q${x} ${n(-4 + lid)} ${x - 6.4} -4Z`, '#ff9a2a', 1.7)).join('');
  const base = disc + crest + cheeks;
  const sleepy = eye(5.5, 0, 2.4) + ln('M-15 -12Q-9 -15 -4 -12.6M15 -12Q9 -15 4 -12.6', 2.6, '#7a2a1a') + p('M-5 13Q0 11 5 13Q4 19 0 19Q-4 19 -5 13Z', '#7a1030', 1.6) + p('M-3 16Q0 14 3 16Q3 23 0 23Q-3 23 -3 16Z', '#ff7a9a', 1.3) + nose + mooch;
  const greedy = eye(-4.6, 2.2, 2.4) + ln('M-15 -15Q-9 -19 -4 -15.6M15 -15Q9 -19 4 -15.6', 2.6, '#7a2a1a') + p('M-7 12Q0 10 7 12Q6 21 0 21Q-6 21 -7 12Z', '#7a1030', 1.6) + p('M-3 16Q1 13 5 17Q9 24 5 25Q0 25 -3 16Z', '#ff7a9a', 1.4) + nose + mooch;
  const slurpy = ln('M-14 -3Q-8.6 -8 -3.4 -3M14 -3Q8.6 -8 3.4 -3', 2.6) + ln('M-15 -11Q-9 -15 -4 -11M15 -11Q9 -15 4 -11', 2.6, '#7a2a1a') + nose + mooch + e(5, 15, 3.6, 3.4, '#ff7a6a', 1.7) + e(5, 15, 1.4, 1.4, '#7a1030');
  const cool = ln('M-14 -3Q-8.6 -8 -3.4 -3M14 -3Q8.6 -8 3.4 -3', 2.6) + p('M-9 12Q0 18 11 11Q9 21 1 21Q-7 20 -9 12Z', '#7a1030', 1.6) + p('M-7.4 13.4Q0 18 9.6 12.6L9 15.4Q0 20 -6.4 16Z', '#fff') + nose + mooch;
  const shades = p('M-20 -11H20L19 -7C18 2 7 3 3.4 -5H-3.4C-7 3 -18 2 -19 -7Z', '#2a1a4a', 2.4) + p('M-16 -8H-7L-11 -1Q-16 -2 -16 -8ZM7 -8H12L8 -3Q7 -5 7 -8Z', '#8f7ae0') + ln('M-20 -10L-26 -7M20 -10L26 -7', 2.6);
  const sweat = drop(-24, 2, 1.1, 8) + drop(22, -12, 1, -12) + drop(-17, -21, 0.9, 20) + drop(25, 6, 0.8, -10);
  const sunAt = (inner) => at(...S0, 1, 0, inner);

  // --- the round bastion, courses bending with it
  const BX = 212, BR = 40;
  const course = (y, k = 1) => `M${BX - BR * k} ${y}Q${BX} ${y + 9 - (y - 40) * 0.02} ${BX + BR * k} ${y}`;
  let fort = p(`M${BX - BR} 48Q${BX} 57 ${BX + BR} 48L${BX + BR + 6} 130H${BX - BR - 6}Z`, '#d8663a', 3) + p(`M${BX - BR + 1} 49Q${BX - 22} 53 ${BX - 18} 53L${BX - 22} 130H${BX - BR - 5}Z`, '#ff9a5a') + p(`M${BX + 8} 53H${BX + BR}V130H${BX + 8}Z`, '#8a2f4a', 0, INK, { opacity: 0.45 });
  fort += ln(list(13, (i) => course(58 + i * 6, 1 + i * 0.011)).join(''), 1, '#8a2a3a') + ln(list(12, (i) => list(8, (j) => { const t = ((j + (i % 2) / 2 + 0.3) / 8) * Math.PI, x = BX - Math.cos(t) * BR; return `M${n(x)} ${n(58 + i * 6 + Math.sin(t) * 4.4)}v5.6`; }).join('')).join(''), 0.9, '#8a2a3a');
  fort += p(`M${BX - BR - 2} 44Q${BX} 54 ${BX + BR + 2} 44V52Q${BX} 62 ${BX - BR - 2} 52Z`, K.turq, 2.2) + p(list(8, (i) => { const t = ((i + 1.1) / 9.2) * Math.PI, x = BX - Math.cos(t) * BR, y = 48.4 + Math.sin(t) * 4.8, w = 2 + Math.sin(t) * 1.8; return `M${n(x - w)} ${n(y)}L${n(x)} ${n(y - 3)}L${n(x + w)} ${n(y)}L${n(x)} ${n(y + 3)}Z`; }).join(''), '#fff', 0.9);
  fort += list(6, (i) => { const t = ((i + 0.95) / 6.9) * Math.PI, x = BX - Math.cos(t) * (BR + 1), y = 45 + Math.sin(t) * 4.8, w = 3 + Math.sin(t) * 3.4; return p(`M${n(x - w)} ${n(y)}V${n(y - 10)}Q${n(x - w)} ${n(y - 17)} ${n(x)} ${n(y - 18)}Q${n(x + w)} ${n(y - 17)} ${n(x + w)} ${n(y - 10)}V${n(y)}Z`, i < 2 ? '#ffab6a' : i > 4 ? '#b84a40' : '#ea7a48', 2) + ln(`M${n(x)} ${n(y - 6)}v-5`, 1.8); }).join('');
  fort += p('M186 66q2 -5 4 0v9h-4ZM228 66q2 -5 4 0v9h-4Z', '#4a1a3a', 1.2);
  // the thermometer has resigned
  const thermo = at(196, 100, 0.9, 8, p('M-5 -14H5V10H-5Z', '#fff3da', 1.8) + ln('M0 -10V4', 3.6) + ln('M0 -13V4', 2, C.red) + c(0, 6, 3.4, C.red, 1.3) + ln('M2.4 -8h2M2.4 -4h2M2.4 0h2', 0.8)) + at(198, 82, 0.9, 8, drop(-5, 0, 0.6, -40, C.red) + drop(0, -3, 0.7, 0, C.red) + drop(5, 0, 0.6, 40, C.red));

  // --- the parapet and the brick walk
  const mudbrick = bricks(a, 10, 4.6, ['#e07a45', '#d06a3c', '#ef9058', '#c25a3a'], '#ffc890');
  let wall = list(8, (i) => { const x = -6 + i * 23; return p(`M${x} 112V97Q${x} 89 ${x + 8} 87Q${x + 16} 89 ${x + 16} 97V112Z`, mudbrick, 2.4) + p(`M${x + 11} 112V89Q${x + 16} 91 ${x + 16} 97V112Z`, '#7a1f4a', 0, INK, { opacity: 0.3 }) + p(`M${x + 6} 98h3.6v7h-3.6Z`, '#5a1a3a', 0.9); }).join('') + p('M-2 107H184V128H-2Z', mudbrick, 2.6) + p('M-2 107H184V110.6H-2Z', '#ffd8a0', 1.4) + p('M-2 122H184V128H-2Z', '#7a1f4a', 0, INK, { opacity: 0.28 });
  let floor = p('M-2 127H242V182H-2Z', '#ffb765', 2.4) + ln(list(9, (i) => `M-2 ${n(131 + i * i * 0.62 + i * 1.6)}H242`).join(''), 1, '#c8703a') + ln(list(9, (i) => { const y0 = 131 + i * i * 0.62 + i * 1.6, y1 = 131 + (i + 1) ** 2 * 0.62 + (i + 1) * 1.6; return list(17, (j) => { const u = (j - 8 + (i % 2) / 2) * 17; return `M${n(120 + u * (1 + (y0 - 131) * 0.012))} ${n(y0)}L${n(120 + u * (1 + (y1 - 131) * 0.012))} ${n(y1)}`; }).join(''); }).join(''), 1, '#c8703a') + dots(list(26, (i) => [(i * 67) % 240, 134 + ((i * 23) % 44)]), 2, '#ffd88a');
  const egg2 = at(98, 170, 1.15, 0, p('M-11 0C-13 -4 -7 -7 -2 -5.6C3 -8 11 -6 10 -2C12 1 6 3 2 2C-3 4 -10 3 -11 0Z', '#fffdf4', 1.6) + a.solid('M-4.6 -2.4A4.6 3.4 0 1 1 4.6 -2.4A4.6 3.4 0 1 1 -4.6 -2.4Z', '#ffb21c', { w: 1.2, sh: '#f07a1a', hi: '#fff3a0' }) + ln('M-8 -9q-2 -3 0 -5M6 -10q-2 -3 0 -5', 1.4, '#fff'));
  const fanCrow = crow(a)(20, 107.4, 1.1) + at(34, 97, 1, 30, ln('M0 6V-1', 1.8) + p('M-6 -1Q-8 -10 0 -11Q8 -10 6 -1Z', C.green, 1.5) + ln('M-3 -2L-4 -8M0 -2V-9.6M3 -2L4 -8', 0.8, '#fff'));

  // --- the gola cart, the only cool thing for ten miles
  const bottle = (x, col) => at(x, 100, 1, 0, p('M-3.6 0V-12Q-3.6 -15 -1.6 -16.6V-21H1.6V-16.6Q3.6 -15 3.6 -12V0Z', col, 1.6) + p('M-2 -21.6H2V-24H-2Z', '#fff3da', 1.1) + ln('M-1.8 -12V-3', 1.2, '#fff', { opacity: 0.8 }) + p('M-3.6 -9H3.6V-5H-3.6Z', '#fff3da', 0.7));
  const cartW = wheel(a, 13, 8, C.gold, C.red);
  const cart = p('M98 100H210V105H98Z', '#8a4a22', 2.4) + p('M101 105H207L203 132H105Z', K.turq, 3) + p('M101 105H207L205.6 114H102.6Z', '#0c5a7a', 0, INK, { opacity: 0.3 }) + p(list(6, (i) => `M${108 + i * 17} 105h8.5l-1.6 7q-2.6 2 -5.2 0Z`).join(''), C.red, 1.1) + p(list(5, (i) => `M${116.5 + i * 17} 105h8.5l-1.6 7q-2.6 2 -5.2 0Z`).join(''), '#fff3da', 1.1) + list(3, (i) => { const x = 124 + i * 30; return p(times(6, (k) => { const t = (k * TAU) / 6; return `M${x} 122Q${n(x + Math.cos(t - 0.5) * 6)} ${n(122 + Math.sin(t - 0.5) * 6)} ${n(x + Math.cos(t) * 6.6)} ${n(122 + Math.sin(t) * 6.6)}Q${n(x + Math.cos(t + 0.5) * 6)} ${n(122 + Math.sin(t + 0.5) * 6)} ${x} 122Z`; }), [C.pink, C.gold, C.pink][i], 1.2) + c(x, 122, 1.9, '#fff3da', 0.7) + ln(`M${x - 11} 122q3 -4 4 0M${x + 11} 122q-3 -4 -4 0`, 1.3, '#bff4e8'); }).join('') + ln('M207 112L222 108', 5) + ln('M207 112L222 108', 2.6, '#c98045') + cartW(124, 141) + cartW(186, 141);
  const bottles = [[172, '#e4243a'], [181, '#ffb21c'], [190, '#1fa35a'], [199, '#e0409a'], [207, '#2f6ff0']].map((q) => bottle(...q)).join('');
  const iceBlock = p('M138 100V91L143 88H160V97L155 100Z', '#dff8ff', 2) + p('M138 91H155V100M155 91L160 88', null, 1.3) + p('M140 93H147L141 98.6Z', '#fff') + ln('M150 94v4M152.6 93v2.6', 1.2, '#8fd0f0');
  const BOWL = [113, 100];
  const mound = p('M-17 -11C-16 -26 -9 -36 0 -37C9 -36 16 -26 17 -11Z', '#ff3f5a', 2.6) + p('M-6.4 -34.4C-9 -26 -8 -18 -8 -11H8C8 -18 9 -26 6.4 -34.4Q0 -39 -6.4 -34.4Z', C.gold, 1.2) + p('M6 -34.6C13 -30 16 -22 17 -11H8C8 -18 9 -26 6 -34.6Z', '#1fb56a', 1.2) + dots([[-12, -17], [-10, -24], [-3, -18], [2, -25], [-1, -32], [12, -17], [11, -24], [4, -15]], 2.2, '#fff') + ln('M-13 -20Q-11 -28 -6 -32', 1.8, '#ffd0d0') + c(0, -39, 3.8, C.red, 1.5) + c(-1.2, -40.2, 1.1, '#fff');
  const bowl = a.solid('M-20 -13H20C20 -4 13 0 0 0C-13 0 -20 -4 -20 -13Z', K.white, { w: 2.6, sh: K.shade, inside: ln('M-18 -9.6H18', 1.8, K.cobalt) + p('M-10 -8l4 3.4l-4 3.4l-4 -3.4ZM0 -8l4 3.4l-4 3.4l-4 -3.4ZM10 -8l4 3.4l-4 3.4l-4 -3.4Z', K.turq) }) + e(0, -13, 20, 3, null, 0.1);

  // --- the ice man, two customers
  const wala = (o) => person(a, { x: 155, y: 132, s: 0.84, line: 2.7, feet: null, cloth: '#fff3da', vest: '#7a3fd0', stache: 'handlebar', hat: 'pagri', hatColor: '#e0409a', skin: C.skin[2], belly: 0.7, turn: -0.4, look: [-0.8, 0.4], eyes: 'open', mouth: 'smile', arms: { l: [-24, -44, 'fist'], r: [14, -52, 'fist'] }, ...o });
  const boy = (o) => person(a, { x: 48, y: 168, s: 0.8, line: 2.7, kid: 1, cloth: '#2f6ff0', legs: '#fff3da', hair: 'quiff', skin: C.skin[1], turn: 0.35, look: [0.8, -0.5], eyes: 'happy', mouth: 'tongue', arms: { l: [-18, -30, 'open'], r: [20, -58, 'fist'] }, ...o });
  const gola = at(66, 117, 1, 12, ln('M0 6V-2', 3.4) + ln('M0 6V-2', 1.6, '#e8c07a') + p('M-7 -3C-8 -12 -5 -18 0 -18C5 -18 8 -12 7 -3Q0 0 -7 -3Z', '#1fb56a', 1.9) + p('M-7 -3C-7.6 -8 -7 -12 -5 -15Q0 -12 5 -15C7 -12 7.6 -8 7 -3Q0 0 -7 -3Z', '#ff3f5a', 1) + ln('M-3.6 -13Q-4.4 -9 -4 -6', 1.4, '#fff'));
  const girl = (o) => person(a, { x: 216, y: 170, s: 0.78, line: 2.7, kid: 1, lady: 1, cloth: '#ffd23a', legs: '#e0409a', hair: 'plait', skin: C.skin[0], turn: -0.4, look: [-0.9, -0.7], eyes: 'open', mouth: 'grin', arms: { l: [-26, -66, 'open'], r: [15, -32, 'fist'] }, ...o });

  const shadows = e(154, 154, 56, 5, '#8a2a4a', 0, INK, { opacity: 0.35 }) + e(50, 169, 22, 4, '#8a2a4a', 0, INK, { opacity: 0.35 }) + e(218, 171, 20, 4, '#8a2a4a', 0, INK, { opacity: 0.35 });
  if (!egg) {
    a.save(sky + kites + sunAt(rays) + sunAt(base + sleepy + sweat) + town + fort + thermo + wall + fanCrow + floor + shadows + egg2 + wala({}) + iceBlock + at(...BOWL, 1, 0, mound + bowl) + bottles + cart + boy({}) + gola + girl({}));
    return;
  }
  // The joke: fifty degrees, and it is the sun who leans over and orders one with extra syrup.

  const PIPE = 'M97 64L118 58L114 84';
  const pipe = ln(PIPE, 7.4) + ln(PIPE, 4.6, '#fff') + ln(PIPE, 4.6, C.red, { 'stroke-dasharray': '3 3.4' });
  const scarf = (x, y, s, one, two) => at(x, y, s, 0, p('M-15 -3Q0 5 15 -3V4Q0 12 -15 4Z', one, 2.2) + p('M4 5L13 3L15 22L7 23Z', one, 2) + p('M6.6 13L14 12L14.6 17L7 18ZM-8 1.6l5 1.4v6l-5 -1.4ZM4 3l5 -1.4v6L4 9Z', two) + ln('M8 23v4M11 23v4M14 22v4', 1.4));
  const cap = (x, y, s, one, two) => at(x, y, s, 0, p('M-14 0C-15 -12 -7 -18 0 -18C7 -18 15 -12 14 0Z', one, 2.2) + p('M-14.6 -8L-9 -4L-4 -9L1 -4L6 -9L11 -4L14.6 -8V-2H-14.6Z', two, 0.8) + p('M-16 -3H16V3H-16Z', '#fff3da', 2) + c(0, -20, 4.4, '#fff', 1.8));
  const parts = {};
  const flakes = list(16, (i) => { const x = 10 + ((i * 53) % 224), t0 = 1150 + ((i * 131) % 700); parts[`qkf${i}`] = { o: [x, 0], e: 'linear', k: [[0, { o: 0, y: -8, x: 0, r: 0 }], [t0, { o: 0 }], [t0 + 8, { o: 1 }], [2600, { y: 24 + ((i * 41) % 126), x: i % 2 ? 7 : -7, r: 120 }]] }; return m(`qkf${i}`, at(x, 0, 1, 0, ln('M-3.6 0H3.6M-1.8 -3.1L1.8 3.1M1.8 -3.1L-1.8 3.1', 3) + ln('M-3.6 0H3.6M-1.8 -3.1L1.8 3.1M1.8 -3.1L-1.8 3.1', 1.5, '#fff'))); }).join('');
  const css = act(2600, {
    qks: { o: S0, k: [[0, { x: 0, y: 0, r: 0 }], [160, { r: -4 }], [320, { r: 4 }], [480, { r: 0 }], [640, { r: 0, y: -4, e: JUMP }], [860, { x: 6, y: 5, r: 8 }], [2000, { x: 6, y: 5, r: 8 }], [2120, { y: 2, r: 4 }], [2240, { y: 5, r: 8 }]] },
    qkr: { o: S0, e: 'linear', k: [[0, { r: 0 }], [2600, { r: 52 }]] },
    qkgulp: { o: S0, k: [[0, { s: 1 }], [980, { s: 1 }], [1090, { s: 1.06 }], [1200, { s: 1 }], [1310, { s: 1.07 }], [1420, { s: 1.01 }], [1530, { s: 1.08 }], [1640, { s: 1.02 }], [1750, { s: 1.09 }], [1900, { s: 1.04 }]] },
    qka: hide(480),
    qkb: { k: [[0, { o: 0 }], [480, { o: 0 }], [488, { o: 1 }], [940, { o: 1 }], [948, { o: 0 }]] },
    qkc: { k: [[0, { o: 0 }], [940, { o: 0 }], [948, { o: 1 }], [1880, { o: 1 }], [1888, { o: 0 }]] },
    qkd: show(1880),
    qkdrip: { k: [[0, { y: 0, o: 1 }], [400, { y: 9, o: 1 }], [560, { y: 16, o: 0 }]] },
    qkglass: { o: S0, k: [[0, { o: 0, y: -60, r: -20 }], [1900, { o: 0, y: -60 }], [1908, { o: 1, e: FALL }], [2080, { y: 2, r: 0 }], [2150, { y: -4 }], [2230, { y: 0 }]] },
    qkpipe: { o: [114, 86], k: [[0, { o: 0, sy: 0.1 }], [780, { o: 0, sy: 0.1 }], [790, { o: 1, e: JUMP }], [930, { sy: 1.1 }], [1000, { sy: 1 }]] },
    qkice: { o: [113, 89], k: [[0, { sy: 1 }], [1000, { sy: 1 }], [1200, { sy: 0.72 }], [1420, { sy: 0.5 }], [1640, { sy: 0.26 }], [1860, { sy: 0.02 }]] },
    qksky: { k: [[0, { o: 0 }], [1050, { o: 0 }], [1900, { o: 1 }]] },
    qktint: { k: [[0, { o: 0 }], [1050, { o: 0 }], [1900, { o: 0.2 }]] },
    qkw1: hide(760), qkw2: show(760),
    qkcap2: pop(2020, [48, 98]), qkcap3: pop(2120, [216, 102]),
    qkshake: { k: [[0, { x: 0 }], [1950, { x: 0 }], ...list(10, (i) => [1990 + i * 60, { x: i % 2 ? 0.9 : -0.9 }]), [2600, { x: 0 }]] },
    qkegg: { o: [98, 170], k: [[0, { sx: 1 }], [200, { sx: 1.05 }], [400, { sx: 1 }], [600, { sx: 1.05 }], [800, { sx: 1 }]] },
    ...parts,
  });
  a.save(
    sky + m('qksky', coolSky) + kites + town + fort + thermo + wall + fanCrow + m('qktint', r(0, 0, 240, 128, '#2f7fff')) +
      m('qks', m('qkr', sunAt(rays)) + m('qkgulp', sunAt(base)) + m('qka', sunAt(sleepy)) + m('qkb', sunAt(greedy)) + m('qkc', sunAt(slurpy)) + m('qkd', sunAt(cool)) + m('qkdrip', sunAt(sweat)) + m('qkglass', sunAt(shades))) +
      floor + shadows + m('qkegg', egg2) + m('qkw1', wala({})) + m('qkw2', wala({ eyes: 'wide', mouth: 'ooh', look: [-1, -0.7], arms: { l: [-19, -30, 'fist'], r: [22, -74, 'open'] } })) + iceBlock + m('qkpipe', pipe) + m('qkice', at(...BOWL, 1, 0, mound)) + at(...BOWL, 1, 0, bowl) + bottles + cart +
      m('qkshake', boy({}) + gola + girl({ eyes: 'wide' }) + m('qkcap2', cap(48, 98, 0.78, C.red, '#fff') + scarf(48, 119, 0.7, C.gold, C.red)) + m('qkcap3', cap(216, 102, 0.76, K.turq, '#fff') + scarf(216, 122, 0.68, '#e0409a', '#fff'))) + flakes,
    css,
  );
});

// ===== Multan Cantt: a tidy winter morning, and a sweet that fights back =====
place('multan-cantt', 97, (a, egg) => {
  const PL = '#6a6aa8';
  // --- pale winter sky, a road that runs away in a perfectly straight line
  const V = [30, 84];
  let back = r(0, 0, 240, 140, a.fade([[0, '#a9d3f5'], [0.4, '#e4e6ff'], [0.65, '#ffe6ea']])) + c(34, 34, 40, a.glow([[0, '#fff8d8', 1], [1, '#fff8d8', 0]])) + c(34, 34, 11, '#fff3b8', 1.6, '#f0b0a0') + bird(60, 24, 0.7, PL) + bird(68, 29, 0.5, PL);
  back += p('M-2 86Q14 74 30 80T66 76T110 84V132H-2Z', '#c4d9d0', 1, PL) + p('M20 84V74H30V84ZM31 84V77H40V84Z', '#fff0dc', 0.9, PL) + p('M-2 86H112V132H-2Z', '#a9d49a') + ln(comb(a, 40, 100, 60, 14, 40, 3, -90), 0.9, '#6aa86a');
  const edge = (x, y) => (t) => [V[0] + (x - V[0]) * t, V[1] + (y - V[1]) * t];
  const L = edge(-58, 182), R1 = edge(122, 182), L2 = edge(-74, 182), R2 = edge(140, 182);
  back += p(`M${V.join(' ')}L-58 182H122Z`, '#9a9cc0', 1.6, PL);
  const kerb = (one, two) => list(15, (i) => { const f = (k) => 0.05 * Math.pow(1.24, k), t0 = f(i), t1 = f(i + 1); return t0 > 1.1 ? '' : p(poly([one(t0), one(t1), two(t1), two(t0)]), i % 2 ? '#fff' : '#e8495a', 1, PL); }).join('');
  back += kerb(L, L2) + kerb(R1, R2) + list(7, (i) => { const t = 0.1 * Math.pow(1.45, i), q = edge(32, 182), z = edge(36, 182); return p(poly([q(t), q(t * 1.2), z(t * 1.2), z(t)]), '#fff'); }).join('');
  // trees standing to attention, socks pulled up
  const tree = a.stamp(p('M-3 0L-2 -30H2L3 0Z', '#b0785a', 1.6, PL) + p('M-3 0L-2.5 -13H2.5L3 0Z', '#fff', 1.1, PL) + p('M-2.6 -13H2.6L2.5 -16.6H-2.5Z', '#c8553a', 0.9, PL) + p(tufts([[-13, -30], [-16, -42], [-10, -54], [0, -59], [10, -54], [16, -42], [13, -30], [0, -26]], 5, 2), '#8fc49a', 1.7, PL) + p(tufts([[-9, -36], [-11, -44], [-5, -52], [2, -54], [0, -44], [-3, -36]], 4, 1.6), '#c0e6b0') + ln('M3 -34q3 -1 4 -4M7 -44q2 -2 2 -5M-2 -31q2 -1 2 -3', 1.2, '#5a9a7a'));
  back += [[0.16, 0.36], [0.26, 0.56], [0.42, 0.88], [0.68, 1.36]].map(([t, s]) => { const [x, y] = edge(-86, 182)(t); return tree(x, y, s); }).join('') + [[0.14, 0.32], [0.22, 0.5], [0.34, 0.78]].map(([t, s]) => { const [x, y] = edge(158, 182)(t); return tree(x, y, s); }).join('');
  back += ln('M-4 92h42M10 97h50M-2 104h28', 3, '#fff', { opacity: 0.55 });
  // one leaf left in the whole cantonment, and a man who has seen it
  const sweeper = small(a, { x: 24, y: 118, s: 0.36, line: 1.5, cloth: '#5b8fe0', legs: '#fff3da', hat: 'cap', hatColor: C.red, turn: 0.5, look: [1, 0.4], stache: 'thick', arms: { l: [10, -32, 'fist'], r: [24, -40, 'fist'] } }) + ln('M30 107L42 117', 1.8) + ln('M30 107L42 117', 0.8, '#e8c07a') + p('M40 114L50 118L43 121Z', '#e8b54a', 1) + at(55, 118, 0.7, 20, p('M-5 0Q0 -6 6 0Q0 5 -5 0Z', '#e8823a', 1.4));
  // pigeons on parade
  const dv = a.stamp(dove(a, '#b8c4dc')(0, 0));
  const officer = p('M2.6 -11.4Q3 -15.4 6.4 -15Q9.6 -14.6 9 -11.2L11.4 -10.6L2.6 -11Z', '#c62f5a', 1.1);
  const parade = (lift = false) => [6, 20, 34, 48].map((x, i) => (lift ? m(i % 2 ? 'mtpa' : 'mtpb', at(x, 140, 1.12, 0, dv(0, 0) + (i === 3 ? officer : ''))) : at(x, i % 2 ? 140 : 138.6, 1.12, 0, dv(0, 0) + (i === 3 ? officer : '')))).join('');

  // --- the shop under the old arcade
  let shop = p('M106 -2H242V132H106Z', '#ffc98a') + p('M106 -2H242V132H106Z', a.fade([[0, '#f59a5a'], [0.4, '#ffcf8a'], [1, '#f0a868']]));
  const tin = (one, two) => a.stamp(p('M-10 0V-13H10V0Q0 3 -10 0Z', one, 1.6) + p('M3 -13H10V0Q7 1.4 3 1.6Z', dark(one, 0.3)) + p('M-10 -9.6Q0 -7 10 -9.6V-4Q0 -1.4 -10 -4Z', two, 0.9) + p('M0 -8.6L2.6 -5.6L0 -2.8L-2.6 -5.6ZM-6.4 -8.6L-4.4 -5.8L-6.4 -3.4L-8.4 -6ZM6.4 -8.6L8.4 -6L6.4 -3.4L4.4 -5.8Z', one, 0.6) + p('M-11 -13V-16Q0 -19 11 -16V-13Q0 -10 -11 -13Z', C.gold, 1.5) + ln('M-8 -15.4Q-3 -16.6 2 -16.6', 1, '#fff6c8'));
  const tins = [tin('#e8495a', '#fff3da'), tin(K.turq, '#fff3da'), tin('#7a4fd0', '#ffe0a0'), tin('#1f9a5a', '#ffe0a0')];
  const shelf = (y) => p(`M108 ${y}H242V${y + 3.6}H108Z`, '#a8602f', 1.6) + ln(`M112 ${y + 1.2}H240`, 0.8, '#f0b070');
  shop += [126, 149, 172, 195, 218, 239].map((x, i) => tins[i % 4](x, 46, 0.96)).join('') + shelf(47) + [126, 149, 218, 239].map((x, i) => tins[(i + 2) % 4](x, 74, 0.96)).join('') + shelf(75);
  // cream arch, green-striped awning
  shop += p('M96 -2H242V12H214Q142 14 121 50V132H96Z', '#fff3da', 2.8) + p('M96 -2H103V132H96Z', '#ffffff') + p('M115 132V50Q136 14 206 8H214V12Q142 14 121 50V132Z', '#d8b8c8') + ln('M109 44Q124 14 160 8', 1.2, '#e8b88a') + p('M114 18l5 -4l1 6l-5 4ZM126 12l5 -2l-1 5l-5 2Z', K.turq, 0.8) + p('M93 128H121V134H93ZM93 40H121V46H93Z', '#ffe6b8', 1.8) + ln('M101 52V124M107 52V124', 1.2, '#e8c8a8') + p('M100 8h10v10h-10Z', K.turq, 1.4) + p('M105 10l3 3l-3 3l-3 -3Z', '#fff');
  shop += p('M124 4H242V20H118Z', '#fff3da', 2.2) + p(list(6, (i) => `M${128 + i * 20} 4h10l-1 16h-10Z`).join(''), '#1f9a5a', 1) + p(`M117 20${list(13, () => 'q4.8 9 9.6 0').join('')}Z`, '#1f9a5a', 1.8) + p(`M126.6 20${list(6, () => 'q4.8 9 9.6 0m9.6 0').join('')}Z`, '#fff3da', 1.2);

  // --- counter with a frieze of blue tiles
  const tile = tiles(a, 'star', 15, { x: 2, y: 113 });
  const counter = p('M114 113H242V146H114Z', tile, 2.6) + p('M114 113H242V118H114Z', K.deep, 0, INK, { opacity: 0.3 }) + p('M110 104H242V113H110Z', '#fff3da', 2.6) + ln('M113 107.4H240', 1.2, '#e8c8a8') + p('M114 143H242V149H114Z', '#a8602f', 2);
  const nut = (x, y, rot) => at(x, y, 1, rot, p('M-2.6 0Q0 -2.4 2.8 0Q0 2.4 -2.6 0Z', '#fff0cf', 0.7));
  const halwaTop = dots([[-6, -3], [2, -6], [6, 1], [-2, 4], [-7, 3], [5, 6], [0, 0]], 2.4, '#5fae3a') + nut(-3, -5, 30) + nut(4, -2, -40) + nut(-5, 0.4, 80) + nut(1, 4, 10) + nut(7, 4, 50) + ln('M-8 -5Q-5 -9 0 -9.6', 1.6, '#ffe0a0');
  const halwa = a.solid('M-12 0A12 12 0 1 1 12 0A12 12 0 1 1 -12 0Z', '#d8812a', { w: 2.4, sh: '#8a3f12', hi: '#ffbe5a', inside: halwaTop });
  const kadhai = at(188, 105, 1, 0, p('M-27 -15H27C25 -4 14 1 0 1C-14 1 -25 -4 -27 -15Z', '#4a4a66', 2.8) + p('M10 -15H27C25 -4 14 1 4 1C10 -3 12 -8 10 -15Z', '#2a2a44') + e(0, -15, 27, 5.4, '#7a7a9a', 2.4) + e(0, -14.6, 23, 3.8, '#e08a2a', 1.3) + ln('M-14 -15q5 -2 10 0t10 0', 1.4, '#ffd08a') + dots([[-10, -13.6], [4, -13.4], [12, -15.4]], 1.8, '#5fae3a') + ln('M-27 -14q-7 0 -6 6M27 -14q7 0 6 6', 3) + ln('M-20 -8Q-14 -3 -6 -2', 1.4, '#9a9ac0'));
  const plate = e(140, 104, 21, 4.4, K.white, 2.2) + ln('M124 104Q140 109 156 104', 1.4, K.cobalt);
  const pile = at(140, 99, 1, 0, p('M-14 0Q-14 -4 0 -4Q14 -4 14 0V3Q0 7 -14 3Z', '#b86420', 1.8) + e(0, -0.6, 14, 3.6, '#e08a2a', 1.4) + dots([[-7, -0.6], [0, -2], [6, 0], [-2, 1], [10, -1]], 1.9, '#5fae3a') + nut(3, -1, 10) + nut(-5, 1, -10));
  const jars = [[224, C.green, '#a8d86a'], [236, C.red, '#ffe0a0']].map(([x, lid, fill]) => at(x, 104, 1, 0, p('M-5 0V-12Q-5 -15 -3 -15H3Q5 -15 5 -12V0Z', '#e4f8ff', 1.7) + p('M-4 -1V-9H4V-1Z', fill) + dots([[-2, -7], [1.6, -6], [-1, -4], [2.4, -3], [-2.6, -2]], 1.7, dark(fill, 0.3)) + p('M-5 -15H5V-18.4H-5Z', lid, 1.4) + ln('M-3 -12V-4', 1.1, '#fff'))).join('');
  const sign = ln('M98 10H76M80 10V16M90 10V16', 2.6) + ln('M98 4Q86 4 80 10', 1.6) + c(85, 28, 13, C.gold, 2.4) + c(85, 28, 10.4, '#c62f5a', 1.4) + at(85, 28, 0.62, 0, halwa) + dots(list(14, (i) => [85 + Math.cos((i * TAU) / 14) * 11.7, 28 + Math.sin((i * TAU) / 14) * 11.7]), 1.5, '#fff');
  const vapour = ln('M168 82q-4 -5 0 -9t0 -8M220 80q4 -5 0 -9t0 -8', 2.4, '#fff', { opacity: 0.8 });
  const halwai = (o, tool) => person(a, { x: 190, y: 138, s: 0.94, line: 2.9, feet: null, cloth: '#ffffff', apron: C.red, stache: 'handlebar', hat: 'topi', hatColor: '#fff', skin: C.skin[2], belly: 1, turn: -0.4, look: [-1, 0.3], eyes: 'open', mouth: 'grin', arms: { l: [-9, -46, 'fist'], r: [25, -66, 'fist'] }, ...o });
  const paddle = ln('M198 90L217 60', 6) + ln('M198 90L217 60', 3, '#e8b566') + p('M192 92L199 79L206 84L200 93Z', '#e8b566', 1.8) + e(213, 74, 5.4, 4.2, C.skin[2], 2) + ln('M210 72l4 3.6M212.6 70.6l3.6 3.4', 1.1);

  // --- the pavement
  const pave = p('M66 182L100 132H242V182Z', '#ffe9d4', 2) + ln('M96 138H242M90 148H242M80 162H242M106 132L78 182M128 132L112 182M150 132L146 182M172 132L180 182M194 132L212 182M216 132L242 178', 1.1, '#e0a898') + p('M100 132H242V138Q170 134 96 138Z', '#8a5a9a', 0, INK, { opacity: 0.3 });
  // a pup dressed for the season
  const pup = at(150, 172, 1, 0, ln('M14 -10Q22 -12 21 -20', 5.4) + ln('M14 -10Q22 -12 21 -20', 3, '#c98045') + ln('M-7 -8V0M-2 -8V0M7 -8V0M12 -8V0', 5.4) + ln('M-7 -8V-1M-2 -8V-1M7 -8V-1M12 -8V-1', 3, '#fff3da') + p('M-11 -8C-13 -18 -6 -20 4 -19C15 -19 17 -12 15 -6C8 -4 -4 -4 -11 -8Z', '#ff7a9a', 2.2) + ln('M-5 -19V-5.4M1 -19.4V-5M7 -19V-5M12 -17.6V-6', 2, '#fff') + p('M-21 -22C-22 -32 -12 -34 -7 -30C-2 -26 -4 -18 -9 -16C-14 -14 -20 -16 -21 -22Z', '#c98045', 2.2) + p('M-7 -30C-1 -31 2 -24 -1 -18C-5 -18 -8 -24 -7 -30Z', '#7a3f1a', 1.7) + p('M-22 -24C-25 -24 -26 -20 -23 -18.6C-19 -16 -15 -18 -15 -21Z', '#fff3da', 1.4) + c(-23.6, -23.4, 1.8, INK) + c(-14, -26, 1.8, INK) + c(-14.5, -26.6, 0.6, '#fff') + p('M-20 -17.6Q-18 -12 -16 -17Z', C.pink, 1));

  // --- dada jaan, who has never lost to a sweet
  const OLD = { x: 82, y: 168, s: 1.14 };
  const dada = (o, extra = '') => person(a, { ...OLD, line: 3.2, cloth: '#8a5a3a', legs: '#fff3da', vest: '#3a5a8a', hat: 'pakol', hatColor: '#e8d0a8', hairColor: '#f4f4f8', hair: 'short', stache: 'thick', glasses: 'clear', nose: 1.25, skin: C.skin[2], turn: 0.4, look: [0.9, 0.5], eyes: 'open', mouth: 'grin', arms: { l: [-6, -52, 'fist'], r: [24, -54, 'fist'] }, ...o }) + at(OLD.x, OLD.y, OLD.s, 0, p('M-13 -65Q0 -55 13 -65L14.6 -58Q0 -47 -14.6 -58Z', '#e8495a', 2.2) + p('M-13 -57L-4 -53L-6 -28L-16 -30Z', '#e8495a', 2.2) + p('M-13.6 -50L-4.4 -47L-4.8 -42L-14.2 -45ZM-14.8 -39L-5 -36.6L-5.4 -32L-15.4 -34ZM-6 -58.4L0 -57V-51L-5 -52ZM5 -57.4L10 -60L11 -55L6 -52Z', '#fff3da') + ln('M-15 -30l-.6 5M-12 -29.4l-.6 5M-9 -28.6l-.4 5', 1.5) + extra);
  const bite = at(OLD.x + 13, OLD.y - 69, 0.98, 0, halwa);

  const shades3 = e(82, 169, 26, 4.6, '#6a4a8a', 0, INK, { opacity: 0.35 }) + e(150, 173, 20, 3.4, '#6a4a8a', 0, INK, { opacity: 0.35 });
  if (!egg) {
    a.save(back + sweeper + parade() + shop + halwai({}) + vapour + kadhai + paddle + counter + jars + plate + pile + sign + pave + shades3 + pup + dada({}) + bite);
    return;
  }
  // The joke: the halwa wins. The teeth, however, would like to stay.

  const T0 = [140, 100];
  const gumTop = a.solid('M-13 -1C-14 -9 -9 -13 0 -13C9 -13 14 -9 13 -1Z', '#ff7a96', { w: 2.4, sh: '#c83a62', hi: '#ffc0cc' }) + list(6, (i) => p(`M${-11.4 + i * 3.8} -4.6h3.8v4.4q-1.9 2.4 -3.8 0Z`, '#ffffff', 1.1)).join('');
  const gumLow = a.solid('M-13 1C-14 8 -9 10 0 10C9 10 14 8 13 1Z', '#ff7a96', { w: 2.4, sh: '#c83a62' }) + list(6, (i) => p(`M${-11.4 + i * 3.8} 4.6h3.8v-4q-1.9 -2.4 -3.8 0Z`, '#ffffff', 1.1)).join('');
  const chunk = (d) => a.solid(d, '#d8812a', { w: 2.4, sh: '#8a3f12', hi: '#ffbe5a', inside: halwaTop });
  const pieceA = halwa;
  const pieceB = chunk('M-1 -12A12 12 0 1 1 -8 8.9Q-7.6 4.6 -3.4 5Q-4.6 1 -.4 0Q-3.4 -4 .6 -5.4Q-3.4 -8 -1 -12Z');
  const pieceC = chunk('M4 -11.3A12 12 0 0 1 2 11.8Q1.4 8 5.4 6.6Q2.4 3 6 .6Q3 -3 6.6 -5Q2.6 -7.6 4 -11.3Z');
  const crumbs = (cls, x) => m(cls, dots([[x - 6, 92], [x - 2, 87], [x + 5, 89], [x + 9, 94], [x + 1, 82]], 3.4, INK) + dots([[x - 6, 92], [x - 2, 87], [x + 5, 89], [x + 9, 94], [x + 1, 82]], 2.2, '#e08a2a'));
  const hammer = ln('M166 84L163 54', 6.4) + ln('M166 84L163 54', 3.4, '#e8b566') + p('M151 45H173L175 57H152Z', '#8a94a8', 2.6) + ln('M154 48.6H170', 1.6, '#e4ecf4') + e(165.6, 74, 5.6, 4.4, C.skin[2], 2) + ln('M162.6 72.4h6M162.8 75.6h6', 1.1);
  const gums = p('M-4 5.4Q3 2.8 10 5.4Q11 12.6 3.4 13Q-4 12.6 -4 5.4Z', '#7a1030', 1.7) + p('M-3 6Q3 3.6 9 6Q8 8 3 7.4Q-2 8 -3 6Z', '#ff9ab0') + p('M-2.6 11Q3 8.6 9 11Q7 13 3.4 12.8Q-1 12.8 -2.6 11Z', '#ff9ab0');
  const chew = list(9, (i) => [[860 + i * 170, { r: 0, y: 0 }], [940 + i * 170, { r: -24, y: -3 }]]).flat();
  const css = act(2600, {
    mtold: { o: [82, 168], k: [[0, { x: 0, r: 0 }], [90, { x: 1, r: 1 }], [180, { x: -1, r: -1 }], [270, { x: 1.4, r: 1.4 }], [360, { x: -1.4, r: -1.4 }], [430, { r: -5, x: 0, e: JUMP }], [500, { r: 5 }], [620, { r: -6 }], [760, { r: 0 }]] },
    mta: hide(500), mtb: show(500),
    mthal: { o: [95, 99], k: [[0, { x: 0, y: 0, r: 0, o: 1 }], [90, { r: 5 }], [180, { r: -5 }], [270, { r: 7 }], [360, { r: -7 }], [490, { r: 0, e: JUMP }], [660, { x: 30, y: -46, r: 160, e: FALL }], [830, { x: 54, y: -9, r: 360 }], [838, { o: 0 }]] },
    mtpop: { o: [98, 84], k: [[0, { o: 0, s: 0.3 }], [490, { o: 0 }], [500, { o: 1, e: JUMP }], [620, { s: 1.3 }], [760, { s: 1.5, o: 0 }]] },
    mtgo: { o: T0, k: [[0, { o: 0, x: -44, y: -16, r: -60, s: 0.6 }], [490, { o: 0 }], [500, { o: 1, e: JUMP }], [670, { x: -20, y: -58, r: -200, s: 1 }], [680, { e: FALL }], [840, { x: -9, y: -8, r: -360, s: 1 }], [920, { y: -11 }], [1000, { y: -8 }], [1400, { x: -7 }], [1900, { x: -4 }], [2260, { y: -8 }], [2350, { y: -16 }], [2450, { y: -8 }]] },
    mtjaw: { o: [T0[0] - 12, T0[1]], k: [[0, { r: -18, y: 0 }], [840, { r: -26, y: -2 }], ...chew, [2360, { r: 0, y: 0 }], [2470, { r: -12, y: -1 }], [2600, { r: -8, y: 0 }]] },
    mt1: { o: T0, k: [[0, { o: 0 }], [830, { o: 0 }], [838, { o: 1 }], [1280, { o: 1 }], [1288, { o: 0 }]] },
    mt2: { k: [[0, { o: 0 }], [1280, { o: 0 }], [1288, { o: 1 }], [1790, { o: 1 }], [1798, { o: 0 }]] },
    mt3: show(1790),
    mtc1: { o: [148, 98], k: [[0, { o: 0, s: 0.3 }], [940, { o: 0, s: 0.3 }], [950, { o: 1 }], [1130, { s: 1.2 }], [1250, { s: 1.4, y: 5, o: 0 }]] },
    mtc2: { o: [150, 98], k: [[0, { o: 0, s: 0.3 }], [1290, { o: 0, s: 0.3 }], [1300, { o: 1 }], [1480, { s: 1.2 }], [1600, { s: 1.4, y: 5, o: 0 }]] },
    mtc3: { o: [152, 98], k: [[0, { o: 0, s: 0.3 }], [1790, { o: 0, s: 0.3 }], [1800, { o: 1 }], [1980, { s: 1.2 }], [2120, { s: 1.1, y: 3 }]] },
    mth1: hide(1450), mth2: show(1450),
    mthm: { o: [166, 76], k: [[0, { r: 0 }], [1450, { r: 24 }], [1600, { r: -8, e: JUMP }], [1720, { r: 0 }], [1900, { r: 0 }], [2000, { r: -14 }], [2100, { r: 0 }], [2200, { r: -14 }], [2300, { r: 0 }]] },
    mtpa: { k: list(13, (i) => [i * 200, { y: i % 2 ? -3 : 0 }]) },
    mtpb: { k: list(13, (i) => [i * 200, { y: i % 2 ? 0 : -3 }]) },
    mtpup: { o: [150, 172], k: [[0, { y: 0 }], [900, { y: 0 }], [1020, { y: -7 }], [1140, { y: 0 }], [1260, { y: -7 }], [1380, { y: 0 }], [1500, { y: -7 }], [1620, { y: 0 }]] },
  });
  const teeth = m('mtgo', at(...T0, 1.12, 0, gumLow) + m('mtjaw', at(...T0, 1.12, 0, gumTop)));
  a.save(
    back + sweeper + parade(true) + shop + m('mth1', halwai({})) + m('mth2', halwai({ eyes: 'wide', mouth: 'smirk', arms: { l: [-25, -67, 'fist'], r: [18, -48, 'fist'] } })) + vapour + kadhai + counter + jars + sign + plate + m('mth1', paddle) + m('mth2', m('mthm', hammer)) +
      m('mt1', at(154, 94, 1, 0, pieceA)) + m('mt2', at(154, 94, 1, 0, pieceB)) + m('mt3', at(154, 94, 1, 0, pieceC)) + teeth + crumbs('mtc1', 148) + crumbs('mtc2', 150) + crumbs('mtc3', 152) + pave + shades3 + m('mtpup', pup) +
      m('mtold', m('mta', dada({ eyes: 'shut', brow: -2 })) + m('mtb', dada({ eyes: 'wide', mouth: 'flat', look: [1, 0.2], arms: { l: [-13, -66, 'open'], r: [22, -64, 'open'] } }, at(0, -80, 1, 0, gums)))) + m('mtpop', burst(98, 84, 20, 9, 9, '#fff3b0', 2.4)) + m('mthal', bite),
    css,
  );
});

// ===== Bosan Road: exam week under the biggest mango tree in the orchard =====
place('bosan-road', 109, (a, egg) => {
  const PL = '#2f6a4a';
  // --- the orchard at midday, rows and rows of it
  let back = r(0, 0, 240, 120, a.fade([[0, '#7fe0dc'], [0.5, '#d4f7c0'], [0.85, '#fff6a8']])) + p('M-2 92Q60 84 120 88T242 86V126H-2Z', '#b9e36a', 1.2, PL);
  const far = a.stamp(p('M-2 0V-9H2V0Z', '#a8683a', 1.1, PL) + p(tufts([[-13, -8], [-15, -17], [-8, -25], [2, -26], [11, -22], [15, -13], [11, -7], [0, -5]], 4.6, 1.8), '#4fae5a', 1.4, PL) + p(tufts([[-10, -14], [-9, -20], [-3, -23.6], [4, -22], [0, -17], [-5, -12]], 3.6, 1.4), '#8fd86a') + dots([[-8, -10], [-2, -9], [5, -10], [10, -12], [2, -14], [-5, -15], [8, -17]], 2.8, C.gold));
  back += [[86, 92, 0.62], [104, 91, 0.56], [122, 91, 0.6], [140, 90, 0.56], [196, 91, 0.62], [214, 90, 0.58], [232, 91, 0.64], [76, 98, 0.8], [112, 97, 0.78], [226, 99, 0.86], [202, 100, 0.8]].map(([x, y, s]) => far(x, y, s)).join('');
  // the road and the bus everybody is late for
  back += p('M-2 98L242 104V116L-2 112Z', '#b8a8b8', 1.3, PL) + ln('M4 105L236 110', 1.4, '#fff', { 'stroke-dasharray': '8 6' });
  const tyre = wheel(a, 5.4, 6, '#d8dde6', C.gold);
  const bus = at(34, 102, 1, 0.6, p('M-34 0V-24Q-34 -32 -26 -32H22Q31 -32 33 -22L35 -10V0Z', '#ffcf3a', 2.2) + p('M-34 -10H35V-4H-34Z', '#e0409a', 1) + p('M-30 -27H-19V-15H-30ZM-16 -27H-5V-15H-16ZM-2 -27H9V-15H-2ZM13 -27H24Q28 -26 29 -15H13Z', '#bff0f4', 1.3) + [[-24.6, C.skin[1]], [-10.6, C.skin[3]], [3.4, C.skin[0]]].map(([x, col]) => c(x, -19, 3.6, col, 1.1) + p(`M${x - 3.8} -19Q${x - 4} -24 ${x} -23.6Q${x + 4} -24 ${x + 3.8} -19Q${x} -22 ${x - 3.8} -19Z`, INK) + dots([[x - 1.2, -18.6], [x + 1.4, -18.6]], 0.9, INK)).join('') + p('M-28 -32V-38H16V-32ZM-24 -38V-41H-12V-38ZM-6 -38V-43H8V-38Z', '#a8683a', 1.3) + ln('M-31 -7l4 -2l4 2l4 -2l4 2l4 -2l4 2l4 -2l4 2l4 -2l4 2l4 -2l4 2l4 -2l4 2l4 -2', 1, '#fff3a0') + c(33, -7, 1.8, '#fff', 0.9) + tyre(-20, 1) + tyre(20, 1)) + p('M-10 104a4 4 0 0 1 3 -7a5 5 0 0 1 8 0a4 4 0 0 1 2 7Z', '#fff8e0', 1, PL);
  // sun-spotted grass
  const lawn = p('M-2 113Q60 110 120 113T242 114V182H-2Z', a.fade([[0, '#8fd85a'], [1, '#3f9a4a']]), 1.8) + list(26, (i) => { const x = (i * 59) % 240, y = 120 + ((i * 37) % 58); return e(x, y, 7 + (i % 4) * 2, 2.6 + (i % 3) * 0.6, '#f4f77a', 0, INK, { opacity: 0.6 }); }).join('') + ln(comb(a, 120, 148, 124, 32, 60, 4, -90), 1.1, '#2f7a3a', { opacity: 0.7 }) + dots(list(14, (i) => [(i * 83) % 238, 122 + ((i * 47) % 54)]), 2.6, '#fff');

  // --- the old tree
  const BARK = '#a8683a';
  const trunk = a.solid('M150 172C160 160 160 140 158 116C156 92 152 74 140 62C122 52 92 50 62 46L62 38C94 38 124 38 146 46C150 38 152 26 150 -2H182C180 26 184 40 196 44C212 44 228 38 242 32V44C226 54 206 60 192 66C186 82 186 112 188 136C190 156 196 164 208 172Q180 180 150 172Z', BARK, { w: 3.4, sh: '#6a3420', hi: '#d89a5a', dx: -4, dy: -1, inside: ln('M166 168C170 140 170 100 164 70M178 166C178 130 176 100 178 76M170 60C172 40 170 20 168 0M158 100q6 10 4 24M182 96q-4 10 -2 22M90 44q14 0 26 3M206 50q12 -2 22 -6', 1.5, '#5a2a1a') + p('M166 92Q172 84 178 92Q180 102 172 106Q164 102 166 92Z', '#5a2a1a', 1.4) + e(172, 95, 3.6, 5, '#3a1810') });
  const heartCut = heart(172, 132, 0.9, 0, '#e8b07a', 1.4) + ln('M166 126L178 138', 1.2);
  const leaf = (x, y, rot, s, col) => at(x, y, s, rot, p('M0 0Q7 -5 17 -1Q8 4 0 0Z', col, 1.2, '#1c5a3a') + ln('M2 -.3Q8 -1.4 14 -.8', 0.7, '#1c5a3a'));
  const bunch = a.stamp([[0, 0, 100, 1], [0, 0, 62, 1], [0, 0, 135, 1], [0, 0, 24, 0.9], [0, 0, 168, 0.9]].map(([x, y, rot, s], i) => leaf(x, y, rot, s, ['#2f9a4a', '#4fbf5a', '#1f7a4a', '#8fdc5a', '#3fae52'][i])).join(''));
  const crown1 = p(tufts([[-10, -10], [-10, 38], [4, 44], [16, 36], [30, 42], [44, 32], [60, 36], [76, 26], [94, 32], [110, 24], [128, 32], [146, 24], [160, 34], [178, 26], [194, 36], [212, 34], [226, 46], [244, 48], [250, -10]], 7, 3), '#1f7a4a', 2.4) + p(tufts([[-10, -10], [-10, 24], [8, 30], [22, 22], [40, 26], [58, 18], [78, 20], [98, 14], [120, 20], [142, 13], [164, 21], [186, 14], [206, 24], [228, 28], [250, 34], [250, -10]], 6, 2.6), '#3fae52', 1.4, '#1c5a3a') + p(tufts([[-6, -8], [2, 10], [18, 12], [34, 7], [54, 9], [70, 3], [60, -8]], 5, 2), '#9fe36a') + p(tufts([[92, -8], [98, 4], [116, 8], [136, 2], [130, -8]], 5, 2), '#9fe36a');
  const hang = [[8, 40, 0, 1.1], [24, 40, 8, 1], [40, 34, -6, 1.1], [66, 34, 4, 1], [80, 30, -8, 0.9], [118, 30, 6, 1], [140, 28, -4, 0.9], [196, 38, 6, 1.1], [216, 40, -6, 1.1], [234, 48, 4, 1.2], [-2, 52, 0, 1.1]].map(([x, y, rot, s]) => bunch(x, y, s, rot)).join('');
  const m1 = mango(a), m2 = mango(a, '#ffd23a', '#ff7a3a'), m3 = mango(a, '#b8d84a', '#ffb21c');
  const dangling = [[14, 50, 1.1, m1], [31, 46, 1, m2], [50, 42, 1, m3], [205, 50, 1.1, m2], [224, 56, 1.15, m1], [182, 44, 0.9, m3]].map(([x, y, s, f]) => ln(`M${x} ${y - 9}V${y}`, 1.3, '#1c5a3a') + f(x, y, s, 0)).join('');
  // green parrots holding a tasting session
  const parrot = (x, y, s, rot) => at(x, y, s, rot, p('M-3 -2L-9 13L-1 4Z', '#1fa85a', 1.2) + p('M-5 0C-7 -9 -3 -16 3 -16C9 -16 9 -9 7 -7C6 0 1 5 -5 0Z', '#5fd86a', 1.5) + p('M-4 -1C-5 -7 -1 -10 2 -8C3 -3 0 1 -4 -1Z', '#1fa85a', 1) + p('M8 -13Q12.6 -12 11 -6.6Q8.6 -7 7.4 -9Z', '#ff5a4a', 1.2) + c(5, -12, 1.2, INK) + ln('M0 -9.4Q4 -7.6 7 -8.4', 1, '#ff5a8a'));
  const birds = parrot(84, 42, 1, 0) + parrot(66, 40, [-0.94, 0.94], 0) + at(75, 36, 0.6, -20, m2(0, 0));

  // --- the one with the enormous future
  const BIG = [101, 38];
  const giant = ln('M101 32V42', 2.4, '#1c5a3a') + mango(a, '#ffc21c', '#ff7a2a')(BIG[0], BIG[1], 1.9, 0);

  // --- students
  const reader = (o) => person(a, { x: 104, y: 166, s: 1.12, line: 3.1, kid: 1, feet: 'sit', cloth: '#3f6ff0', legs: '#fff3da', hair: 'curly', glasses: 'clear', skin: C.skin[1], turn: 0.1, look: [0, 1], eyes: 'open', mouth: 'flat', arms: { l: [-21, -33, 'fist'], r: [21, -33, 'fist'] }, ...o });
  const book = at(104, 150, 1.12, 0, p('M-23 -9L0 -4L23 -9V10L0 16L-23 10Z', '#7a3fd0', 2.6) + p('M-21 -11Q-9 -14 0 -7Q9 -14 21 -11V7Q9 4 0 11Q-9 4 -21 7Z', '#fffdf0', 1.9) + ln('M0 -7V11M-21 4Q-9 1 0 8.6Q9 1 21 4', 1, '#8a8a9a') + ln('M-17 -7q6 -1.4 13 2M-17 -3q6 -1.4 13 2M-17 1q6 -1.4 10 1', 1.1, '#8a8a9a') + at(12, -6, 0.42, 0, mango(a)(0, 0)) + ln('M12 -1v3.4M10.4 1l1.6 2l1.6 -2', 1, C.red) + ln('M6 5q6 -2 11 -2', 1, INK));
  const friend = (o) => person(a, { x: 50, y: 168, s: 0.88, line: 2.8, lady: 1, kid: 1, dupatta: '#fff3da', cloth: '#e0409a', legs: '#fff3da', hair: 'plait', skin: C.skin[2], turn: 0.4, look: [0.9, -0.9], eyes: 'wide', mouth: 'shout', arms: { l: [-14, -30, 'fist'], r: [28, -72, 'point'] }, ...o });
  const notes = at(38, 139, 0.9, -10, p('M-8 -10H8V8H-8Z', C.green, 1.9) + p('M-5 -12H11V6H8V-10H-5Z', '#fffdf0', 1.4) + ln('M-5 -5H5M-5 -1H5', 1.1, '#fff'));
  const climber = (o) => person(a, { x: 134, y: 64, s: 0.52, line: 2.3, kid: 1, feet: 'sit', cloth: '#ff7a3a', legs: '#8a5fd0', hair: 'quiff', skin: C.skin[0], turn: -0.5, look: [-1, 0.2], eyes: 'open', mouth: 'tongue', arms: { l: [-28, -50, 'open'], r: [16, -30, 'fist'] }, ...o });

  // --- the gardener, off duty since breakfast
  const mali = at(0, 0, 1, 0, person(a, { x: 206, y: 158, s: 0.86, line: 2.8, feet: 'sit', cloth: '#fff3da', legs: '#d8e4f0', vest: '#c8553a', stache: 'thick', hairColor: '#8a8296', hat: 'pagri', hatColor: '#fff3da', skin: C.skin[3], turn: -0.4, tilt: -10, eyes: 'shut', mouth: 'ooh', belly: 0.7, arms: { l: [-10, -36, 'fist'], r: [10, -36, 'fist'] } }));
  const doze = [[186, 92, 1], [180, 82, 1.3]].map(([x, y, s]) => at(x, y, s, -8, ln('M-3 -3H3L-3 3H3', 3.4) + ln('M-3 -3H3L-3 3H3', 1.6, '#fff'))).join('');
  const crate = at(206, 170, 1, 0, [[-22, -17], [-13, -20], [-4, -17], [5, -20], [14, -17], [22, -20], [-18, -25], [-8, -27], [1, -26], [10, -28], [18, -26]].map(([x, y], i) => [m1, m2, m1, m3][i % 4](x, y, 1, (i * 37) % 50 - 25)).join('') + p('M-31 -10H31V10H-31Z', '#d8954a', 2.6) + p('M-31 -3.6H31V0H-31Z', '#5a2a1a') + p('M-31 -10H-25V10H-31ZM25 -10H31V10H25ZM-3 -10H3V10H-3Z', '#f0b870', 1.7) + ln('M-22 -7H-6M6 -7H22M-22 5H-8M8 5H22', 1, '#8a4a22') + dots([[-28, -7], [-28, 6], [28, -7], [28, 6], [0, -7], [0, 6]], 1.8, INK));
  const squirrel = at(232, 150, 1, 0, p('M4 0C14 -2 14 -16 6 -19C12 -10 4 -8 3 -3Z', '#d89a5a', 1.5) + p('M-5 0C-7 -6 -4 -11 0 -11C5 -10 6 -3 4 0Z', '#b8733a', 1.6) + p('M-8 -12C-8 -17 -4 -18 -2 -17L-1 -20L1 -16C2 -12 -2 -9 -5 -10Z', '#b8733a', 1.5) + c(-4, -14, 1, INK) + ln('M2 -10Q4 -6 3 -2M4.6 -9.4', 1.2, '#fff3da') + at(-8, -8, 0.42, 20, m1(0, 0)));
  const shade4 = e(104, 169, 32, 5, '#1f5a3a', 0, INK, { opacity: 0.45 }) + e(50, 169, 20, 4, '#1f5a3a', 0, INK, { opacity: 0.45 }) + e(206, 179, 38, 5, '#1f5a3a', 0, INK, { opacity: 0.45 });
  if (!egg) {
    a.save(back + bus + lawn + trunk + heartCut + crown1 + hang + dangling + birds + climber({}) + shade4 + mali + doze + crate + squirrel + friend({}) + notes + reader({}) + book + giant);
    return;
  }
  // The joke: Newton got an apple. Multan does not do things by halves.
  const RAIN = list(18, (i) => [[62, 96, 128, 78, 112, 48, 144, 88, 30, 104, 70, 156, 120, 54, 94, 136, 82, 110][i], 1180 + i * 52]);
  const parts = {};
  const rain = RAIN.map(([x, ms], i) => { parts[`brr${i}`] = { o: [x, 40], e: 'linear', k: [[0, { o: 0, y: 0, r: 0 }], [ms, { o: 0 }], [ms + 8, { o: 1 }], [ms + 330, { y: 96, r: i % 2 ? 190 : -170 }], [ms + 338, { o: 0 }]] }; return m(`brr${i}`, [m1, m2, m3][i % 3](x, 34, 1.25, 0)); }).join('');
  const heapAt = list(46, (i) => { const row = i < 5 ? 0 : i < 13 ? 1 : i < 23 ? 2 : i < 34 ? 3 : 4, start = [0, 5, 13, 23, 34][row], count = [5, 8, 10, 11, 12][row], w = [56, 88, 112, 128, 142][row]; const t = (i - start + 0.5) / count; return [104 - w / 2 + w * t, 119 + row * 12 + Math.abs(t - 0.5) * (row < 2 ? 14 : 8) + ((i * 7) % 5), (i * 53) % 90 - 45]; });
  const [b1, b2, b3] = [mango(a, K.mango, K.ripe, false), mango(a, '#ffd23a', '#ff7a3a', false), mango(a, '#b8d84a', '#ffb21c', false)];
  const heap = heapAt.map(([x, y, rot], i) => (i % 6 === 1 ? m1 : [b1, b2, b1, b3, b2][i % 5])(x, y, 1.42, rot)).join('');
  const star = (x, y, s) => at(x, y, s, 0, p('M0 -6L1.8 -1.8L6 -1.4L2.8 1.4L3.8 6L0 3.4L-3.8 6L-2.8 1.4L-6 -1.4L-1.8 -1.8Z', '#ffe95a', 1.7));
  const lamp = c(103, 62, 27, a.glow([[0, '#fff59a', 0.95], [1, '#fff59a', 0]])) + ln('M103 31V22M80 41L72 35M126 41L134 35M74 62H64M132 62H142', 5.4) + ln('M103 31V22M80 41L72 35M126 41L134 35M74 62H64M132 62H142', 2.8, '#ffe95a') + mango(a, '#fff27a', '#ffb52e', false)(102, 41, 2.1, 0) + p('M96 75H109L108 85H97Z', '#c8d0dc', 2) + ln('M96.6 78.4H108.6M97 81.6H108.2', 1.2) + ln('M98 74Q96 62 99.6 58Q102 62 103 66Q104 62 106.6 58Q110 62 107 74', 1.5, '#d8601a');
  const css = act(2600, {
    brm: { o: [BIG[0], BIG[1] + 14], k: [[0, { x: 0, y: 0, r: 0 }], [80, { r: 7 }], [160, { r: -7 }], [240, { r: 5 }], [320, { r: 0, e: FALL }], [480, { x: 2, y: 19, r: 4, e: JUMP }], [640, { x: 22, y: -4, r: 90, e: FALL }], [900, { x: 40, y: 112, r: 260 }], [980, { x: 44, y: 107, r: 280 }], [1060, { x: 47, y: 112, r: 296 }]] },

    brh: { o: [104, 166], k: [[0, { sx: 1, sy: 1 }], [480, { sx: 1, sy: 1 }], [540, { sx: 1.12, sy: 0.82 }], [640, { sx: 0.96, sy: 1.06 }], [740, { sx: 1, sy: 1 }], [1500, { y: 0 }]] },
    bra: hide(480),
    brb: { k: [[0, { o: 0 }], [480, { o: 0 }], [488, { o: 1 }], [960, { o: 1 }], [968, { o: 0 }]] },
    brc: { k: [[0, { o: 0 }], [960, { o: 0 }], [968, { o: 1 }], [1900, { o: 1 }], [1908, { o: 0 }]] },
    brd: show(1900),
    brs: { o: [104, 86], k: [[0, { o: 0, r: 0 }], [480, { o: 0 }], [490, { o: 1, e: 'linear' }], [960, { r: 200, o: 1 }], [1000, { o: 0 }]] },
    brbang: { o: [104, 82], k: [[0, { o: 0, s: 0.4 }], [470, { o: 0 }], [480, { o: 1 }], [580, { s: 1.2 }], [680, { s: 1.4, o: 0 }]] },
    brtree: { o: [172, 60], k: [[0, { r: 0 }], [80, { r: 0.6 }], [160, { r: -0.6 }], [240, { r: 0.6 }], [320, { r: 0 }], [1000, { r: 0 }], ...list(12, (i) => [1060 + i * 90, { r: i % 2 ? -1.3 : 1.3 }]), [2160, { r: 0 }]] },
    brclimb: { o: [134, 56], k: [[0, { y: 0 }], [80, { y: -2 }], [160, { y: 1 }], [240, { y: -2 }], [320, { y: 0 }], [1000, { y: 0 }], ...list(12, (i) => [1060 + i * 90, { y: i % 2 ? 1 : -4 }]), [2160, { y: 0 }]] },
    brheap: { k: [[0, { y: 76 }], [1380, { y: 76 }], [1560, { y: 52 }], [1640, { y: 55 }], [1800, { y: 30 }], [1880, { y: 33 }], [2060, { y: 6 }], [2130, { y: 9 }], [2280, { y: -1 }], [2340, { y: 0 }]] },
    brlamp: pop(2260, [103, 80], 10),
    brf1: hide(1240), brf2: show(1240),

    ...parts,
  });
  a.save(
    back + bus + lawn + m('brtree', trunk + heartCut + crown1 + hang + dangling + birds) + m('brclimb', climber({ eyes: 'happy', mouth: 'grin' })) + shade4 + mali + doze + crate + squirrel + m('brf1', friend({}) + notes) + m('brf2', friend({ mouth: 'grin', eyes: 'happy', arms: { l: [-13, -92, 'open'], r: [16, -92, 'open'] } }) + at(50, 82, 1, 0, p('M-20 2L0 -5L20 2L0 6Z', C.green, 2.2) + p('M-18 4L0 8L18 4', null, 1.4))) +
      m('brh', m('bra', reader({}) + book) + m('brb', reader({ eyes: 'dizzy', mouth: 'ooh', arms: { l: [-24, -30, 'open'], r: [24, -30, 'open'] } }) + book) + m('brc', reader({ eyes: 'narrow', brow: -4, mouth: 'flat', look: [0.3, -1], arms: { l: [-21, -33, 'fist'], r: [22, -66, 'fist'] } }) + book) + m('brd', reader({ eyes: 'happy', mouth: 'grin', glasses: 'clear', look: [0, -1] }))) +
      m('brs', star(82, 82, 1) + star(126, 84, 1) + star(104, 70, 1.1)) + m('brbang', burst(104, 82, 24, 11, 10, '#fff3b0', 2.4)) + m('brm', giant) + rain + m('brheap', heap) + m('brlamp', lamp),
    css,
  );
});

// ===== Multan Cricket Stadium: the biggest six of the summer, seen from up beside the ball =====
place('multan-cricket-stadium', 127, (a, egg) => {
  const PL = '#5a5a9a';
  // --- the edge of the world on a hot day: orchards, fields, a canal
  const land = 'M-2 40Q120 20 242 40V120H-2Z';
  let back = r(0, 0, 240, 60, a.fade([[0, '#1f9fe0'], [0.6, '#8fe0f0'], [1, '#fff3c0']])) + c(28, 14, 34, a.glow([[0, '#fff6c0', 1], [1, '#fff6c0', 0]])) + c(28, 14, 9, '#fff3a0', 1.4, '#ffb52e') + cloud(a, 88, 14, 0.52, '#ffffff', '#5fa8d8') + cloud(a, 222, 13, 0.46, '#ffffff', '#5fa8d8');
  let fields = p(land, '#e8d070') + p('M-2 40Q30 34 60 31L30 70H-2Z', '#a8d85a') + p('M60 31Q80 29 98 28L84 70H30Z', '#f5c04a') + p('M98 28Q120 27 140 28L150 70H84Z', '#8fcc5a') + p('M140 28Q170 30 188 33L214 70H150Z', '#f0dc7a') + p('M188 33Q220 36 242 40V70H214Z', '#9fd45a') + p('M118 27.4Q108 36 130 44T112 66L128 68Q150 54 138 44T126 27.4Z', '#4fc0e0', 1.1, PL) + ln('M4 46L40 40M2 54L34 50M196 40L236 48M204 50L240 58M158 36L180 38M160 44L190 47M64 38L90 36M52 48L84 46', 0.9, '#b8903a', { opacity: 0.8 });
  fields += dots(list(34, (i) => [6 + (i % 9) * 6 + (Math.floor(i / 9) % 2) * 3, 42 + Math.floor(i / 9) * 5 - (i % 9) * 0.7]), 4.6, '#2f8a4a') + dots(list(27, (i) => [198 + (i % 7) * 6.4 + (Math.floor(i / 7) % 2) * 3, 40 + Math.floor(i / 7) * 5 + (i % 7) * 0.7]), 4.6, '#2f8a4a') + dots(list(20, (i) => [8 + (i % 9) * 6 + (Math.floor(i / 9) % 2) * 3, 41 + Math.floor(i / 9) * 5 - (i % 9) * 0.7]), 1.7, C.gold);
  fields += [[70, 33, 7, 5], [79, 32, 6, 7], [87, 32, 8, 4], [150, 32, 7, 5], [159, 33, 6, 7], [167, 34, 8, 4]].map(([x, y, w, h], i) => p(`M${x} ${y}V${y - h}H${x + w}V${y}Z`, ['#fff0dc', '#ffc8a8', '#ffe0b0'][i % 3], 0.9, PL)).join('');


  // --- the bowl: shade sails, five rows of believers, a rope
  const O = [120, 120], ell = (rx, ry, t, cy = O[1]) => [O[0] + Math.cos(t) * rx, cy + Math.sin(t) * ry];
  let bowl = p(`M-14 120A134 66 0 0 1 254 120V190H-14Z`, '#c86a8a', 2.6) + p('M-8 122A128 60 0 0 1 248 122V190H-8Z', '#7a3f8a', 1.4);
  const rows = [[126, 58], [121, 54.6], [116, 51.2], [111, 47.8], [106, 44.4]];
  const SHIRT = [C.red, C.gold, '#ffffff', K.turq, C.pink, C.green], people = list(6, () => []), heads = [[], [], []];
  rows.forEach(([rx, ry], k) => { const count = 90 - k * 5; for (let i = 0; i < count; i++) { const t = Math.PI * 0.7 + ((i + (k % 2) / 2) / count) * Math.PI * 1.6, [x, y] = ell(rx, ry, t, 124); if (x < -3 || x > 243 || i % 11 === 5) continue; const pick = (i * 7 + k * 5) % 6; people[pick].push([x, y]); heads[(i * 3 + k) % 3].push([x, y - 3.6]); } });
  bowl += people.map((q, i) => dots(q, 5, SHIRT[i])).join('') + heads.map((q, i) => dots(q, 3.4, [C.skin[0], C.skin[2], C.skin[3]][i])).join('') + dots(heads.flat().map(([x, y]) => [x, y - 1]), 2.2, INK);
  bowl += ln(list(11, (i) => { const t = Math.PI * (1.06 + i * 0.088); return `M${ell(128, 60, t, 122).map(n).join(' ')}L${ell(102, 41, t, 124).map(n).join(' ')}`; }).join(''), 2.4, '#ffd9a0');
  const sails = list(12, (i) => { const t0 = Math.PI * (1.03 + i * 0.0785), t1 = t0 + Math.PI * 0.0785, [x0, y0] = ell(134, 66, t0), [x1, y1] = ell(134, 66, t1), mx = (x0 + x1) / 2, my = (y0 + y1) / 2; return p(`M${n(x0)} ${n(y0 + 3)}L${n(mx)} ${n(my - 11)}L${n(x1)} ${n(y1 + 3)}Q${n(mx)} ${n(my - 2)} ${n(x0)} ${n(y0 + 3)}Z`, i % 2 ? '#ffffff' : '#ff8fb8', 1.8) + p(`M${n(mx)} ${n(my - 11)}L${n(x1)} ${n(y1 + 3)}Q${n(mx + (x1 - mx) * 0.4)} ${n(my)} ${n(mx)} ${n(my - 1)}Z`, i % 2 ? '#c8d8ee' : '#d8508a'); }).join('');
  bowl = sails + bowl;
  // lamps asleep on their poles, one with a man and a fishing net
  const tower = (x, y, h) => ln(`M${x - 2} ${y}L${x - 1} ${y - h}M${x + 2} ${y}L${x + 1} ${y - h}M${x - 2} ${y - 3}l3.6 -5M${x - 1.6} ${y - 10}l3.2 -5M${x - 1.4} ${y - 17}l2.8 -5`, 1.4, PL) + p(`M${x - 8} ${y - h - 9}H${x + 8}V${y - h}H${x - 8}Z`, '#4a5a9a', 1.7) + dots(list(10, (i) => [x - 5.6 + (i % 5) * 2.8, y - h - 6.4 + Math.floor(i / 5) * 3.6]), 2.2, '#e8f4ff');
  const netter = small(a, { x: 32, y: 44, s: 0.27, line: 1.2, cloth: C.gold, legs: '#fff', hat: 'cap', hatColor: C.red, turn: 0.4, look: [1, -0.4], mouth: 'shout', arms: { l: [8, -84, 'fist'], r: [20, -84, 'fist'] } }) + ln('M36 22L52 12', 1.6) + ln('M36 22L52 12', 0.7, '#e8c07a') + p('M50 8Q60 4 62 12Q60 22 54 20Q50 16 50 8Z', '#ffffff', 1.2, INK, { opacity: 0.85 }) + ln('M52 8l7 11M56 6l4 9M50 13l11 -1M52 17l8 -1', 0.7, PL);
  back += fields + tower(32, 76, 23) + tower(214, 78, 24);

  // --- the ground
  const FIELD = 'M14 128A106 46 0 0 1 226 128A106 54 0 0 1 14 128Z';
  let ground = p(FIELD, '#58c04a', 2.4) + a.clip(FIELD, p(list(7, (i) => `M${-20 + i * 42} 78h21l-${10 - i * 3} 110h-21Z`).join(''), '#7fdc5a')) + p(FIELD, null, 3.4, '#ffffff') + p(FIELD, null, 3.4, '#ff5a8a', { 'stroke-dasharray': '6 6' }) + e(120, 128, 78, 31, null, 1.4, '#ffffff', { 'stroke-dasharray': '4 4' });
  ground += p('M46 126H190L198 144H38Z', '#ecc98a', 2) + ln('M62 126L56 144M178 126L184 144', 1.6, '#fff') + ln('M84 131h14M108 138h18M134 130h12M150 140h14M70 139h9', 1.2, '#c8985a');
  const near = p('M-2 172Q120 186 242 172V184H-2Z', '#7a3f8a', 2.2) + dots(list(26, (i) => [2 + i * 9.6, 177 + Math.sin((i / 25) * Math.PI) * 3]), 8.6, INK) + list(3, (k) => dots(list(26, (i) => [2 + i * 9.6, 177 + Math.sin((i / 25) * Math.PI) * 3]).filter((_, i) => i % 3 === k), 6.6, ['#2a1a22', '#5a3420', '#c62f5a'][k])).join('');

  // --- the players
  const blob = (x, y, w) => e(x, y, w, w * 0.2, '#1f5a2a', 0, INK, { opacity: 0.4 });
  const pads = (s) => [-6.4, 6.4].map((x) => p(`M${x - 5} -25Q${x} -28 ${x + 5} -25L${x + 4.4} -3H${x - 4.4}Z`, '#ffffff', 2.2 / s) + ln(`M${x - 4} -20H${x + 4}M${x - 4} -15H${x + 4}M${x - 4} -10H${x + 4}`, 1.1 / s, '#9ab0d0')).join('');
  const bat = (x, y, rot, s = 1) => at(x, y, s, rot, ln('M0 4V-9', 4.6) + ln('M0 4V-9', 2.4, C.red) + p('M-4.6 -9H4.6L5.6 -13V-41Q0 -45 -5.6 -41V-13Z', '#f3c98a', 2.6) + p('M1.6 -10L4.6 -9L5.6 -13V-41L2.4 -42.6Z', '#c98a4a') + p('M-5.2 -22H5.2V-16H-5.2Z', K.turq, 0.9));
  const hero = (o, extra = '', behind = '') => at(100, 143, 0.8, 0, behind) + person(a, { x: 100, y: 143, s: 0.8, line: 2.7, cloth: '#ffb21c', legs: '#e0409a', hat: 'helmet', hatColor: '#e0409a', stache: 'handlebar', skin: C.skin[1], turn: 0.45, look: [0.9, -1], eyes: 'wide', mouth: 'grin', feet: [[-9, 0], [10, 0]], ...o }) + at(100, 143, 0.8, 0, pads(0.8) + extra);
  const swinger = () => hero({ arms: { l: [-32, -72, 'fist'], r: [-17, -66, 'fist'] } }, '', bat(-28, -73, -34, 1.12));
  const stick = (x) => a.solid(`M${x - 1.9} 0V-31Q${x} -33 ${x + 1.9} -31V0Z`, '#ffd98a', { w: 1.8, sh: '#c98a3a' });
  const STX = [66, 72, 78], SY = 141;
  const bails = p('M64.6 109.6h7M72.4 109.6h7', null, 3.4) + p('M64.6 109.6h7M72.4 109.6h7', null, 1.7, '#ff5a4a');
  const keeper = (o) => small(a, { x: 46, y: 146, s: 0.62, line: 2.3, cloth: K.turq, legs: '#ffffff', hat: 'cap', hatColor: '#1f4fc4', turn: 0.4, look: [0.8, -1], eyes: 'wide', mouth: 'ooh', skin: C.skin[3], arms: { l: [-14, -36, 'open'], r: [20, -40, 'open'] }, ...o });
  const bowler = (o) => person(a, { x: 164, y: 145, s: 0.66, line: 2.4, cloth: K.turq, legs: '#ffffff', hair: 'curly', turn: 0.2, look: [0.2, -1], eyes: 'wide', mouth: 'sad', skin: C.skin[2], arms: { l: [-11, -91, 'open'], r: [11, -91, 'open'] }, ...o });
  const umpire = (o) => small(a, { x: 197, y: 138, s: 0.58, line: 2.2, cloth: '#ffffff', legs: '#3a3a5a', hat: 'pakol', hatColor: '#fff3da', stache: 'thick', hairColor: '#f0f0f4', turn: -0.3, look: [-0.4, -0.8], eyes: 'open', mouth: 'smile', skin: C.skin[2], arms: { l: [-13, -96, 'point'], r: [13, -96, 'point'] }, ...o });
  // the fielder who gave up at half past two
  const chaiMan = small(a, { x: 128, y: 102, s: 0.34, line: 1.5, feet: 'sit', cloth: K.turq, legs: '#fff', hat: 'cap', hatColor: '#1f4fc4', eyes: 'happy', mouth: 'smile', arms: { l: [-12, -34, 'fist'], r: [15, -52, 'fist'] } }) + p('M130.6 84h5l-.8 4.4h-3.4Z', '#fff', 0.9) + ln('M119 102V70', 1.6) + p('M107 74Q109 64 119 63Q129 64 131 74Q128 71 125 74Q122 71 119 74Q116 71 113 74Q110 71 107 74Z', C.red, 1.6) + p('M113 74Q114 66 119 63Q124 66 125 74Q122 71 119 74Q116 71 113 74Z', '#fff3da', 0.9);

  // --- and the ball, having the time of its life
  const FACE = (mood) => (mood === 'cool' ? p('M-15 -8H15L14 -3C12 4 4 3 2 -4H-2C-4 3 -12 4 -14 -3Z', '#2a1a4a', 2) + p('M-12 -6H-6L-9 -1Q-12 -2 -12 -6ZM5 -6H9L6 -2Q5 -3 5 -6Z', '#8f7ae0') + p('M-7 7Q1 12 9 6Q7 14 0 14Q-6 13 -7 7Z', '#fff', 1.6) : [-6.6, 6.6].map((x) => e(x, -4, 5.6, 6.6, '#fff', 1.8) + c(x + 1.4, -4.6, 3, INK) + c(x + 0.4, -6, 1.1, '#fff')).join('') + ln('M-13 -13Q-8 -16 -3 -13.4M13 -13Q8 -16 3 -13.4', 2.2) + p('M-9 5Q0 9 9 5Q8 15 0 15Q-8 15 -9 5Z', '#5a0a20', 1.9) + p('M-5 12Q0 9 5 12Q3 15 0 15Q-3 15 -5 12Z', '#ff8a9a'));
  const orb = (mood) => a.solid('M-21 0A21 21 0 1 1 21 0A21 21 0 1 1 -21 0Z', '#e4243a', { w: 3.2, sh: '#8a0f30', hi: '#ff8a80', dx: -3, dy: -3, inside: ln('M-17 -16Q-8 0 -17 16M17 -16Q8 0 17 16', 2.2, '#fff3da') + ln('M-17.6 -9l5 -1.6M-16.6 -3l5 -.6M-16.6 3l5 .6M-17.6 9l5 1.6M17.6 -9l-5 -1.6M16.6 -3l-5 -.6M16.6 3l-5 .6M17.6 9l-5 1.6', 1.3, '#fff3da') }) + FACE(mood);
  const BALL = [164, 45];
  const flame = p('M150 60C140 76 128 88 112 98C122 84 124 76 130 66C124 70 120 72 116 73C126 62 134 50 146 42Z', '#ff8a1f', 2.4) + p('M150 58C142 70 134 80 122 89C130 78 132 70 138 60C142 54 144 50 148 47Z', '#ffe95a') + ln('M131 34L117 42M127 47L108 60', 4.2) + ln('M131 34L117 42M127 47L108 60', 2.2, '#fff');
  const shocked = crow(a)(206, 34, [-1.15, 1.15]) + ln('M212 14l3 -5M205 13v-6M198 15l-4 -4', 1.8) + at(222, 30, 0.8, 30, p('M0 0Q4 -5 10 -4Q6 1 0 0Z', '#4a4358', 1)) + at(216, 40, 0.7, 70, p('M0 0Q4 -5 10 -4Q6 1 0 0Z', '#4a4358', 1));
  const stands = blob(100, 144, 17) + blob(46, 147, 13) + blob(164, 146, 13) + blob(197, 139, 12) + blob(72, 142, 9);
  if (!egg) {
    a.save(back + bowl + netter + ground + stands + chaiMan + umpire({}) + keeper({}) + STX.map((x) => at(x, SY, 1, 0, stick(0))).join('') + bails + swinger() + bowler({}) + near + shocked + flame + at(...BALL, 1.02, 0, orb()));
    return;
  }
  // The joke: the world is round. He should have kept his bat down.
  const penguin = p('M-5 0L-9 3H-1ZM5 0L1 3H9Z', '#ff8a2a', 1.6) + a.solid('M-10 0C-13 -12 -10 -24 0 -25C10 -24 13 -12 10 0Q0 3 -10 0Z', '#2a2a4a', { w: 2.2, sh: '#12122a', hi: '#6a6a9a' }) + p('M-6.6 -1C-8.6 -9 -7 -17 -4 -19Q0 -16 4 -19C7 -17 8.6 -9 6.6 -1Q0 1.4 -6.6 -1Z', '#fff', 1.2) + dots([[-3, -18.6], [3.4, -18.6]], 2.4, INK) + p('M-2 -16.4L4.6 -15L-1 -13Z', '#ff8a2a', 1.2) + p('M-9.6 -13Q0 -8 9.6 -13V-9.6Q0 -5 -9.6 -9.6Z', C.pink, 1.3) + p('M3 -9L8 -10L9 -3L5 -2Z', C.pink, 1.3);
  const waving = m('mspw', ln('M9 -13L17 -22', 5.6) + ln('M9 -13L17 -22', 3, '#2a2a4a'));
  const luggage = p('M-20 -10H-10V1H-20Z', '#c98045', 1.8) + ln('M-17.6 -10v-3h5v3M-20 -6H-10', 1.4) + dots([[-17, -3], [-13, -2]], 2.4, C.gold);
  const garland = dots(list(13, (i) => { const t = Math.PI * (0.04 + (i / 12) * 0.92); return [Math.cos(t) * 19, 6 + Math.sin(t) * 15]; }), 7, INK) + dots(list(13, (i) => { const t = Math.PI * (0.04 + (i / 12) * 0.92); return [Math.cos(t) * 19, 6 + Math.sin(t) * 15]; }), 5, C.gold);

  const TRAIL = 'M14 37C22 62 34 84 60 112';
  const twinkle = (cls, x, y) => m(cls, p(`M${x} ${y - 11}L${x + 2.4} ${y - 2.4}L${x + 11} ${y}L${x + 2.4} ${y + 2.4}L${x} ${y + 11}L${x - 2.4} ${y + 2.4}L${x - 11} ${y}L${x - 2.4} ${y - 2.4}Z`, '#fff', 1.8));
  const go = (x, y) => ({ x: x - BALL[0], y: y - BALL[1] });
  const css = act(2600, {
    msfl: hide(170),
    msout: { o: BALL, k: [[0, { x: 0, y: 0, s: 1, r: 0, o: 1 }], [140, { x: -3, y: 3, s: 1.08, e: FALL }], [560, { ...go(222, 34), s: 0.1, r: 200 }], [570, { o: 0 }]] },
    mst1: { o: [222, 34], k: [[0, { o: 0, s: 0.2, r: 0 }], [550, { o: 0 }], [560, { o: 1 }], [680, { s: 1.1, r: 45 }], [820, { s: 0.1, r: 90 }], [830, { o: 0 }]] },
    mst2: { o: [14, 37], k: [[0, { o: 0, s: 0.2, r: 0 }], [1180, { o: 0 }], [1190, { o: 1 }], [1300, { s: 1.1, r: 45 }], [1430, { s: 0.1, r: 90 }], [1440, { o: 0 }]] },
    msin: { o: BALL, k: [[0, { o: 0, ...go(14, 37), s: 0.08, r: -30 }], [1290, { o: 0 }], [1300, { o: 1, e: FALL }], [1700, { ...go(66, 122), s: 0.62, r: 20, e: JUMP }], [1840, { ...go(56, 118), s: 0.66, r: -14, e: FALL }], [1980, { ...go(60, 135), r: 6 }], [2060, { ...go(58, 131) }], [2140, { ...go(58, 135), r: 0 }]] },
    mstrail: show(1700),
    msbang: { o: [70, 118], k: [[0, { o: 0, s: 0.4 }], [1690, { o: 0 }], [1700, { o: 1 }], [1810, { s: 1.25 }], [1950, { s: 1.5, o: 0 }]] },
    msa: hide(620), msb: { k: [[0, { o: 0 }], [620, { o: 0 }], [628, { o: 1 }], [1740, { o: 1 }], [1748, { o: 0 }]] }, msc: show(1740),
    mshop: { o: [100, 143], k: [[0, { y: 0 }], [620, { y: 0 }], [740, { y: -7 }], [860, { y: 0 }], [980, { y: -7 }], [1100, { y: 0 }], [1220, { y: -7 }], [1340, { y: 0 }], [1740, { y: 0, e: JUMP }], [1840, { y: -9 }], [1960, { y: 0 }]] },
    mss1: { o: [66, 126], k: [[0, { x: 0, y: 0, r: 0 }], [1700, { r: 0, e: JUMP }], [1880, { x: -14, y: -44, r: -170, e: FALL }], [2120, { x: -36, y: 14, r: -282 }]] },
    mss2: { o: [72, 126], k: [[0, { r: 0 }], [1700, { r: 0 }], [1820, { r: 26 }], [1900, { r: 20 }], [1980, { r: 24 }]] },
    mss3: { o: [78, 126], k: [[0, { x: 0, y: 0, r: 0 }], [1700, { r: 0, e: JUMP }], [1900, { x: 16, y: -56, r: 200, e: FALL }], [2160, { x: 50, y: 18, r: 446 }]] },
    msbl: { o: [72, 110], k: [[0, { x: 0, y: 0, r: 0 }], [1700, { r: 0, e: JUMP }], [1960, { x: 4, y: -58, r: 260, e: FALL }], [2300, { x: 10, y: 38, r: 520 }]] },
    msk1: hide(1720), msk2: show(1720),
    mskj: { o: [46, 146], k: [[0, { y: 0 }], [1720, { y: 0, e: JUMP }], [1860, { y: -12, e: FALL }], [2000, { y: 0 }], [2140, { y: -9, e: FALL }], [2280, { y: 0 }]] },
    msu1: hide(1900), msu2: show(1900),
    msw1: hide(1760), msw2: show(1760),
    mspen: { o: [28, 166], k: [[0, { o: 0, x: 26, y: -44, s: 0.6 }], [1690, { o: 0 }], [1700, { o: 1, e: JUMP }], [1880, { x: 8, y: -66, s: 1, r: -160, e: FALL }], [2080, { x: 0, y: 0, r: -360 }], [2150, { y: -4 }], [2220, { y: 0 }]] },
    mspw: { o: [9, -13], k: [[0, { r: 0 }], [2150, { r: 0 }], [2260, { r: 30 }], [2370, { r: -12 }], [2480, { r: 30 }], [2600, { r: 6 }]] },
    mscrow: { k: [[0, { x: 0, y: 0, o: 1 }], [160, { x: 0, y: 0 }], [420, { x: 40, y: -26, o: 1 }], [440, { o: 0 }]] },
  });
  a.save(
    back + twinkle('mst1', 222, 34) + twinkle('mst2', 14, 37) + bowl + netter + ground + stands + chaiMan + m('msu1', umpire({})) + m('msu2', umpire({ eyes: 'narrow', mouth: 'flat', look: [-1, 0.2], arms: { l: [-11, -38, 'fist'], r: [14, -98, 'point'] } })) +
      m('mskj', m('msk1', keeper({})) + m('msk2', keeper({ eyes: 'happy', mouth: 'shout', arms: { l: [-16, -92, 'open'], r: [16, -92, 'open'] } }))) + m('mstrail', ln(TRAIL, 5.6, INK, { 'stroke-dasharray': '.1 9' }) + ln(TRAIL, 3.4, '#fff', { 'stroke-dasharray': '.1 9' })) +
      m('mss1', at(66, SY, 1, 0, stick(0))) + m('mss2', at(72, SY, 1, 0, stick(0))) + m('mss3', at(78, SY, 1, 0, stick(0))) + m('msbl', bails) +
      m('mshop', m('msa', swinger()) + m('msb', hero({ eyes: 'happy', mouth: 'shout', turn: 0.2, arms: { l: [-24, -52, 'fist'], r: [16, -88, 'fist'] } }, '', bat(17, -88, 14, 1.05))) + m('msc', hero({ eyes: 'wide', mouth: 'ooh', turn: -0.5, look: [-1, 0.7], arms: { l: [-13, -90, 'open'], r: [13, -90, 'open'] } }))) + m('msc', bat(92, 152, 78, 0.84)) +
      m('msw1', bowler({})) + m('msw2', bowler({ eyes: 'happy', mouth: 'grin', look: [-1, 0], arms: { l: [-22, -86, 'fist'], r: [22, -86, 'fist'] } })) + near + m('mscrow', shocked) + m('msbang', burst(70, 118, 24, 11, 10, '#fff3b0', 2.4)) +
      m('msin', at(...BALL, 1.02, 0, orb('cool') + garland)) + m('mspen', at(28, 166, 1, 0, luggage + penguin + waving)) + m('msfl', flame) + m('msout', at(...BALL, 1.02, 0, orb())),
    css,
  );

});
