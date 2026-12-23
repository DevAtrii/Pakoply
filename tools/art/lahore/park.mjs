import { C, HAIR, INK, MOVES, SKIN, act, at, bird, bulbs, c, dark, dots, e, flower, hand, head, kite, l, later, p, person, r, range, rng, until } from '../kit-a.mjs';
import { drops, figure, glasses, puff, shades, tree, scarf } from './parts.mjs';

// ---------- Nawaz Sharif Park: the wooden wheel that one man turns by hand, just before sunset ----------
export default function park(s, joke) {
  const rand = rng(21);
  const X = 120, Y = 64, R = 45;
  let sky = r(0, 0, 240, 126, s.lin([[0, '#1f8f94'], [0.35, '#8fd0a0'], [0.65, '#ffe39a'], [1, '#ff9d6e']])) + c(62, 96, 60, s.glow('#ffb84a')) + c(62, 98, 17, '#fff3b8') + puff(14, 30, 0.9, '#fff0c8', '#f2b98a') + puff(186, 22, 1, '#fff0c8', '#f2b98a') + puff(150, 12, 0.5, '#e8f6dc', '#a9d8b8') + bird(40, 16, 0.8, '#2a5a5e') + bird(48, 20, 0.6, '#2a5a5e') + bird(178, 12, 0.7, '#2a5a5e') + kite(26, 14, 0.8, C.ver, C.gold, 16) + kite(216, 46, 0.7, C.rani, C.par, -18);
  // far trees, striped tents and evening walkers
  sky += p('M-2,112 Q6,96 16,100 Q24,88 36,98 Q46,90 54,102 Q64,96 72,106 Q90,98 104,106 Q120,98 138,106 Q152,96 164,104 Q176,90 190,100 Q202,88 216,98 Q230,92 242,104 V126 H-2Z', '#4a9a72', 0.8, '#2d6b55') + l(range(16, () => `M${rand() * 240},${106 + rand() * 6} q3,-3 6,0`), '#77bd86', 1);
  const tent = (x, y, k, a, b) => at(x, y, k, 0, range(6, (i) => p(`M0,-30 L${-24 + i * 8},-12 h8Z`, i % 2 ? a : b)), range(6, (i) => p(`M${-22 + i * 7.33},-12 h7.33 v14 h-7.33Z`, i % 2 ? b : a)), p('M-6,2 Q-5,-8 0,-10 Q5,-8 6,2Z', '#3a1b3c', 0.8), l('M0,-30 L-24,-12 H24Z M-22,-12 V2 H22 V-12', INK, 1.4), l('M0,-30 v-8', INK, 1), p('M0,-38 l8,2.6 l-8,2.6Z', C.gold, 0.8), range(6, (i) => p(`M${-24 + i * 8},-12 q4,6 8,0Z`, C.gold, 0.6)));
  sky += tent(28, 122, 1, C.rani, C.cream) + tent(212, 122, 1.05, C.cob, C.cream);
  let ground = r(-2, 118, 244, 64, s.lin([[0, '#6cc06a'], [0.3, '#3fa25a'], [1, '#1f7048']])) + p('M84,118 H156 L204,182 H36Z', '#f0c98a', 1.2, '#b98a4a') + l('M-2,118 H84 M156,118 H242', '#2d6b45', 1.4);
  ground += l(range(60, () => { const x = rand() * 240, y = 122 + rand() * 54; return Math.abs(x - 120) < 36 + (y - 118) * 0.75 + 4 ? '' : `M${x},${y} l-1,-3 M${x},${y} l1.4,-3.4`; }), '#1c6b43', 0.8) + l(range(18, () => `M${80 + rand() * 80},${134 + rand() * 44} h${3 + rand() * 5}`), '#cf9f5c', 1);
  const f1 = flower(s, C.rani, C.cream), f2 = flower(s, C.gold, C.ver, C.ver);
  ground += [[14, 146, 0.5], [30, 160, 0.6], [214, 150, 0.55], [230, 164, 0.6], [200, 168, 0.5], [8, 172, 0.5]].map(([x, y, k], i) => s.put(i % 2 ? f1 : f2, x, y, k)).join('');
  // a dog that takes its evening walk seriously
  const dog = at(82, 124, 0.62, 0, l('M-8,-4 l-3,5 M-5,-4 l2,5 M6,-4 l4,4 M4,-4 l-1,5', INK, 3.4) + l('M-8,-4 l-3,5 M-5,-4 l2,5 M6,-4 l4,4 M4,-4 l-1,5', '#e0a35a', 1.6), p('M-10,-9 Q0,-12 7,-10 L10,-17 L13,-15 L17,-14 Q18,-11 14,-10.4 L10,-4 Q0,-2 -9,-4Z', '#e0a35a', 1.4), l('M-10,-8 q-5,-2 -5,-7', '#e0a35a', 2), l('M9.4,-15.4 L14,-14', C.ver, 2), c(13.6, -12.8, 0.7, INK));
  const walker = person({ x: 98, y: 126, s: 0.6, dir: -1, top: C.par, bottom: C.cream, walk: 3, head: { mo: true } });

  // ---- the wheel
  const wood = '#d8432c';
  const spoke = range(6, (i) => at(X, Y, 1, i * 60 + 30, r(0, -2.4, R, 4.8, i % 2 ? C.cob : C.par, 1.6), l(`M6,0 H${R - 4}`, C.gold, 1.4, 'stroke-dasharray="3 2.4"')));
  const ring = c(X, Y, R, 'none', 7.6) + c(X, Y, R, 'none', 4.8, wood) + c(X, Y, R - 1.4, 'none', 1, '#ff9a6a') + c(X, Y, R, 'none', 1.4, C.gold, 'stroke-dasharray=".1 4.6"') + c(X, Y, 25, 'none', 4.6) + c(X, Y, 25, 'none', 2.4, C.gold);
  const spots = [270, 330, 30, 90, 150, 210].map((a) => [X + R * Math.cos((a * Math.PI) / 180), Y + R * Math.sin((a * Math.PI) / 180)]);
  const cols = [[C.gold, C.ver], [C.cob, C.gold], [C.rani, C.cream], [C.par, C.gold], ['#8a4be0', C.gold], [C.teal, C.cream]];
  const box = (i, who) => {
    const [a, b] = cols[i], f = s.sym('seatflower', () => s.put(flower(s, C.ver, C.cream), 0, 0, 0.34));
    return l('M-12.4,1 V18 M12.4,1 V18', INK, 3.4) + l('M-12.4,1 V18 M12.4,1 V18', C.gold, 1.4) + who + s.form('M-15,15 Q0,18 15,15 L13,28 Q0,31.6 -13,28Z', a, [p('M4,14 L18,13 L16,32 L2,31Z', dark(a, 0.35), 0, INK, 'opacity=".55"'), l('M-14,18 Q0,21 14,18 M-12.4,26 Q0,29.4 12.4,26', b, 1.3), dots([[-10.6, 22], [10.6, 22]], 2.2, b), s.use(f, 0, 23.4)], 2) + p('M-16,-1 Q0,-7 16,-1 L14.6,3 Q0,-2 -14.6,3Z', b, 1.6) + l('M-12,1 Q0,-3.4 12,1', dark(b, 0.4), 0.8, 'stroke-dasharray="1.6 1.6"') + c(0, 0, 2.6, C.cream, 1.4);
  };
  const face = (o) => head(s, { y: 9.4, s: 0.5, w: 2.6, light: -1, ...o });
  const coat = (x, col, w = 9) => p(`M${x - w * 0.8},23 Q${x - w * 0.8},15 ${x},14 Q${x + w * 0.8},15 ${x + w * 0.8},23Z`, col, 1.4);
  const grip = (skin) => dots([[-10, 15], [10, 15]], 4, skin[0], 0.7);
  const wild = (h) => p('M-9.6,3 L-15,-6 L-11,-8 L-15,-17 L-8,-15 L-8,-25 L-2,-18 L2,-28 L5,-18 L12,-24 L11,-14 L16,-14 L10.4,-3.6 L7,-9 L1,-7.6 L-5,-9 L-7,-.4Z', h, 1.4);
  // calm, then what fear does to each of them
  const rider = (i, bad) => [
    () => coat(0, C.par) + face({ x: 0, skin: SKIN.wheat, hair: bad ? wild : 'fringe', mouth: 'grin', eyes: 'happy' }) + l('M-6,18 L-13,7 M6,18 L13,7', INK, 4.4) + l('M-6,18 L-13,7 M6,18 L13,7', C.par, 2.6) + dots([[-13.4, 6], [13.4, 6]], 3.6, SKIN.wheat[0], 0.7),
    () => coat(0, C.cream, 11) + face({ x: 0, skin: bad ? ['#a9cf7a', '#6a9a4a', '#d4eca8'] : SKIN.tan, mo: 'thick', hairC: '#3a3038', hair: bad ? wild : 'short', mouth: bad ? 'shout' : 'smile', eyes: bad ? 'wide' : 'open', gaze: bad ? [0.2, -0.6] : [0.4, 0.8], brow: bad ? 3 : 1, face: glasses() }) + grip(SKIN.tan) + (bad ? drops([[-10, -4, 0.8], [11, -6, 0.8]]) : ''),
    () => coat(-5.6, C.ver) + coat(5.8, C.cob) + face({ x: -5.4, skin: SKIN.wheat, fem: true, ...scarf(C.gold, C.marD), mouth: bad ? 'shout' : 'lipgrin', eyes: bad ? 'wide' : 'open' }) + face({ x: 6.6, y: 8, dir: -1, skin: SKIN.tan, hair: bad ? wild : 'short', mo: 'thin', mouth: bad ? 'grit' : 'smile', eyes: bad ? 'shut' : 'open', brow: bad ? 2 : 0 }),
    () => at(1, 13, 0.92, 0, p('M-9,11 Q-10,3 -3,3 L4,3 Q9,4 8,11Z', '#f3e2c4', 1.5), p('M-4,-6 q-5,-5 -4,-9 q4,3 6,7 M3,-7 q0,-6 4,-8 q1,5 -1,9', C.woodL, 1), p('M-6,-6 L-12,-3 Q-10,0 -6,-2 L-4,3 Q-2,8 2,8 Q7,8 7,3 L7.6,-2 Q12,-1 13,-4 L7,-6 Q1,-9 -6,-6Z', '#fdf3dc', 1.4), p('M-2,3 Q2,0 6,3 Q6,7.4 2,7.4 Q-2,7.4 -2,3Z', '#e6b48a', 0.8), dots([[0.6, 3.6], [3.4, 3.6]], 1, INK), bad ? dots([[-1.6, -2], [4.6, -2]], 4.4, '#fff', 0.6) + dots([[-1.6, -2], [4.6, -2]], 1.6, INK) + l('M0,5.6 q2,-1.6 4,0', INK, 0.9) : dots([[-1.4, -1.8], [4.4, -1.8]], 1.9, INK) + l('M0,5 q2,1.6 4,0', INK, 0.8), l('M2,7.6 v4', '#d8c4a0', 2)) + r(-13, 11, 7, 4.4, C.gold, 0.9), // the goat has paid for its ticket
    () => coat(-5.4, C.gold) + coat(5.8, C.rani) + face({ x: -5.6, skin: SKIN.brown, hair: bad ? wild : 'short', mouth: bad ? 'shout' : 'grin', eyes: bad ? 'wide' : 'open' }) + face({ x: 6.2, y: 9.8, dir: -1, skin: SKIN.brown, fem: true, hair: 'fringe', mouth: bad ? 'o' : 'smile', eyes: bad ? 'wide' : 'open' }) + (bad ? '' : p('M-1.6,17 L.4,23 L2.4,17Z', C.woodL, 0.8) + c(0.4, 15.6, 2.8, '#ffc0dc', 0.8)),
    () => coat(0, '#fff', 11) + face({ x: 0, skin: SKIN.wheat, fem: true, ...scarf('#fff6e4', '#c9b6d6', C.rani, '#d8d4de'), mouth: 'grin', eyes: 'open', face: shades() }) + grip(SKIN.wheat), // grandmother fears nothing
  ][i]();
  const riders = [0, 1, 2, 3, 4, 5].map((i) => box(i, joke && i % 5 ? until(0.95, rider(i, false)) + later(0.95, rider(i, true)) : rider(i, false)));
  const mount = (list) => list.map((q, i) => { const [x, y] = spots[i]; return joke ? `<g class="seat${i === 1 ? ' over' : ''}" style="transform-origin:${x.toFixed(1)}px ${y.toFixed(1)}px">${at(x, y, 1, 0, q)}</g>` : at(x, y, 1, 0, q); }).join('');
  const legs = (k, col) => p(`M${X - 4 + k},${Y - 2} L${X - 32 + k},136 h8 L${X + k},${Y + 14} L${X + 24 + k},136 h8 L${X + 4 + k},${Y - 2}Z`, col, 2.4);
  const back = at(0, 0, 1, 0, legs(0, '#7a3a6a'));
  const hub = l(`M${X - 27},131 L${X - 1},${Y + 6} M${X + 27},131 L${X + 1},${Y + 6}`, C.cream, 1.4, 'stroke-dasharray="4 3"') + l(`M${X - 20},112 H${X + 20}`, INK, 5) + l(`M${X - 20},112 H${X + 20}`, C.gold, 2.6) + c(X, Y, 8.6, C.ver, 2.4) + c(X, Y, 6, 'none', 1.4, C.gold, 'stroke-dasharray="1.6 1.4"') + s.put(flower(s, C.gold, C.cream, C.ver), X, Y, 0.52);

  // ---- the man who is the motor
  const motor = (o = {}, arms = {}) => figure(s, { x: 189, y: 66, s: 0.66, dir: -1, light: -1, skin: SKIN.brown, top: '#fff6e0', shade: '#c9a98a', bottom: C.cob, hem: 56, w: 2.6, tilt: 8, lead: 6, sleeve: '#fff6e0', far: { at: [[26, 24], [38, 9]], hand: 'grip', short: 0.1, turn: -20, ...arms.far }, near: { at: [[14, 40], [36, 24]], hand: 'grip', short: 0.08, turn: -20, ...arms.near }, inside: l('M-18,44 H18', C.ver, 7) + l('M-18,44 H18', C.gold, 1.2, 'stroke-dasharray="2 2"'), front: '',
    face: { mo: 'curl', hairC: '#20120f', mouth: 'grin', eyes: 'open', gaze: [0.6, -0.8], hair: (h) => HAIR.short(h) + p('M-10,-7 Q0,-13 11,-8 L10.8,-4.4 Q0,-9.4 -10,-3.4Z', C.ver, 1) + p('M-9,-6 l-7,-2 l2,4 l-5,2 l8,2Z', C.ver, 1), ...o } });
  const lamps = bulbs(s, -4, 34, 84, 14, 8, 6, { cols: ['#ffe27a', '#ff9ac8', '#9be8ff'], s: 0.9, glow: 6 }) + bulbs(s, 158, 14, 244, 36, 8, 6, { cols: ['#9be8ff', '#ffe27a', '#ff9ac8'], s: 0.9, glow: 6 });

  // ---- balloon seller, and a child who counts the turns
  const ball = s.sym('balloon', () => p('M0,9 C-7,5 -8,-8 0,-8.4 C8,-8 7,5 0,9Z', 'inherit', 1.5) + p('M-1.6,11 L0,8.6 L1.6,11Z', 'inherit', 0.8) + p('M1,8 C6,4 7,-4 3.4,-7.4 C8,-5 7,5 0,9Z', '#1c0f24', 0, INK, 'opacity=".25"') + e(-3, -3.4, 1.4, 2.6, '#fff', 0, INK, 18, 'opacity=".85"'));
  const bunch = [[32, 62, C.cob], [58, 60, C.par], [44, 52, C.ver], [27, 77, C.gold], [62, 75, C.rani], [45, 68, '#ff8f3c'], [37, 82, C.teal]];
  const seller = l(bunch.map(([x, y]) => `M${x},${y + 11} Q46,94 46,106`).join(' '), INK, 0.7) + bunch.map(([x, y, col], i) => s.put(ball, x, y, 1, (i % 3) * 8 - 8, `fill="${col}"`)).join('') + at(45, 68, 1, 0, dots([[-2, -1], [2.4, -1]], 1.7, INK), l('M-3,2.6 q3.2,3 6.4,0', INK, 1)) + person({ x: 40, y: 136, s: 1.05, dir: 1, skin: SKIN.brown, top: '#a03a8a', bottom: C.cream, vest: C.gold, front: [6, -24, 6, -29], head: { hair: 'pagri', hat: C.ver, mo: true, mood: 'open' } });
  const kid = (mood) => person({ x: 62, y: 137, s: 0.86, dir: 1, kid: true, skin: SKIN.wheat, top: C.ver, bottom: C.cob, front: mood ? [8, -24, 13, -31] : [8, -22, 11, -27], head: { mood: mood ? 'o' : 'smile' } });
  // a cat asleep on the power box, and a crow with somebody's slipper
  const extras = at(216, 136, 1, 0, r(-10, -16, 20, 16, '#8fa3b8', 1.8, 1), l('M-6,-12 h12 M-6,-9 h12', '#5a6e84', 1), p('M1,-7 l-4,4 h3 l-1,3 l4,-4 h-3Z', C.gold, 0.6)) + s.put(s.sym('cat', () => p('M-9,0 C-11,-7 -4,-9 1,-8 L3,-11 L5,-8.4 L8,-11 L9,-7 Q11,-2 7,0Z', '#ee9440', 1.6) + l('M-5,-7.6 q1,3 0,5 M-1,-8 q1,3 0,5', '#b45a1c', 1.2) + l('M3.6,-4.6 q1,1 2,0 M7,-4.6 q1,1 2,0', INK, 0.7) + l('M-8,-.6 Q-1,2 4,0', INK, 3) + l('M-8,-.6 Q-1,2 4,0', '#ee9440', 1.4)), 216, 120.4, 0.95);
  const trees = tree(s, 8, 130, 1.15, '#2f8f5a') + tree(s, 234, 128, 1.1, '#2a8a5e');

  const wheel = (list) => [spoke, ring, mount(list)];
  if (!joke) return s.out([sky, ground, trees, lamps, dog, walker, back, wheel(riders), hub, extras, seller, kid(), motor()]);

  // ---- the joke: he pushes once too often and ends up a passenger himself
  const stuck = at(X + 59, Y, 0.55, -90, figure(s, { x: 0, y: 0, dir: 1, light: -1, skin: SKIN.brown, top: '#fff6e0', shade: '#c9a98a', bottom: C.cob, hem: 56, w: 3.6, lead: 10, far: { at: [[18, 6], [9, -24]], hand: 'grip', short: 0.1, turn: -90 }, near: { at: [[-20, 6], [-9, -24]], hand: 'grip', short: 0.1, turn: -90 }, inside: l('M-18,44 H18', C.ver, 7), face: { mo: 'curl', hairC: '#20120f', hair: wild, mouth: 'shout', eyes: 'wide', brow: 3, gaze: [0, -0.8] } }));
  const speed = c(X, Y, 58, 'none', 3, '#fff8d8', 'stroke-dasharray="44 30 20 26" opacity=".8"') + c(X, Y, 34, 'none', 2.4, '#fff8d8', 'stroke-dasharray="30 24" opacity=".7"') + c(X, Y, 66, 'none', 1.6, '#fff8d8', 'stroke-dasharray="20 60 40 30" opacity=".7"');
  const flying = at(196, 40, 1, 24, p('M-7,-2 Q-6,-5 0,-4 Q7,-4 7,0 Q7,3 0,2.4 Q-7,3 -7,-2Z', '#a5582a', 1.4), l('M-2,-3.6 Q2,-7 3,2', C.gold, 1.6)) + at(170, 18, 0.9, -30, p('M-7,-2 Q-6,-5 0,-4 Q7,-4 7,0 Q7,3 0,2.4 Q-7,3 -7,-2Z', '#a5582a', 1.4), l('M-2,-3.6 Q2,-7 3,2', C.gold, 1.6));
  return s.out([sky, ground, trees, lamps, dog, walker, back, act('wheel', spoke, ring, mount(riders), later(0.95, stuck)), later(0.95, act('speed', speed)), hub, extras, seller, until(1.1, kid()), later(1.1, kid(true)), until(0.95, act('push', motor())), later(1, act('fly', flying))], `${MOVES}
    .wheel{transform-origin:${X}px ${Y}px;animation:turn 2.5s .1s linear both}
    @keyframes turn{0%{transform:none;animation-timing-function:ease-in}34%{transform:rotate(-60deg)}80%{transform:rotate(-1000deg);animation-timing-function:ease-out}100%{transform:rotate(-1098deg)}}
    .seat{animation:sway 2.5s .1s linear both}
    @keyframes sway{0%{transform:none;animation-timing-function:ease-in}34%{transform:rotate(72deg)}80%{transform:rotate(1040deg);animation-timing-function:ease-out}100%{transform:rotate(1112deg)}}
    .over{animation-name:over}
    @keyframes over{0%{transform:none;animation-timing-function:ease-in}34%{transform:rotate(80deg)}80%{transform:rotate(1200deg);animation-timing-function:ease-out}100%{transform:rotate(1268deg)}}
    .push{transform-origin:189px 134px;animation:push .42s .1s 2 ease-in-out both}@keyframes push{50%{transform:rotate(-7deg)}}
    .speed{transform-origin:${X}px ${Y}px;animation:speed 1.6s 1s linear both}@keyframes speed{from{transform:none}to{transform:rotate(-700deg)}}
    .fly{animation:fly .9s 1s ease-out both}@keyframes fly{from{transform:translate(-30px,40px)}}`);
}
