// Lok Virsa: puppet night, third row. Two wooden stars, one puppeteer, and the question of who is pulling whom.
import { Art, C, INK, arm, at, c, coarse, dark, dots, during, e, light, limb, ln, mix, motion, mv, n, p, person, poly, r, shade, small, times, tufts } from '../kit-b.mjs';

const list = (count, f) => Array.from({ length: count }, (_, i) => f(i));

/** A wooden puppet head, painted by somebody who enjoyed it. */
function woodHead(a, { wood, queen, look = [0, 0], sly, lw = 2.2 }) {
  const D = queen ? 'M-15 -4C-15 -20 15 -20 15 -4C15 9 8 17 0 17C-8 17 -15 9 -15 -4Z' : 'M-15 -6C-15 -21 15 -21 15 -6V6C15 13 9 18 0 18C-9 18 -15 13 -15 6Z';
  const eye = (k) => at(k * 6.6, -3, [k, 1], 0, p(sly ? 'M-5 .6Q0 -3.4 6 -1.6Q4 3.6 -1 3.4Q-4 3 -5 .6Z' : 'M-5 1Q-1 -6 6 -2Q4 4 -1 4Q-4 4 -5 1Z', '#fff', lw * 0.7) + (sly ? ln('M-6 -1.6Q0 -5 7 -2.4', lw) : '')) + c(k * 6.6 + look[0], -2.4 + look[1], 2.3, INK) + dots([[k * 6.6 + look[0] - 0.7, -3.2 + look[1]]], 1.1, '#fff') + ln(`M${k * 12.6} ${sly ? -11.4 : -9.6}Q${k * 7} ${sly ? -11 : -14} ${k * 2.4} ${sly ? -7 : -9.4}`, lw * 0.95) + c(k * 9.4, 6, 3.4, '#e4382b', 0, INK, { opacity: 0.85 }) + c(k * 9.4, 6, 1.4, '#ff9a8a');
  let out = a.solid(D, wood, { w: lw, sh: dark(wood, 0.35), hi: light(wood, 0.5), dx: -2.4, dy: -2, inside: ln('M-12 -13q12 -4 24 0M-13 9q3 4 6 5M12 10q-2 3 -5 4.4', 0.6, dark(wood, 0.45)) });
  out += eye(-1) + eye(1) + p('M-1.6 -3L-2.6 4.6Q0 6.4 2.6 4.6L1.4 -3Z', light(wood, 0.3), lw * 0.5);
  out += ln('M-5.4 9V16.4M5.4 9V16.4', lw * 0.55) + (sly ? p('M-6.4 8.6Q0 11 6.4 8.6Q5 14.4 0 14.4T-6.4 8.6Z', '#fff', lw * 0.6) + ln('M-3 9.6v4M0 10v4.4M3 9.6v4', 0.7) : queen ? p('M-4 10Q-2 8 0 9.4Q2 8 4 10Q0 14 -4 10Z', C.red, lw * 0.5) : p('M-5 9.6H5Q4 13.4 0 13.4T-5 9.6Z', '#a81f2e', lw * 0.5) + ln('M-4 10.6h8', 1.2, '#fff'));
  if (queen) out += c(0, -9.6, 1.5, C.red) + ln('M-2.4 4.6q-3 2.4 -1.4 4.4', 1.1, C.gold);
  else out += p('M0 6Q-5 3.6 -10 7Q-15 9 -17 3Q-19 11 -11 12Q-4 12.6 0 8.6Q4 12.6 11 12Q19 11 17 3Q15 9 10 7Q5 3.6 0 6Z', INK, lw * 0.4);
  return out;
}

/** Whole puppet: neck at 0,0; `arms` are the wrists, `strings` is where the bar hangs. */
function puppet(a, o) {
  const { wood, queen, cloth, trim, arms, bar, sly, look } = o, lw = 2.4;
  const stuffed = ([x, y], k) => { const mid = [k * 17, (y + 10) * 0.5 + 6]; return limb([[k * 9, 6], mid, [x, y]], [4.6, 4.8, 3.8], cloth, lw, '', [-k * 1.6, 1.4]) + at(x, y, 1, 0, c(0, 0, 4.4, wood, lw * 0.85) + ln(`M${k * 1} -4v4`, 0.9)) + c(x - k * 0.5, y + 3.6, 1, C.gold); };
  const wires = bar ? ln(`M${bar[0] - 14} ${bar[1]}L${arms[0][0]} ${arms[0][1]}M${bar[0] + 14} ${bar[1]}L${arms[1][0]} ${arms[1][1]}M${bar[0] - 3} ${bar[1]}L-5 -36M${bar[0] + 3} ${bar[1]}L5 -36`, 1, '#fff3da') : '';
  let out = wires;
  if (queen) out += a.solid('M-17 -22C-22 -46 22 -46 17 -22L22 8L12 14L0 4L-12 14L-22 8Z', trim, { w: lw, sh: dark(trim, 0.35), hi: light(trim, 0.4) });
  // skirt in panels, gota at the hem
  const skirt = 'M-8 0Q0 4 8 0L12 11L25 32Q0 40 -25 32L-12 11Z';
  out += a.solid(skirt, cloth, { w: lw, sh: dark(cloth, 0.35), hi: light(cloth, 0.4), inside: p('M-5 11H5L9 40H-9Z', trim) + p('M-12 11L-25 32L-17 36L-8 11ZM12 11L25 32L17 36L8 11Z', C.gold) + ln('M-5 11L-9 38M5 11L9 38M-8 11L-17 36M8 11L17 36', 0.9) + ln('M-24 29Q0 37 24 29', 3, '#fff3da', { 'stroke-dasharray': '2 2' }) + dots([[0, 18], [0, 26], [-15, 26], [15, 26], [-11, 18], [11, 18]], 2.6, '#fff') + ln('M-12 11Q0 15 12 11', 2.4, C.red) });
  out += stuffed(arms[0], -1) + stuffed(arms[1], 1);
  out += p('M-9 -2Q0 5 9 -2L7 3Q0 9 -7 3Z', C.gold, lw * 0.7) + dots([[-4, 2.6], [0, 4], [4, 2.6]], 2, C.red);
  out += at(0, -19, 1, o.tilt ?? 0, woodHead(a, { wood, queen, look, sly }) + (queen
    ? a.solid('M-16 0C-20 -26 20 -26 16 0C14 -12 8 -15 0 -15S-14 -12 -16 0Z', trim, { w: lw, hi: light(trim, 0.4), inside: ln('M-14.6 -3C-14 -14 -7 -16.6 0 -16.6S14 -14 14.6 -3', 1.4, C.gold, { 'stroke-dasharray': '1.8 1.4' }) }) + p('M0 -15l2.4 3.4l-2.4 3l-2.4 -3Z', C.gold, 0.9)
    : a.solid('M-17 -9C-23 -20 -14 -31 0 -31S23 -20 17 -9Q0 -16 -17 -9Z', C.gold, { w: lw, sh: '#c25a1a', hi: '#ffe88a', inside: ln('M-16 -14Q0 -28 14 -26M-10 -11Q4 -24 18 -18M-18 -20Q-8 -28 4 -30', 1.8, C.red) }) + p('M-3 -29C-8 -36 -6 -42 0 -46C6 -42 8 -36 3 -29Z', C.pink, 1.6) + c(0, -28, 2.6, C.teal, 1.1)));
  return out;
}

function picture(egg = false) {
  const a = new Art('islamabad-lok-virsa', 63);
  // --- night garden
  let night = r(0, 0, 240, 180, a.fade([[0, '#101848'], [0.6, '#2a3a80'], [1, '#1c5a5a']])) + dots(list(26, () => [a.between(2, 238), a.between(2, 60)]), 1.1, '#fff6d0') + c(216, 18, 9, '#fff3c8', 1) + c(213, 16, 2, '#e6d49a') + c(219, 21, 1.4, '#e6d49a');
  night += p(tufts([[-6, 96], [-8, 60], [4, 40], [18, 48], [26, 70], [28, 100]], 7, 3), '#12504a', 1.4) + p(tufts([[212, 100], [214, 66], [226, 44], [242, 48], [250, 100]], 7, 3), '#12504a', 1.4) + p('M-2 96H242V182H-2Z', '#1f6a4a');
  const lantern = (x, y, col) => ln(`M${x} ${y - 14}V${y - 7}`, 1) + c(x, y, 13, a.glow([[0, light(col, 0.4), 0.7], [1, col, 0]])) + p(`M${x - 4} ${y - 7}h8l3 4v8l-3 4h-8l-3 -4v-8Z`, col, 1.5) + ln(`M${x - 2.4} ${y - 7}v16M${x + 2.4} ${y - 7}v16`, 0.7, light(col, 0.5)) + ln(`M${x} ${y + 9}v5`, 1.2, C.gold);
  night += ln('M-4 28Q14 36 34 30M206 30Q226 38 244 30', 1.2) + lantern(12, 46, C.pink) + lantern(228, 48, C.gold);

  // --- behind the stage opening: a painted desert under painted stars
  let set = p('M36 40H204V130H36Z', a.fade([[0, '#1c2a78'], [0.55, '#7a3f9a'], [1, '#ff8a5a']])) + times(10, (i) => p(`M${46 + i * 16.4} ${50 + (i % 3) * 7}l1 2.4l2.4 .2l-1.8 1.6l.6 2.4l-2.2 -1.3l-2.2 1.3l.6 -2.4l-1.8 -1.6l2.4 -.2Z`, '#ffe27a')) + p('M36 98Q62 82 92 94T150 90T204 96V130H36Z', '#e0a04a', 1) + p('M36 106Q80 96 120 106T204 104V122H36Z', '#c9803a', 0.8);
  set += at(120, 100, 0.9, 0, p('M-20 0V-14Q-18 -22 -12 -18Q-8 -30 -2 -18Q4 -30 8 -18Q14 -16 15 -20V-32Q16 -37 23 -35L26 -31L20 -30V-14Q18 -8 12 -8V0H9V-8H-12V0H-15V-10L-17 0Z', '#7a3a5a'));
  set += c(120, 78, 56, a.glow([[0, '#fff3b0', 0.35], [1, '#ffb060', 0]])) + p('M36 116H204V130H36Z', '#a35a2a', 1.8) + ln(times(10, (i) => `M${50 + i * 16} 116l${n((i - 4.4) * 0.8)} 12`), 0.9, '#6d3b1a');
  // --- the box
  const flower = a.stamp(times(6, (i) => at(0, 0, 1, i * 60, p('M0 0C-3 -2 -3 -6.6 0 -7.6C3 -6.6 3 -2 0 0Z', C.pink, 0.8))) + c(0, 0, 2.3, C.gold, 0.8));
  const leaf = a.stamp(p('M0 0C-4 -3 -4 -8 0 -11C4 -8 4 -3 0 0Z', '#7be08a', 0.9));
  const pillar = (x) => a.solid(`M${x} 40H${x + 16}V130H${x}Z`, C.green, { w: 2.6, sh: '#0d5a3c', hi: '#8af0a8', dy: 0, inside: ln(`M${x + 3} 42V128M${x + 13} 42V128`, 1.2, C.gold) }) + [58, 78, 98, 118].map((y, i) => (i % 2 ? leaf(x + 8, y - 4, 0.8, 40) + leaf(x + 8, y - 4, 0.8, -40) : '') + flower(x + 8, y, 0.72)).join('');
  let box = pillar(26) + pillar(198) + a.solid('M20 128H220V182H20Z', '#1f63c8', { w: 2.8, sh: '#143a80', hi: '#8ac0ff', dy: -3, dx: 0, inside: ln('M22 132H218M22 176H218', 1.8, C.gold) }) + list(7, (i) => flower(36 + i * 28, 146, 1.4) + leaf(46 + i * 28, 150, 1.2, 60) + leaf(26 + i * 28, 150, 1.2, -60)).join('');
  // the pelmet: rilli patchwork with mirrors
  const pelmet = at(0, 5, 1, 0, a.solid('M18 30H222V44' + 'q-6 9 -12 0'.repeat(17) + 'Z', C.red, { w: 2.8, sh: '#8f1a33', hi: '#ff8a6a', dy: -3, dx: 0, inside: ln('M20 33H220', 1.8, C.gold) + times(17, (i) => p(`M${24 + i * 12} 41l-4 -4l4 -4l4 4Z`, [C.gold, C.teal, '#fff', C.green][i % 4], 0.7)) + dots(list(17, (i) => [24 + i * 12, 37]), 2.2, '#dff6ff') }));
  // side curtains, tied back
  const drape = (k) => at(k < 0 ? 42 : 198, 52, [k < 0 ? 0.8 : -0.8, 1.02], 0, a.solid('M0 -4H24C24 20 14 30 6 42C10 54 12 64 12 74H0Z', '#c9264a', { w: 2.2, sh: '#7a1232', hi: '#ff7a8a', dy: 0, inside: ln('M6 -2C8 18 4 30 3 42M13 -2C14 18 8 30 4 42M19 -2C19 16 12 30 5 42M4 46V72M8 48V72', 1.2, '#7a1232') }) + p('M-2 39h11v5h-11Z', C.gold, 1.2));

  // --- the ustad, over the top
  const cross = (x, y, rot) => at(x, y, 1, rot, p('M-17 -2.4H17V2.4H-17Z', '#c98a45', 1.8) + p('M-2.4 -8H2.4V8H-2.4Z', '#e0a55c', 1.6));
  const look = { cloth: '#fff3da', vest: '#2a3f8f', skin: C.skin[0], hat: 'topi', hatColor: C.pink, stache: 'handlebar', beard: 'stubble' };
  const above = (inner) => a.clip('M0 -20H240V38H0Z', inner);
  const ustad = above(person(a, { x: 120, y: 82, s: 0.78, line: 2.5, feet: null, ...look, turn: 0, look: [0, 1.2], eyes: 'open', mouth: 'grin', brow: -2, ...(egg && { cls: 'lu', moods: [{ eyes: 'wide', mouth: 'shout', brow: -4 }] }) }));
  const reach = [-1, 1].map((k) => arm(a, [120 + k * 11, 36], [120 + k * 30, 33], { cloth: '#fff3da', skin: C.skin[0], lw: 2, len: 11.5 })).join('');
  const king = (o = {}) => puppet(a, { wood: '#d8965a', cloth: C.teal, trim: '#e4382b', arms: [[-24, -14], [22, 8]], bar: [8, -66], look: [1.4, 0.6], tilt: -6, ...o });
  const queen = (o = {}) => puppet(a, { wood: '#e8b07a', queen: 1, cloth: '#7a45b0', trim: C.pink, arms: [[-22, 7], [24, -15]], bar: [-8, -66], look: [-1.4, 0.6], tilt: 6, ...o });
  const tag = at(106, 116, 1, 14, ln('M-6 -6L0 0', 0.9) + p('M0 -3L4 -5H12V5H4L0 3Z', '#fff', 1.2) + dots([[3, 0]], 1.2, INK) + ln('M6 -2h4M6 1h4', 0.8, C.red));

  // --- the dhol, and the audience
  const dholi = person(a, { x: 17, y: 146, s: 0.9, line: 2.7, cloth: '#ff8a2a', sash: C.green, skin: C.skin[3], hat: 'pagri', hatColor: C.pink, stache: 'handlebar', turn: 0.5, look: [1, -0.6], eyes: 'happy', mouth: 'grin', ...(egg && { cls: 'ld', moods: [{ eyes: 'wide', mouth: 'ooh', look: [1.4, -0.6] }] }), arms: { l: [-24, -52, 'fist'], r: [26, -48, 'fist'] } }) + at(19, 118, 1, 0, ln('M-14 -28L14 6', 2) + p('M-15 -9Q0 -15 15 -9V11Q0 17 -15 11Z', C.red, 2.4) + p('M8 -11Q13 -10 15 -9V11Q12 13 8 14Z', '#8f1a33') + ln('M-13 -10L-8 14L-3 -13L2 15L7 -12L12 12', 1.2, C.gold) + e(-15, 1, 4, 10.4, '#fff3da', 2) + ln('M-24 -6L-16 -2', 2.6) + ln('M22 -10L14 -8', 2.6));
  const back = (x, y, s, inner) => at(x, y, s, 0, inner);
  const kidHead = (hairD, col, shirt) => p('M-20 34Q-20 13 0 12T20 34Z', shirt, 2.4) + p('M-5 8h10v8h-10Z', '#a8764a', 1.6) + e(-12.6, 1, 3, 4, '#b87545', 1.6) + e(12.6, 1, 3, 4, '#b87545', 1.6) + p(hairD, col, 2.4);
  const HAIR = '#2b1a20';
  const crowd = back(62, 140, 0.9, kidHead('M-13 4C-15 -18 15 -18 13 4Q0 12 -13 4Z', HAIR, C.gold) + ln('M-8 -8q6 -6 14 -3M-10 -2q4 -4 8 -4', 1, '#6a4a50')) + back(94, 143, 0.8, p('M-20 34Q-20 13 0 12T20 34Z', '#7fd0a0', 2.4) + p('M-15 12C-19 -18 19 -18 15 12L18 24Q0 30 -18 24Z', '#ffd0e8', 2.4) + ln('M-6 -8Q-9 6 -8 24M6 -8Q9 6 8 24', 1, '#c86a9a')) + back(150, 142, 0.9, kidHead('M-13 4C-15 -18 15 -18 13 4Q0 12 -13 4Z', HAIR, C.pink) + p('M-12 -4C-20 -12 -26 -4 -24 6C-20 8 -18 2 -12 2ZM12 -4C20 -12 26 -4 24 6C20 8 18 2 12 2Z', HAIR, 2) + dots([[-13.4, -2], [13.4, -2]], 4.4, C.gold));
  // and in the front row, naturally, the largest turban in the city
  const turban = back(212, 142, 1.12, p('M-24 34Q-24 14 0 13T24 34Z', '#fff', 2.4) + p('M-6 8h12v8h-12Z', '#a8764a', 1.6) + e(-13, 3, 3, 4, '#b87545', 1.6) + e(13, 3, 3, 4, '#b87545', 1.6) + a.solid('M-14 5C-34 -4 -26 -34 0 -35S34 -4 14 5Q0 11 -14 5Z', C.gold, { w: 2.6, sh: '#c25a1a', hi: '#ffe88a', inside: ln('M-22 -8Q0 -28 20 -24M-14 0Q6 -18 25 -12M-24 -20Q-10 -32 8 -34M-4 6Q12 -4 22 -2', 2, '#d8701a') }) + p('M6 4Q14 12 12 30L20 30Q22 10 14 1Z', C.gold, 1.8));
  return { a, night, set, box, pelmet, drapes: drape(-1) + drape(1), cross, ustad, reach, look, above, king, queen, tag, dholi, crowd, turban };
}

const KING = [82, 99], QUEEN = [158, 99], P = 0.88;

export function painting() {
  const q = picture();
  q.a.save(q.night + q.set + at(...KING, P, 0, q.king()) + at(...QUEEN, P, 0, q.queen()) + q.tag + q.drapes + q.box + q.ustad + q.pelmet + q.cross(90, 36, -6) + q.cross(150, 36, 6) + q.reach + q.dholi + q.crowd + q.turban);
}

/** The joke: a pause, a glance, a scuffle behind the curtain, and a change of management. */
export function joke() {
  const q = picture(true), { a } = q, T = 2600, GRAB = 700, SHUT = 960, OPEN = 1660;
  const [KX, KY] = KING, [QX, QY] = QUEEN;
  const puppets = (o1, o2) => at(KX, KY, P, 0, q.king(o1)) + at(QX, QY, P, 0, q.queen(o2));
  // the house curtain, one half; the other is its reflection
  const half = a.solid('M30 44H124Q120 88 124 134H30Z', '#c9264a', { w: 2.6, sh: '#7a1232', hi: '#ff7a8a', dy: 0, inside: ln(times(8, (i) => `M${40 + i * 11} 46Q${44 + i * 11} 90 ${39 + i * 11} 130`), 2.2, '#7a1232') + ln('M30 124H124', 4, C.gold) + ln('M30 129H124', 3, C.gold, { 'stroke-dasharray': '1.4 1.8' }) });
  const OPENING = 'M42 40H198V128H42Z';
  const curtain = a.clip(OPENING, `<g class="lcl">${half}</g><g class="lcr">${at(240, 0, [-1, 1], 0, half)}</g>`);
  // the new management
  const boss = (k, body) => q.above(body) + '';
  const kingUp = boss(-1, at(80, 37, 0.86, 6, q.king({ sly: 1, bar: undefined, look: [2.2, 1.6], tilt: 8, arms: [[-20, 22], [20, 20]] })));
  const queenUp = boss(1, at(160, 37, 0.86, -6, q.queen({ sly: 1, bar: undefined, look: [-2.2, 1.6], tilt: -8, arms: [[-20, 20], [20, 22]] })));
  const paw = (x, y, k, cloth, wood) => limb([[x - k * 20, y + 1], [x - k * 10, y + 7], [x, y]], [5, 5, 4], cloth, 2.4) + c(x, y, 4.8, wood, 2.1) + ln(`M${x} ${y - 3}v5`, 1);
  const bosses = `<g class="lk">${kingUp}</g><g class="lq">${queenUp}</g>`;
  const paws = q.cross(100, 38, 8) + q.cross(140, 38, -8) + paw(98, 36, 1, C.teal, '#d8965a') + paw(142, 36, -1, '#7a45b0', '#e8b07a');
  // the old management
  const strung = ln('M90 38L99 78M108 38L112 70M132 38L128 70M150 38L141 78', 1.1, '#fff3da');
  const fallen = person(a, { x: 120, y: 131, s: 0.78, line: 2.5, ...q.look, legs: '#fff3da', feet: [[-20, -4], [18, -16]], knees: [0.5, -0.5], turn: 0, look: [0, -1.3], eyes: 'wide', mouth: 'sad', brow: -4, tilt: 9, arms: { l: [-26, -62, 'open', { turnHand: 60 }], r: [26, -62, 'open', { turnHand: -60 }] } }) + dots([[112, 72.6], [127.8, 75]], 5, '#e4382b') + dots([[112, 72.6], [127.8, 75]], 2, '#ff9a8a');
  const star = (x, y, s, col) => at(x, y, s, 10, p('M0 -9L2.6 -3L9 -2.6L4 1.6L5.8 8L0 4.4L-5.8 8L-4 1.6L-9 -2.6L-2.6 -3Z', col, 1.8));
  const fists = star(88, 74, 1.3, C.gold) + star(150, 66, 1.1, '#fff') + star(118, 96, 1.5, C.pink) + star(166, 102, 1, C.gold) + star(70, 108, 1, '#fff');
  const clap = (x, y, skin, sleeve) => [-1, 1].map((k) => at(x + k * 9, y, [k, 1], 0, limb([[2, 16], [0, 4]], [5, 4], sleeve, 2.2) + p('M-4 4Q-6 -4 -4.6 -11L-2.6 -4L-1.6 -14L0.4 -4L1.8 -13L2.8 -3L5 -9L5 1Q4 6 0 6T-4 4Z', skin, 1.5))).join('');
  const css = motion(T, {
    la: { stops: during(0, 430) }, lb: { stops: during(430, SHUT + 160) },
    ldance1: { origin: [KX, KY + 30], stops: [[0, mv()], [130, mv(0, -4, 6)], [260, mv(0, 0, -5)], [390, mv(0, -3, 4)], [470, mv()], [T, mv()]] },
    ldance2: { origin: [QX, QY + 30], stops: [[0, mv()], [130, mv(0, -4, -6)], [260, mv(0, 0, 5)], [390, mv(0, -3, -4)], [470, mv()], [T, mv()]] },
    lpull: { stops: [[0, mv()], [GRAB, mv()], [GRAB + 70, mv(0, 7)], [GRAB + 130, mv(0, 3)], [T, mv(0, 3)]] },
    lup: { origin: [120, 40], stops: [[0, 'opacity:1;' + mv()], [GRAB, 'opacity:1;' + mv()], [GRAB + 80, 'opacity:1;' + mv(0, 6)], [GRAB + 170, 'opacity:1;' + mv(0, -7)], [GRAB + 260, 'opacity:1;' + mv(0, 60)], [GRAB + 266, 'opacity:0;' + mv(0, 60)], [T, 'opacity:0;' + mv(0, 60)]] },
    lbar: { stops: during(0, GRAB + 262) },
    luh: { stops: during(0, GRAB) }, luh1: { stops: during(GRAB) },
    lcl: { stops: [[0, mv(-96)], [SHUT - 120, mv(-96)], [SHUT + 60, mv(3)], [SHUT + 120, mv()], [OPEN, mv()], [OPEN + 190, mv(-96)], [T, mv(-96)]] },
    lcr: { stops: [[0, mv(96)], [SHUT - 120, mv(96)], [SHUT + 60, mv(-3)], [SHUT + 120, mv()], [OPEN, mv()], [OPEN + 190, mv(96)], [T, mv(96)]] },
    lbox: { origin: [120, 128], stops: [[0, mv()], [SHUT + 130, mv()], ...list(6, (i) => [SHUT + 170 + i * 75, mv(i % 2 ? 3 : -3, i % 2 ? -2 : 0, i % 2 ? 1.6 : -1.6)]), [OPEN - 20, mv()], [T, mv()]] },
    lpow: { origin: [120, 88], stops: [[0, 'opacity:0;' + mv(0, 0, 0, 0.4)], [SHUT + 150, 'opacity:0;' + mv(0, 0, 0, 0.4)], [SHUT + 170, 'opacity:1;' + mv(0, 0, 0, 0.7)], [SHUT + 320, 'opacity:1;' + mv(0, 0, 10, 1.1)], [SHUT + 470, 'opacity:1;' + mv(0, 0, -8, 0.9)], [OPEN - 70, 'opacity:1;' + mv(0, 0, 8, 1.1)], [OPEN - 40, 'opacity:0;' + mv(0, 0, 0, 1.2)], [T, 'opacity:0;' + mv()]] },
    lk: { stops: [[0, 'opacity:0;' + mv(0, 60)], [OPEN - 200, 'opacity:0;' + mv(0, 60)], [OPEN - 190, 'opacity:1;' + mv(0, 60)], [OPEN - 40, 'opacity:1;' + mv(0, -4)], [OPEN + 30, 'opacity:1;' + mv()], [T, 'opacity:1;' + mv()]] },
    lq: { stops: [[0, 'opacity:0;' + mv(0, 60)], [OPEN - 130, 'opacity:0;' + mv(0, 60)], [OPEN - 120, 'opacity:1;' + mv(0, 60)], [OPEN + 20, 'opacity:1;' + mv(0, -4)], [OPEN + 80, 'opacity:1;' + mv()], [T, 'opacity:1;' + mv()]] },
    lpaw: { stops: during(OPEN + 60) },
    lnew: { stops: during(SHUT + 160) },
    ljig: { origin: [120, 66], stops: [[0, mv()], [OPEN + 180, mv(0, 0, -7)], [OPEN + 330, mv(0, -7, 8)], [OPEN + 480, mv(0, 0, -7)], [OPEN + 630, mv(0, -6, 6)], [OPEN + 800, mv(0, 0, -3)], [T, mv()]] },
    ldh: { stops: during(0, GRAB + 60) }, ldh1: { stops: during(GRAB + 60) },
    lclap: { stops: [[0, 'opacity:0;' + mv(0, 30)], [OPEN + 230, 'opacity:0;' + mv(0, 30)], [OPEN + 240, 'opacity:1;' + mv(0, 30)], [OPEN + 380, 'opacity:1;' + mv()], [OPEN + 500, 'opacity:1;' + mv(0, 4)], [OPEN + 620, 'opacity:1;' + mv()], [OPEN + 740, 'opacity:1;' + mv(0, 4)], [T, 'opacity:1;' + mv()]] },
  });
  a.joke(q.night + `<g class="lbox">${q.set}<g class="la"><g class="ldance1">${at(KX, KY, P, 0, q.king())}</g><g class="ldance2">${at(QX, QY, P, 0, q.queen())}</g>${q.tag}</g>` +
    `<g class="lb"><g class="lpull">${puppets({ sly: 1, look: [2, -1.8], tilt: 8 }, { sly: 1, look: [-2, -1.8], tilt: -8 })}</g></g><g class="lnew">${strung}<g class="ljig">${fallen}</g></g>${q.drapes}${curtain}${q.box}<g class="lup">${q.ustad}</g>${bosses}${q.pelmet}<g class="lbar"><g class="lpull">${q.cross(90, 36, -6)}${q.cross(150, 36, 6)}${q.reach}</g></g><g class="lpaw">${paws}</g></g><g class="lpow">${fists}</g>` +
    q.dholi + q.crowd + `<g class="lclap">${clap(62, 122, '#b87545', C.gold)}${clap(150, 124, '#b87545', C.pink)}</g>` + q.turban, css);
}
