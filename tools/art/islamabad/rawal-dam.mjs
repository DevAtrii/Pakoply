// Rawal Dam: a swan boat at sunset. Papa pedals with all his strength, and nobody has untied the rope.
import { Art, C, INK, at, bird, c, cloud, coarse, curve, dark, dots, during, e, head, light, ln, mix, motion, mv, n, p, person, poly, r, small, times, tube } from '../kit-b.mjs';

const list = (count, f) => Array.from({ length: count }, (_, i) => f(i));
const LAKE = 84;

function picture(egg = false) {
  const a = new Art('islamabad-rawal-dam', 31);
  // --- sunset, wide enough to slide past in the joke
  let sky = r(0, 0, 240, LAKE + 2, a.fade([[0, '#5a3fb0'], [0.42, '#f0588a'], [0.78, '#ffa552'], [1, '#ffe08a']]));
  sky += c(66, 72, 46, a.glow([[0, '#fff6c0', 0.95], [0.4, '#ffd45c', 0.55], [1, '#ff9a4f', 0]])) + c(66, 74, 17, '#fff3b0', 1.4, '#ff8a3c') + c(66, 74, 12.6, '#ffe06a');
  sky += cloud(a, 34, 24, 0.56, '#ff9fb4', '#7a2f8f') + cloud(a, 128, 15, 0.7, '#ffb39a', '#8a2f8a') + cloud(a, 216, 26, 0.5, '#ff9fb4', '#7a2f8f') + cloud(a, 92, 33, 0.32, '#ffd0a0', '#a03a7a');
  sky += [[18, 44, 0.8], [27, 40, 0.8], [36, 37, 0.8], [45, 40, 0.8], [54, 44, 0.8]].map((q) => bird(...q, '#4a1f5a')).join('');
  let hills = p(`M-4 66Q14 54 30 62T70 58T108 64Q130 44 152 54T196 46T236 54T276 50V${LAKE + 1}H-4Z`, '#a04a98', 1) + p(`M-4 76Q26 66 54 74T112 70Q140 58 168 68T226 62T276 66V${LAKE + 1}H-4Z`, '#6a3590', 1);
  hills += ln(times(20, (i) => `M${n(96 + i * 9)} ${n(76 + (i % 3) * 2)}q1.4 -5 2.8 0`), 1.6, '#4a2676') + dots(list(14, (i) => [104 + i * 12, 79 + (i % 3)]), 1.1, '#ffd36a');
  // the dam: stone wall, gates, falling water, lamps on top
  const stone = a.pattern(12, 6, r(0, 0, 12, 6, '#d8a08c') + p('M.6 .5H6.2V2.7H.6ZM6.8 3.4H11.4V5.5H6.8Z', '#eabf9f') + ln('M0 0H12M0 3H12M6.5 0V3M3 3V6M9.5 3V6', 0.5, '#8a4a6a'));
  let dam = p('M168 64H278V87H160Z', stone, 1.8) + p('M164 60H278V65H164Z', '#f4cfa8', 1.5) + [176, 198, 220, 242].map((x) => p(`M${x} 86V73Q${x + 6} 66 ${x + 12} 73V86Z`, '#4a2a5a', 1.2) + p(`M${x + 1.6} 87V76Q${x + 6} 72 ${x + 10.4} 76V87Z`, '#cfeef5') + ln(`M${x + 4} 76V86M${x + 7} 75V86`, 0.8, '#7fb8d8')).join('') + ln(times(7, (i) => `M${170 + i * 14} 60v-9q3 -2 5 0`), 1.1, '#3a1f4a') + dots(list(7, (i) => [175 + i * 14, 52.4]), 2.4, '#fff3b0') + dots(list(16, (i) => [174 + i * 6.4, 87]), 4.4, '#e9f8fb');
  // --- water
  let water = p(`M-2 ${LAKE}H242V182H-2Z`, a.fade([[0, '#ffb45e'], [0.2, '#e8648c'], [0.5, '#7a3f9c'], [1, '#3a2470']]), 1.2);
  const wave = (count, y0, y1, w, col, len) => ln(times(count, (i) => { const y = y0 + ((y1 - y0) * i) / count, z = 0.5 + ((y - LAKE) / 96) * 1.6; return `M${n(a.between(-6, 236))} ${n(y)}q${n(len * z)} ${n(-2.4 * z)} ${n(len * 2 * z)} 0t${n(len * 2 * z)} 0`; }), w, col);
  water += p(times(9, (i) => `M${n(66 - 15 + i * 1.3)} ${n(LAKE + 3 + i * 5)}Q${66} ${n(LAKE + 0.6 + i * 5)} ${n(66 + 15 - i * 1.3)} ${n(LAKE + 3 + i * 5)}Q${66} ${n(LAKE + 6 + i * 5)} ${n(66 - 15 + i * 1.3)} ${n(LAKE + 3 + i * 5)}Z`), '#ffe58a', 0, INK, { opacity: 0.85 });
  const ripple = wave(30, 87, 134, 0.9, '#ffd9a0', 4) + wave(18, 92, 176, 1.4, '#c06ac0', 5) + wave(14, 128, 178, 1.8, '#5b3a9a', 6) + wave(8, 134, 176, 1.1, '#ffb0c8', 5);
  // far boats
  const duck = a.stamp(coarse(p('M-12 -4H9Q13 -4 12 -14Q12 -20 17 -19Q21 -18 20 -14Q20 0 8 3H-6Q-14 3 -16 -7Z', '#fff', 2) + p('M20 -17l5 2l-5 2Z', C.gold, 1.2) + p('M-9 -5V-14H5V-5Z', C.pink, 1.6) + p('M-12 -14H8L5 -18H-9Z', C.gold, 1.4) + dots([[-5, -9], [1, -9]], 4.6, '#b87545')));
  const far = duck(136, 91, 0.42) + duck(24, 95, [-0.5, 0.5]) + at(112, 87, 0.5, 0, p('M-10 0H10L7 5H-7Z', '#7a3f1c', 1.4) + p('M0 -1V-20L12 -4Z', '#fff3da', 1.4) + p('M-1.6 -1V-17L-9 -4Z', C.red, 1.4));

  // --- bank and jetty
  const bank = p('M-60 98Q-20 96 2 100Q16 103 18 112Q14 122 -2 126H-60Z', '#5a7a3a', 2) + p('M-60 110Q-10 110 14 116Q8 126 -4 128H-60Z', '#8a5a3a', 1.4) + ln('M4 101l-2 -7M8 103l1 -8M12 106l4 -6M-1 100l-4 -6', 1.6, '#9ac45a') + ln('M4 101l-2 -7M8 103l1 -8M12 106l4 -6', 0.6);
  const planks = ln('M4 116V136M24 117V138M44 117V138', 6) + ln('M4 116V136M24 117V138M44 117V138', 3.4, '#8a4f28') + p('M-14 109H50V117H-14Z', '#c98a45', 2.4) + p('M-14 113.6H50V117H-14Z', '#8a4f28') + ln('M4 109v8M13 109v8M22 109v8M31 109v8M40 109v8M-5 109v8', 1) + ln('M-4 111h6M6 111h5M15 111h5M24 111h5M42 111h5', 0.7, '#f0c07a') + dots([[2, 111], [11, 111], [20, 111], [29, 111], [38, 111], [47, 111]], 0.9, INK);
  const post = at(-8.5, 0, 1, 0, p('M47 110V90H54V110Z', '#a35a2a', 2) + p('M51.6 109V91H53.4V109Z', '#6a351a') + e(50.5, 90, 3.6, 1.6, '#e0a05c', 1.2) + ln('M46 97h9M46 100h9M46 103h9', 3.4) + ln('M46 97h9M46 100h9M46 103h9', 1.8, '#fff3da'));
  const lantern = ln('M6 109V72Q6 68 12 68', 4) + ln('M6 109V72Q6 68 12 68', 1.8, '#8a4f28') + p('M9 72h7l1 9h-9Z', '#ffe58a', 1.3) + p('M8.6 72L12.5 68L16.4 72Z', C.red, 1.1) + c(12.5, 77, 9, '#ffe58a', 0, INK, { opacity: 0.35 });
  const boatman = person(a, { x: 23, y: 109, s: 0.56, line: 2, cloth: '#2fa386', legs: '#fff3da', hat: 'pagri', hatColor: '#fff3da', stache: 'handlebar', skin: C.skin[3], turn: 0.7, look: [1.3, 0.5], eyes: 'wide', mouth: 'shout', vest: '#7a2f8f', ...(egg && { cls: 'rb', moods: [{ eyes: 'dizzy', mouth: 'ooh', tilt: -14 }] }), arms: { l: [-16, -86, 'open'], r: [27, -56, 'point', { turnHand: 10 }] } });
  const jetty = { planks, post, lantern, boatman };

  // --- the swan
  const LW = 3.8, W = '#fffaf2', WS = '#c9a9d8';
  const hullD = 'M60 92C70 92 78 97 88 98L170 98C181 98 188 96 192 90C196 110 184 127 162 129H96C74 129 60 114 60 92Z';
  const petal = a.stamp(p('M0 0C-4 -2 -5 -7 0 -10C5 -7 4 -2 0 0Z', C.red, 0.7) + p('M0 -1C-1.6 -3 -1.6 -5.6 0 -7C1.6 -5.6 1.6 -3 0 -1Z', C.gold));
  const wing = (dx, dy, k, col) => p(`M${96 + dx} ${104 + dy}C${112 + dx} ${98 + dy} ${132 + dx} ${100 + dy} ${146 + dx * 0.6} ${106 + dy}C${140 + dx * 0.6} ${112 + dy} ${134 + dx * 0.4} ${113 + dy} ${130 + dx * 0.4} ${112 + dy}C${126 + dx * 0.3} ${118 + dy * k} ${118} ${119 + dy * k} ${114} ${116 + dy * k}C${108} ${121 + dy * k} ${98} ${119 + dy * k} ${94} ${113 + dy * k}C${84} ${115 + dy * k} ${78} ${108 + dy} ${76 + dx} ${101 + dy}C${84 + dx} ${104 + dy} ${90 + dx} ${105 + dy} ${96 + dx} ${104 + dy}Z`, col, 1.5);
  const hull = a.solid(hullD, W, { w: LW, sh: WS, dy: -4, dx: -1, inside:
    p('M60 119H192V131H60Z', C.blue) + ln('M60 119H192', 1.6) + ln('M66 124q5 -4 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0', 1.5, C.gold) +
    wing(6, 1, 1, C.teal) + wing(2, -2, 0.4, '#ffd9e8') + ln('M92 102q8 5 18 4M104 101q10 5 22 5M120 102q8 3 14 4', 1, '#c05a8a') +
    at(158, 111, 1, 0, times(8, (i) => petal(0, 0, 0.72, i * 45)) + c(0, 0, 2.6, '#fff', 0.8)) + dots(list(11, (i) => [146 + i * 4.2, 101.6]), 1.8, C.green) });
  const tail = a.solid('M64 100C50 98 46 86 52 76C56 82 60 82 64 80C62 86 70 90 80 96Z', W, { w: LW * 0.8, sh: WS, inside: ln('M54 82q4 8 14 13M60 84q4 6 12 10', 1.1, '#b48ac4') });
  const neckPts = [[176, 106], [189, 94], [191, 78], [181, 64], [178, 50], [184, 41]], neckHalf = [13, 11.4, 8.6, 7.4, 7.4, 8];
  const necklace = dots([[182, 74], [185.6, 77], [190, 78.4], [194.6, 77.6], [198.6, 75.4]], 4.4, INK) + dots([[182, 74], [190, 78.4], [198.6, 75.4]], 3, C.gold) + dots([[185.6, 77], [194.6, 77.6]], 3, C.pink);
  const swanHead = p('M193 36C200 36 207 39 208 43C204 47 198 48 192 47Z', '#ff8a2a', 2.2) + ln('M196 42.6Q202 42 206 43', 1) + a.solid('M172 40C172 28 184 24 192 29C199 33 199 46 192 49C184 53 172 51 172 40Z', W, { w: LW * 0.85, sh: WS }) + e(188, 38, 3.4, 4, '#fff', 1.2) + c(189.2, 38.4, 2.2, INK) + c(188.4, 37.2, 0.8, '#fff') + ln('M184.4 35.4l-3 -2.4M185.6 33.6l-1.6 -3M188 33l0 -3', 1.3) + e(183, 44.6, 3, 1.8, '#ff9ab8') +
    p('M174 29L172 18L178 23L182 14L186 22L193 19L190 29Q182 25 174 29Z', C.gold, 1.8) + dots([[172, 17.6], [182, 13.6], [193, 18.6]], 3.4, INK) + dots([[172, 17.6], [193, 18.6]], 2, C.red) + dots([[182, 13.6]], 2, C.teal) + ln('M176 26.6Q182 23.4 189 26.8', 0.9, '#a3520f');
  const neck = a.solid(tube(neckPts, neckHalf), W, { w: LW, sh: WS, dx: -4, dy: 0, inside: ln('M176 96q4 3 9 2M180 90q4 2 8 0M190 92q4 1 7 -1M184 62q-3 2 -3 5M179 56q3 2 6 0M182 84q5 2 9 0M192 86q3 0 5 -2', 1, '#b48ac4') }) + p('M165 99.6H181V112Q172 113 165 108Z', W) + necklace;
  // canopy over the seats
  const N = 7, X0 = 80, CW = 13;
  const poles = ln('M86 100V54M163 100V54', 4.2) + ln('M86 100V54M163 100V54', 2.2, C.gold);
  const canopy = p(`M${X0 - 3} 48Q${X0 + 45} 30 ${X0 + N * CW + 3} 48Z`, C.red, 2.6) + p('M124 38.6Q150 38 171 47H150Q140 41 124 38.6Z', '#8a1f3a') + ln(`M${X0 + 4} 46Q${X0 + 45} 33 ${X0 + N * CW - 4} 46`, 1.2, C.gold) + dots(list(6, (i) => [X0 + 13 + i * 13, 43.4 - Math.sin(((i + 0.5) / 6) * Math.PI) * 2.6]), 2.6, '#fff3da') + times(N, (i) => p(`M${X0 + i * CW} 47h${CW}v6q-${CW / 2} 7 -${CW} 0Z`, [C.gold, C.teal, C.pink][i % 3], 1.5) + dots([[X0 + (i + 0.5) * CW, 57.4]], 3, INK) + dots([[X0 + (i + 0.5) * CW, 57.4]], 1.8, '#fff')) + c(X0 + 45.5, 38, 2.6, C.gold, 1.2);

  // --- the family
  const mother = person(a, { x: 104, y: 128, s: 0.68, line: 2.1, lady: 1, dupatta: '#17a3b8', cloth: '#e5408b', skin: C.skin[2], feet: null, turn: 0.45, eyes: 'open', glasses: 'dark', mouth: 'smile', ...(egg && { cls: 'rm', moods: [{ glasses: undefined, eyes: 'wide', mouth: 'ooh', turn: -0.6 }] }), arms: { l: [-22, -45, 'fist'], r: [18, -64, 'fist', { over: at(20, -70, 1, 0, p('M-4 0Q-5 -8 0 -9Q6 -8 4.6 0Q0 3 -4 0Z', '#ff9a2a', 1.6) + ln('M-1 -7q-1.4 3 0 7M2 -7q1.4 3 0 6', 0.8, '#fff0b0')) }] } });
  const father = person(a, { x: 147, y: 129, s: 0.7, line: 2.2, cloth: '#f2f0ff', legs: '#f2f0ff', skin: '#c9704f', feet: null, belly: 0.8, turn: 0.5, eyes: 'narrow', mouth: 'grin', brow: 3, stache: 'thick', hair: 'bald', lean: 5, ...(egg && { cls: 'rf', moods: [{ eyes: 'dizzy', mouth: 'tongue', brow: -2, tilt: -8, turn: 0.2 }] }), arms: { l: [2, -38, 'fist'], r: [24, -43, 'fist'] } });
  const sweat = [[134, 58, -50], [140, 54, -20], [161, 62, 60]].map(([x, y, t]) => at(x, y, 0.8, t, p('M0 -5Q4 1 0 3Q-4 1 0 -5Z', '#bff0ff', 1.1))).join('');
  const wheel = ln('M160 98l7 -13M171 86a7 7 0 1 0 -8 4', 3.6) + ln('M160 98l7 -13M171 86a7 7 0 1 0 -8 4', 1.6, C.gold);
  const kid = person(a, { x: 126, y: 122, s: 0.56, line: 2, kid: 1, hair: 'bunches', lady: 1, cloth: C.gold, skin: C.skin[2], feet: null, turn: 0.5, eyes: 'happy', mouth: 'grin', ...(egg && { cls: 'rk', moods: [{ turn: -0.8, look: [-1.4, 0.4], eyes: 'wide', mouth: 'shout' }] }), arms: { l: [-20, -86, 'open'], r: [24, -78, 'point'] } });
  // a frog who also paid for a ride, and the rope that nobody sees
  const frog = at(75, 90, 0.62, 0, p('M-9 4C-12 -4 -6 -9 0 -9C6 -9 12 -4 9 4Q0 8 -9 4Z', '#6fbf3f', 2) + c(-4.6, -9, 3.6, '#6fbf3f', 1.6) + c(4.6, -9, 3.6, '#6fbf3f', 1.6) + dots([[-4.2, -9.4], [5, -9.4]], 2.8, '#fff') + dots([[-3.6, -9.4], [5.6, -9.4]], 1.6, INK) + ln('M-6 -2Q0 3 6 -2', 1.3) + p('M-4 -13Q0 -22 6 -16L4 -12Z', '#fff', 1.4) + ln('M-9 4l-4 2M9 4l4 2', 2.4));
  const ropeD = 'M46 101Q55 126 68 104';
  const rope = (d) => ln(d, 4.8) + ln(d, 2.8, '#fff3da') + ln(d, 2.8, C.red, { 'stroke-dasharray': '2.4 3' });
  const splash = (x, y, s) => at(x, y, s, 0, p('M-14 4Q-15 -4 -10 -2Q-10 -11 -5 -6Q-2 -15 2 -7Q7 -12 7 -4Q13 -6 13 4Q0 9 -14 4Z', '#f2faff', 1.4) + ln('M-7 1q1 -5 3 -6M1 1q1 -6 3 -7M7 2q1 -3 3 -4', 0.9, '#9ad2ec') + dots([[-12, -9], [-1, -17], [10, -11]], 2.2, '#f2faff'));
  const wake = p('M58 126Q76 121 96 126T140 126T184 124Q196 120 200 126Q190 134 164 133H92Q70 134 58 126Z', '#ffd9ea', 1.2) + p('M74 130q20 -4 40 0t40 0q16 -4 26 -2q-10 8 -26 8H96q-16 0 -22 -6Z', '#e99ac4');
  const mirror = ln('M88 141q14 -3 30 0t32 0M100 149q12 -3 26 0t26 0M112 158q10 -3 20 0t18 0', 3.4, '#fbeef6', { opacity: 0.55 }) + ln('M168 140q10 -3 20 0M172 148q8 -3 14 0', 3, '#ffb060', { opacity: 0.6 });
  const fish = at(212, 116, 0.9, -14, p('M-12 0C-8 -7 2 -7 8 -1L14 -6V6L8 1C2 7 -8 7 -12 0Z', '#ff9a3c', 1.8) + e(-6, -1.6, 4, 3.6, '#bff0ff', 1.6, '#2a5bd7') + c(-6.4, -1.4, 1.5, INK) + ln('M-3 -4Q2 -12 -1 -15', 2.6) + ln('M-3 -4Q2 -12 -1 -15', 1.4, C.pink) + ln('M2 -3q2 3 0 6M5 -2q1.6 2 0 4', 0.9, '#c2540f')) + splash(212, 124, 0.62);
  return { a, sky, hills, dam, water, ripple, far, bank, jetty, hull, tail, neck, swanHead, poles, canopy, mother, father, sweat, wheel, kid, frog, rope, ropeD, splash, wake, mirror, fish };
}

export function painting() {
  const q = picture(), j = q.jetty;
  q.a.save(q.sky + q.hills + q.dam + q.water + q.ripple + q.far + q.bank + j.lantern + j.planks + j.boatman + j.post + q.fish + q.mirror + q.wake + q.tail + q.frog + q.poles + q.mother + q.kid + q.father + q.wheel + q.sweat + q.neck + q.swanHead + q.hull + q.canopy + q.rope(q.ropeD) + q.splash(120, 128, 0.8));
}

/** The joke: the rope wins. The whole jetty comes along, and the fish fryer with it. */
export function joke() {
  const q = picture(true), { a } = q, j = q.jetty, T = 2600, RIP = 1060;
  const cook = small(a, { x: -30, y: 112, s: 0.5, line: 2, cloth: '#fff3da', apron: C.red, hat: 'topi', hatColor: C.green, stache: 'thick', skin: C.skin[1], turn: 0.5, eyes: 'wide', mouth: 'ooh', feet: null, arms: { l: [-18, -86, 'open'], r: [18, -46, 'fist'] } });
  const fry = (x) => p(`M${x} 82q4 -4 8 0q-4 4 -8 0ZM${x + 8} 82l3 -2.4v4.8Z`, '#ff9a3c', 1) + ln(`M${x + 4} 74v5`, 0.8);
  const kiosk = p('M-56 109H-6V117H-56Z', '#c98a45', 2.4) + ln('M-50 116V134M-14 116V134', 5.4) + ln('M-50 116V134M-14 116V134', 3, '#8a4f28') + p('M-52 109V66H-10V109Z', '#2b4a8a', 2) + cook + p('M-54 96H-8V109H-54Z', C.gold, 2) + times(5, (i) => p(`M${-50 + i * 9} 102.4l3.4 -4l3.4 4l-3.4 4Z`, i % 2 ? C.teal : C.red, 0.8)) + p('M-58 68L-50 56H-12L-4 68Z', C.red, 2) + p('M-48 68L-43 56H-36L-38 68ZM-26 68L-26 56H-19L-15 68Z', '#fff3da', 1) + p('M-22 95Q-14 100 -6 95Z', '#3a3440', 1.6) + ln('M-6 95l6 -3', 2) + p('M-18 95q4 -4 8 0Z', '#ff9a3c', 1) + ln('M-16 90q-2 -3 0 -6M-11 90q2 -3 0 -6', 1.4, '#fff', { opacity: 0.8 }) + fry(-49);
  // and behind that a piece of the shore, where somebody was having his evening nap
  const shore = p('M-138 112C-134 100 -118 104 -100 103C-84 102 -70 102 -66 112C-66 124 -78 130 -100 130C-124 130 -138 124 -138 112Z', '#8a5a3a', 2.4) + p('M-139 111C-134 99 -118 103 -100 102C-84 101 -68 101 -65 111Q-76 116 -84 111Q-92 117 -102 111Q-112 117 -120 111Q-130 116 -139 111Z', '#6f9a3f', 2) + ln('M-124 120q5 4 9 0M-98 122q6 3 11 -1M-82 118l4 3', 1.4, '#5f3520') +
    p('M-134 106C-130 90 -134 78 -130 66L-122 66C-124 80 -122 92 -120 106Z', '#7a4a2a', 2) + p('M-150 62C-156 46 -142 40 -136 42C-134 28 -112 28 -110 40C-98 38 -92 52 -102 60C-106 70 -120 68 -124 64C-130 72 -146 72 -150 62Z', '#2f8a5a', 2.6) + p('M-120 34C-108 32 -100 42 -98 52C-98 62 -112 68 -122 64C-108 60 -108 44 -120 34Z', '#1c5f4a') + ln('M-142 50q5 -5 10 0M-128 40q5 -4 9 1M-130 56q5 -5 10 0', 1.4, '#8fd07a') +
    ln('M-114 104V94M-74 104V94', 4.4) + ln('M-114 104V94M-74 104V94', 2, C.red) + p('M-118 95H-70V91H-118Z', '#c98a45', 2) + ln('M-112 91l5 4M-104 91l5 4M-96 91l5 4M-88 91l5 4M-80 91l5 4', 0.9) + p('M-104 92C-104 78 -90 76 -84 82Q-76 80 -72 92Z', C.pink, 2.2) + ln('M-100 88q6 -7 14 -4M-94 91q6 -6 14 -3', 1.4, '#ffd0e0') + p('M-73 92l5 -2q3 -5 5 -1q1 3 -3 5Z', C.skin[0], 1.4) + p('M-117 91Q-119 82 -110 82H-104V91Z', '#fff', 1.8) + at(-107, 82, 0.62, -78, head(a, { skin: C.skin[0], stache: 'thick', eyes: 'shut', mouth: 'ooh', lw: 2.4 })) + c(-104, 71, 4, '#d8f4ff', 1.2, INK, { 'fill-opacity': 0.8 });
  const between = ln('M-72 112L-52 110M-14 108L-8 108', 4) + ln('M-72 112L-52 110M-14 108L-8 108', 2.2, C.red, { 'stroke-dasharray': '2.4 3' });
  const taut = 'M42 100L68 103';
  const streak = ln('M-10 122h34M30 134h30M4 146h44M96 140h46M150 150h40M60 158h36M196 142h40M120 166h50', 2, '#ffe3f2');
  const shake = (from, to, dx) => { const out = []; for (let t = from, i = 0; t < to; t += 70, i++) out.push([t, mv(dx + (i % 2 ? 1.1 : -0.8), i % 2 ? 0.6 : -0.6)]); return out; };
  const bob = [[1700, mv(26, 1.6, 0.6)], [1980, mv(28, -1.2, -0.8)], [2280, mv(28, 1, 0.5)], [T, mv(28, 0)]];
  const css = motion(T, {
    rboat: { origin: [124, 112], stops: [[0, mv()], [240, mv()], [430, mv(3, 0, -1)], [560, mv(5, 0, -2)], ...shake(620, RIP, 5), [RIP, mv(5)], [RIP + 180, mv(24, -2, -4)], [RIP + 360, mv(23, 1, 1)], ...bob] },
    rtrain: { origin: [20, 116], stops: [[0, mv()], [540, mv()], ...shake(620, RIP, 0.6), [RIP, mv(1)], [RIP + 180, mv(22, -4, -3)], [RIP + 360, mv(20, 2, 2)], [1700, mv(23, -1, -0.6)], [1980, mv(24, 1.6, 0.8)], [2280, mv(24, -1, -0.6)], [T, mv(24, 0)]] },
    rzoom: { origin: [228, 116], stops: [[0, mv()], [RIP + 240, mv()], [1960, mv(0, 0, 0, 0.6)], [T, mv(0, 0, 0, 0.6)]] },
    rmir: { stops: during(0, RIP) },
    rland: { ease: 'linear', stops: [[0, mv()], [RIP, mv()], [2300, mv(-24)], [T, mv(-26)]] },
    rslack: { stops: during(0, 540) },
    rtaut: { stops: during(540) },
    rstreak: { stops: [[0, 'opacity:0;' + mv(40)], [RIP, 'opacity:0;' + mv(40)], [RIP + 80, 'opacity:.9;' + mv(20)], [2300, 'opacity:.9;' + mv(-26)], [T, 'opacity:.7;' + mv(-30)]] },
    rsplash: { origin: [120, 128], stops: [[0, mv(0, 0, 0, 0.8)], [240, mv(0, 0, 0, 0.8)], ...list(12, (i) => [320 + i * 120, mv(0, 0, 0, i % 2 ? 1.5 : 1.05)]), [1800, mv(0, 0, 0, 0.9)], [T, mv(0, 0, 0, 0.8)]] },
    rfoam: { origin: [48, 132], stops: [[0, 'opacity:0'], [RIP, 'opacity:0'], [RIP + 60, 'opacity:1;' + mv(0, 0, 0, 1.6)], [RIP + 300, 'opacity:1;' + mv(0, 0, 0, 1)], [T, 'opacity:1;' + mv(0, 0, 0, 1.1)]] },
    rwheel: { origin: [163, 92], stops: [[0, mv()], ...list(10, (i) => [240 + i * 110, mv(0, 0, i % 2 ? 9 : -9)]), [1500, mv()], [T, mv()]] },
    rbh: { stops: during(0, RIP + 160) },
    rbh1: { stops: during(RIP + 160) },
    rkh: { stops: during(0, 1560) },
    rkh1: { stops: during(1560) },
    rmh: { stops: during(0, 1800) },
    rmh1: { stops: during(1800) },
    rfh: { stops: during(0, 2060) },
    rfh1: { stops: during(2060) },
    rsweat: { stops: [[0, mv()], [240, mv()], ...list(6, (i) => [340 + i * 140, i % 2 ? 'opacity:0;' + mv(0, -6) : 'opacity:1;' + mv()]), [1300, 'opacity:1;' + mv()], [T, 'opacity:1;' + mv()]] },
    rfrog: { origin: [75, 94], stops: [[0, mv()], [RIP, mv()], [RIP + 140, mv(-2, -20, -30)], [RIP + 330, mv()], [T, mv()]] },
  });
  a.joke(q.sky + `<g class="rland">${q.hills}${q.dam}</g>` + q.water + q.ripple + q.far + `<g class="rland">${q.bank}</g><g class="rstreak">${streak}</g>` + `<g class="rmir">${q.mirror}</g>` + q.fish + `<g class="rzoom"><g class="rtrain">${shore}${between}${kiosk}${j.lantern}${j.planks}${j.boatman}${j.post}<g class="rfoam">${q.splash(44, 134, 0.7)}${q.splash(4, 134, 0.6)}${q.splash(-32, 134, 0.8)}${q.splash(-102, 130, 1)}</g></g>` +
    `<g class="rboat">${q.wake}${q.tail}<g class="rfrog">${q.frog}</g>${q.poles}${q.mother}${q.kid}${q.father}<g class="rwheel">${q.wheel}</g><g class="rsweat">${q.sweat}</g>${q.neck}${q.swanHead}${q.hull}${q.canopy}<g class="rslack">${q.rope(q.ropeD)}</g><g class="rtaut">${q.rope(taut)}</g><g class="rsplash">${q.splash(120, 128, 1)}</g></g></g>`, css);
}
