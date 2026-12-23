// Paints eleven Karachi places (Sea View is in karachi.mjs): node tools/art/karachi-b.mjs [part of a name]
import { C, HAIR, INK, SKIN, Sheet, arch, at, awning, bird, bricks, bulbs, c, catAsleep, crow, dark, dots, e, f1, face, fade, flower, g, hand, head, jharoka, kite, l, limb, lite, p, person, r, range, rng, save, strip } from './kit-a.mjs';
import { MOVES, between, bubble, catUp, crab, flats, goat, neck, off, on, palm, parrot, pigeon, pop, puff, sweat, torso, zap } from './kit-c.mjs';

const wanted = process.argv[2] ?? '';
const list = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
const paint = (id, draw) => {
  if (!id.includes(wanted)) return;
  save(id, draw(new Sheet(id), false));
  save(`${id}-egg`, draw(new Sheet(`${id}-egg`), true));
};

// ---------- Lalukhet: gola ganda at noon in the cloth market ----------
function lalukhet(s, joke) {
  const rand = rng(8);
  const SYR = ['#e4382b', '#ff8a1f', '#ffd34d', '#2fae55', '#2a7de0', '#e5408b'];
  // ---- noon sky with a painted sun
  let sky = r(0, 0, 240, 120, s.lin([[0, '#0f8fc0'], [0.5, '#5fd4d0'], [1, '#fff0a8']]));
  const ray = (n, a, b, off) => range(n, (i) => { const t = (i / n) * 6.283 + off, q = (k, d) => `${40 + Math.cos(t + d) * k},${24 + Math.sin(t + d) * k}`; return `M${q(a, -0.16)} L${q(b, 0)} L${q(a, 0.16)}Z`; });
  sky += c(40, 24, 40, s.glow('#ffe27a'), 0, INK, 'opacity=".8"') + p(ray(12, 14, 26, 0), '#ff8a1f', 0.8, '#b0441c') + p(ray(12, 13, 22, 0.26), '#ffd34d', 0.8, '#b0441c') + c(40, 24, 13, '#ffe27a', 1.2, '#b0441c') + c(40, 24, 9.6, '#fff3b0') + l('M35,22 q1.6,-2 3.2,0 M42,22 q1.6,-2 3.2,0 M35,27 q5,4.4 10,0', '#b0441c', 1) + c(34.4, 26, 1.3, '#ff9a5a') + c(45.8, 26, 1.3, '#ff9a5a');
  sky += puff(s, 66, 40, 0.62) + puff(s, 4, 56, 0.5) + bird(74, 24, 0.6) + bird(82, 28, 0.45);

  // ---- lane of old flats
  let far = flats(60, 52, 24, 60, '#f0a878', { rand, balcony: true }) + flats(78, 44, 22, 70, '#e88f8a', { rand }) + flats(98, 56, 34, 60, '#f6c98a', { rand, balcony: true }) + r(82, 38, 8, 6, '#2f7fa8', 0.7, 1) + l('M82,41 h8', '#8fd0e0', 0.6) + l('M66,52 v-8 M63,46 h6 M64,48.6 h4', '#7a4a5a', 0.8);
  // left house with a shop full of cloth rolls
  let left = r(-2, 26, 38, 160, bricks(s, '#d9744a', { w: 6, h: 2.8, seed: 7 }), 1.6) + r(-2, 24, 40, 4, '#ffe0a8', 1) + r(28, 28, 8, 90, '#3a1020', 0, 0, INK, 'opacity=".22"');
  left += jharoka(s, 2, 33, 27, 26, { wood: '#1f8a78', curtain: C.rani, glow: '#ffe08a' }) + at(8, 57, 0.62, 0, catAsleep(s, '#f3e6d0', '#c9a47a'));
  left += r(-2, 70, 36, 50, '#4a1640', 1.2) + awning(s, -7, 63, 45, 8, C.cob, '#fff3da', { n: 8, slant: 3, drop: 4, w: 1.4 });
  const roll = s.sym('cloth', () => p('M0,0 h17 v5 h-17Z', 'inherit', 0.8) + l('M1,1.4 h15', '#fff', 0.7, 'opacity=".6"') + l('M1,4 h15', '#1c0f24', 0.8, 'opacity=".3"') + e(17, 2.5, 1.9, 2.5, '#fff3da', 0.8) + e(17, 2.5, 0.8, 1.2, C.wood));
  left += range(7, (j) => range(2, (i) => s.use(roll, -4 + i * 19 + (j % 2) * 2, 77 + j * 5.2, `fill="${[C.ver, C.gold, C.teal, C.rani, C.par, C.mar, C.cob][(i * 3 + j * 2) % 7]}"`)));

  // ---- freshly dyed dupattas drying across the lane
  const wet = (x, y, w, h, a, b) => s.form(`M${x},${y} H${x + w} C${x + w + 2},${y + h * 0.4} ${x + w - 2},${y + h * 0.7} ${x + w + 1},${y + h} q${-w * 0.22},3 ${-w * 0.45},0 t${-w * 0.45},1 C${x - 1},${y + h * 0.6} ${x + 1},${y + h * 0.3} ${x},${y}Z`, a, [p(`M${x - 3},${y + h * 0.62} q${w * 0.3},-4 ${w * 0.6},0 t${w * 0.6},-1 V${y + h + 6} H${x - 3}Z`, b), l(`M${x + w * 0.3},${y} q1.6,${h * 0.5} 0,${h + 3} M${x + w * 0.7},${y} q-1.4,${h * 0.5} .6,${h + 3}`, dark(a, 0.35), 1, 'opacity=".7"'), l(`M${x + w * 0.16},${y + 2} q1,${h * 0.4} 0,${h * 0.8}`, '#fff', 0.9, 'opacity=".6"')], 1.3) + l(`M${x + 2},${y - 1.4} v3 M${x + w - 2},${y - 1.4} v3`, C.woodL, 1.4);
  const line = l('M34,31 Q100,3 168,8', INK, 1) + wet(68, 17.4, 11, 17, C.rani, C.gold) + wet(82, 12.8, 12, 22, C.par, '#d8f05a') + wet(154, 7, 11, 15, C.ver, C.mar);

  // ---- cloth shop on the right, with one very plain white cloth
  let shop = r(150, 0, 94, 112, s.lin([[0, '#5a2a86'], [1, '#2a1250']]), 1.8) + r(149, -2, 5, 114, '#ffe0a8', 1.4) + l('M151.6,2 v106', C.ver, 1.6, 'stroke-dasharray="3 3"');
  shop += range(4, (j) => r(200, 32 + j * 19, 46, 1.8, C.woodL, 0.7) + range(3, (i) => range(2, (k) => s.use(roll, 202 + i * 19 - k * 1, 21.6 + j * 19 + k * 5.2, `fill="${[C.mar, C.teal, C.rani, C.par, C.ver, C.gold, C.cob][(i + j * 2 + k * 3) % 7]}"`))));
  shop = g('', shop, r(154, 0, 90, 112, '#2a1250', 0, 0, INK, 'opacity=".38"'));
  const linen = s.form('M156,13 H200 C202,34 198,56 201,86 L155,86 C157,60 154,36 156,13Z', '#fffdf4', [p('M192,10 h12 v80 h-14 q5,-40 2,-80Z', '#c6cdea', 0, INK, 'opacity=".8"'), p('M164,10 h5 q3,40 -1,80 h-5 q3,-40 1,-80Z M178,10 h4 q-3,40 1,80 h-5 q-2,-40 0,-80Z', '#dfe3f6'), l('M157,80 h44 M157,82.6 h44', '#aab4e0', 0.8)], 2) + r(153, 9.6, 52, 4, C.woodL, 1.2, 2) + l('M156,11 h46', '#ffd9a0', 0.8) + range(5, (i) => c(159 + i * 9.6, 11.6, 1.4, C.gold, 0.5));
  // its owner: nobody ever buys white
  const owner = (happy) => at(217, 0, 1, 0,
    torso(s, { x: 0, y: 50, w: 30, h: 54, fill: '#cfe8c0', light: -1, inner: l('M0,4 V40', '#7fa07a', 0.8) + dots([[0, 10], [0, 17], [0, 24]], 1.6, C.gold, 0.4), ink: 2 }) + neck(-1, 43, 8, 9, SKIN.brown),
    head(s, { x: -1, y: 34, s: 0.78, dir: -1, skin: SKIN.brown, mo: 'thick', hairC: '#3a3040', eyes: happy ? 'happy' : 'half', gaze: [0.4, 0.8], brow: happy ? 1 : 2, mouth: happy ? 'grin' : 'flat', w: 1.9, over: l('M-6.8,-1 L-9.6,-2', INK, 1) }),
    happy ? limb([[-12, 58], [-22, 60], [-19, 45]], 7, '#cfe8c0', { shade: '#8fb088' }) + at(-19, 44, 0.86, -80, hand('open', SKIN.brown, 1.4)) : limb([[-12, 58], [-19, 68], [-14, 60]], 7, '#cfe8c0', { shade: '#8fb088' }) + at(-14.4, 59.4, 0.75, 150, hand('grip', SKIN.brown, 1.4)));

  // ---- street
  const road = r(-2, 106, 244, 78, s.lin([[0, '#f2b56a'], [0.3, '#e8955a'], [1, '#c96a4a']])) + r(-2, 105, 244, 3, '#a8543a') + l(range(26, () => `M${rand() * 236},${110 + rand() * 66} h${3 + rand() * 7}`), '#ffd79a', 1) + l(range(18, () => `M${rand() * 236},${110 + rand() * 66} h${2 + rand() * 5}`), '#a8543a', 0.9);
  const walkers = person({ x: 88, y: 112, s: 0.62, top: C.teal, fem: true, front: [7, -20, 9, -13], hold: r(-2, 0, 5, 6, C.gold, 0.7) + l('M-1,0 q1.6,-3 3,0', INK, 0.6), head: { hair: 'dupatta', hat: C.ver } }) + person({ x: 102, y: 111, s: 0.58, dir: -1, skin: SKIN.brown, top: '#f6e0c0', vest: '#5a3a2a', head: { mo: true, hair: 'pagri', hat: C.par, mood: 'open' }, front: [7, -25, 10, -30] });

  // ---- sunshade of the cart
  const pole = r(143.6, 14, 3.4, 90, '#ffe0a8', 1.4) + l('M145.3,16 v86', C.ver, 1.4, 'stroke-dasharray="3 3"');
  const cap = [C.ver, C.gold, C.cob, '#fff3da', C.rani, C.gold, C.par];
  const shade = range(7, (i) => p(`M136,-30 Q${92 + i * 12},-10 ${84 + i * 15},11 q7.5,5 15,0 Q${104 + i * 12},-10 136,-30Z`, cap[i], 1.4)) + l(range(7, (i) => `M${85.6 + i * 15},12.6 q6,3.6 12,0`), '#fff3da', 0.7, 'stroke-dasharray="1 1.2"') + dots(list(7, (i) => [91.5 + i * 15, 15.6]), 3, C.gold, 0.8) + p('M174,-10 Q184,-2 189,11 q-7.5,5 -15,0 Q170,-2 160,-16Z', '#2a1250', 0, INK, 'opacity=".28"') + l('M100,4 q3,-8 10,-15 M116,4 q1,-8 6,-14', '#fff', 1.2, 'opacity=".7"');

  // ---- gola man
  const shirt = '#ffb52e', shirtD = '#c9701c';
  const stains = dots([[-12, 20], [-6, 26], [8, 16], [13, 24], [2, 31]], 3, C.rani) + dots([[-9, 17], [10, 29], [-2, 22]], 2.6, C.par) + dots([[5, 22], [-14, 30], [16, 15]], 2.4, C.cob);
  const body = torso(s, { x: 126, y: 66, w: 42, h: 52, fill: shirt, shade: shirtD, inner: p('M-6,-1 L0,9 L6,-1Z', SKIN.tan[0], 1) + l('M0,9 V22', shirtD, 1) + p('M-22,24 H22 V60 H-22Z', '#f4f0ff', 1) + l('M-22,26 H22', C.cob, 1.4) + stains + dots([[-8, 34], [4, 38], [12, 33]], 3, C.ver) });
  const cloth = s.pat(3.6, 3.6, r(0, 0, 3.6, 3.6, '#fff3da') + r(0, 0, 1.8, 3.6, C.rani, 0, 0, INK, 'opacity=".6"') + r(0, 0, 3.6, 1.8, C.rani, 0, 0, INK, 'opacity=".6"'));
  const turban = (h) => HAIR.side(h) + p('M-10.6,-3.4 C-14.6,-13 -9,-22 1,-21.6 C11,-21.8 14.6,-13 11.2,-5 Q8,-10.6 1,-10.4 Q-6,-10 -10.6,-3.4Z', cloth, 1.6) + l('M-9,-8 Q0,-17 11,-9 M-6,-15 Q2,-20 9,-15', C.raniD, 0.8) + p('M-11,-5 q-6,5 -4,16 l5,-2 q-1,-7 3,-11Z', cloth, 1.2);
  const seller = (o) => neck(125, 58, 12, 12) + head(s, { x: 125, y: 44, s: 1.18, dir: -1, skin: SKIN.tan, eyes: 'happy', mouth: 'grin', mo: 'curl', hairC: '#2a1712', hair: turban, stubble: true, w: 2, ...o });
  const far2 = limb([[143, 76], [153, 88], [148, 98]], 9.4, shirt, { shade: shirtD }) + at(148, 98, 0.95, 170, hand('grip', SKIN.tan, 1.3));
  const near = limb([[109, 77], [100, 93], [91, 84]], 10, shirt, { shade: shirtD, hi: '#ffe08a' }) + l('M95.6,90.4 L99,83.6', shirtD, 1.6);
  const grip = limb([[92.4, 85.4], [89.4, 80.6]], 6, SKIN.tan[0], { cap: 'butt', shade: SKIN.tan[1], hi: SKIN.tan[2] }) + at(88.6, 80, 1, -78, hand('grip', SKIN.tan, 1.3));
  const stick = l('M88,82 V58', INK, 4.4) + l('M88,82 V58', '#e8b27a', 2.4);
  // the gola: a mountain of ice in six colours
  const dome = 'M69,58 C66,52 68,46 70,43 C68,37 73,32 77,31 C79,25 86,23 90,25 C96,23 103,28 103,34 C108,38 109,45 106,49 C109,54 107,60 101,61 C97,65 92,63 88,64 C83,66 72,64 69,58Z';
  const gola = s.form(dome, '#f4fdff', [
    range(6, (i) => p(`M${62 + i * 8.2},${66} L${79 + i * 3.4},20 L${83 + i * 3.6},20 L${70.6 + i * 8.2},66 Q${68 + i * 8.2},${56 + (i % 2) * 5} ${66 + i * 8.2},66Z`, SYR[i])),
    p('M102,20 C100,36 104,52 94,68 L112,68 V20Z', '#1c1a6a', 0, INK, 'opacity=".28"'), p('M66,60 Q86,70 108,58 V70 H66Z', '#1c1a6a', 0, INK, 'opacity=".22"'),
    l('M74,44 q-1,-6 4,-9 M80,30 q4,-4 9,-2 M72,54 q-2,-3 -.6,-6', '#fff', 2.4), dots([[84, 40], [92, 34], [98, 44], [79, 50], [90, 54], [100, 54], [87, 30], [75, 40], [95, 50], [83, 58]], 1.7, '#fff', 0), dots([[86, 45], [94, 39], [78, 57], [97, 57], [82, 35]], 1.1, '#d6f6ff'),
  ], 3.4) + dots([[73, 66], [83, 70], [101, 67]], 3, C.rani, 1) + p('M83,64 q0,4 1.4,4 q1.4,0 1.4,-4Z M97,62 q0,6 1.6,6 q1.6,0 1.6,-6Z', SYR[4], 0.8);

  // ---- cart: bottles of syrup, the ice machine, painted front
  const bottle = s.sym('bottle', () => p('M-3.4,0 V-12 q0,-3 2,-4.4 V-21 h2.8 v4.6 q2,1.4 2,4.4 V0Z', 'inherit', 1.2) + p('M1.2,-1 V-13 l1,-1.6 q1,1 1,2.6 V-1Z', '#1c0f24', 0, INK, 'opacity=".3"') + l('M-1.8,-2 V-11.6 M-.8,-16 V-19', '#fff', 1, 'opacity=".85"') + r(-3.4, -9, 6.8, 4.4, '#fff3da', 0.6) + c(0, -6.8, 1.4, 'inherit', 0.4) + p('M-1.6,-21 l.5,-3 q1.1,-1 2.2,0 l.5,3Z', '#cfd6e2', 0.8));
  const bottles = range(3, (i) => s.use(bottle, 98 + i * 7.6, 98.4, `fill="${[SYR[0], SYR[2], SYR[3]][i]}"`)) + range(3, (i) => s.use(bottle, 199 + i * 7.4, 98.4, `fill="${[SYR[4], SYR[1], SYR[5]][i]}"`));
  const iron = '#1f9e58', ironD = '#0f6237';
  const machine = p('M160,99 l3,-5 h28 l3,5Z', iron, 1.6) + p('M163,94 V66 q0,-3 3,-3 h22 q3,0 3,3 V94 h-4.6 V69 h-18.8 V94Z', iron, 1.8) + l('M164.8,92 V66.6', lite(iron, 0.5), 1) + p('M187.4,69 h2 v25 h-2Z', ironD) +
    p('M168,86 l2,-8 h14 l2.4,8Z', '#c9f3ff', 1.4) + p('M178,86 v-8 h6 l2.4,8Z', '#8fd6f0') + l('M171,84 l1.4,-5 M175,85 l.6,-5', '#fff', 1.2) + p('M169,75 h16 v3 h-16Z', '#d8dde8', 1) + l('M177,75 V55', INK, 4) + l('M177,75 V55', '#cfd6e2', 2.2, 'stroke-dasharray="1.2 .8"') + p('M173,55 h8 l-1.4,-4 h-5.2Z', C.gold, 1) + p('M165,87 h24 v3 h-24Z', '#cfd6e2', 1) +
    p('M168,98 q2,-7 6,-6 q3,-3 6,0 q5,0 6,6Z', '#fff', 1.1) + l('M172,96 q1,-2 3,-2 M179,95 q2,0 3,2', '#a8dcf0', 0.9) + dots([[172, 91.6], [177, 90.8], [182, 91.4]], 1.4, '#fff');
  const wheel = c(196, 72, 13, 'none', 5) + c(196, 72, 13, 'none', 2.6, C.ver) + l('M196,60 V84 M184,72 H208 M187.6,63.6 L204.4,80.4 M204.4,63.6 L187.6,80.4', INK, 2.4) + l('M196,60 V84 M184,72 H208 M187.6,63.6 L204.4,80.4 M204.4,63.6 L187.6,80.4', C.gold, 1.1) + s.put(flower(s, C.rani, C.cream, C.gold), 196, 72, 0.4) + l('M205,63 l5,-3', INK, 4) + l('M205,63 l5,-3', '#e8b27a', 2.2) + l('M187,64 a12,12 0 0 1 6,-4', '#ffb0a0', 0.8);
  const fl = flower(s, C.ver, C.cream, C.gold), fl2 = flower(s, C.gold, C.ver, C.cream);
  const cart = p('M86,98 H214 V103 H84Z', C.woodL, 1.8) + l('M88,100.4 h120', '#ffd9a0', 0.7) + p('M88,103 H211 V150 H88Z', C.rani, 2.4) + r(88, 103, 123, 2.6, '#1c0f24', 0, 0, INK, 'opacity=".3"') + strip(s, 88, 104, 123, C.cob, C.gold, C.ver, 5) + range(4, (i) => s.put(i % 2 ? fl2 : fl, 104 + i * 30.6, 121, 0.86)) + range(3, (i) => p(`M${119.4 + i * 30.6},112 q5,9 0,18 q-5,-9 0,-18Z`, C.par, 0.9) + p(`M${119.4 + i * 30.6},115 q2.6,6 0,12 q-2.6,-6 0,-12Z`, C.gold)) + strip(s, 88, 132, 123, C.par, C.cream, C.ver, 5) + range(2, (k) => c(108 + k * 84, 152, 13, C.cream, 3) + l(range(8, (i) => `M${108 + k * 84},152 l${Math.cos(i * 0.785) * 11.6},${Math.sin(i * 0.785) * 11.6}`), C.ver, 1.8) + c(108 + k * 84, 152, 3, C.gold, 1));

  // ---- the boy, on a crate, tongue out
  const school = '#fffdf4', schoolD = '#b9c4e4';
  const kid = (o, sneeze) => {
    const tongue = sneeze ? '' : p('M1,9.2 Q3.4,8.6 6.4,8.8 C9,11 10,14 8,16.6 C5.6,18 3.2,16 2.6,13Z', '#ff6f86', 1) + l('M4.4,10 q2.6,2 2.8,5', '#c83a5a', 0.7);
    return head(s, { x: 53, y: 69, s: 1.16, dir: 1, skin: SKIN.wheat, eyes: 'wide', gaze: [0.8, -0.4], brow: 1.6, mouth: 'o', hair: 'fringe', hairC: '#2a1712', blush: 0.6, w: 2, face: tongue, tilt: -10, ...o });
  };
  const boy = p('M34,128 h38 v24 h-38Z', '#d99a3c', 2) + l('M34,136 h38 M34,144 h38 M40,128 v24 M66,128 v24', '#8a5316', 1) + p('M41,112 l-1,17 h11 l3,-12 l3,12 h11 l-1,-17Z', C.cob, 1.8) + l('M46,114 l-1,13 M63,114 l1,13', C.cobD, 1) + p('M38,126 h14 v4 h-14Z M56,126 h14 v4 h-14Z', '#2a2030', 1.2) +
    torso(s, { x: 53, y: 85, w: 28, h: 30, fill: school, shade: schoolD, inner: l('M0,4 V32', schoolD, 0.8) + dots([[0, 10], [0, 17], [0, 24]], 1.2, C.cob) + p('M-6,-1 L0,6 L6,-1 L8,3 L1,12 L-8,3Z', school, 0.9) + p('M-1.8,7 h3.6 l1.4,14 l-3.2,4 l-3.2,-4Z', C.ver, 0.9) + r(5, 12, 7, 7, '#e6ebfa', 0.7) + l('M7,12 v-3 M9.4,12 v-4', C.cob, 1.2) }) + l('M41,89 q-3,10 -1,20 M64,89 q3,10 1.4,20', INK, 4) + l('M41,89 q-3,10 -1,20 M64,89 q3,10 1.4,20', C.ver, 2.2);
  const bag = p('M26,88 q0,-6 7,-6 h8 v28 h-9 q-7,0 -7,-6Z', C.ver, 2) + p('M27,98 h11 v8 h-8 q-3,0 -3,-3Z', C.verD, 1) + l('M29,88 h8 M33,84 q0,-5 4,-5', C.gold, 1.1);
  const reach = limb([[66, 93], [74, 101], [80, 92]], 6.6, school, { shade: schoolD }) + at(80, 91.4, 0.78, -62, hand('open', SKIN.wheat, 1.5));
  const cat = at(222, 151, 0.95, 0, catUp(s, { col: '#ee9440', stripe: '#b45a1c' }));
  const back = [sky, far, left, line, shop];
  if (!joke) return s.out([back, linen, owner(false), road, walkers, pole, body, far2, seller({}), shade, machine, wheel, bottles, near, cart, bag, boy, kid({}), stick, gola, grip, reach, cat]);

  // ---- the joke: one big sneeze, and the plain white cloth is the new print of the season
  const burst = [[-14, -6], [-8, 12], [4, -14], [10, 8], [16, -8], [20, 4], [6, 2], [-2, -4], [12, 16], [24, -14]];
  const bits = burst.map(([x, y], i) => g(`class="fly" style="--x:${f1(38 + x * 2.6 + i * 3)}px;--y:${f1(y * 3)}px;animation-delay:${(1.02 + i * 0.012).toFixed(2)}s"`, p(`M${84 + x * 0.4},${42 + y * 0.4} q4,-4 7,0 q3,4 -1,7 q-5,2 -7,-1 q-2,-3 1,-6Z`, SYR[i % 6], 1.2)));
  const marks = [[164, 23, 0], [177, 21, 3], [191, 24, 1], [170, 36, 4], [184, 36, 5], [196, 38, 3], [162, 49, 2], [176, 50, 0], [190, 51, 4]];
  const kinds = [flower(s, C.ver, C.cream, C.gold), flower(s, '#ff8a1f', C.cream, C.ver), flower(s, C.gold, C.ver, C.cream), flower(s, C.par, C.gold, C.cream), flower(s, C.cob, C.cream, C.gold), flower(s, C.rani, C.gold, C.cream)];
  const print = marks.map(([x, y, k], i) => pop((1.28 + i * 0.05).toFixed(2), s.put(kinds[k], x, y, 0.52, i * 30))) + pop(1.72, dots([[170, 28], [184, 28], [198, 30], [164, 40], [177, 43], [190, 44], [169, 56], [183, 58], [197, 57]], 2.4, C.rani) + dots([[158, 31], [177, 30], [190, 31], [170, 44], [184, 45], [158, 57], [176, 60]], 1.8, C.cob));
  const paintFace = p('M-9,-14 L-2,-14 Q-4,-5 1,-3 Q-3,2 -9,-1Z', SYR[5]) + p('M2,-15 h9 V-4 Q6,-3 5,-8 Q2,-9 2,-15Z', SYR[3]) + p('M6,0 Q12,0 12,8 L7,10 Q4,5 6,0Z', SYR[2]) + p('M-9,3 Q-3,3 -2,9 Q-3,14 -9,14Z', SYR[4]);
  const drip = dots([[132, 60], [118, 63], [112, 57]], 3, SYR[4], 0.8);
  const note = (x, y, rot) => at(x, y, 1, rot, p('M0,-5 h15 v10 h-15Z', '#7fd08a', 1.3) + c(7.5, 0, 2.8, '#e6f7d8', 0.8) + l('M2,-3 h2 M11,3 h2', '#1f7a44', 0.9));
  const buyer = (x, y, col, sk, d) => g(`class="come" style="animation-delay:${d}s"`, note(x - 13, y - 8, -14), limb([[246, y + 16], [x + 14, y + 10], [x, y]], 7, col, { shade: dark(col, 0.3) }), at(x, y, [-0.85, 0.85], 14, hand('grip', sk, 1.4)));
  return s.out([back, linen, print, off(1.6, owner(false)), on(1.6, g('class="jump"', owner(true))), road, walkers, pole, body, far2, off(1.06, seller({})), on(1.06, seller({ planes: paintFace, eyes: 'wide', gaze: [0, 0], brow: 2.4, mouth: 'flat' }), drip), shade, machine, wheel, bottles, near, cart, bag,
    boy, off(0.45, kid({})), between(0.45, 0.98, g('class="aah"', kid({ eyes: 'shut', brow: 2.6, mouth: 'shout', tilt: -24 }, true))), between(0.98, 1.4, g('class="choo"', kid({ eyes: 'shut', brow: -1.4, mouth: 'o', tilt: 14 }, true), l('M72,74 l12,-6 M74,80 l14,-2 M72,86 l12,3', '#fff', 2))), on(1.4, kid({ eyes: 'happy', mouth: 'grin', tilt: -2 }, true)),
    stick, off(1.02, gola), on(1.02, p('M82,64 q-3,-5 1,-7 q1,-5 5,-3 q5,-2 6,3 q3,4 -1,7 q-6,3 -11,0Z', '#e9fbff', 1.8), dots([[86, 60], [90, 57], [91, 62]], 2, SYR[0])), grip, reach, bits, between(1.0, 1.24, zap(88, 44, 20, 34, 11, '#fff', 3)), buyer(210, 74, C.teal, SKIN.wheat, 1.95), buyer(214, 94, C.mar, SKIN.brown, 2.15), cat],
    `${MOVES}.fly{animation:fly .42s ease-out both}@keyframes fly{0%{opacity:0;transform:none}2%{opacity:1}85%{opacity:1}100%{opacity:0;transform:translate(var(--x),var(--y)) scale(1.5)}}
    .aah{transform-origin:52px 90px;animation:aah .5s .45s ease-in-out both}@keyframes aah{100%{transform:rotate(-9deg)}}
    .choo{transform-origin:52px 96px;animation:choo .12s .98s ease-out both}@keyframes choo{from{transform:rotate(-16deg)}to{transform:rotate(7deg)}}
    .jump{animation:jump .24s 1.7s 3 ease-out both}@keyframes jump{50%{transform:translateY(-4px)}}
    .come{animation:come .35s cubic-bezier(.3,1.5,.6,1) both}@keyframes come{from{transform:translateX(60px)}}`);
}
paint('karachi-lalukhet', lalukhet);

// ---------- Empress Market: the clock tower in the morning, fruit, spice and a parrot seller ----------
function empress(s, joke) {
  const rand = rng(31);
  const stone = '#eebb68', stoneD = '#a9693a', stoneL = '#ffe3a4', edge = '#7a4526';
  let sky = r(0, 0, 240, 120, s.lin([[0, '#58b6c9'], [0.35, '#a9ddc9'], [0.7, '#ffe6b4'], [1, '#ffb787']])) + c(196, 30, 62, s.glow('#ffd98a'), 0, INK, 'opacity=".9"');
  sky += puff(s, 2, 26, 0.95, '#fff0dc', '#ffc59a', '#d99a7a') + puff(s, 172, 20, 1.1, '#fff6e6', '#ffc59a', '#d99a7a') + puff(s, 60, 46, 0.55, '#ffe2c4', '#ffb58a', '#d99a7a') + [[70, 9, 0.8], [79, 13, 0.6], [62, 15, 0.6], [87, 8, 0.5], [95, 16, 0.55], [184, 38, 0.6], [193, 42, 0.5], [176, 43, 0.45]].map(([x, y, k]) => bird(x, y, k, '#6b4a5a')).join('');
  sky += flats(-2, 58, 20, 56, '#e8a98a', { rand, balcony: true }) + flats(14, 66, 24, 50, '#f0c08a', { rand }) + flats(216, 56, 26, 56, '#e8a98a', { rand, balcony: true });

  // ---- the market hall
  const ash = bricks(s, stone, { w: 6.4, h: 3.2, seed: 9, mortar: '#b9793f' });
  const gothic = (x, y, w, h, fill) => p(arch(x - 1.8, y - 2, w + 3.6, h + 2), stoneL, 1.2, edge) + p(arch(x, y, w, h), fill, 1.2) ;
  let hall = r(36, 66, 206, 50, ash, 1.8) + r(36, 62, 206, 4.4, stoneL, 1.2, 0, edge) + l(range(34, (i) => `M${38 + i * 6.2},67.4 v2.6`), stoneD, 1.8);
  for (const x of [36, 74, 164, 202]) hall += p(`M${x},66 L${x + 17},45 L${x + 34},66Z`, ash, 1.8) + p(`M${x + 17},45 L${x + 34},66 H${x + 24}Z`, stoneD, 0, INK, 'opacity=".45"') + l(`M${x - 1.4},66.6 L${x + 17},43.6 L${x + 35.4},66.6`, INK, 4) + l(`M${x - 1.4},66.6 L${x + 17},43.6 L${x + 35.4},66.6`, '#c04a38', 2.2) + c(x + 17, 57, 4.4, '#ffdf8a', 1.4) + l(`M${x + 17},52.6 v8.8 M${x + 12.6},57 h8.8 M${x + 14},54 l6,6 M${x + 20},54 l-6,6`, edge, 0.7) + p(`M${x + 15.4},43 l1.6,-6 l1.6,6Z`, C.gold, 0.8);
  hall += [40, 56, 72, 88, 162, 178, 194, 210, 226].map((x, i) => gothic(x, 74, 12, 34, i % 3 === 1 ? '#ffd77a' : '#6b2f3a') + (i % 3 === 1 ? l(`M${x + 6},78 V108 M${x + 0.6},90 h10.8`, edge, 0.7) : c(x + 6, 84, 2, '#ffe27a', 0.5) + c(x + 6, 84, 6, s.glow('#ffb347')) + l(`M${x + 6},76 v6`, INK, 0.5))).join('');

  // ---- the tower
  let tower = s.form('M106,30 H158 V118 H106Z', ash, [p('M142,28 H160 V120 H142Z', '#7a3a2a', 0, INK, 'opacity=".38"'), r(106, 28, 4, 92, '#fff3c4', 0, 0, INK, 'opacity=".5"'), r(104, 72, 56, 3.4, stoneL, 0.8, 0, edge), r(104, 78, 56, 2, stoneL, 0.6, 0, edge)], 3) +
    p('M102,24 H162 V31 H102Z', stoneL, 2) + l(range(11, (i) => `M${106 + i * 5.2},31.8 v3`), INK, 2.6) + l(range(11, (i) => `M${106 + i * 5.2},31.4 v3`), stoneL, 1.4) +
    [106, 158].map((x) => r(x - 4, 10, 8, 14, stone, 1.4) + p(`M${x - 5},10 L${x},-3 L${x + 5},10Z`, '#c04a38', 1.4) + p(`M${x + 0.6},-1 L${x + 5},10 H${x + 1.4}Z`, '#7d2430') + p(arch(x - 1.8, 13, 3.6, 9), '#5a2432', 0.6)).join('');
  const roof = s.form('M112,24 L125,-8 H139 L152,24Z', '#d1523c', [p('M134,-10 L140,-10 L154,26 H141Z', '#7d2430', 0, INK, 'opacity=".75"'), l(range(9, (i) => `M108,${-2 + i * 3.4} q3,2 6,0 t6,0 t6,0 t6,0 t6,0 t6,0 t6,0 t6,0`), '#8f2f30', 0.7), l('M124,-6 L114,22', '#ff9a78', 1.6)], 2.4) + p('M124,24 V13 L132,5 L140,13 V24Z', stone, 1.4) + p(arch(128.6, 11, 6.8, 13), '#5a2432', 0.9) + p('M130,20.6 a2,3 0 0 1 4,0 l1,1.4 h-6Z', C.gold, 0.7);
  tower += [112, 126, 140].map((x) => gothic(x, 84, 11, 30, '#6b2f3a')).join('') + r(112, 100, 11, 14, '#1f8a78', 0.8) + r(140, 100, 11, 14, '#1f8a78', 0.8) + l('M117.5,100 v14 M145.5,100 v14', '#0c4a40', 0.7) + p('M127,116 V104 q4.5,-4 9,0 V116Z', '#ffcf5a', 0.8);
  // the clock, whose face is really two doors
  const cx = 132, cy = 52;
  const ringOut = c(cx, cy, 19.6, stoneL, 2.6) + c(cx, cy, 17, '#7a2f3a', 1) + dots(list(24, (i) => [cx + Math.cos(i * 0.2618) * 18.2, cy + Math.sin(i * 0.2618) * 18.2]), 1.4, edge);
  const hourMarks = range(12, (i) => { const a = i * 0.5236, big = i % 3 ? 12.4 : 11; return `M${cx + Math.cos(a) * big},${cy + Math.sin(a) * big} L${cx + Math.cos(a) * 14.4},${cy + Math.sin(a) * 14.4}`; });
  const hands = l(`M${cx},${cy} L${cx - 6.4},${cy - 5}`, INK, 3) + l(`M${cx + 1},${cy + 2.6} L${cx - 1.6},${cy - 11.6}`, INK, 2) + c(cx, cy, 2, C.ver, 0.8);
  const clockFace = c(cx, cy, 16, '#fffdf0', 1.2) + p(`M${cx + 4},${cy - 15.6} A16,16 0 0 1 ${cx + 4},${cy + 15.6} Q${cx + 11},${cy} ${cx + 4},${cy - 15.6}Z`, '#e2c79a', 0, INK, 'opacity=".7"') + l(hourMarks, INK, 1.8) + c(cx, cy, 8.6, 'none', 0.7, '#c04a38') + hands;

  // ---- awnings and small shoppers in front of the arches
  const tents = awning(s, 160, 92, 40, 8, C.par, '#fff3da', { n: 8, slant: 3, drop: 4, w: 1.4 }) + awning(s, 204, 94, 40, 8, C.ver, C.gold, { n: 8, slant: 3, drop: 4, w: 1.4 }) + awning(s, 82, 95, 22, 7, C.cob, '#fff3da', { n: 5, slant: 2, drop: 4, w: 1.3 });
  const ground = r(-2, 112, 244, 72, s.lin([[0, '#f6cf94'], [0.3, '#e9ac72'], [1, '#c97a55']])) + r(-2, 111, 244, 3, stoneL, 1) + l(range(24, () => `M${rand() * 236},${117 + rand() * 60} h${3 + rand() * 7}`), '#fff0c4', 1);
  const folk = person({ x: 106, y: 118, s: 0.56, top: C.rani, fem: true, front: [7, -20, 9, -14], hold: p('M-3,0 h6 l-1,5 h-4Z', '#d99a3c', 0.8) + dots([[-1, -1], [1.4, -1]], 2.4, C.ver, 0.4), head: { hair: 'dupatta', hat: C.gold } }) + person({ x: 150, y: 119, s: 0.6, dir: -1, skin: SKIN.brown, top: '#dbe7f5', vest: C.cobD, front: [7, -26, 6, -31], head: { mo: true, mood: 'open' } }) + at(122, 113, 0.62, 0, s.use(pigeon(s))) + at(134, 116, [-0.62, 0.62], 0, s.use(pigeon(s, '#c9b8a8'))) + at(141, 114, 0.55, 0, s.use(pigeon(s)));

  // ---- fruit and spice on the right
  const fruit = s.sym('fruit', () => c(0, 0, 4.6, 'inherit', 1.1) + p('M1.6,-4.2 A4.6,4.6 0 0 1 -1,4.4 Q3.4,2 1.6,-4.2Z', '#4a1430', 0, INK, 'opacity=".3"') + e(-1.8, -1.9, 1.2, 0.8, '#fff', 0, INK, -30) + l('M0,-4.4 l.8,-1.2', '#1f7a44', 1.1));
  const pile = (x, y, n, col, k = 1) => range(n, (j) => range(n - j, (i) => s.put(fruit, x + (i * 8.4 + j * 4.2) * k, y - j * 7 * k, k, 0, `fill="${col}"`)));
  const cone = (x, y, w, col, sack) => s.form(`M${x - w},${y} Q${x - w * 0.5},${y - w * 0.8} ${x},${y - w * 1.5} Q${x + w * 0.5},${y - w * 0.8} ${x + w},${y}Z`, col, [p(`M${x},${y - w * 1.6} Q${x + w * 0.1},${y - w * 0.5} ${x - w * 0.1},${y + 1} H${x + w * 1.1}Z`, dark(col, 0.35), 0, INK, 'opacity=".55"'), dots(list(9, () => [x + (rand() - 0.5) * w, y - rand() * w * 0.8]), 0.9, lite(col, 0.55))], 1.6) + s.form(`M${x - w - 1},${y - 1} h${w * 2 + 2} l-1.6,${w * 1.5} h${-w * 2 + 1.2}Z`, sack, [l(range(5, (i) => `M${x - w},${y + 3 + i * 3} h${w * 2}`) + range(6, (i) => `M${x - w + i * (w / 2.5)},${y} v${w * 1.5}`), dark(sack, 0.3), 0.5), p(`M${x + w * 0.4},${y - 2} h${w} v${w * 2} h${-w * 1.2}Z`, dark(sack, 0.4), 0, INK, 'opacity=".4"')], 1.6) + l(`M${x - w - 1},${y} q${w + 1},3 ${w * 2 + 2},0`, INK, 4) + l(`M${x - w - 1},${y} q${w + 1},3 ${w * 2 + 2},0`, lite(sack, 0.3), 2.2);
  const table = p('M150,121 H244 V126 H148Z', C.woodL, 1.8) + p('M152,126 H244 V184 H152Z', '#1f8a78', 2.2) + r(152, 126, 92, 2.4, '#1c0f24', 0, 0, INK, 'opacity=".3"') + strip(s, 152, 127.4, 92, C.ver, C.gold, C.cob, 5.4) + range(4, (i) => s.put(flower(s, C.mar, C.ver, C.cream), 164 + i * 24, 147, 0.9));
  const goods = pile(158, 116.4, 5, '#ff8f1f') + pile(202, 116.4, 5, '#f7c531') + at(153, 120.6, 1, 0, p('M-8,0 q8,-10 16,0Z', '#e4382b', 1.4), p('M-8.6,0 q8.6,-11.6 17.2,0 l-1.8,.2 q-6.8,-8.6 -13.6,0Z', '#2f9a50', 0.9), dots([[-3, -2], [0, -3.6], [3, -2]], 1.1, INK)) + pop0(s);
  function pop0(sh) { return range(3, (i) => sh.put(fruit, 238 + (i % 2) * 6, 116 - i * 5, 1, 0, 'fill="#c81e4a"')); }
  // the fruit lady and her glass of tea
  const dup = '#8a4be0', dupD = '#4d2492';
  const spots = s.pat(6, 6, r(0, 0, 6, 6, dup) + c(1.5, 1.5, 0.8, '#ffd9f0') + c(4.5, 4.5, 0.8, C.gold));
  const grey = (h) => p('M-7.6,4 C-10,-6 -7,-15 1,-15.4 C8,-15.4 11.6,-9 10.2,-3 C9.6,-7 6,-10 2.8,-11 C-2,-10 -6,-6 -7.6,4Z', h, 0.8) + l('M-6,-6 Q-3,-11 2,-12.6 M9.4,-7 Q7,-10.6 3.4,-12.4', '#fff', 0.7);
  const veil = p('M10.8,-7 C10,-15.6 4,-18.8 -1.4,-18.4 C-10.8,-17.8 -15,-10 -14.4,0 C-14,9 -15,15 -18.4,22 L-6.4,22 C-5.4,14 -7.4,8 -8,2 C-8.6,-6 -5,-13 2.4,-13.2 C6.6,-13.2 9,-10.6 10.8,-7Z', spots, 2.2) + p('M-9,-13 C-14,-6 -12,8 -16.6,20 L-12,21 C-9.6,8 -11.6,-2 -7,-12Z', dupD, 0, INK, 'opacity=".5"') + l('M10.4,-8 C8.4,-11.2 6.4,-13 2.4,-13 C-5,-12.8 -8.4,-6 -7.8,2 C-7.2,8 -5.4,14 -6.2,21', C.gold, 1.7) + l('M10.4,-8 C8.4,-11.2 6.4,-13 2.4,-13 C-5,-12.8 -8.4,-6 -7.8,2 C-7.2,8 -5.4,14 -6.2,21', C.ver, 0.7, 'stroke-dasharray=".1 1.7"') + c(7.4, 4.6, 1.7, 'none', 0.8, C.gold);
  const glasses = l('M1.8,-.6 h2 M-4.2,-1 L-8,-2', INK, 1.1) + c(-1.2, -0.2, 3.9, '#dff4ff', 1.2, INK, 'fill-opacity=".25"') + c(6.8, -0.4, 3.5, '#dff4ff', 1.2, INK, 'fill-opacity=".25"');
  const lady = (o) => torso(s, { x: 196, y: 94, w: 34, h: 32, fill: '#ff9f3c', shade: '#b0581c', light: 1, inner: p('M-18,2 Q0,18 18,1 L18,10 Q0,26 -18,10Z', spots, 1.2) + l('M-18,10.4 Q0,26.4 18,10.4', C.gold, 1.2) }) + neck(196, 88, 9, 8, SKIN.brown) + head(s, { x: 196, y: 78, s: 0.94, dir: -1, light: 1, skin: SKIN.brown, fem: true, hairC: '#cfcad8', hair: grey, eyes: 'happy', mouth: 'lipgrin', over: veil, face: glasses, w: 2, blush: 0.5, ...o });
  const tea = limb([[211, 102], [220, 112], [212, 106]], 7.4, '#ff9f3c', { shade: '#b0581c', side: -1 }) + at(212, 105.4, [-0.84, 0.84], 10, hand('grip', SKIN.brown, 1.4)) + p('M203,97 h7.4 l-.8,10 h-5.8Z', '#c8783c', 1.3) + p('M203,97 h7.4 l-.2,2.6 h-7Z', '#ffe9c4') + l('M205,101 v4', '#fff', 0.8) + l('M205,94 q-2,-3 0,-5 M209,94 q-2,-3 0,-5', '#fff', 1, 'opacity=".8"');
  // a scale with a sleeping cat in it
  const spices = cone(118, 132, 9, '#f2b41c', '#c9a06a') + cone(139, 133, 8.6, '#d8321f', '#b98a5a');
  const basketCat = at(100, 131, 0.72, 0, catAsleep(s, '#f3e6d0', '#b98a5a'), s.form('M-18,-3 h36 l-3,15 h-30Z', '#d99a3c', l(range(4, (i) => `M-18,${i * 4} h36`) + range(9, (i) => `M${-16 + i * 4},-3 v15`), '#8a5316', 0.8), 1.8), l('M-19,-3 h38', INK, 4.6), l('M-19,-3 h38', '#f0c070', 2.4)) + s.put(fruit, 108, 143, 1, 0, 'fill="#ff8f1f"') + l('M92,141 q4,-3 8,0 M92,145 q4,-2 7,0', '#fff0c4', 1.2);
  const more = person({ x: 90, y: 119, s: 0.58, skin: SKIN.wheat, top: C.mar, front: [8, -22, 12, -24], head: { hairC: '#2a1712', mood: 'open' } }) + p('M160,109 h8 v8 h-8Z M170,107 h7 v10 h-7Z', '#d99a3c', 0.9);

  // ---- the parrot seller on the left
  const coat = '#2f7ed0', coatD = '#1b4a92';
  const patch = [p('M-18,26 h12 v12 h-12Z', C.ver, 1) + l('M-16,28 h8 M-16,32 h8 M-16,36 h8', '#ffb09a', 0.8), p('M4,38 h13 v12 h-13Z', C.gold, 1) + dots([[7, 41], [13, 41], [10, 44], [7, 47], [13, 47]], 1.6, C.ver), p('M-15,50 h11 v11 h-11Z', C.par, 1) + l('M-15,55.5 h11 M-9.5,50 v11', '#d8f0a0', 0.9)];
  const man = torso(s, { x: 58, y: 88, w: 42, h: 98, flare: 1.2, fill: coat, shade: coatD, light: 1, inner: [p('M-7,-2 L0,13 L7,-2Z', '#fff3da', 1.2), l('M0,13 V96', coatD, 1.4), dots([[2.6, 20], [2.6, 32], [2.6, 44]], 2.4, C.gold, 0.6), patch, l('M-22,64 q20,5 44,0', C.gold, 1.6, 'stroke-dasharray="2 1.6"')], ink: 3.2 });
  const pakol = (h) => HAIR.side(h) + p('M-10,-6 C-11,-16 -6,-19.6 1,-19.6 C9,-19.6 12.4,-15 11,-6Z', '#c98a4a', 1.6) + p('M-12,-5 C-13,-9 -11,-11 -8,-10.6 Q1,-13.6 9.6,-10.4 C13,-10.4 13.6,-7 12,-4.6 Q1,-9.4 -12,-5Z', '#e0a766', 1.6) + l('M-10,-7.6 Q1,-11.8 11,-7.2 M-6,-15.6 Q1,-18 7,-15.6', '#8a5226', 0.9);
  const beard = p('M-8.2,3.4 C-8.4,12 -5,18.6 2.4,18.8 C8,18.6 10,11.6 10,4.6 Q8,7.4 6.4,7 Q3.6,5.2 .8,7.2 Q-3.6,8.4 -8.2,3.4Z', '#e9e4ea', 1.3) + l('M-5,9 q1,4 3,6 M0,11 q.6,4 1.6,6 M5,10.6 q0,4 -.6,6', '#a7a2b4', 0.8) + p('M1,9.2 Q3.8,10.8 6.8,8.8 Q6,12 3.6,12 Q1.6,12 1,9.2Z', '#7a1720', 0.7) + p('M3.6,5.6 Q7,5.2 9,8.2 Q6,8.8 3.7,7.4 Q1,9 -2,9 Q0,5.4 3.6,5.6Z', '#fff', 0.7);
  const uncle = (o) => neck(58, 80, 12, 12, SKIN.fair) + head(s, { x: 58, y: 66, s: 1.18, dir: 1, light: 1, skin: SKIN.fair, eyes: 'happy', mouth: 'flat', hairC: '#d9d3dc', hair: pakol, face: beard, w: 2.1, blush: 0.6, ...o });
  const onHat = at(47, 47, 0.9, 0, s.use(parrot(s, '#ffcf3a', '#ff7a1f')));
  // the big cage in his hand
  const cageX = 95, cageY = 104;
  const cageBack = p(`M${cageX - 15},${cageY} V${cageY - 22} Q${cageX - 14},${cageY - 38} ${cageX},${cageY - 40} Q${cageX + 14},${cageY - 38} ${cageX + 15},${cageY - 22} V${cageY}Z`, '#fff3c4', 0, INK, 'opacity=".86"') + l(`M${cageX - 11},${cageY - 8} h22`, C.wood, 2.4);
  const bars = range(7, (i) => { const k = (i - 3) / 3; return `M${cageX + k * 15},${cageY} V${cageY - 22} Q${cageX + k * 13},${cageY - 36} ${cageX},${cageY - 40} `; });
  const cage = l(bars, INK, 2.2) + l(bars, C.gold, 1.1) + l(`M${cageX - 15},${cageY - 22} h30 M${cageX - 15},${cageY - 12} h30`, INK, 2.4) + l(`M${cageX - 15},${cageY - 22} h30 M${cageX - 15},${cageY - 12} h30`, C.gold, 1.2) + p(`M${cageX - 17},${cageY} h34 v5 q-17,4 -34,0Z`, C.ver, 1.8) + l(`M${cageX - 14},${cageY + 3} q14,3 28,0`, C.gold, 1.2, 'stroke-dasharray=".1 2.6"') + c(cageX, cageY - 43, 3, 'none', 2.4) + c(cageX, cageY - 43, 3, 'none', 1.2, C.gold);
  const armUp = limb([[74, 100], [84, 80], [94, 62]], 10, coat, { shade: coatD, hi: '#8fc4ff', side: -1 }) + at(94, 61, 1.02, -66, hand('grip', SKIN.fair, 1.3));
  const armDown = limb([[41, 104], [30, 124], [40, 136]], 10, coat, { shade: coatD, side: -1 });
  const mithu = at(cageX - 1, cageY - 9.6, 1.5, 0, s.use(parrot(s)));

  const front = [ground, more, folk, tents];
  if (!joke) return s.out([sky, hall, tower, roof, ringOut, clockFace, front, lady({}), table, goods, tea, basketCat, spices, armDown, man, uncle({}), onHat, cageBack, mithu, armUp, cage]);

  // ---- the joke: the parrot slips off to the tower and comes out of the clock like a cuckoo
  const door = (k) => g(`class="door${k}"`, s.form(`M${cx},${cy - 16} A16,16 0 0 ${k > 0 ? 1 : 0} ${cx},${cy + 16}Z`, '#fffdf0', clockFace, 1.6));
  const big = at(0, 0, 1, 0,
    p('M12,18 L30,40 L22,40 L20,48 L4,26Z', '#1f7a36', 1.8) + l('M14,24 L24,40', '#7fe08a', 1.4) +
    p('M14,-2 C28,-14 36,-12 44,-18 C43,-8 46,-6 44,0 C40,2 42,6 38,8 C34,8 34,12 28,12 C24,16 18,14 12,12Z', '#23913c', 2.2) + l('M20,4 C28,-2 34,-6 41,-9 M22,8 C28,5 34,2 39,1', '#8fe08a', 1.3) +
    s.form('M-16,-14 C-16,-28 2,-34 12,-24 C20,-14 24,6 16,22 C8,32 -6,30 -10,18 C-14,8 -8,0 -10,-6Z', '#3cc254', [p('M10,-30 C20,-10 18,14 4,32 L30,30 V-20Z', '#1f7a36', 0, INK, 'opacity=".6"'), p('M-12,4 Q-4,2 0,12 Q2,24 -6,32 L-16,24Z', '#b8ee6a'), l('M-7,10 q3,2 5,0 M-7,16 q4,2 7,0 M-6,22 q4,2 7,0', '#4f9a3a', 1), l('M-9,-4 Q2,4 14,-8', C.rani, 4), l('M-9,-6.6 Q2,1.4 13,-11', INK, 1.4), l('M-4,-26 q6,-4 11,0', '#b8ffb0', 1.8)], 3) +
    p('M-8,-31 q-2,-10 5,-12 q-1,5 2,8 q1,-8 8,-9 q-3,6 0,11Z', '#ffcf3a', 1.6) +
    p('M-13,-24 C-24,-28 -32,-22 -34,-10 C-28,-14 -22,-14 -14,-12Z', '#e4382b', 2.4) + l('M-28,-20 Q-22,-23 -17,-21', '#ffb09a', 1.6) + p('M-13,-11 L-26,-7 C-24,-1 -17,1 -11,-4Z', '#a81f1c', 2) + p('M-14,-11 L-22,-9.4 Q-19,-6 -13,-7Z', '#ff8fa0') +
    c(-4, -18, 6.4, '#fffaf0', 1.8) + c(-6, -18.4, 2.6, INK) + c(-6.8, -19.4, 0.9, '#fff') + l('M-10,-26 q5,-3 10,-1', INK, 1.8));
  const wire = 'M133,54 q-1,-9 -6,-8 q-5,2 -1,10 q-1,-11 -7,-9 q-5,2 0,10 q-1,-12 -8,-10 q-5,3 1,10 q-1,-13 -9,-10 q-4,3 0,8';
  const coil = l(wire, INK, 5) + l(wire, '#dfe6f2', 2.6);
  const cry = zap(49, 22, 5, 16, 5, C.gold, 2.8, 2.4, 3.9);
  const gate = l(`M${cageX + 5},${cageY - 21} v8 h9 v-8`, INK, 2.2) + l(`M${cageX + 5},${cageY - 21} v8 h9 v-8`, C.gold, 1.1);
  const stare = { eyes: 'wide', gaze: [0.9, -1], brow: 2.4 };
  return s.out([sky, hall, tower, g('class="hat"', roof), ringOut, c(cx, cy, 16, '#3a1226', 1), c(cx, cy, 13, s.glow('#ffb347')), door(-1), door(1), front, off(1.45, lady({})), on(1.45, lady({ ...stare, gaze: [0.9, -0.9], mouth: 'o' })), table, goods, tea, basketCat, spices, armDown, man, off(1.45, uncle({})), on(1.45, uncle(stare), sweat(80, 56, 1.3)), onHat,
    cageBack, armUp, cage, g('class="gate"', gate), g('class="slip"', at(cageX - 1, cageY - 9.6, 1.5, 0, s.use(parrot(s)))), between(1.12, 1.4, zap(cx, cy, 20, 28, 12, '#fff', 2.4)),
    g('class="cuckoo"', g('class="bob"', at(85, 32, 0.98, 0, big), coil, on(1.6, cry))), on(1.5, [[22, 62, -20], [176, 40, 30], [196, 56, 10]].map(([x, y, a], i) => g('class="flap"', bird(x, y - i * 4, 1.3, '#5a4a6a'))))],
    `${MOVES}.gate{transform-origin:${cageX + 5}px 90px;animation:gate .2s .3s ease-out both}@keyframes gate{to{transform:rotate(-70deg)}}
    .slip{transform-origin:95px 90px;animation:slip .75s .42s ease-in both}@keyframes slip{0%{transform:none}25%{transform:translate(20px,-8px)}60%{transform:translate(48px,-34px) scale(.9)}98%{transform:translate(38px,-42px) scale(.35);opacity:1}100%{transform:translate(38px,-42px) scale(.2);opacity:0}}
    .door-1{transform-origin:116px 52px;animation:door .16s 1.36s ease-out both}.door1{transform-origin:148px 52px;animation:door .16s 1.36s ease-out both}@keyframes door{to{transform:scaleX(-.42)}}
    .cuckoo{transform-origin:130px 52px;animation:out .3s 1.4s cubic-bezier(.3,1.9,.5,1) both}@keyframes out{0%{transform:scale(0);opacity:0}1%{opacity:1}}
    .bob{transform-origin:130px 52px;animation:bob .26s 1.75s 3 ease-in-out both}@keyframes bob{50%{transform:rotate(9deg) scale(.93)}}
    .hat{transform-origin:112px 24px;animation:hat .3s 1.4s ease-out both}@keyframes hat{0%{transform:none}50%{transform:translateY(-6px) rotate(-3deg)}100%{transform:rotate(-7deg)}}
    .flap{animation:flap .5s 1.5s ease-out both}@keyframes flap{from{transform:translate(-30px,20px)}}`);
}
paint('karachi-empress-market', empress);

// ---------- Keamari: painted boats at the harbour, a fisherman on the phone and a thief behind him ----------
function keamari(s, joke) {
  const rand = rng(52);
  let sky = r(0, 0, 240, 90, s.lin([[0, '#1a5fd0'], [0.55, '#5cb8f0'], [1, '#d8f6f0']]));
  sky += puff(s, -8, 34, 1.1) + puff(s, 68, 22, 0.8) + puff(s, 206, 30, 1) + bird(98, 40, 0.8, '#fff') + bird(24, 13, 0.9, '#fff') + bird(38, 18, 0.6, '#fff');
  // ---- cranes and a ship full of boxes
  const crane = (x, y, k, col) => at(x, y, k, 0, l('M0,0 V-46 M18,0 V-46 M0,-30 H18 M0,0 L18,-30 M18,0 L0,-30 M-26,-46 H44 M6,-46 V-60 L-24,-46 M6,-60 L40,-46 M-16,-46 v12', INK, 4), l('M0,0 V-46 M18,0 V-46 M0,-30 H18 M0,0 L18,-30 M18,0 L0,-30 M-26,-46 H44 M6,-46 V-60 L-24,-46 M6,-60 L40,-46', col, 2.2), l('M-16,-46 v12', '#fff', 1), r(-21, -34, 10, 6, C.gold, 1), r(8, -45, 9, 7, '#fff3da', 1), l('M10,-41 h5', C.cob, 1.4));
  sky += fade(0.85, crane(18, 78, 0.92, '#ff6a4a') + crane(84, 77, 0.62, '#2f8fd8'));
  const boxes = ['#e4382b', '#f7a81b', '#1fa35a', '#2a7de0', '#e5408b', '#fff3da'];
  sky += range(4, (j) => range(9 - j, (i) => r(34 + i * 7 + j * 3, 64 - j * 4.6, 7, 4.6, boxes[(i * 2 + j * 3) % 6], 0.6, 0, '#26406a'))) + p('M26,68.6 H104 L98,79 H32Z', '#34508c', 1, '#1c2f5a') + l('M28,71.6 H102', '#ff8a6a', 1.6) + r(27, 55, 8, 14, '#fffaf0', 0.8, 0, '#26406a') + l('M28.6,58 h5 M28.6,61 h5', '#2a5bd7', 1);

  // ---- water
  const scale = s.pat(10, 5, l('M0,4.6 Q2.5,1 5,4.6 Q7.5,1 10,4.6 M-2.5,2 Q0,-1.4 2.5,2 Q5,-1.4 7.5,2 Q10,-1.4 12.5,2', '#8fe6f0', 0.6));
  let sea = r(0, 77, 240, 60, s.lin([[0, '#2b7fe0'], [0.4, '#1f9fd0'], [1, '#17b3b0']])) + r(0, 84, 240, 50, scale, 0, 0, INK, 'opacity=".55"') + l('M0,77 H240', '#e6fbff', 1) + l(range(26, () => { const x = rand() * 236, y = 80 + rand() * 40; return `M${x},${y} q3,-1.6 6,0 t6,0`; }), '#c8f8ff', 1) + l(range(16, () => { const x = rand() * 236, y = 84 + rand() * 38; return `M${x},${y} h${4 + rand() * 8}`; }), '#1a5fb8', 1.2, 'opacity=".6"');
  // a fish having a look round with a snorkel
  sea += at(13, 119, 0.95, 0, l('M8,-3 q4,0 4,-8', INK, 3.2) + l('M8,-3 q4,0 4,-8', C.ver, 1.8), p('M-9,2 C-8,-8 8,-8 9,2Z', '#ff9f3c', 1.3), c(2.4, -2.4, 2.6, '#dff4ff', 1), c(3, -2.4, 1.1, INK), l('M-4,-5 q-4,1 -4.6,4', '#fff', 0.8), l('M-13,3 q6,-2 12,0 t12,0', '#e6fbff', 1.6));

  // ---- the painted boat, seen from the front
  const cab = r(148, 28, 54, 34, C.ver, 2.2) + r(148, 28, 54, 5, C.gold, 1.2) + r(186, 33, 16, 30, C.verD, 0, 0, INK, 'opacity=".6"') + p('M142,28 L150,18 H200 L208,28Z', C.cob, 2.2) + l('M146,26 h58', '#8fc4ff', 1.2) + [153, 169, 185].map((x) => r(x, 37, 12, 13, '#ffe9a8', 1.4, 1.5) + p(`M${x + 1},49 v-6 q4,-1 5,6Z`, C.par) + l(`M${x + 6},37.6 v12`, C.woodD, 0.8)).join('') + at(160, 18, 0.95, 0, s.use(pigeon(s, '#fffaf0')), l('M4,-12.4 h7', INK, 2.4)) + r(188, 6, 8, 12, '#5a6480', 1.4) + p('M186,6 h12 v-3 h-12Z', C.gold, 1.2) + l('M192,0 q-3,-4 1,-7', '#fff', 1.6) + range(9, (i) => p(`M${150 + i * 5.8},54 l2.9,-3 l2.9,3 l-2.9,3Z`, i % 2 ? C.gold : C.cream, 0.5)) + face3();
  function face3() { return at(175, 45, 0.72, 0, face({ skin: SKIN.wheat, hairC: '#20120f', mood: 'open' })); }
  const mast = l('M174,20 V-6', INK, 4) + l('M174,20 V-6', C.woodL, 2) + l('M174,-4 L112,44 M174,-4 L240,40', INK, 0.8) + range(9, (i) => p(`M${167 - i * 6.6},${1.6 + i * 5.2} l-2,7.6 l-4.4,-4.4Z`, boxes[i % 6], 0.8)) + range(9, (i) => p(`M${181 + i * 7},${0.6 + i * 4.8} l1.4,7.8 l5,-4Z`, boxes[(i + 2) % 6], 0.8)) + p('M174,-6 h-1 l-14,5 l14,5Z', C.par, 1);
  const HULL = 'M108,56 C134,70 160,62 171,34 H181 C192,62 218,70 244,56 C242,92 214,120 184,126 H168 C138,120 110,92 108,56Z';
  const petals = flower(s, C.rani, C.cream, C.gold), petals2 = flower(s, C.mar, C.ver, C.cream);
  const bandD = (k) => `M100,${56 + k} C134,${72 + k} 160,${64 + k} 171,${36 + k * 1.1} H181 C192,${64 + k} 218,${72 + k} 252,${56 + k}`;
  const eyeOf = (x, k, dx) => at(x, 95, [k, 1], 0, p('M-15,2 Q-2,-13 14,-1 Q2,11 -15,2Z', '#fffaf0', 2) + c(dx * k, -0.4, 5, '#2a1712') + c(dx * k, -0.4, 5, 'none', 1.2, C.cob) + c(dx * k + 1.4, -2, 1.5, '#fff') + l('M-17,1 Q-2,-17 16,-2', INK, 3) + l('M-15,-8 Q-2,-20 14,-9', C.gold, 2.4));
  const hull = (dx) => s.form(HULL, C.cob, [
    p('M176,30 H250 V130 H176 Q206,90 176,30Z', C.cobD, 0, INK, 'opacity=".55"'),
    l(bandD(4), C.gold, 7), l(bandD(4), C.ver, 2.6, 'stroke-dasharray=".1 5"'), l(bandD(10.4), INK, 1.2), l(bandD(12.6), C.par, 3.4), l(bandD(12.6), C.cream, 1.4, 'stroke-dasharray="3 3"'),
    p('M120,96 C140,112 160,114 176,113 C192,114 212,112 232,96 V130 H120Z', C.ver, 1.2), l('M124,102 C146,117 160,118 176,117 C192,118 206,117 228,102', C.gold, 1.6), l('M130,109 C150,120 164,122 176,121 C188,122 202,120 222,109', '#ff9a78', 1.2),
    l('M112,76 C130,92 150,98 172,100 M240,76 C222,92 202,98 180,100', '#6f9bff', 1),
    s.put(petals, 126, 77, 0.5), s.put(petals, 226, 77, 0.5), s.put(petals2, 160, 71, 0.44), s.put(petals2, 192, 71, 0.44),
    l('M112,66 C116,86 128,102 140,110', '#a8c8ff', 2),
  ], 3.6) + eyeOf(149, 1, dx) + eyeOf(204, -1, dx) + s.form('M170,30 H182 L185,126 H167Z', C.gold, [p('M177,28 H188 V128 H177Z', C.marD, 0, INK, 'opacity=".6"'), range(6, (i) => p(`M176,${46 + i * 13} l3.6,5 l-3.6,5 l-3.6,-5Z`, i % 2 ? C.cob : C.ver, 0.7))], 2.4) + p('M168,30 q8,-9 16,0 l-1,5 h-14Z', C.ver, 1.8) + dots([[176, 28]], 2.4, C.gold);
  const garland = l('M160,52 Q176,82 192,52', INK, 6.4) + l('M160,52 Q176,82 192,52', C.mar, 4.4) + l('M160,52 Q176,82 192,52', C.ver, 4.4, 'stroke-dasharray="3 4.6" stroke-linecap="butt"') + p('M174,66 h4 l1.6,8 h-7.2Z', C.rani, 1);
  const wake = p('M112,121 q8,-6 16,-1 q8,-7 16,-1 q8,-6 16,0 q8,-6 16,0 q8,-6 16,0 q8,-6 16,1 q8,-6 16,0 q8,-6 20,0 V134 H112Z', '#d8fbff', 1) + p('M112,126 q8,-6 16,-1 q8,-7 16,-1 q8,-6 16,0 q8,-6 16,0 q8,-6 16,0 q8,-6 16,1 q8,-6 16,0 q8,-6 20,0 V138 H112Z', '#5fd0dc');
  const smallBoat = at(20, 90, 0.8, 0, p('M-20,-6 Q0,2 24,-10 Q20,8 6,8 H-10 Q-18,6 -20,-6Z', C.rani, 1.6) + l('M-18,-1 Q0,6 21,-4', C.gold, 1.6) + person({ x: 0, y: 0, s: 0.62, top: C.gold, front: [9, -26, 14, -36], head: { hair: 'topi', hat: C.par }, hold: l('M-8,12 L6,-14', C.woodL, 1.6) }) + p('M-19,-3 Q0,4 22,-7 L19,3 Q0,8 -17,3Z', C.rani, 0) + l('M-26,8 q6,-3 12,0 t12,0 t12,0 t12,0', '#d8fbff', 1.6));

  // ---- the jetty
  const plank = s.pat(26, 60, r(0, 0, 26, 60, '#d98f4c') + r(0, 0, 25, 60, '#e0a05a') + l('M4,4 v40 M12,14 v44 M19,2 v30', '#b86c30', 0.8) + dots([[12, 3], [12, 57]], 1.6, '#6b3a1c') + l('M25.4,0 v60', '#7a4420', 1.4));
  const jetty = r(-2, 126, 244, 58, plank, 2.6) + r(-2, 126, 244, 3.4, '#ffd59a', 0, 0, INK, 'opacity=".8"') + r(8, 150, 8, 34, C.woodD, 2) + l(range(4, (i) => `M172,${140 + i * 3} q12,5 24,0`), INK, 4.4) + l(range(4, (i) => `M172,${140 + i * 3} q12,5 24,0`), '#ffe0a0', 2.6, 'stroke-dasharray="3 1"');
  // net and a box of prawns in front of the boat
  const net = s.pat(5, 5, l('M0,0 L5,5 M5,0 L0,5', '#0f7a68', 0.9));
  const heap = s.form('M196,130 C194,118 204,108 214,112 C222,104 236,108 242,114 V132Z', '#35b89a', [r(190, 100, 60, 40, net), p('M218,106 C222,118 220,128 214,134 H246 V106Z', '#0c5a50', 0, INK, 'opacity=".4"')], 2) + dots([[200, 122], [208, 113], [218, 112], [228, 110], [236, 116], [214, 124], [226, 124]], 5, C.ver, 0.9) + dots([[199, 121], [207, 112], [217, 111], [227, 109], [235, 115], [213, 123], [225, 123]], 1.4, '#ffd0c0');
  const ice = p('M140,131 L143,113 H175 L178,131Z', '#d99a3c', 2) + p('M143,113 q4,-6 8,-2 q4,-6 9,-1 q5,-5 8,0 q5,-3 7,3Z', '#e6fbff', 1.2) + [[148, '#ff8f7a'], [157, '#7fd0e8'], [167, '#ffd34d']].map(([x, col], i) => at(x, 111, 0.36, -70 + i * 22, p('M-17,0 C-10,-10 6,-11 16,-1 C10,9 -8,9 -17,0Z M-15,0 L-24,-8 V8Z', col, 3), c(9, -2, 2, INK))).join('') + l('M142.6,119 h33 M141.6,125 h35', '#8a5316', 1.2);
  const cat = at(222, 105.6, 0.7, 0, catAsleep(s, '#3a3a4c', '#20202e'));

  // ---- the catch
  const fish = (x, y, k, rot, col = '#7fd0e8') => at(x, y, k, rot, p('M-15,-1 L-24,-8 L-22,0 L-24,8Z', dark(col, 0.2), 1.6) + s.form('M-17,0 C-10,-10 6,-11 16,-1 C10,9 -8,9 -17,0Z', col, [p('M-18,1 Q0,6 17,-1 V10 H-18Z', '#eafcff'), l('M-10,-4 q2,3 0,6 M-5,-6 q2,3.4 0,7 M0,-6 q2,3.4 0,7', dark(col, 0.35), 0.9), p('M-14,-9 Q0,-7 14,-6 V-12 H-14Z', dark(col, 0.35), 0, INK, 'opacity=".5"')], 2) + p('M-4,-8 Q2,-15 7,-8Z', '#ff8a4a', 1.2) + l('M6,-6 q3,5 0,10', INK, 0.9) + c(10, -2.4, 2.2, '#fffaf0', 0.8) + c(10.5, -2.4, 1.1, INK) + l('M15,1.4 q-2,1.6 -4,1', INK, 1));

  // ---- fisherman
  const tee = s.pat(8, 6.4, r(0, 0, 8, 6.4, '#fffaf0') + r(0, 0, 8, 3, '#1b8aa8'));
  const bib = '#ff8a2a', bibD = '#b8501a';
  const check = s.pat(6, 6, r(0, 0, 6, 6, '#7a2f9a') + l('M1.5,0 V6 M0,1.5 H6', '#ffd34d', 0.9) + l('M4.5,0 V6 M0,4.5 H6', '#c98af0', 0.7));
  const legs = p('M92,132 h13 v40 h-12Z M112,132 h13 l-1,40 h-12Z', SKIN.brown[0], 2) + p('M91,160 h15 v18 h-20 q0,-6 5,-7Z M111,160 h15 v11 q8,1 8,7 h-23Z', C.gold, 2) + s.form('M88,118 H129 L133,154 Q110,161 85,154Z', check, [p('M116,116 H136 V160 H120Z', '#3a1250', 0, INK, 'opacity=".45"'), l('M106,120 q-2,18 -6,36', '#3a1250', 1)], 2.6);
  const body = legs + torso(s, { x: 109, y: 72, w: 44, h: 52, flare: 1, fill: tee, shade: '#7a86b8', light: -1, inner: '' }) + s.form('M94,86 H124 L128,126 H89Z', bib, [p('M114,84 H130 V130 H116Z', bibD, 0, INK, 'opacity=".6"'), p('M99,100 h18 v11 q-9,4 -18,0Z', '#ffa85a', 1), l('M100,103 h16', '#fff3da', 0.9, 'stroke-dasharray="1.4 1.2"')], 2.2) + l('M96,87 L98,74 M122,87 L120,74', INK, 5) + l('M96,87 L98,74 M122,87 L120,74', bib, 2.8) + dots([[96, 88], [122, 88]], 3, C.gold, 0.8);
  const cap = (h) => HAIR.side(h) + p('M-10.6,-5 C-12.6,-15 -7,-20.6 1,-20.6 C9.6,-20.6 13,-14 11.2,-6 Q1,-11 -10.6,-5Z', C.ver, 1.7) + p('M6,-19.4 C12,-16 12.6,-11 11.2,-6 L6,-8Z', C.verD, 0, INK, 'opacity=".7"') + p('M8,-8.6 C14,-8.4 19,-6.6 20,-3.6 C15,-5 11,-5.6 6,-6.4Z', C.gold, 1.4) + l('M-10,-7 Q1,-13 11,-8', C.gold, 1.6) + l('M1,-18.6 v5 M-1.6,-15.6 q2.6,3 5.2,0 M-.4,-17.6 h2.8', '#fff', 1);
  const messy = (h) => p('M-9.6,2 C-13.4,-6 -12,-12 -9,-14 L-10,-18 L-5,-16.6 L-3,-21 L1,-17.4 L5,-20.6 L7,-16 L12,-16 C12.6,-12 11.4,-8 10.4,-4.6 C9.8,-7.6 8.6,-9 7,-10 C3,-8.6 -2,-8.6 -5,-10.4 C-6.4,-8 -7,-4.4 -7,-.8 C-7.4,.8 -8.6,1.6 -9.6,2Z', h, 1.4);
  const man = (o) => neck(109, 63, 12, 13, SKIN.brown) + head(s, { x: 109, y: 49, s: 1.2, dir: 1, light: -1, skin: SKIN.brown, eyes: 'happy', mouth: 'grin', mo: 'thick', hairC: '#20120f', hair: cap, stubble: true, w: 2.1, ...o });
  const armFish = limb([[91, 82], [80, 96], [80, 84]], 9.4, tee, { shade: '#1b6a88', hi: '#fff', side: 1 }) + limb([[81, 90], [79, 82]], 7, SKIN.brown[0], { shade: SKIN.brown[1], hi: SKIN.brown[2] });
  const fist = at(79.4, 81, 1.02, -96, hand('grip', SKIN.brown, 1.3));
  const armPhone = limb([[127, 83], [139, 91], [138, 75]], 9.4, tee, { shade: '#1b6a88', hi: '#fff' }) + limb([[139, 80], [136.6, 71]], 7, SKIN.brown[0], { shade: SKIN.brown[1], hi: SKIN.brown[2] });
  const palmH = at(136.6, 70, 1.02, -106, hand('open', SKIN.brown, 1.3));
  const phone = at(132, 65, 1, -14, r(-9, -3, 18, 6.4, '#2a2a3c', 1.6, 1.4), r(-7, -2, 13, 2.4, '#8fe0ff', 0, 0.6), c(7.4, 0.4, 0.8, C.gold));
  const chat = l('M128,55 q3,-2 4,-5 M133,57 q4,-2 6,-6', '#fff', 1.6);

  // ---- the pelican on its post
  const white = '#fffaf0', grey = '#b9c4dc';
  const post = p('M30,120 h32 v62 h-32Z', C.woodL, 2.4) + p('M48,120 h14 v62 h-14Z', C.woodD, 0, INK, 'opacity=".45"') + e(46, 120, 17, 4.6, '#e8b27a', 2.2) + e(46, 120, 9, 2.2, 'none', 0.9, C.woodD) + l('M30,136 q16,6 32,0 M30,141 q16,6 32,0', INK, 5) + l('M30,136 q16,6 32,0 M30,141 q16,6 32,0', '#ffe0a0', 3, 'stroke-dasharray="3 1"');
  const birdBody = l('M40,110 v7 M50,111 v6 M36,118.6 q4,-3 8,0 M46,118.6 q4,-3 8,0', INK, 3.6) + l('M40,110 v7 M50,111 v6 M36,118.6 q4,-3 8,0 M46,118.6 q4,-3 8,0', '#ff8a2a', 2) + p('M30,96 L14,102 L18,105 L15,109 L34,108Z', grey, 1.8) +
    s.form('M27,102 C20,88 26,72 42,70 C58,69 68,80 66,94 C65,106 54,113 44,113 C36,113 30,110 27,102Z', white, [p('M24,98 Q44,112 68,90 V116 H24Z', grey, 0, INK, 'opacity=".8"'), l('M58,86 q3,5 0,10 M53,90 q3,5 0,10', grey, 1.4)], 3) + p('M30,80 C42,72 58,80 56,92 C54,102 38,106 20,103 L26,99 L19,97 L27,94 L22,90 L30,88Z', '#e8edf8', 1.8) + l('M34,84 q8,-3 14,2 M32,90 q9,-3 16,2 M32,96 q8,-1 14,0', grey, 1.4) + p('M20,103 L26,99 L19,97 L27,94 L36,98 Q30,103 20,103Z', '#4a5070', 1);
  const POUCH = ['M3,4 C8,15 24,19 37,9Z', 'M2,4 C-2,24 26,32 37,9Z', 'M1,4 C-10,36 30,46 37,9Z', 'M0,4 C-18,38 -6,62 18,62 C44,62 48,32 37,9Z'];
  const beakTop = p('M4,-4 C14,-3 28,2 38,7 L38.6,11 L35,9.6 C24,8 12,6 3,5Z', '#ff9f2a', 2) + l('M8,-1 C18,0 27,3.6 34,7', '#ffe08a', 1.4);
  const skull = (lid) => p('M-7,-4 L-14,-8 L-10,-3 L-15,-2 L-8,1Z', white, 1.6) + c(0, 0, 7.6, white, 2.2) + p('M-7,3 Q0,9 6,4 Q2,8 -3,7.4Z', grey) + c(2, -1.6, 3.4, '#ffd34d', 1) + c(2.8, -1.6, 1.6, INK) + (lid ? p('M-1.6,-2 a3.6,3.6 0 0 1 7.2,0Z', '#ffb9a0', 0.9) : '');
  const headP = (x, y, rot, n, extra = '', under = '') => at(x, y, 1, rot, under, s.form(POUCH[n], '#ffb84a', [p('M10,2 C30,20 30,50 14,66 H50 V0Z', '#d8662a', 0, INK, 'opacity=".5"'), l('M8,10 q4,5 10,6', '#ffe9b0', 1.6), extra], 2.2), beakTop, skull(true));
  const neckP = (pts) => limb(pts, 9, white, { shade: grey, hi: '#fff', ink: 1.8 });
  const tailOut = p('M34,8 L46,2 L44,10 L47,17 L33,12Z', '#4fb0d0', 1.6);
  const bump = (d) => l(d, '#a8481c', 1.4);
  const rest = [[56, 84], [66, 70], [47, 64], [51, 50]];

  const back = [sky, sea, smallBoat, mast, cab], front = [garland, wake, jetty, heap, cat, ice];
  if (!joke) return s.out([back, hull(3), front, post, birdBody, neckP(rest), headP(51, 47, 8, 0), body, man({}), armFish, fish(80, 104, 0.92, -96), fist, armPhone, phone, palmH, chat]);

  // ---- the joke: fish, cap and phone all go down one throat, and then the phone rings
  const crabHat = at(107, 28.6, 0.62, -6, crab({ up: 1.4 }));
  const ring = zap(68, 78, 33, 44, 6, C.gold, 3, 1.7, 3.5);
  const inside = [p('M4,44 h11 v18 h-11Z', '#8fe0ff', 1.8, INK, 'transform="rotate(-16 10 50)"'), c(11, 50, 17, s.glow('#8fe0ff')), p('M8,22 q8,-9 19,-2 l7,-3 l-1,10 l-7,-2 q-10,6 -18,-3Z M18,34 q2,-9 10,-7 q7,2 5,10 l5,4 q-10,1 -20,-7Z', '#b0501c', 1, '#8a3a14', 'opacity=".75"')];
  const talk = [0.25, 0.75, 1.25].map((t) => between(t, t + 0.25, man({ mouth: 'shout' })));
  return s.out([back, off(1.9, hull(3)), on(1.9, hull(-6)), front, post, birdBody,
    off(0.55, neckP(rest), headP(51, 47, 8, 0)), between(0.8, 1.1, neckP(rest), headP(51, 47, 2, 1, bump('M10,16 q8,6 16,2'), tailOut)), between(1.35, 1.6, neckP(rest), headP(51, 47, 0, 2, bump('M6,20 q8,8 20,4 M10,12 q6,3 12,2'), tailOut)),
    on(1.85, neckP(rest), g('class="buzz"', headP(51, 47, -4, 3, inside, tailOut)), g('class="ringing"', ring)),
    body, off(1.2, man({}), talk), between(1.2, 1.95, man({ hair: messy, eyes: 'open' }), crabHat), on(1.95, man({ dir: -1, light: 1, hair: messy, eyes: 'wide', gaze: [0.8, 1], brow: 2.4, mouth: 'o' }), crabHat, sweat(130, 38, 1.3)),
    armFish, off(0.7, fish(80, 104, 0.92, -96)), fist, armPhone, off(1.75, phone, chat), palmH,
    between(0.55, 0.8, neckP([[56, 84], [68, 74], [52, 74], [52, 82]]), headP(50, 84, 14, 0, '', '')), between(1.1, 1.35, neckP([[56, 84], [72, 70], [58, 52], [76, 40]]), headP(78, 34, -10, 1, '', tailOut)), between(1.6, 1.85, neckP([[56, 84], [70, 96], [88, 98], [102, 88]]), headP(105, 82, -22, 2, '', tailOut))],
    `${MOVES}.buzz{transform-origin:52px 50px;animation:buzz .09s 2.05s 7 linear both}@keyframes buzz{25%{transform:translate(1.4px,0) rotate(1.4deg)}75%{transform:translate(-1.4px,0) rotate(-1.4deg)}}
    .ringing{transform-origin:68px 74px;animation:ringing .3s 2.05s 2 ease-out both}@keyframes ringing{from{transform:scale(.7);opacity:0}}`);
}
paint('karachi-keamari', keamari);

// ---------- Lea Market: a dressed-up minibus at the golden hour, and the conductor says there is room ----------
function leaMarket(s, joke) {
  const rand = rng(77);
  let sky = r(0, 0, 240, 126, s.lin([[0, '#ffb13c'], [0.5, '#ffd873'], [1, '#fff2c0']])) + c(196, 44, 60, s.glow('#ffef9a')) + c(196, 44, 17, '#fff6c8', 1, '#ffb347');
  sky += puff(s, 118, 17, 0.8, '#fff0c0', '#ffc46a', '#e8963c') + puff(s, 206, 24, 0.7, '#fff0c0', '#ffc46a', '#e8963c') + kite(20, 16, 0.7, C.ver, C.cream, 18) + bird(222, 40, 0.7, '#a8602c') + bird(230, 45, 0.5, '#a8602c');
  // ---- old market houses in the dust
  sky += flats(-3, 34, 30, 92, '#f0a45c', { rand, balcony: true, ink: '#a8602c', stepY: 13 }) + flats(24, 50, 26, 76, '#f7bb72', { rand, ink: '#a8602c' }) + flats(212, 56, 32, 70, '#f0a45c', { rand, balcony: true, ink: '#a8602c' }) + r(4, 26, 10, 8, '#3f8fa8', 0.8, 1, '#a8602c') + l('M4,30 h10', '#8fd0e0', 0.7) + l('M30,50 v-9 M26,43 h8 M27.6,46 h5', '#a8602c', 0.9) +
    p('M56,60 L66,46 L76,60 V126 H56Z M76,70 H214 V126 H76Z', '#f3b065', 1, '#a8602c') + c(66, 60, 5, '#fff3d0', 1, '#a8602c') + l('M66,60 v-3 M66,60 l2,1.4', '#a8602c', 1);
  const wires = l('M-2,48 Q30,62 60,20 T140,-4 M-2,54 Q40,64 66,18', '#8a5030', 0.7);

  // ---- street with a date seller
  const road = r(-2, 116, 244, 68, s.lin([[0, '#e8a45a'], [0.4, '#cf7f45'], [1, '#a5583a']])) + r(-2, 114, 244, 3, '#ffe0a0', 1) + l(range(30, () => `M${rand() * 236},${121 + rand() * 56} h${3 + rand() * 9}`), '#ffd08a', 1.1) + l(range(18, () => `M${rand() * 236},${121 + rand() * 56} h${2 + rand() * 6}`), '#8a4430', 1) + e(122, 131, 104, 7, '#5a2436', 0, INK, 0, 'opacity=".45"');
  const dates = p('M-2,88 h26 v8 h-26Z', C.par, 1.4) + l('M-2,92 h26', C.cream, 1.6, 'stroke-dasharray="3 3"') + person({ x: 10, y: 122, s: 0.86, skin: SKIN.brown, top: '#fff3da', vest: C.cobD, front: [8, -22, 12, -25], head: { hair: 'pagri', hat: C.ver, mo: true, mood: 'open' }, hold: dots([[1, -1], [2.6, 0.6], [0.6, 1.4]], 2.4, '#6b2a14', 0.5) }) + p('M-4,111 h32 l-3,16 h-26Z', C.woodL, 1.8) + p('M-3,111 q4,-10 9,-4 q4,-6 9,0 q6,-5 11,4Z', '#7a3018', 1.4) + dots(list(12, (i) => [i * 2.4 - 1, 109 - (i % 3) * 1.8]), 1.8, '#c4622c');

  // ---- roof passengers, hidden to the waist behind the rack
  const foam = p('M-3.6,1.6 Q.6,1 4.2,1.4 Q4.4,6 .6,6.4 Q-3.4,6 -3.6,1.6Z', '#fff', 0.8);
  const bundle = (x, y, w, col, tie) => p(`M${x - w},${y} C${x - w * 1.2},${y - w * 1.1} ${x - w * 0.4},${y - w * 1.2} ${x},${y - w * 1.25} C${x + w * 0.5},${y - w * 1.2} ${x + w * 1.2},${y - w} ${x + w},${y}Z`, col, 1.6) + p(`M${x - 2},${y - w * 1.2} l-4,-5 l5,1.4 l1.6,-3 l1.6,3 l4,-1.6 l-3.4,5.2Z`, tie, 1) + l(`M${x - 1},${y - w} q-4,${w * 0.4} -5,${w * 0.9} M${x + 1},${y - w} q4,${w * 0.4} 4,${w * 0.9}`, dark(col, 0.35), 0.9);
  const roofFolk = bundle(68, 46, 9, C.par, C.gold) + r(80, 33, 16, 12, C.cob, 1.6, 1) + l('M84,33 v12 M92,33 v12', C.gold, 1.4) + r(82, 25, 13, 8, C.ver, 1.4, 1) + l('M88,25 q0,-3 -3,-3 h-2', INK, 1.4) +
    at(106, 45, 0.9, 0, goat(s)) +
    person({ x: 134, y: 56, s: 0.92, skin: SKIN.tan, top: C.rani, front: [8, -24, 13, -31], head: { mood: 'open', mo: true, hairC: '#20120f' }, hold: l('M0,0 l5,-3', '#cfd6e2', 1.4) }) + person({ x: 152, y: 58, s: 0.92, dir: -1, skin: SKIN.wheat, top: '#fff3da', shawl: '#8fd0f5', front: [7, -20, 4, -16], back: null, head: { hairC: '#20120f', mood: 'flat' } }) + at(152, 25.8, [-0.92, 0.92], 0, foam) +
    person({ x: 172, y: 57, s: 0.9, skin: SKIN.brown, top: C.teal, kid: true, front: [8, -26, 10, -33], head: { hair: 'cap', hat: C.gold, mood: 'open' } }) + at(190, 45, 1, 0, p('M-9,0 V-9 Q0,-16 9,-9 V0Z', '#fff3da', 1.3), l('M-6,0 V-11 M-2,0 V-13 M2,0 V-13 M6,0 V-11 M-9,-5 h18', C.woodL, 1.1), p('M-4,-1 q-2,-6 2,-7 q1,-3 3,-1 q3,1 2,4 q0,4 -3,4Z', '#e4683c', 0.8), p('M-.4,-9 q1,-2.4 2.4,0Z', C.ver, 0.6)) + bundle(205, 46, 7, C.mar, C.ver);
  const rack = l('M58,47 V38 M78,47 V38 M98,47 V38 M118,47 V38 M138,47 V38 M158,47 V38 M178,47 V38 M198,47 V38 M214,47 V38 M56,38.6 H215', INK, 3.6) + l('M58,47 V38 M78,47 V38 M98,47 V38 M118,47 V38 M138,47 V38 M158,47 V38 M178,47 V38 M198,47 V38 M214,47 V38 M56,38.6 H215', C.gold, 1.8);

  // ---- the bus
  const BODY = 'M218,120 V54 Q218,46 209,46 H62 Q52,46 48,57 L40,82 Q31,84 30,94 V120Z';
  const fl = flower(s, C.rani, C.cream, C.gold), fl2 = flower(s, C.mar, C.ver, C.cream);
  const glassIn = '#3a1c4a';
  const window1 = (x, w, inner) => r(x, 57, w, 23, glassIn, 0) + inner + r(x, 57, w, 23, 'none', 2.2, 2) + l(`M${x + 2},${77} V60 M${x + w - 5},59 l3,0`, '#fff', 0.9, 'opacity=".6"') + p(`M${x + 0.6},57.6 h${w - 1.2} v3 ${range(4, () => `q${-(w - 1.2) / 8},2.4 ${-(w - 1.2) / 4},0 `)}Z`, C.par, 0.6);
  const rider = (x, y, o, k = 1.7) => at(x, y, [k * (o.dir ?? 1), k], 0, face(o));
  const plume = s.sym('eyefeather', () => l('M0,0 V-15', '#1f7a44', 1.4) + e(0, -17, 3.4, 4.6, C.par, 0.8) + e(0, -17, 2, 3, C.gold) + e(0, -16.4, 1.1, 1.7, C.cob));
  const peacock = at(113, 108, 0.92, 0, range(7, (i) => s.put(plume, 0, -4, 1, -72 + i * 24)), p('M-5,4 C-8,-4 -4,-8 -1.6,-10 C-2,-14 -1,-17 1.4,-17 C4,-17 4.4,-14 3,-12 C4,-8 8,-4 5,4Z', C.cob, 1.3), p('M3.6,-15.4 l4,1.2 l-4,1Z', C.gold, 0.6), c(1.8, -14.8, 0.7, '#fff'), l('M0,-17 l-2,-4 M1.4,-17 v-4.4 M2.8,-16.8 l2,-3.6', C.teal, 0.9), l('M-3,-3 q3,3 6,0 M-3,0 q3,3 6,0', '#8fc4ff', 0.8));
  const body = s.form(BODY, C.ver, [
    r(28, 81, 194, 5, C.gold), l('M30,83.5 H218', C.cob, 2.2, 'stroke-dasharray="2.4 2.4"'), r(28, 46, 194, 5.6, C.cob), l('M56,48.9 H218', C.gold, 2.4, 'stroke-dasharray=".1 4.6"'), l('M30,81 H218 M30,86.2 H218 M46,52 H218', INK, 1.1),
    p('M88,86 H140 V114 H88Z', '#fff0c4', 1.2), r(142, 86, 0.1, 30, 'none', 0), p('M176,86 H222 V122 H176Z', C.par, 1.2), p('M28,86 H50 V122 H28Z', C.cob, 1.2),
    r(28, 112, 194, 10, C.gold, 1), range(17, (i) => p(`M${30 + i * 12},117 l3.4,-3.6 l3.4,3.6 l-3.4,3.6Z`, i % 2 ? C.ver : C.cob, 0.6)),
    p('M196,44 H222 V124 H204Z', '#3a0c30', 0, INK, 'opacity=".32"'), l('M52,56 L44,82', '#ff9a78', 2),
  ], 3.6);
  const view = s.form('M53,89 H85 V110 H53Z', '#7fd4f0', [c(77, 94, 3.4, '#ffe27a', 0.6), p('M50,103 L60,91 L66,99 L72,93 L84,106 V110 H50Z', '#7a5ad0', 0.8), p('M60,91 l-3.4,4 l3,-.6 l2,1.4 l1.4,-1.6Z M72,93 l-2.6,3 l2.6,-.4 l2.4,1Z', '#fff'), p('M50,104 q10,-3 18,0 t20,0 V112 H50Z', '#2fae55', 0.6), p('M66,112 q-3,-4 3,-6 q4,-1 2,-3 q9,3 5,9Z', '#2a7de0'), p('M56,107 v-4 l3.4,-3 l3.4,3 v4Z', C.cream, 0.7), p('M55,103.4 l4.4,-4 l4.4,4Z', C.ver, 0.7)], 1.6) + r(53, 89, 32, 21, 'none', 0.9, 0, C.gold);
  const art = view + peacock + s.put(fl, 95, 94, 0.42) + s.put(fl2, 131.6, 94, 0.42) + s.put(fl, 206, 99, 0.62) + p('M184,92 q7,-5 12,0 q-5,6 -12,0Z', '#fff', 1) + c(190, 92, 2, INK) + at(39.6, 100, 1, 0, c(0, 0, 6.4, '#fff3b0', 2), c(0, 0, 3.4, '#fff'), l('M-4,-3 q1.4,-2 3.4,-2.4', '#fff', 1), l(range(8, (i) => `M${Math.cos(i * 0.785) * 8.4},${Math.sin(i * 0.785) * 8.4} l${Math.cos(i * 0.785) * 2},${Math.sin(i * 0.785) * 2}`), C.gold, 1.2));
  const driver = p('M54,57 H72 V81 H45Z', glassIn) + rider(61, 70, { dir: -1, skin: SKIN.tan, mo: true, hair: 'topi', hat: C.ver, mood: 'flat' }, 1.9) + c(50, 78, 5, 'none', 2.4) + c(50, 78, 5, 'none', 1.1, C.gold) + p('M53,56 H73 V81 H44 L50,62 Q51,56 53,56Z', 'none', 2.4) + dots([[56, 59.4], [59.6, 60.4], [63, 60.6], [66.6, 60.2], [70, 59.4]], 2.6, C.mar, 0.5);
  const people = window1(78, 19, rider(86, 71, { dir: -1, skin: SKIN.wheat, fem: true, hair: 'dupatta', hat: C.gold, mood: 'smile' })) + window1(99, 19, rider(105, 71, { skin: SKIN.brown, mood: 'open', hairC: '#20120f' }, 1.6) + rider(114, 73, { dir: -1, skin: SKIN.fair, hairC: '#8a8494', mo: true, mood: 'flat' }, 1.5)) + window1(120, 19, rider(129, 71, { dir: -1, skin: SKIN.tan, hair: 'pagri', hat: C.teal, mo: true, mood: 'flat' })) + window1(178, 17, rider(186, 71, { dir: -1, skin: SKIN.wheat, fem: true, hair: 'braid', mood: 'open' }, 1.6)) + window1(197, 17, rider(205, 71, { skin: SKIN.brown, hair: 'cap', hat: C.par, mood: 'smile' }, 1.6));
  const door = p('M144,54 H172 V118 H144Z', '#2a1038', 2.4) + r(146, 104, 24, 4, C.gold, 1) + l('M148,60 V100', C.gold, 1.6) + rider(154, 76, { dir: 1, skin: SKIN.tan, hairC: '#20120f', mood: 'flat' }, 1.6) + p('M148,86 h14 l1,18 h-16Z', C.teal, 1.2);
  // crown over the driver, full of little mirrors
  const crown = s.form('M40,50 C34,40 36,28 46,22 C50,14 62,12 66,20 C76,18 82,26 80,36 C86,40 84,48 78,50Z', C.gold, [p('M40,50 C38,42 42,32 50,28 C54,20 62,20 65,27 C73,26 77,33 74,41 C77,44 76,48 72,50Z', C.cob, 1), s.put(fl, 58, 38, 0.74), p('M70,12 H90 V54 H74Z', '#7a3a10', 0, INK, 'opacity=".3"')], 2.8) + dots([[42, 44], [41, 36], [45, 28], [52, 21], [59, 18], [67, 23], [74, 24.6], [78.6, 32], [80, 42]], 3, '#e8fbff', 0.8) + range(3, (i) => at([47, 58, 70][i], [20, 14, 17][i], 1, [-24, 0, 20][i], p('M-2.4,2 q-2,-6 2.4,-11 q4.4,5 2.4,11Z', [C.ver, C.rani, C.par][i], 1.2)));
  const bumper = p('M26,113 h26 v8 h-24 q-4,-2 -2,-8Z', '#dfe6f2', 2) + l('M29,116 h20', '#fff', 1.2) + p('M32,57 L41,58 L39,66 L31,64Z', '#dfe6f2', 1.4) + l('M40,62 l8,2', INK, 1.6);
  const chains = l(range(16, (i) => `M${54 + i * 10.4},121 v6`), INK, 2.4) + l(range(16, (i) => `M${54 + i * 10.4},121 v5.4`), '#dfe6f2', 1.1) + dots(list(16, (i) => [54 + i * 10.4, 128]), 3, C.gold, 0.8);
  const wheel = (x, flat) => at(x, flat ? 124 : 121, flat ? [1.14, 0.72] : 1, 0, c(0, 0, 14.6, '#2a2030', 2.4), c(0, 0, 9.6, C.gold, 1.4), range(8, (i) => `<path transform="rotate(${i * 45})" d="M0,-2 L2.6,-8 L-2.6,-8Z" fill="${i % 2 ? C.ver : C.cob}" stroke-width=".5"/>`), c(0, 0, 2.8, '#dfe6f2', 0.9), l('M-11.6,-4 A12.4,12.4 0 0 1 -3,-12', '#8a84a0', 1.4));

  // ---- the conductor, hanging out of the door
  const kam = '#9fe0c0', kamD = '#3f9a7a';
  const conductor = (o) => limb([[166, 96], [168, 108], [166, 120]], 6, '#e8f6ea', { shade: kamD }) + limb([[174, 96], [180, 106], [177, 119]], 6, '#fffaf0', { shade: '#b9c4b0' }) + p('M161,118 h9 q3,2 3,4.6 h-12Z M173,117 h9 q3.4,2 3,5 h-12Z', C.woodD, 1.4) + limb([[168, 74], [160, 68], [151, 64]], 6.6, kam, { shade: kamD }) + at(151, 64, 0.72, 188, hand('grip', SKIN.brown, 1.6)) +
    s.form('M165,70 C170,66 180,67 184,71 L187,99 Q174,104 161,98Z', kam, [p('M178,64 H190 V104 H176Z', kamD, 0, INK, 'opacity=".6"'), l('M174,72 v26', kamD, 0.9), p('M163,90 h12 v8 h-12Z', C.woodL, 1), l('M164,92 h10', C.gold, 0.7)], 2.2) + p('M170,62 h8 l1,7 q-5,4 -10,0Z', SKIN.brown[1], 1.1) + p('M166,70 Q174,77 183,70 L184,75 Q174,83 165,75Z', C.ver, 1.2) +
    head(s, { x: 175, y: 54, s: 0.82, dir: 1, light: 1, skin: SKIN.brown, eyes: 'happy', mouth: 'shout', mo: null, hairC: '#20120f', hair: 'fringe', stubble: true, w: 2, tilt: 8, ...o });
  const waving = limb([[183, 74], [194, 78], [199, 66]], 6.6, kam, { shade: kamD }) + at(199, 65, 0.86, -76, hand('open', SKIN.brown, 1.5)) + range(3, (i) => at(199, 63, 1, -120 + i * 22, r(3, -2, 11, 4.4, ['#7fd08a', '#ffb0a0', '#8fc4ff'][i], 0.9)));

  const front = [wires, road, dates];
  if (!joke) return s.out([sky, front, roofFolk, rack, body, driver, people, art, door, crown, bumper, chains, wheel(68), wheel(196), conductor({}), waving]);

  // ---- the joke: four more get in, then ten more, and there is still plenty of room
  const run = (t, o) => g(`class="run" style="animation-delay:${t}s"`, person({ x: 0, y: 130, s: 1.02, dir: -1, walk: 5, ...o }));
  // the bottom of somebody's foot, against the window
  const foot = (x, y, rot, sk) => at(x, y, 1, rot, l('M0,8 V14', INK, 9) + l('M0,8 V14', sk[1], 6), dots([[-4.6, -5.4], [-2, -7], [0.6, -7.4], [3, -6.8], [5, -5.2]], 3, sk[0], 0.9), p('M-3.8,7 C-3.2,3 -6,-1 -5,-4 C-3,-6 3,-6 5,-4 C6,-1 3.2,3 3.8,7 C3.4,10.6 -3.4,10.6 -3.8,7Z', sk[0], 1.4), p('M-2,7 a2,2 0 0 0 4,0 q-2,-2 -4,0Z M-3.4,-2.6 q3.4,-2 6.8,0 q-3.4,2.4 -6.8,0Z', sk[2]));
  const armOut = (x, y, x2, y2, col, sk, extra = '') => limb([[x, y], [(x + x2) / 2 + 3, y + 5], [x2, y2]], 5.4, col, { shade: dark(col, 0.3) }) + at(x2, y2, 0.72, (Math.atan2(y2 - y - 5, x2 - x) * 180) / Math.PI, hand('open', sk, 1.6)) + extra;
  const squash = (x, y, o, rot = 0, k = 1.9) => at(x, y, [k * (o.dir ?? 1), k * 0.9], rot, face(o));
  const wave1 = [squash(84, 66, { skin: SKIN.brown, mood: 'o', hairC: '#20120f' }, 30), squash(135, 66, { skin: SKIN.wheat, mood: 'o', fem: true, hair: 'dupatta', hat: C.ver }, -24), armOut(203, 76, 224, 66, C.gold, SKIN.tan)];
  const wave2 = [foot(104, 70, -14, SKIN.wheat), foot(114, 71, 12, SKIN.wheat), squash(190, 64, { dir: -1, skin: SKIN.tan, mo: true, mood: 'flat', hairC: '#20120f' }, 160), armOut(90, 78, 70, 94, C.rani, SKIN.wheat)];
  const goatHead = at(90, 78, [-0.8, 0.8], 0, g('', goat(s, { col: '#fff3da', patch: '#5a4a5a' }).replace(/^.*?(?=<path d="M8\.6)/, '')));
  const wave3 = [foot(128, 72, 190, SKIN.brown), foot(66, 66, -30, SKIN.tan), squash(207, 65, { skin: SKIN.fair, mood: 'o', mo: true, hair: 'pagri', hat: C.rani }, 20), armOut(186, 80, 178, 104, C.teal, SKIN.brown), squash(156, 66, { skin: SKIN.wheat, mood: 'o', hairC: '#20120f' }, 0), squash(164, 92, { dir: -1, skin: SKIN.brown, mood: 'open', hair: 'cap', hat: C.ver }, 24)];
  const pile1 = [person({ x: 100, y: 38, s: 0.86, top: C.cob, front: [9, -28, 12, -38], head: { mood: 'open', hairC: '#20120f' } }), person({ x: 162, y: 36, s: 0.86, dir: -1, skin: SKIN.brown, top: C.mar, vest: C.verD, front: [9, -27, 12, -35], head: { hair: 'pagri', hat: C.cream, mo: true, mood: 'open' } })];
  const pile2 = [person({ x: 131, y: 33, s: 0.86, skin: SKIN.wheat, top: C.par, back: [-9, -27, -13, -35], front: [9, -27, 13, -35], head: { hair: 'topi', hat: C.ver, mo: true, mood: 'open' } }), at(131, -4, 0.7, 0, s.use(pigeon(s)))];
  const bed = at(190, 30, 1, -12, p('M-18,0 h36 v5 h-36Z', C.woodL, 1.6), l('M-15,5 v9 M15,5 v9', INK, 4), l('M-15,5 v8.6 M15,5 v8.6', C.woodL, 2), l('M-16,1.6 h32', '#fff3da', 1.6, 'stroke-dasharray="2 1.4"'));
  const steam = [[228, 122, 5], [234, 116, 4], [22, 126, 5], [14, 122, 4]].map(([x, y, k]) => c(x, y, k, '#fff0c8', 1.2));
  return s.out([sky, front, g('class="load"', roofFolk, pop(1.7, bed), pop(2.02, pile2), pop(1.95, pile1), rack, body, driver, people, art, door, pop(0.95, wave1), pop(1.4, wave2, goatHead), pop(1.85, wave3), crown, bumper, chains),
    off(1.9, wheel(68), wheel(196)), on(1.9, wheel(68, true), wheel(196, true)), pop(1.95, steam),
    run(0.35, { top: C.mar, vest: C.cobD, head: { mo: true, mood: 'open', hairC: '#20120f' }, hold: r(-3, 0, 9, 8, C.woodL, 1) }), run(0.8, { skin: SKIN.wheat, top: C.rani, fem: true, head: { hair: 'dupatta', hat: C.gold, mood: 'open' }, hold: p('M-3,0 h7 l1,8 h-9Z', C.par, 1) }), run(1.0, { skin: SKIN.brown, top: C.teal, front: [6, -34, 4, -44], back: [-6, -34, -4, -44], head: { hair: 'cap', hat: C.ver, mood: 'open' }, hold: r(-14, -8, 22, 8, C.gold, 1.2, 2) }), run(1.32, { top: C.par, head: { hair: 'pagri', hat: C.cream, mo: true, mood: 'open' } }), run(1.5, { skin: SKIN.fair, top: '#fff3da', kid: true, head: { hairC: '#20120f', mood: 'open' } }),
    g('class="load"', conductor({}), g('class="call"', waving))],
    `${MOVES}.run{animation:run .62s linear both}@keyframes run{0%{transform:translateX(270px)}25%{transform:translate(240px,-4px)}50%{transform:translateX(212px)}75%{transform:translate(186px,-4px);opacity:1}99%{transform:translate(160px,-6px);opacity:1}100%{transform:translate(160px,-6px);opacity:0}}
    .load{transform-origin:122px 124px;animation:load 2.1s .3s linear both}@keyframes load{0%,29%{transform:none}32%{transform:translateY(5px)}36%{transform:translateY(1px)}40%,50%{transform:translateY(2px)}54%{transform:translateY(7px) rotate(1deg)}58%,71%{transform:translateY(3px) rotate(.6deg)}75%{transform:translateY(10px) rotate(1.6deg)}80%{transform:translateY(4px) rotate(1.6deg)}85%{transform:translateY(9px) rotate(2deg)}92%{transform:translateY(5px) rotate(1.8deg)}100%{transform:translateY(7px) rotate(1.8deg)}}
    .call{transform-origin:184px 76px;animation:call .3s .1s 8 ease-in-out both}@keyframes call{50%{transform:rotate(-16deg)}}`);
}
paint('karachi-lea-market', leaMarket);

// ---------- Burns Road: food street at night, nihari and one very stubborn bone ----------
function burnsRoad(s, joke) {
  const rand = rng(64);
  let sky = r(0, 0, 240, 130, s.lin([[0, '#0f1550'], [0.5, '#3a2a8a'], [1, '#a03a7a']])) + dots(list(26, () => [40 + rand() * 170, rand() * 26]), 0.9, '#ffeeb0');
  // ---- old houses with neon signs: a pot, a kebab, a glass
  const house = (x, y, w, col) => r(x, y, w, 134 - y, col, 1.4) + r(x - 1.5, y - 2, w + 3, 4, lite(col, 0.3), 1) + range(3, (j) => range(Math.floor(w / 13), (i) => { const q = x + 3 + i * 13, z = y + 6 + j * 19, on = (i * 2 + j + x) % 3; return p(arch(q, z, 8, 11), on ? '#ffcf5a' : '#1c1450', 1) + (on ? l(`M${q + 4},${z + 1} v10 M${q},${z + 6} h8`, '#b3641c', 0.6) : '') + r(q - 1.4, z + 11, 10.8, 1.8, lite(col, 0.35), 0.5); }));
  sky += house(-4, 12, 46, '#6a3a9a') + house(42, 30, 28, '#8a3a86') + house(176, 8, 70, '#6a3a9a') + house(150, 32, 27, '#8a3a86');
  const neon = (x, y, w, h, col, d) => r(x, y, w, h, '#1a0f3a', 1.8, 3) + c(x + w / 2, y + h / 2, Math.max(w, h) * 0.72, s.glow(col), 0, INK, 'opacity=".55"') + r(x + 1.8, y + 1.8, w - 3.6, h - 3.6, 'none', 1.2, 2, col) + l(d, col, 2.2) + l(d, '#fff', 0.7);
  sky += neon(4, 34, 27, 24, '#ff5aa0', 'M10,46 q0,8 7.6,8 q7.6,0 7.6,-8Z M8.4,46 h18.4 M13,42 q-2,-2 0,-4 M18,42 q-2,-2 0,-4 M23,42 q-2,-2 0,-4') + neon(186, 14, 38, 15, '#5affc8', 'M190,21.6 h30 M195,18.6 h4 v6 h-4Z M202,18.6 h4 v6 h-4Z M209,18.6 h4 v6 h-4Z') + neon(208, 34, 22, 24, '#ffd34d', 'M214,40 h10 l-1.6,13 h-6.8Z M215,45 h8 M221,40 l3,-4');
  // the street behind, with other people already eating
  sky += r(-2, 128, 244, 56, s.lin([[0, '#5a2a7a'], [1, '#2a1450']])) + r(-2, 127, 244, 2.6, '#ff9a6a', 0.8) + l(range(16, () => `M${rand() * 236},${134 + rand() * 44} h${4 + rand() * 9}`), '#ffb35a', 1.1, 'opacity=".6"') + c(84, 96, 26, s.glow('#ffb347'), 0, INK, 'opacity=".7"');
  sky += person({ x: 79, y: 128, s: 0.92, skin: SKIN.fair, top: C.teal, fem: true, front: [7, -24, 5, -30], hold: p('M-2,-2 q4,-3 6,1 q-3,3 -6,-1Z', '#f3cc90', 0.7), head: { hair: 'dupatta', hat: '#ffd34d', mood: 'open' } }) + person({ x: 97, y: 128, s: 0.92, dir: -1, skin: SKIN.brown, top: '#fff3da', vest: '#7a2f9a', front: [7, -22, 9, -17], head: { hair: 'cap', hat: C.par, mo: true, mood: 'open' } }) + person({ x: 168, y: 128, s: 0.9, dir: -1, skin: SKIN.tan, top: C.par, front: [9, -26, 11, -36], back: [-6, -20, -4, -14], head: { hairC: '#20120f', mood: 'smile' }, hold: p('M-12,-2 h24 l-2,3 h-20Z', '#dfe6f2', 0.9) + [-6, 0, 6].map((q) => p(`M${q - 3},-2 l.6,-6 h4.8 l.6,6Z`, '#c8783c', 0.7)).join('') });
  const lights = bulbs(s, -4, 22, 120, 8, 6, 9, { s: 0.95, glow: 7, cols: ['#ffe27a', '#ff8fc0', '#8fe0ff', '#9df0b8'] }) + bulbs(s, 120, 8, 244, 26, 6, 9, { s: 0.95, glow: 7, cols: ['#9df0b8', '#ffe27a', '#ff8fc0', '#8fe0ff'] });

  // ---- the kitchen on the left: a copper pot as big as a bath
  const potGlow = c(46, 116, 44, s.glow('#ff7a2a'));
  const cook = torso(s, { x: 40, y: 66, w: 30, h: 40, fill: '#fff3da', shade: '#c9a07a', light: 1, inner: p('M-16,12 H16 V44 H-16Z', C.par, 1) + l('M-15,15 h30', C.gold, 1), ink: 2.2 }) + neck(40, 59, 8, 9, SKIN.brown) + head(s, { x: 40, y: 50, s: 0.82, dir: 1, light: 1, skin: SKIN.brown, eyes: 'open', gaze: [0.9, 0.4], mouth: 'smile', mo: 'thick', hairC: '#20120f', stubble: true, w: 1.9, hair: (h) => HAIR.side(h) + p('M-10.4,-5 C-12,-14 -7,-20 1,-20 C9.6,-20 13,-13 10.8,-5 Q0,-10.4 -10.4,-5Z', C.ver, 1.6) + l('M-10,-7.4 Q1,-13 10.6,-7.6 M-4,-18 q-2,5 -1,8', C.gold, 1) + p('M-10,-6 q-6,2 -7,9 l4,-1 l1,4 q1,-7 4,-9Z', C.ver, 1.2) });
  const ladle = limb([[52, 76], [66, 80], [62, 68]], 6.8, '#fff3da', { shade: '#c9a07a' }) + at(62, 67, 0.8, -80, hand('grip', SKIN.brown, 1.4)) + l('M64,60 L52,98', INK, 3) + l('M64,60 L52,98', '#dfe6f2', 1.5);
  const deg = s.form('M10,98 C2,110 4,130 20,142 H60 C76,130 78,110 70,98Z', '#d8752c', [p('M50,94 C66,108 62,130 46,146 H80 V94Z', '#7d3414', 0, INK, 'opacity=".6"'), l('M12,106 C10,116 12,124 17,130', '#ffd9a0', 3), l('M6,112 Q40,120 75,112', '#7d3414', 1), l('M7,115 Q40,123 74,115', '#ffb066', 1), dots(list(20, () => [16 + rand() * 48, 120 + rand() * 18]), 1.3, '#a84c1c')], 3) + e(40, 98, 32, 7, '#ffb066', 2.8) + e(40, 98.6, 27.6, 5, '#8f2a14', 1.2) + p('M18,99 q8,-3 14,0 t14,-1 t14,1 q-8,4 -22,4 t-20,-4Z', '#d8481c') + dots([[26, 98.6], [36, 100.6], [48, 98.4], [56, 99.6]], 3, '#ffb03a') + dots([[31, 100], [43, 98], [52, 101]], 1.8, '#7a2010');
  const steam = [[24, 90, 1], [40, 86, 1.2], [34, 74, 0.8]].map(([x, y, k]) => l(`M${x},${y} q${-5 * k},${-7 * k} 0,${-13 * k} t0,${-13 * k}`, '#fff3da', 2, 'opacity=".5"')).join('');
  // ---- bun kababs frying on the right
  const flame = s.sym('flame', () => p('M-7,2 C-11,-4 -7,-7 -7,-12 C-3,-9 -3,-6 -2,-5 C-3,-11 1,-14 .6,-19 C5,-15 5,-10 4,-7 C7,-9 7,-11 7,-13 C11,-8 10,-2 6,2Z', '#ff5a1f', 1) + p('M-4,2 C-6,-2 -4,-4 -4,-7 C-1,-5 -1,-3 0,-3 C0,-6 2,-8 2,-11 C5,-7 5,-2 3,2Z', '#ffd34d'));
  const bun = s.sym('bun', () => p('M-6,0 h12 v2.4 q-6,2 -12,0Z', '#e8a85a', 0.9) + p('M-6.6,-.6 h13.2 v1.8 h-13.2Z', '#7a3018', 0.7) + l('M-6.4,-.8 q2,-1.6 3.2,0 t3.2,0 t3.2,0 t3.2,0', '#6fcf5a', 1.2) + p('M-6.4,-1.6 C-6.4,-7 6.4,-7 6.4,-1.6Z', '#f0b468', 1.1) + dots([[-2.6, -4], [0.4, -5], [3, -3.8]], 0.9, '#fff3da') + l('M-4.4,-3 q1,-1.6 2.4,-2', '#fff', 0.7));
  const tawa = c(206, 104, 30, s.glow('#ff7a2a')) + s.put(flame, 184, 104, 1.5) + s.put(flame, 229, 104, 1.7) + s.put(flame, 190, 113, 0.8) + s.put(flame, 204, 113, 0.95) + s.put(flame, 219, 113, 0.8) + p('M174,101 h62 l-5,6 h-52Z', '#3a3548', 2.2) + l('M177,102.4 h56', '#9a93b8', 1) + [185, 199, 213, 227].map((x) => s.put(bun, x, 98.6, 1)).join('') + s.put(bun, 192, 91, 1) + s.put(bun, 206, 91, 1) + s.put(bun, 199, 83.6, 1) + p('M176,114 h60 v36 h-60Z', C.cob, 2) + strip(s, 176, 115, 60, C.ver, C.gold, C.cob, 5.4);
  const boyCook = torso(s, { x: 219, y: 60, w: 24, h: 34, fill: C.mar, shade: C.marD, light: -1, inner: l('M0,2 V30', C.marD, 0.8), ink: 2 }) + neck(218, 55, 7, 7, SKIN.tan) + head(s, { x: 218, y: 46, s: 0.7, dir: -1, skin: SKIN.tan, eyes: 'happy', mouth: 'grin', hairC: '#20120f', hair: 'fringe', w: 1.9 });

  // ---- the hungry uncle
  const shirt = '#ff6a4a', shirtD = '#a82a3a';
  const chair = p('M88,72 q0,-8 8,-8 h52 q8,0 8,8 v40 h-68Z', C.par, 2.4) + l('M94,72 q0,-4 4,-4 h48 q4,0 4,4', C.gold, 1.4) + range(5, (i) => s.put(flower(s, C.gold, C.ver, C.cream), 96 + i * 13, 100 - (i % 2) * 14, 0.3));
  const check = s.pat(5, 5, r(0, 0, 5, 5, '#fffdf4') + r(0, 0, 2.5, 5, C.cob, 0, 0, INK, 'opacity=".45"') + r(0, 0, 5, 2.5, C.cob, 0, 0, INK, 'opacity=".45"'));
  const body = torso(s, { x: 120, y: 71, w: 60, h: 48, flare: 1.08, fill: shirt, shade: shirtD, light: -1, inner: [l('M-20,14 q-4,14 -2,30 M18,12 q4,14 3,30', shirtD, 1.2), p('M-10,-1 L0,8 L10,-1 L13,4 L3,16 L0,10 L-3,16 L-13,4Z', lite(shirt, 0.25), 1.2)], ink: 3.2 }) + s.form('M106,77 Q120,86 135,76 L139,106 Q120,114 103,107Z', check, [p('M128,74 L142,74 V112 H126Z', '#3a3a8a', 0, INK, 'opacity=".28"'), l('M112,82 l-2,24', '#8fa8d8', 0.8)], 2) + dots([[114, 96], [124, 100], [118, 103]], 2.4, '#d8481c');
  const uncle = (o) => neck(120, 65, 17, 10, SKIN.wheat) + head(s, { x: 120, y: 49, s: 1.46, dir: 1, light: -1, skin: SKIN.wheat, eyes: 'open', gaze: [1, 0.7], brow: 1.2, mouth: 'grin', mo: 'thick', hairC: '#2a1a1a', hair: 'short', blush: 0.6, w: 2.3, ...o });
  const armL = limb([[97, 86], [82, 104], [92, 112]], 11, shirt, { shade: shirtD }) + at(92, 111, 1.05, 12, hand('pinch', SKIN.wheat, 1.3)) + p('M100,104 q8,-6 15,1 q1,6 -5,8 q-8,1 -10,-9Z', '#f0c48a', 1.6) + dots([[106, 106], [110, 108]], 1.6, '#b0682a');

  // ---- the bone: a fat ring with marrow stuck inside
  const bone = (full) => p('M-4,-17 C-8,-20 -10,-15 -6.4,-13 L-6.4,8 C-11,9 -10,15 -5,13.6 Q0,16 5,13.6 C10,15 11,9 6.4,8 L6.4,-13 C10,-15 8,-20 4,-17 Q0,-19 -4,-17Z', '#fff6e0', 2.2) + p('M2,-17 L4,-17 C8,-20 10,-15 6.4,-13 L6.4,8 C11,9 10,15 5,13.6 L1.6,14.6 Q3,0 2,-17Z', '#d9bc94', 0, INK, 'opacity=".8"') + l('M-3.6,-11 V6', '#fff', 1.6) + e(0, 13, 4, 2.2, full ? '#ffb03a' : '#4a1c1c', 1.2) + (full ? l('M-2,12.6 q1.4,-1 3,-.6', '#fff3c4', 0.8) : '');
  const boneX = 152, boneY = 80;
  const armR = limb([[143, 86], [160, 101], [160, 88]], 11, shirt, { shade: shirtD, hi: '#ffb09a' });
  const fist = at(boneX + 6, boneY - 2, [-1.08, 1.08], 0, hand('grip', SKIN.wheat, 1.3));
  const holding = (full) => g('', armR, at(boneX, boneY, 1.02, 0, bone(full)), fist);

  // ---- the table
  const oil = s.pat(16, 16, r(0, 0, 16, 16, '#17a090') + r(0, 0, 8, 8, '#1fb8a4') + r(8, 8, 8, 8, '#1fb8a4') + p('M4,1.6 l1,2 l2,.4 l-1.6,1.4 l.4,2 l-1.8,-1 l-1.8,1 l.4,-2 l-1.6,-1.4 l2,-.4Z', C.gold, 0.4) + p('M12,9.6 l1,2 l2,.4 l-1.6,1.4 l.4,2 l-1.8,-1 l-1.8,1 l.4,-2 l-1.6,-1.4 l2,-.4Z', C.cream, 0.4));
  const table = s.form('M56,114 H190 L214,184 H26Z', oil, [p('M150,112 H200 L230,190 H170Z', '#0a4a4a', 0, INK, 'opacity=".3"'), l('M57,116.6 H190', '#a8fff0', 1.6)], 3);
  const plate = (x, y, w, ...food) => e(x, y + 1.6, w, w * 0.3, '#0a4a4a', 0, INK, 0, 'opacity=".5"') + e(x, y, w, w * 0.3, '#fffdf4', 2) + e(x, y, w * 0.84, w * 0.23, 'none', 1, C.cob) + dots(list(12, (i) => [x + Math.cos(i * 0.5236) * w * 0.92, y + Math.sin(i * 0.5236) * w * 0.265]), 1.2, C.ver) + food.join('');
  const nihari = p('M118,117 H158 Q157,130 138,131 Q119,130 118,117Z', C.cob, 2.4) + l('M121,122 q16,6 34,0', '#8fc4ff', 1.4) + dots(list(6, (i) => [123 + i * 6, 126 + Math.sin(i / 1.6) * 1.6]), 1.8, C.gold) + e(138, 117, 20, 4.8, '#fffdf4', 2) + e(138, 117.4, 17, 3.6, '#a8301a', 1) + p('M124,117.6 q5,-2.4 9,0 t9,-.4 t9,.6 q-6,2.6 -14,2.6 t-13,-2.8Z', '#e2581c') + dots([[129, 116.6], [145, 116.4]], 4.4, '#7a3018', 0.6) + l('M134,115.6 l3,1.4 M139,116.6 l3,-1 M148,118 l2.4,-1', '#ffe27a', 1.2) + dots([[132, 118.6], [142, 118.4], [150, 116.6]], 1.6, '#5fd05a');
  const naan = (x, y, k, rot) => at(x, y, k, rot, p('M-16,2 C-17,-5 -4,-8 7,-6 C17,-5 18,2 10,4 C0,7 -14,8 -16,2Z', '#f3cc90', 1.6), dots([[-9, 0], [-2, -3], [4, 1], [10, -2], [-4, 3]], 2.8, '#c98442'), dots([[-8.4, -0.4], [4.6, 0.6]], 1.4, '#7a4420'), l('M-13,-1 q6,-4 14,-4', '#fff3da', 1));
  const extras = plate(84, 122, 17, dots([[78, 121], [82, 119.6]], 5, '#c8f05a', 0.9), p('M84,120 q8,-3 12,1 q-6,1.4 -12,-1Z M82,124 q7,-2 11,1 q-6,1.6 -11,-1Z', '#2fae55', 0.9), l('M75,125 l4,-1 M76,123 l3,1 M80,125.6 l4,.4', '#ffd34d', 1.4)) + naan(180, 123, 0.9, 4) + naan(177, 119, 0.86, -4) + p('M62,113 h11 l1.4,14 q-7,2.6 -13.8,0Z', '#c8602c', 1.6) + e(67.5, 113, 5.6, 1.8, '#fff6e0', 1.2) + dots([[66, 112.6], [69, 113.2]], 1.6, '#6fcf5a') + l('M63,118 q4.6,1.6 10,0', '#ffd9a0', 1.1);

  // ---- a cat on the next chair, only interested in the marrow
  const stool = p('M186,140 l-4,40 h5 l4,-40Z M216,140 l4,40 h-5 l-4,-40Z', C.woodL, 1.8) + p('M182,133 h40 q3,8 -2,9 h-36 q-5,-1 -2,-9Z', C.rani, 2.2) + l('M184,138.6 h36', C.gold, 1.2, 'stroke-dasharray="2 1.6"');
  const cat = (o) => at(203, 134, 1.18, 0, catUp(s, { col: '#ff9f4a', stripe: '#b8561c', ...o }));
  const back = [sky, lights, potGlow, cook, ladle, deg, steam, boyCook, tawa, chair, body];
  const meal = [table, extras, nihari];
  if (!joke) return s.out([back, uncle({}), meal, stool, cat({ eyes: 'open' }), armL, holding(true)]);

  // ---- the joke: knock, knock, knock ... and the marrow lands in the cat
  const marrow = p('M-5,0 q0,-4 5,-4 q6,0 6,3.4 q-1,4 -6,4 q-5,0 -5,-3.4Z', '#ffb03a', 1.6) + l('M-2.4,-1.4 q2,-1.6 4,-1', '#fff3c4', 1.1);
  const knocks = [0.45, 0.8, 1.2].map((t, i) => between(t, t + 0.2, zap(152, 101, 6, 13 + i * 3, 9, i === 2 ? C.gold : '#fff', 2.2, Math.PI, Math.PI * 2)));
  // he looks for it through the empty bone
  const spy = limb([[143, 84], [172, 94], [160, 70]], 11, shirt, { shade: shirtD, hi: '#ffb09a' }) + at(148.6, 57, 1.1, -62, bone(false)) + at(159, 68, 1.08, -104, hand('grip', SKIN.wheat, 1.3)) + c(166.4, 66, 8.6, '#fffaf0', 2.4) + c(168.4, 67.6, 4.4, '#3a1d10') + c(169.6, 65.8, 1.6, '#fff') + l('M159.6,59 l-3,-3 M165,56.6 l-.6,-4 M171,57.6 l2,-3.4', INK, 1.4);
  return s.out([back, off(1.32, uncle({})), between(1.32, 1.75, uncle({ eyes: 'wide', gaze: [0.6, -0.8], brow: 2, mouth: 'o' })), on(1.75, uncle({ eyes: 'shut', brow: -1, mouth: 'wry' })), g('class="shake"', meal), stool, off(1.7, cat({ eyes: 'open' })), on(1.7, g('class="chew"', cat({ eyes: 'happy', cheeks: 3.4 })), at(221, 100, 1.1, 12, p('M0,0 q-4,-5 -7,-1 q-1,4 7,8 q8,-4 7,-8 q-3,-4 -7,1Z', C.ver, 1.4)), l('M196,121 q2,3 5,1', '#ffb03a', 2)), armL,
    off(1.85, g('class="knock"', off(1.24, holding(true)), on(1.24, holding(false)))), knocks, g('class="arc"', g('class="arcy"', at(152, 94, 1.1, 0, marrow))), on(1.85, spy)],
    `${MOVES}.knock{animation:knock .95s .35s linear both}@keyframes knock{0%{transform:none}6%{transform:translateY(-9px)}11%{transform:translateY(5px)}20%{transform:none}42%{transform:translateY(-11px)}47%{transform:translateY(5px)}58%{transform:none}82%{transform:translateY(-20px)}89%{transform:translateY(6px)}100%{transform:none}}
    .shake{animation:shake .95s .35s linear both}@keyframes shake{0%,10%{transform:none}12%{transform:translateY(-1.4px)}15%,46%{transform:none}48%{transform:translateY(-1.8px)}52%,88%{transform:none}91%{transform:translateY(-3px)}96%{transform:none}}
    .arc{animation:arc .52s 1.22s linear both}@keyframes arc{0%{opacity:0}1%{opacity:1;transform:none}99%{opacity:1;transform:translateX(46px)}100%{opacity:0;transform:translateX(46px)}}
    .arcy{animation:arcy .52s 1.22s linear both}@keyframes arcy{0%{transform:none;animation-timing-function:cubic-bezier(.2,.7,.6,1)}50%{transform:translateY(-78px);animation-timing-function:cubic-bezier(.4,0,.8,.3)}100%{transform:translateY(20px)}}
    .chew{transform-origin:203px 134px;animation:chew .22s 1.8s 4 ease-in-out both}@keyframes chew{50%{transform:scale(1.05,.95)}}`);
}
paint('karachi-burns-road', burnsRoad);

// ---------- Saddar: old balconies after the rain, a book stall and a customer who reads for free ----------
function saddar(s, joke) {
  const rand = rng(90);
  let sky = r(0, 0, 240, 120, s.lin([[0, '#4a62d0'], [0.5, '#9d8cf0'], [1, '#ffd3c4']]));
  const sunMoon = g(joke ? 'class="days"' : '', c(26, 26, 22, s.glow('#ffe27a')), c(26, 26, 9.6, '#ffe27a', 1.2, '#c8730f'), joke ? c(26, 114, 20, s.glow('#cfe0ff')) + p('M30,105 a10,10 0 1 0 0,18 a8,8 0 1 1 0,-18Z', '#fff8dc', 1.2, '#5a6ab0') : '');
  const bow = ['#ff5a5a', '#ff9f3c', '#ffe04a', '#4fd070', '#4aa8ff', '#b070ff'].map((q, i) => l(`M-10,${64 + i * 4} C14,${14 + i * 4} 60,${4 + i * 4} 100,${40 + i * 4}`, q, 4.2)).join('');
  sky += sunMoon + fade(0.62, bow) + puff(s, -10, 44, 1.2, '#f4ecff', '#c8b4f4', '#8a7ad0') + puff(s, 34, 26, 0.8, '#fff', '#d6c8ff', '#8a7ad0') + bird(52, 12, 0.7, '#3a3a7a') + bird(60, 16, 0.5, '#3a3a7a');
  sky += flats(-4, 66, 26, 50, '#e8a0a8', { rand, balcony: true }) + flats(20, 74, 24, 42, '#f2bd98', { rand }) + flats(40, 62, 18, 54, '#d890a8', { rand, balcony: true });

  // ---- the old corner house, seen from the pavement
  const X0 = 132, stone = '#f2b27a';
  const P = (side, u, z) => { const k = 1 / (1 + u * 0.9); return [X0 + side * u * (side < 0 ? 150 : 124) * k, 113 - z * k]; };
  const poly = (side, pts) => 'M' + pts.map(([u, z]) => P(side, u, z)).join(' L') + 'Z';
  const band = (side, u2, z1, z2, col, w = 0.9) => p(poly(side, [[0, z1], [u2, z1], [u2, z2], [0, z2]]), col, w);
  const bay = (side, u1, u2, z1, z2, top) => { const um = (u1 + u2) / 2; return `M${P(side, u1, z1)} L${P(side, u2, z1)} L${P(side, u2, z2)} Q${P(side, u2, top)} ${P(side, um, top)} Q${P(side, u1, top)} ${P(side, u1, z2)}Z`; };
  let house = '';
  for (const side of [1, -1]) {
    const far = side < 0 ? 1.08 : 3.2, n = side < 0 ? 5 : 6, base = side < 0 ? stone : '#c47a68', D = dark(base, 0.4), L = lite(base, 0.45);
    house += band(side, far, 0, 118, base, 2);
    let lines = '';
    for (let z = 42; z < 112; z += 5) lines += `M${P(side, 0, z)} L${P(side, far, z)} `;
    for (let i = 0; i < 46; i++) { const u = rand() * far, z = 42 + Math.floor(rand() * 14) * 5; lines += `M${P(side, u, z)} L${P(side, u, z + 5)} `; }
    house += l(lines, D, 0.5, 'opacity=".55"');
    const step = side < 0 ? 0.21 : 0.36;
    let glass = '', frame = '', shutter = '', slat = '', shops = '', glowy = '';
    for (let i = 0; i < n; i++) {
      const a = 0.05 + i * step * (1 + i * 0.05), b = a + step * 0.62;
      for (const z of [46, 81]) {
        frame += bay(side, a - 0.02, b + 0.02, z - 1, z + 17, z + 26);
        if ((i + z) % 3) glass += bay(side, a, b, z, z + 16, z + 24); else glowy += bay(side, a, b, z, z + 16, z + 24);
        const s1 = a + (b - a) * 0.26, s2 = b - (b - a) * 0.26;
        shutter += poly(side, [[a, z], [s1, z - 1], [s1, z + 16], [a, z + 16]]) + poly(side, [[s2, z - 1], [b, z], [b, z + 16], [s2, z + 16]]);
        for (let q = 2; q < 16; q += 2.6) slat += `M${P(side, a, z + q)} L${P(side, s1, z + q)} M${P(side, s2, z + q)} L${P(side, b, z + q)}`;
      }
      shops += bay(side, a - 0.01, b + 0.03, 0, 24, 34);
    }
    house += p(frame, L, 0.9) + p(glass, '#4a2a5e', 0.6) + p(glowy, '#ffd86a', 0.6) + p(shutter, side < 0 ? '#1fa08e' : '#14705f', 0.7) + l(slat, '#0c4a42', 0.5) + p(shops, '#4a2348', 1.3);
    house += band(side, far, 36, 41, L) + band(side, far, 72, 76, L) + band(side, far, 108, 114, L, 1.4) + band(side, far, 114, 117, D);
    // iron balconies
    for (const z of [41, 76]) {
      let rail = '', loops = '';
      const count = side < 0 ? 26 : 34;
      for (let i = 0; i <= count; i++) { const u = (i / count) * far; rail += `M${P(side, u, z)} L${P(side, u, z + 10)}`; if (i < count && i % 2 === 0) { const m = P(side, u + far / count / 2, z + 5.4); loops += `M${m[0] - 1.1},${m[1]} a1.1,1.6 0 1 0 2.2,0 a1.1,1.6 0 1 0 -2.2,0`; } }
      house += l(rail, INK, 0.8) + l(loops, C.gold, 0.7) + l(`M${P(side, 0, z + 10)} L${P(side, far, z + 10)}`, INK, 2.2) + l(`M${P(side, 0, z + 10)} L${P(side, far, z + 10)}`, C.gold, 0.9);
    }
  }
  house += l(`M${X0},-6 V113`, INK, 2.4) + l(`M${X0 - 1.6},-4 V111`, '#ffe3b4', 1.2);
  const washing = [[118, 86, C.ver], [110, 84, C.gold], [102, 83, C.teal], [95, 82, C.rani]].map(([x, y, q], i) => p(`M${x},${y - 14} l6,-.6 l${i % 2 ? 0.6 : -0.4},11 l-6,.6Z`, q, 0.8) + l(`M${x + 2},${y - 12} v8`, dark(q, 0.3), 0.6)).join('');
  const upstairs = at(82, 70, 0.62, 0, face({ fem: true, skin: SKIN.wheat, hair: 'dupatta', hat: C.gold, mood: 'open' })) + at(106, 36, 0.8, 0, face({ skin: SKIN.fair, hairC: '#8a8494', mo: true })) + p('M111,39 h4 l-.4,4 h-3.2Z', '#c8783c', 0.6);
  const wires = l('M-2,34 Q60,60 134,18 T242,6 M-2,40 Q60,64 134,24 M62,-2 Q90,20 134,20', '#2a2044', 0.8) + at(44, 46.4, 0.9, 0, crow(1)) + at(56, 45.4, 0.7, 0, crow(1));

  // ---- wet street
  const wet = r(-2, 111, 244, 72, s.lin([[0, '#8a7ae0'], [0.25, '#6a5ac8'], [1, '#3a2f8a']])) + r(-2, 110, 244, 3, '#ffd3b0', 1) + l(range(24, () => `M${rand() * 236},${116 + rand() * 62} h${5 + rand() * 12}`), '#c8b8ff', 1.1, 'opacity=".7"') + e(40, 146, 44, 8, '#a8c8ff', 1, '#3a2f8a') + ['#ff7a7a', '#ffe04a', '#5ad080', '#6ab8ff'].map((q, i) => l(`M${10 + i * 3},${143 + i * 2} q30,${7 - i} ${56 - i * 5},0`, q, 1.8, 'opacity=".8"')).join('') + l('M14,148 q6,-2 12,0 M54,144 q6,-2 12,0', '#fff', 1);
  const walkers = person({ x: 28, y: 118, s: 0.62, top: C.par, fem: true, front: [6, -24, 5, -34], head: { hair: 'dupatta', hat: C.cream }, hold: l('M0,2 V-22', INK, 1.4) + p('M-16,-14 Q-14,-28 0,-29 Q14,-28 16,-14 q-4,-3 -8,0 q-4,-3 -8,0 q-4,-3 -8,0 q-4,-3 -8,0Z', C.ver, 1.4) + p('M-8,-14 Q-6,-26 0,-29 Q6,-26 8,-14 q-4,-3 -8,0 q-4,-3 -8,0Z', C.gold, 0.8) }) + person({ x: 106, y: 118, s: 0.56, dir: -1, skin: SKIN.brown, top: C.mar, front: [8, -22, 12, -24], head: { hair: 'cap', hat: C.cob, mood: 'open' } });

  // ---- the stall: a big umbrella and mountains of books
  const canopy = range(7, (i) => p(`M186,8 Q${148 + i * 12.4},22 ${132 + i * 15.4},44 q7.7,-5 15.4,0 Q${160.4 + i * 12.4},22 186,8Z`, [C.ver, C.cream, C.cob, C.gold, C.ver, C.cream, C.cob][i], 1.6)) + p('M186,8 Q226,20 240,44 q-7.7,-5 -15.4,0 Q218,22 186,8Z', '#1c0f3a', 0, INK, 'opacity=".35"') + l('M160,24 Q170,14 180,11 M144,36 q4,-6 9,-10', '#fff', 1.4, 'opacity=".8"') + l('M186,8 V2', INK, 3) + c(186, 1.6, 2, C.gold, 1) + dots(list(8, (i) => [132.4 + i * 15.4, 46]), 2.6, '#8fd6ff', 0.7) + p('M147.8,50 q2,3 0,4.4 q-2,-1.4 0,-4.4Z M209.4,52 q2,3 0,4.4 q-2,-1.4 0,-4.4Z', '#8fd6ff', 0.6);
  const pole = l('M187,40 V112', INK, 4.6) + l('M187,40 V112', C.woodL, 2.4);
  const cols = [C.ver, C.teal, C.gold, C.par, C.rani, '#7a4ad0', C.mar, C.cob, '#fff3da'];
  const spine = (w) => s.sym(`spine${w}`, () => r(0, -4.6, w, 4.6, 'inherit', 1, 0.8) + l(`M3,-4 v3.4 M4.6,-4 v3.4 M${w - 3.4},-4 v3.4`, C.gold, 0.8) + l(`M7,-2.3 h${w * 0.36}`, '#fff3da', 1) + l(`M1,-3.8 h${w - 2}`, '#fff', 0.5, 'opacity=".6"'));
  const stack = (x, y, n, w, from) => range(n, (i) => s.use(spine(w), x + (rand() - 0.5) * 3, y - i * 4.7, `fill="${cols[(i * 2 + from) % 9]}"`));
  const cover = (x, y, rot, col, ...art) => at(x, y, 1, rot, p('M1,1 h17 v23 h-17Z', '#1c0f3a', 0, INK, 'opacity=".4"'), r(0, 0, 17, 23, col, 1.5, 1), l('M2,1 v21', dark(col, 0.35), 1), art);
  const covers = cover(140, 82, -5, '#2a2f7a', c(10, 8, 4, '#ffe9a0', 0.7), p('M7,20 l3,-9 l3,9Z', C.ver, 0.8), dots([[5, 5], [14, 14], [5, 14]], 0.9, '#fff')) + cover(214, 84, 5, C.rani, p('M9,17 q-7,-6 -4,-9 q2.6,-2 4,1 q1.6,-3 4,-1 q3,3 -4,9Z', C.ver, 0.9), l('M4,18 L15,6', C.gold, 1)) + cover(121, 88, 3, C.gold, c(9, 10, 5.4, '#ff9f3c', 0.9), l('M6,6 l1.6,3 M9,4.8 v3 M12,6 l-1.6,3', INK, 1), dots([[7, 10.4], [11, 10.4]], 1.3, INK), l('M7,13 q2,1.6 4,0', INK, 0.8));
  const table = p('M108,126 H242 V131 H106Z', C.woodL, 2) + p('M112,131 H240 V182 H112Z', '#c03a4a', 2) + strip(s, 112, 132, 128, C.cob, C.gold, C.ver, 5.4) + range(5, (i) => s.put(flower(s, C.gold, C.cob, C.cream), 126 + i * 26, 153, 0.86));
  const piles = stack(112, 126, 5, 24, 1) + stack(138, 126, 4, 26, 4) + stack(200, 126, 4, 26, 2) + stack(222, 126, 7, 24, 6) + stack(166, 126, 2, 30, 3);
  // a mouse with a very small book
  const mouse = at(121, 102.4, 0.9, 0, l('M5,-1 q7,1 6,-5', '#c88a9a', 1.3), p('M-5,0 C-7,-6 -4,-11 0,-11 C5,-11 7,-5 5,0Z', '#a8a4bc', 1.2), c(-4, -12, 2.8, '#a8a4bc', 1), c(3, -12.6, 2.8, '#a8a4bc', 1), c(-4, -12, 1.4, '#f0b8c4'), c(3, -12.6, 1.4, '#f0b8c4'), p('M-4.6,-9 q4,-4 8,0 q0,4 -4,4.4 q-4,-.4 -4,-4.4Z', '#a8a4bc', 1), dots([[-1.8, -8.4], [1.6, -8.4]], 1.1, INK), c(-0.2, -5, 0.8, '#e5408b'), p('M-5,-1 v-4 l5,1.4 l5,-1.4 v4 l-5,1.4Z', C.ver, 0.8));

  // ---- the bookseller
  const coat = '#7a3f9a', coatD = '#43205e';
  const specs = l('M1.8,-.6 h2 M-4.2,-1 L-8,-2', INK, 1.1) + c(-1.2, -0.2, 4, '#dff4ff', 1.3, INK, 'fill-opacity=".25"') + c(6.8, -0.4, 3.6, '#dff4ff', 1.3, INK, 'fill-opacity=".25"');
  const seller = (o) => torso(s, { x: 180, y: 82, w: 42, h: 46, fill: '#fff3da', shade: '#c9a88a', light: -1, inner: [p('M-26,-2 H-7 L-3,46 H-26Z', coat, 1.6), p('M26,-2 H7 L3,46 H26Z', dark(coat, 0.2), 1.6), l('M-7,0 L-3,46 M7,0 L3,46', C.gold, 1), r(8, 18, 9, 8, coatD, 0.8), l('M10,18 v-5 M13,18 v-4', C.cob, 1.5)], ink: 2.8 }) + p('M167,80 Q180,92 193,80 L195,86 Q180,98 165,86Z', C.gold, 1.5) + l('M168,84 Q180,94 192,84', C.ver, 1.3, 'stroke-dasharray="2 2"') + neck(180, 74, 10, 8, SKIN.wheat) +
    head(s, { x: 180, y: 62, s: 1.1, dir: -1, light: -1, skin: SKIN.wheat, eyes: 'half', gaze: [0.9, 0.2], brow: -0.8, mouth: 'flat', mo: 'thick', hairC: '#b9b4c4', hair: 'side', face: specs, w: 2, over: l('M-3,-13 q2,-4 4,-1 M2,-14 q2,-3 4,0', '#b9b4c4', 1.1), ...o });
  const chai = limb([[161, 92], [152, 108], [162, 104]], 8.6, '#fff3da', { shade: '#c9a88a' }) + at(161, 103, 0.9, -10, hand('grip', SKIN.wheat, 1.4)) + p('M163,93 h9 l-1,11 h-7Z', '#c8783c', 1.4) + p('M163,93 h9 l-.3,3 h-8.4Z', '#ffe9c4') + l('M165.4,97 v5', '#fff', 0.9) + l('M165,89 q-2,-3 0,-6 M169.6,89 q-2,-3 0,-6', '#fff', 1.2, 'opacity=".8"');

  // ---- the reader
  const knit = '#ffb52e', knitD = '#b8641c';
  const rib = s.pat(5, 4, r(0, 0, 5, 4, knit) + l('M0,1 l2.5,2 l2.5,-2', knitD, 0.6));
  const reader = p('M46,132 h13 v44 h-13Z M66,132 h13 v44 h-13Z', C.cobD, 2.2) + torso(s, { x: 63, y: 78, w: 44, h: 60, flare: 1.04, fill: rib, shade: knitD, light: -1, inner: [r(-24, 53, 50, 8, knitD), l('M-22,54 v7 M-17,54 v7 M-12,54 v7 M-7,54 v7 M-2,54 v7 M3,54 v7 M8,54 v7 M13,54 v7 M18,54 v7', knit, 1), l('M-20,8 L22,48', INK, 6), l('M-20,8 L22,48', C.par, 3.8)], ink: 3.2 }) + p('M54,76 L64,86 L74,76 L78,81 L64,94 L50,81Z', '#fffdf4', 1.6) + neck(63, 68, 13, 11, SKIN.tan);
  const satchel = p('M72,122 h24 v20 h-24Z', C.woodL, 2) + p('M71,122 h26 v8 q-13,5 -26,0Z', C.wood, 1.6) + r(81, 130, 6, 5, C.gold, 1);
  const young = head(s, { x: 64, y: 55, s: 1.28, dir: 1, light: -1, skin: SKIN.tan, eyes: 'half', gaze: [0.8, 1], brow: 0.6, mouth: 'smile', hair: 'fringe', hairC: '#2a1712', w: 2.2 });
  const book = p('M68,84 L88,91 L110,83 L110,108 L88,117 L68,109Z', C.ver, 2.8) + p('M88,91 L110,83 V108 L88,117Z', C.verD, 0, INK, 'opacity=".6"') + p('M68,84 q10,-1 20,6 q10,-8 22,-7 l0,-2 q-13,0 -22,6 q-9,-6 -20,-5Z', '#fffaf0', 1.2) + l('M88,91 V117', INK, 1.6) + p('M73,90 l11,4 v16 l-11,-4Z M92,94 l14,-5 v16 l-14,5Z', 'none', 1.1, C.gold) + s.put(flower(s, C.gold, C.ver, C.cream), 99, 99.6, 0.4) + c(78.6, 100, 3, C.gold, 0.8);
  const arms = limb([[46, 88], [48, 112], [66, 104]], 10, knit, { shade: knitD }) + at(66, 103, 0.98, 6, hand('grip', SKIN.tan, 1.3)) + at(110, 101, [-0.98, 0.98], 14, hand('grip', SKIN.tan, 1.3));

  const back = [sky, house, washing, upstairs, wires, wet, walkers, pole, covers];
  if (!joke) return s.out([back, seller({}), canopy, piles, mouse, table, chai, reader, satchel, young, book, arms]);

  // ---- the joke: years go by, his beard reaches the ground, and he still has not bought it
  const beard = (d, q, lines) => at(64, 55, 1.28, 0, p(d, q, 1.7) + l(lines, dark(q, 0.3), 0.8));
  const b1 = beard('M-8.4,2 C-9,14 -5,20 2,21 C8,20 11,12 10,4 Q7,7.4 3.6,6 Q-3,8 -8.4,2Z', '#2a1712', 'M-5,9 q1,6 4,9 M1,10 q0,6 1,9 M6,10 q1,4 -1,8') + beard('M1.6,8.6 q2,1.2 4.4,0', '#c3503a', 'M0,0');
  const b2 = beard('M-8.6,2 C-10,20 -6,34 2,42 C9,32 12,16 10,4 Q7,7.4 3.6,6 Q-3,8 -8.6,2Z', '#9a94a8', 'M-5,9 q0,14 6,28 M1,10 q-1,14 2,24 M6,10 q1,10 -2,22');
  const b3 = beard('M-8.8,2 C-12,24 -12,48 -4,66 Q-1,72 3,64 Q6,72 9,60 C14,40 13,18 10,4 Q7,7.4 3.6,6 Q-3,8 -8.8,2Z', '#fffdfa', 'M-5,9 q-4,24 0,50 M0,11 q-3,26 2,48 M5,10 q2,24 0,46 M8,12 q3,20 1,38');
  const oldHair = (h) => p('M-9.6,6 C-15,0 -13,-10 -9,-14 C-6,-19 8,-20 11,-13 C13,-9 12,-5 10.4,-3 C9.8,-7.6 8.6,-9 7,-10 C3,-8.6 -2,-8.6 -5,-10.4 C-6.4,-8 -7,-4.4 -7,0 C-7.4,4 -8.6,6 -9.6,6Z', h, 1.4) + l('M-6,-12.4 Q-1,-16 5,-14.6 M-9,-6 Q-9,-10 -6,-13', '#b9b4c4', 0.8);
  const aged = (hc, o) => head(s, { x: 64, y: 55, s: 1.28, dir: 1, light: -1, skin: SKIN.tan, eyes: 'half', gaze: [0.8, 1], brow: 0.6, mouth: 'smile', hair: 'fringe', hairC: hc, w: 2.2, ...o });
  const nest = at(64, 34, 1, 0, p('M-14,2 q14,9 28,0 l-3,6 q-11,5 -22,0Z', '#b9793f', 1.6), l('M-16,1 l8,4 M-10,0 l6,6 M0,1 l-4,6 M4,0 l6,6 M16,0 l-9,5 M-13,5 h26', '#6b3a1c', 1), at(0, 3, 1.15, 0, s.use(pigeon(s))), dots([[-9, 1], [10, 1.4]], 4, '#fffdf4', 0.9));
  const web = l('M110,84 L142,62 M110,84 L138,82 M110,84 L128,60 M124,74 Q121,70 119,71 M131,68 Q126,64 122,67 M124,74 Q126,79 124,83 M131,69 Q134,76 132,82', '#fff', 1) + l('M124,83 V92', '#fff', 0.8) + c(124, 94, 2.4, '#3a2f4a', 0.8) + l('M121,92 l-2,-2 M121,95 l-2.4,1 M127,92 l2,-2 M127,95 l2.4,1', INK, 0.8) + dots([[123.2, 94], [124.8, 94]], 0.9, '#fff');
  const cup = (x, y) => at(x, y, 0.8, 0, p('M-4,-9 h8 l-1,9 h-6Z', '#e8f4f8', 1.1), p('M-3.2,-3 h6.4 l-.3,3 h-5.8Z', '#c8783c'));
  const cups = (n) => range(n, (i) => cup(168 + (i % 4) * 8 + (i > 3 ? 4 : 0), 116.8 - Math.floor(i / 4) * 7.4));
  // a feather duster, and a question
  const dust = g('class="dust"', limb([[161, 92], [142, 100], [126, 80]], 8.6, '#fff3da', { shade: '#c9a88a' }), at(126, 79, 0.9, -150, hand('grip', SKIN.wheat, 1.4)), l('M130,84 L112,66', INK, 3.6), l('M130,84 L112,66', C.woodL, 2), at(113, 67, 1, -135, [-62, 62, -38, 38, -16, 16, 0].map((a, i) => `<g transform="rotate(${a})">` + p('M0,-2 C8,-8 20,-7 25,-1 C20,6 8,7 0,2Z', [C.teal, C.gold, C.mar, C.rani, C.ver, C.par, C.rani][i], 1.6) + l('M4,0 H20 M9,0 l3,-3 M9,0 l3,3 M14,0 l3,-3 M14,0 l3,3', '#fff3da', 0.7) + '</g>'), c(0, 0, 3, C.gold, 1.2)));
  const puffs = [[84, 46, 5], [90, 38, 4], [80, 34, 3]].map(([x, y, k]) => c(x, y, k, '#fff3da', 1.1)).join('');
  const night = g('class="night"', r(-2, -2, 244, 186, '#140a4a'));
  return s.out([back, off(1.95, seller({})), on(1.95, seller({ eyes: 'open', gaze: [1, 0], brow: 2, mouth: 'o' })), canopy, piles, mouse, table, on(0.85, cups(2)), on(1.2, cups(5)), on(1.6, cups(7)), off(1.95, chai), reader, satchel,
    off(0.75, young), between(0.75, 1.2, aged('#2a1712')), between(1.2, 1.65, aged('#9a94a8')), on(1.65, aged('#fffdfa', { hair: oldHair, brow: 1 })), book, arms, between(0.75, 1.2, b1), between(1.2, 1.65, b2), on(1.65, b3), night, pop(1.3, nest), pop(1.65, web), on(1.95, dust), pop(2.1, puffs)],
    `${MOVES}.days{transform-origin:26px 70px;animation:days 1.5s .4s linear both}@keyframes days{to{transform:rotate(720deg)}}
    .night{animation:night 1.5s .4s ease-in-out both}@keyframes night{0%,50%,100%{opacity:0}25%,75%{opacity:.5}}
    .dust{transform-origin:161px 92px;animation:dust .26s 2s 3 ease-in-out both}@keyframes dust{50%{transform:rotate(11deg)}}`);
}
paint('karachi-saddar', saddar);

// ---------- Tariq Road: a shop window at the blue hour, and a grandson asleep on his feet ----------
function tariqRoad(s, joke) {
  const rand = rng(45);
  // ---- evening street on the right with lights of the traffic
  let back = r(0, 0, 240, 130, s.lin([[0, '#2a2f9a'], [0.6, '#b04ac0'], [1, '#ff8a9a']]));
  back += flats(186, 22, 22, 100, '#7a4ac0', { rand, balcony: true, ink: '#3a1a5a' }) + flats(206, 8, 36, 112, '#8f4fb8', { rand, ink: '#3a1a5a', stepX: 9 }) + dots(list(14, () => [190 + rand() * 48, 98 + rand() * 18]), 5, '#ffd34d').replace('/>', ' opacity=".35"/>') + dots(list(12, () => [190 + rand() * 48, 100 + rand() * 18]), 4, '#ff5a7a').replace('/>', ' opacity=".5"/>');
  back += r(212, 26, 24, 18, C.teal, 1.6) + c(219, 35, 4.4, '#3a1a4a', 1.6, C.gold) + c(229, 35, 4.4, '#3a1a4a', 1.6, C.gold) + l('M223.4,34 h1.2 M216,30 l-2,-2 M232,30 l2,-2', C.gold, 1.6) + l('M217,34 l2,-2 M227,34 l2,-2', '#fff', 1) + bulbs(s, 184, 14, 244, 4, 6, 6, { s: 0.8, glow: 6, cols: ['#ffe27a', '#8fe0ff', '#ff9ad0'] });

  // ---- the shop: sign, bulbs, window
  let shop = r(-3, -3, 189, 126, '#17907f', 2.6) + r(-3, 18, 189, 3, C.gold, 1) + r(-3, -3, 189, 21, '#3a1466', 1.6);
  const neon = (d, col) => l(d, col, 4.6, 'opacity=".35"') + l(d, col, 2.2) + l(d, '#fff', 0.8);
  shop += neon('M24,13 q2,-7 6,-7 q4,4 13,4 q4,1 3,4Z M28,6 l-1,8', '#ff6ab0') + neon('M66,3 l-4,4 l3,2 l-3,6 h12 l-3,-6 l3,-2 l-4,-4 q-2,2 -4,0Z', '#6affd0') + neon('M96,9 a4.6,4.6 0 1 0 9,0 a4.6,4.6 0 1 0 -9,0 M98,4 l2.4,-3 l2.4,3', '#ffd34d') + neon('M124,6 h13 l1,9 h-15Z M127,6 q3.4,-5 7,0', '#6ab8ff') + neon('M156,4 l4,-2 l4,2 l3,-1 l2,5 l-3,1 v6 h-12 v-6 l-3,-1 l2,-5Z', '#ff8a5a') + dots(list(30, (i) => [2 + i * 6.2, 19.6]), 2.2, '#fff3b0', 0.4);
  // inside: warm light, shelves of shoes, clothes on a rail
  let inside = r(8, 25, 168, 95, s.lin([[0, '#ffe9a8'], [0.6, '#ffc07a'], [1, '#f2827a']])) + c(92, 34, 50, s.glow('#fff0a0'), 0, INK, 'opacity=".9"');
  const shoe = s.sym('shoe', () => p('M-6,0 q-1,-5 1,-6 q3,3 7,3 q4,0 4,3Z', 'inherit', 0.7) + l('M-5,0 v2', INK, 0.9));
  inside += range(3, (j) => range(3, (i) => s.use(shoe, 18 + i * 14, 40 + j * 15, `fill="${[C.ver, C.teal, C.gold, C.rani, C.par][(i + j * 2) % 5]}"`)) + r(10, 42 + j * 15, 40, 2, C.woodL, 0.7)) + range(3, (j) => range(3, (i) => s.use(shoe, 142 + i * 13, 40 + j * 15, `fill="${[C.cob, C.rani, C.par, C.gold, C.ver][(i * 2 + j) % 5]}"`)) + r(134, 42 + j * 15, 40, 2, C.woodL, 0.7)) +
    l('M76,40 H134', '#8a5a3a', 2) + range(9, (i) => p(`M${78 + i * 6.2},41 l5,0 l1,${22 + (i % 3) * 3} h-7Z`, [C.rani, C.par, C.gold, C.cob, C.ver, C.teal, C.mar, '#8a4be0', C.cream][i], 0.6)) + l('M92,25 v5 M82,31 q10,7 20,0', '#8a5a3a', 1.2) + dots([[82, 31], [92, 34.6], [102, 31]], 4, '#fff6c8', 0.7);
  const frame = r(8, 25, 168, 95, 'none', 4) + r(8, 25, 168, 95, 'none', 1.8, 0, C.gold) + p('M14,28 L40,28 L18,72 V28Z', '#fff', 0, INK, 'opacity=".22"') + p('M150,28 h12 l-26,60 h-12Z', '#fff', 0, INK, 'opacity=".16"');
  const step = p('M-2,118 H190 V127 H-2Z', '#ffe0b8', 2) + strip(s, -2, 119.6, 192, C.rani, C.gold, C.cob, 5.6);
  const tiles = s.pat(16, 9, r(0, 0, 16, 9, '#8a5ac8') + p('M0,4.5 L8,0 L16,4.5 L8,9Z', '#a070dc') + l('M0,4.5 L8,0 L16,4.5 L8,9Z', '#5a3498', 0.7));
  const ground = r(-2, 126, 244, 58, tiles) + r(-2, 126, 244, 58, s.lin([[0, '#ff9a7a', 0.45], [1, '#2a1466', 0.5]])) + r(186, 119, 58, 8, '#5a3498', 1.4) + e(110, 135, 44, 5, '#2a1466', 0, INK, 0, 'opacity=".5"');

  // ---- two dummies in wedding clothes
  const plastic = ['#f7dcc4', '#c99a84', '#fff6ea'];
  const blank = (x, y, k, dir) => at(x, y, [k * dir, k], 0, s.form('M-8.6,-3 C-9.2,-12.4 -3,-14.4 1,-14.4 C7.2,-14.4 10.2,-10 9.7,-4.4 C9.4,-2.4 10.4,-.8 10.2,1.4 C10,3 9.8,4 9.4,5.4 C8.6,9.6 6.2,13.4 2.2,13.4 C-3,13.4 -8.2,9.4 -8.6,3 Z', plastic[0], [p('M-3.4,-15 C-7,-6 -6.4,7 1.6,14.6 L-14,14 V-15Z', plastic[1], 0, INK, 'opacity=".7"'), p('M4,-1.4 C4.6,1 7,2.8 6.6,4.6 Q4.6,5.6 2.8,4.8 Q3.8,2 4,-1.4Z', plastic[1], 0, INK, 'opacity=".8"'), l('M2,-11 q5,1 6,6', plastic[2], 2)], 1.9));
  const winkFace = (x, y, k, dir) => at(x, y, [k * dir, k], 0, l('M-3.4,.2 q2.6,-3 5,0', INK, 1.4), p('M4,.4 q2.4,-4 5,-.4 q-2.4,2.6 -5,.4Z', '#fff', 0.8), c(5.8, -0.4, 1.3, INK), l('M-4,-4.6 q3,-2 6,0 M4.6,-5 q2.6,-2 5,.4', INK, 1.2), l('M-1,7.4 Q4,11.6 8,6.6', '#a8323a', 1.4));
  const jam = s.pat(8, 8, r(0, 0, 8, 8, '#fff3da') + p('M4,.6 q3,3.4 0,6.8 q-3,-3.4 0,-6.8Z', C.gold, 0.4) + c(4, 4, 1, C.ver) + dots([[0, 0], [8, 0], [0, 8], [8, 8]], 1.3, C.marD));
  const zari = s.pat(8, 8, r(0, 0, 8, 8, C.ver) + p('M4,1 l1.2,1.8 l1.8,1.2 l-1.8,1.2 l-1.2,1.8 l-1.2,-1.8 l-1.8,-1.2 l1.8,-1.2Z', C.gold) + dots([[0, 0], [8, 0], [0, 8], [8, 8]], 1.3, '#ffe9a0'));
  const groom = l('M52,112 V120', '#dfe6f2', 3) + limb([[40, 60], [32, 78], [36, 96]], 8.6, '#fff3da', { shade: '#c9a07a' }) + at(36, 96, 0.8, 90, hand('open', plastic, 1.4)) + s.form('M42,52 C48,48 60,48 66,52 C70,60 70,84 74,113 Q54,119 33,113 C36,84 37,60 42,52Z', jam, [p('M34,50 L46,50 L42,118 H30Z', '#a8784a', 0, INK, 'opacity=".45"'), l('M54,50 V116', C.marD, 1.4), dots([[54, 60], [54, 70], [54, 80], [54, 90]], 2.4, C.gold, 0.6), p('M46,46 L54,58 L62,46 L66,51 L54,66 L42,51Z', C.gold, 1), p('M36,54 L44,50 L70,96 L67,104Z', C.ver, 1.2), l('M40,53 L68,99', C.gold, 1.6, 'stroke-dasharray="2 1.6"')], 2.6) + limb([[67, 60], [76, 74], [66, 84]], 8.6, '#fff3da', { shade: '#c9a07a' }) + at(66, 84, 0.8, 160, hand('open', plastic, 1.4)) + p('M49,42 h9 l1,8 q-5.6,4 -11,0Z', plastic[1], 1.4);
  const turban = at(54, 31, [1.02, 1.02], 0, p('M-10.6,-3.4 C-15,-13 -9,-22 1,-21.6 C11,-21.8 15,-13 11.2,-5 Q8,-11 1,-10.8 Q-6,-10.4 -10.6,-3.4Z', C.ver, 1.7), l('M-9,-8 Q0,-17 11,-9 M-6,-15 Q2,-20 9,-15', C.gold, 1.3), p('M2,-17 q-3,-10 4,-13 q5,5 0,13Z', C.gold, 1.2), c(2.6, -15, 2.4, C.par, 1), p('M-11,-5 q-7,6 -5,22 l5,-1 q-1,-12 4,-17Z', C.ver, 1.3));
  const bride = l('M160,112 V120', '#dfe6f2', 3) + s.form('M150,56 C154,52 168,52 172,56 L170,74 C178,90 184,104 187,117 Q160,123 134,117 C138,104 144,90 152,74Z', zari, [p('M146,50 L156,50 C156,80 150,100 146,122 H130Z', '#5a0f2a', 0, INK, 'opacity=".45"'), l('M160,76 L158,118 M168,76 L176,117 M153,78 L146,117', C.verD, 1.2), p('M130,110 Q160,117 190,110 V124 H130Z', C.gold, 1), l('M134,114 Q160,120.6 187,114', C.ver, 1.6, 'stroke-dasharray=".1 3"'), p('M148,72 Q160,77 173,72 V77 Q160,82 148,77Z', C.gold, 0.9)], 2.6) + limb([[171, 62], [180, 74], [172, 84]], 7, C.ver, { shade: C.verD, side: -1 }) + at(172, 84, 0.72, 150, hand('open', plastic, 1.5)) + p('M156,46 h8 l1,8 q-5,4 -10,0Z', plastic[1], 1.3) + l('M154,54 q7,7 14,0', C.gold, 2.4) + dots([[158, 58], [161, 59], [164, 58]], 1.6, C.par, 0.4);
  const veil = at(160, 35, [-0.94, 0.94], 0, p('M11,-7 C10,-16 4,-19 -1.4,-18.4 C-11,-17.8 -15,-10 -14.4,0 C-14,12 -20,26 -26,40 L-13,42 C-9,26 -7.4,12 -8,2 C-8.6,-6 -5,-13 2.4,-13.2 C6.6,-13.2 9,-10.6 11,-7Z', zari, 2), l('M10.4,-8 C8.4,-11.2 6.4,-13 2.4,-13 C-5,-12.8 -8.4,-6 -7.8,2 C-7.2,12 -9,26 -12.6,41', C.gold, 2), l('M2.6,-13 v5', C.gold, 1), c(2.6, -6.6, 1.7, C.gold, 0.6));

  // ---- the grandson behind his boxes
  const hood = '#36b5e8', hoodD = '#1a6aa8';
  const legs = p('M96,120 h13 l-1,46 h-13Z M115,120 h13 l1,46 h-13Z', '#3a3f7a', 2.2) + p('M91,162 h18 v9 h-22 q-1,-6 4,-9Z M115,162 h18 q5,3 4,9 h-22Z', C.ver, 2) + l('M89,168.6 h19 M116,168.6 h20', '#fff', 1.4);
  const body = legs + torso(s, { x: 112, y: 68, w: 44, h: 58, flare: 1, fill: hood, shade: hoodD, light: -1, ink: 3 }) + p('M102,67 Q112,78 122,67 Q126,70 125,72 Q112,86 99,72 Q98,70 102,67Z', hoodD, 1.4) + neck(112, 60, 12, 9, SKIN.wheat);
  const messy = (h) => p('M-9.6,2 C-13.4,-6 -12,-12 -9,-14 L-10,-18 L-5,-16.6 L-3,-21 L1,-17.4 L5,-20.6 L7,-16 L12,-16 C12.6,-12 11.4,-8 10.4,-4.6 L8,-7 L6,-4.6 L3,-8 L0,-5.4 L-3,-8.4 C-6,-6 -7,-3 -7,-.8 C-7.4,.8 -8.6,1.6 -9.6,2Z', h, 1.4) + l('M-6,-12 Q0,-16 6,-13.6', lite(h, 0.35), 0.8);
  const lad = (o) => head(s, { x: 112, y: 47, s: 1.3, dir: 1, light: -1, skin: SKIN.wheat, eyes: 'shut', brow: 1.4, mouth: 'o', hair: messy, hairC: '#2a1712', w: 2.2, tilt: 9, ...o });
  const snore = c(133, 56, 5, '#c8f0ff', 1.2, INK, 'fill-opacity=".8"') + l('M130.4,54 q.6,-2 2.4,-2.2', '#fff', 1) + l('M136,42 h6 l-6,7 h6 M146,28 h8 l-8,9 h8', INK, 4.4) + l('M136,42 h6 l-6,7 h6 M146,28 h8 l-8,9 h8', '#fff', 2.2);
  const box = (x, y, w, h, col, lid, mark) => p(`M${x},${y} h${w} v${h} h${-w}Z`, col, 1.9) + p(`M${x + w * 0.76},${y} h${w * 0.24} v${h} h${-w * 0.24}Z`, dark(col, 0.35), 0, INK, 'opacity=".55"') + r(x - 1.4, y - 1, w + 2.8, 4.4, lid, 1.6, 0.6) + mark;
  const boxes = box(90, 106, 46, 16, C.gold, C.mar, s.put(flower(s, C.ver, C.cream, C.gold), 112, 116.4, 0.42)) + box(94, 93, 40, 12.6, C.rani, '#ff8fc0', dots(list(6, (i) => [99 + i * 5, 101 + (i % 2) * 2]), 2, '#fff3da')) + box(92, 80, 42, 12.4, C.par, '#7fdc8a', l('M97,88 h28', C.gold, 1.8, 'stroke-dasharray="3 2.4"')) + box(97, 69.6, 33, 10, C.cob, '#8fc4ff', p('M108,78 q2,-4 5,-4 q3,2 6,2 l1,2Z', C.gold, 0.7));
  const bag = (x, y, w, h, col, art, tilt) => at(x, y, 1, tilt, l(`M${-w * 0.26},1 q${w * 0.26},-13 ${w * 0.52},0`, INK, 2.6), l(`M${-w * 0.26},1 q${w * 0.26},-13 ${w * 0.52},0`, '#fff3da', 1.1), p(`M${-w / 2},0 h${w} l1.4,${h} h${-w - 2.8}Z`, col, 1.9), p(`M${w * 0.24},0 h${w * 0.26} l1.4,${h} h${-w * 0.24}Z`, dark(col, 0.35), 0, INK, 'opacity=".55"'), art);
  const bags = bag(78, 103, 19, 26, C.ver, c(-1.6, 13, 5, C.gold, 0.9) + c(-1.6, 13, 2, C.ver), 6) + bag(92, 110, 17, 24, '#fff3da', p('M-6,14 q4,-8 8,0 q-4,6 -8,0Z', C.rani, 0.9), -4) + bag(148, 103, 19, 26, C.teal, s.put(flower(s, C.cream, C.rani, C.gold), -1.6, 13, 0.5), -6) + bag(135, 111, 17, 23, C.mar, l('M-5,8 h9 M-5,12 h9 M-5,16 h9', C.verD, 1.6), 4);
  const arms = limb([[92, 78], [76, 98], [92, 112]], 10.4, hood, { shade: hoodD, hi: '#c8f0ff' }) + at(92, 111, 0.98, 10, hand('grip', SKIN.wheat, 1.3)) + limb([[132, 78], [150, 98], [134, 112]], 10.4, hood, { shade: hoodD, hi: '#c8f0ff' }) + at(134, 111, [-0.98, 0.98], -10, hand('grip', SKIN.wheat, 1.3));

  // ---- grandmother, who sees a bargain
  const leaf = s.pat(8, 8, r(0, 0, 8, 8, '#ffd23f') + p('M2,2 q4,0 4,4 q-4,0 -4,-4Z', C.par, 0.4) + c(1.4, 6.4, 1, C.ver));
  const bun = (h) => p('M-8,5 C-11,-6 -7,-16 1,-16.4 C8.6,-16.4 12,-10 10.2,-3 C9.6,-7 6,-10 2.8,-11 C-2,-10 -6,-6 -8,5Z', h, 1.4) + c(-10, -12, 6, h, 1.5) + l('M-13,-14 q3,-3 6,0 M-12,-10.4 q3,2 5,0 M-6,-7 Q-3,-12 2,-13.4 M9,-8 Q7,-11 3.4,-13', '#fff', 0.8) + l('M-15,-17 L-5,-8', C.ver, 1.4);
  const shades = l('M-3,-1 L-9,-2.4', INK, 1.4) + p('M-6,-4.4 Q-1,-6 3.4,-4 Q3.6,3.4 -1.4,3.6 Q-6,3.4 -6,-4.4Z M4.4,-4 Q8,-5.8 11.4,-4.2 Q11.4,3 7.6,3.4 Q4.4,3 4.4,-4Z', '#3a1a4a', 1.6) + l('M-6.4,-4.8 Q2.6,-6.6 11.8,-4.6', C.rani, 1.6) + l('M-4,-2 l2.6,3 M6.4,-2.4 l2,2.6', '#c89af0', 1.2);
  const daadi = (o) => torso(s, { x: 206, y: 84, w: 38, h: 96, flare: 1.26, fill: leaf, shade: '#c06a1a', light: -1, inner: [p('M-8,-1 Q0,12 8,-1Z', SKIN.fair[0], 1.2), l('M0,8 V96', C.marD, 1), l('M-26,92 h52', C.ver, 2.4)], ink: 3 }) + p('M190,86 Q206,104 223,85 L226,92 Q206,114 188,93Z', C.ver, 1.8) + l('M190,92 Q206,111 224,91', C.gold, 1.3, 'stroke-dasharray="2 1.6"') + neck(206, 77, 9, 8, SKIN.fair) + head(s, { x: 206, y: 66, s: 1.08, dir: -1, light: -1, skin: SKIN.fair, fem: true, eyes: 'open', brow: 0.4, mouth: 'lipgrin', hair: bun, hairC: '#d9d4e4', face: shades, w: 2.1, blush: 0.6, ...o });
  const pointing = limb([[191, 96], [180, 112], [174, 98]], 9, '#ffd23f', { shade: '#c06a1a' }) + l('M169.6,101.4 l9,-3', C.ver, 1.8) + at(173, 96, 1, -146, hand('point', SKIN.fair, 1.3)) + limb([[222, 96], [234, 112], [226, 122]], 9, '#ffd23f', { shade: '#c06a1a' }) + p('M214,121 h20 l2,17 h-24Z', '#8a4be0', 2) + l('M218,121 q6,-10 12,0', INK, 2.4) + c(224, 126, 1.8, C.gold, 0.8) + at(226, 120, 0.9, 80, hand('grip', SKIN.fair, 1.4));
  const mouse = at(20, 126, 0.85, 0, s.use(shoe, 0, 0, 'fill="#e5408b" transform="scale(1.6)"'), p('M-4,-6 C-5,-11 4,-12 5,-6Z', '#a8a4bc', 1.1), c(-3, -11, 2, '#a8a4bc', 0.9), c(3, -11.4, 2, '#a8a4bc', 0.9), dots([[-0.6, -8.6], [2.4, -8.6]], 1, INK), l('M-6,-3 q-7,-2 -8,-7', '#c88a9a', 1.2));

  const scene = [back, shop, inside, frame, step, ground, groom, blank(54, 31, 1.02, 1), turban, bride, blank(160, 35, 0.94, -1), veil, mouse];
  if (!joke) return s.out([scene, body, boxes, bags, arms, lad({}), snore, daadi({}), pointing]);

  // ---- the joke: "pack this one, please"
  const gift = g('class="wrapV"', p('M107.4,66 h9.6 v58 h-9.6Z', C.ver, 2), l('M110,67 v56 M114.6,67 v56', C.gold, 1.2)) + g('class="wrapH"', p('M82,93 h62 v9.6 h-62Z', C.ver, 2), l('M83,95.6 h60 M83,100 h60', C.gold, 1.2));
  const bow = (x, y, k) => at(x, y, k, 0, p('M0,2 L-14,17 L-8,17 L-6,22 L2,4Z M0,2 L14,17 L8,17 L6,22 L-2,4Z', C.verD, 1.8), p('M0,0 C-8,-14 -24,-16 -24,-3 C-24,9 -8,8 0,0Z', C.ver, 2.2), p('M0,0 C8,-14 24,-16 24,-3 C24,9 8,8 0,0Z', C.ver, 2.2), p('M-4,-2 C-9,-8 -18,-9 -18,-3 C-18,3 -9,3 -4,-2Z M4,-2 C9,-8 18,-9 18,-3 C18,3 9,3 4,-2Z', C.verD, 1), l('M-20,-6 q1,-5 6,-5 M10,-10 q5,-2 9,1', '#ffb09a', 1.6), c(0, 0, 4.6, C.gold, 1.8), c(-1.2, -1.4, 1.2, '#fff'));
  const tag = at(131, 52, 1, 12, l('M-4,-2 Q2,-4 5,4', '#fff', 1.2), p('M2,5 L8,2 L15,6 V24 H0 V8Z', C.gold, 1.8), c(7.6, 7, 1.4, '#fff', 0.8), l('M4,20 L11,12', C.ver, 1.8), c(4.4, 13.4, 1.6, 'none', 1.3, C.ver), c(10.8, 18.8, 1.6, 'none', 1.3, C.ver));
  const order = at(200, 50, 1, 0, bubble(-4, -29, 20, 15, p('M-8,-3 h16 v12 h-16Z', C.rani, 1.5), p('M-1.8,-3 h3.6 v12 h-3.6Z', C.gold, 0.8), p('M0,-3 q-9,-8 -8,-1 q2,3 8,1 q9,-8 8,-1 q-2,3 -8,1Z', C.gold, 1.2)));
  const calm = { tilt: 0, y: 48 };
  return s.out([scene, body, boxes, bags, arms, on(1.02, gift), off(1.6, g('class="snooze"', lad({}))), off(1.45, snore), on(1.6, lad({ ...calm, eyes: 'wide', gaze: [1, 0.2], brow: 2.6, mouth: 'grit' }), sweat(92, 34, 1.5)), g('class="tag"', on(0.75, tag)), pop(1.5, bow(112, 26, 0.94)),
    on(2, winkFace(54, 31, 1.02, 1), winkFace(160, 35, 0.94, -1)), daadi({}), g('class="tap"', pointing), pop(0.3, order), between(1.5, 1.95, zap(112, 46, 34, 46, 14, '#fff', 2.6))],
    `${MOVES}.tap{transform-origin:191px 98px;animation:tap .2s .15s 4 ease-in-out both}@keyframes tap{50%{transform:rotate(-7deg)}}
    .snooze{transform-origin:112px 66px;animation:snooze .7s .1s 2 ease-in-out both}@keyframes snooze{50%{transform:rotate(5deg)}}
    .tag{transform-origin:128px 50px;animation:tag .5s .75s ease-out both}@keyframes tag{0%{transform:rotate(-40deg)}40%{transform:rotate(24deg)}70%{transform:rotate(-10deg)}100%{transform:none}}
    .wrapV{transform-origin:112px 66px;animation:wv .22s 1.02s ease-out both}@keyframes wv{from{transform:scaleY(0)}}
    .wrapH{transform-origin:82px 98px;animation:wh .22s 1.22s ease-out both}@keyframes wh{from{transform:scaleX(0)}}`);
}
paint('karachi-tariq-road', tariqRoad);

// ---------- Zainab Market: deep in the lanes of clothes, two men and one shirt ----------
function zainab(s, joke) {
  const rand = rng(19);
  const VX = 120, VY = 62; // where the lane disappears
  let hall = r(-2, -2, 244, 186, s.lin([[0, '#1d5f86'], [0.5, '#2a86a0'], [1, '#e8a86a']]));
  // far end: daylight, more shops, small people
  hall += c(VX, VY, 40, s.glow('#fff0b0')) + r(102, 44, 36, 40, '#ffe9a8', 1, 0, '#8a5a3a') + p('M102,44 h36 v7 q-4.5,4 -9,0 t-9,0 t-9,0 t-9,0Z', C.ver, 0.8) + p('M111,44 h9 v7 q-4.5,4 -9,0Z M129,44 h9 v7 q-4.5,4 -9,0Z', C.cream, 0.6) + person({ x: 113, y: 86, s: 0.5, top: C.rani, fem: true, head: { hair: 'dupatta', hat: C.gold } }) + person({ x: 128, y: 86, s: 0.52, dir: -1, top: C.par, skin: SKIN.brown, head: { mo: true, hairC: '#20120f' }, front: [8, -22, 11, -26] });
  // ceiling with beams, lamps, a fan
  const K = (k, x, y) => `${VX + x * k},${VY + y * k}`;
  hall += p(`M-2,-2 H242 L${K(0.3, 60, -62)} L${K(0.3, -60, -62)}Z`, '#17466a', 1.2) + l(range(7, (i) => `M${VX + (i - 3) * 40},-2 L${VX + (i - 3) * 6},44`), '#0e2f4c', 1.2) + range(3, (i) => { const k = [0.95, 0.62, 0.42][i], y = VY - 58 * k; return r(VX - 34 * k, y - 2 * k, 68 * k, 5 * k, '#0e2f4c', 1) + r(VX - 32 * k, y + 1.4 * k, 64 * k, 3.4 * k, '#f4ffff', 0.8, 1.4) + e(VX, y + 4 * k, 44 * k, 12 * k, s.glow('#e6fbff'), 0, INK, 0, 'opacity=".6"'); });
  // ---- walls of shirts, from the back to the front
  const tee = s.sym('tee', () => p('M-4,0 Q0,4 4,0 L12,3 L17,12 L12,15 L10,12 L10.6,34 Q0,37 -10.6,34 L-10,12 L-12,15 L-17,12 L-12,3Z', 'inherit', 1.4) + p('M4,0 L12,3 L17,12 L12,15 L10,12 L10.6,34 Q7,35.4 4,35.6 Q8,18 4,0Z', '#1c0f3a', 0, INK, 'opacity=".32"') + l('M-6,6 q-1,12 0,24', '#fff', 1, 'opacity=".55"') + l('M0,-1 V-6 q0,-2 2,-2', '#dfe6f2', 1));
  const cols = [C.ver, C.gold, C.teal, C.rani, C.par, '#ff8a3c', C.cob, '#fff3da', '#9a5be0'];
  const badge = [() => c(0, 18, 4.4, C.gold, 0.8), () => l('M-8,16 h16 M-8,21 h16', '#fff3da', 2.4), () => p('M0,12 l1.8,3.8 l4,.5 l-3,2.8 l.8,4 l-3.6,-2 l-3.6,2 l.8,-4 l-3,-2.8 l4,-.5Z', C.cream, 0.7), () => s.put(flower(s, C.cream, C.ver, C.gold), 0, 18, 0.5)];
  let wallL = '', wallR = '';
  wallL += p(`M-2,-2 L${K(0.3, -60, -62)} L${K(0.3, -60, 72)} L-2,150Z`, '#5a2a5e', 1.2); wallR += p(`M242,-2 L${K(0.3, 60, -62)} L${K(0.3, 60, 72)} L242,150Z`, '#5a2a5e', 1.2);
  for (const [j, y0] of [[0, -50], [1, -8], [2, 34]]) {
    const y1 = y0 - 7;
    wallL += l(`M${K(0.3, -62, y1)} L${K(1.3, -62, y1)}`, '#dfe6f2', 1.4); wallR += l(`M${K(0.3, 62, y1)} L${K(1.3, 62, y1)}`, '#dfe6f2', 1.4);
    for (let i = 0; i < 12; i++) {
      const k = 0.36 * 1.155 ** i;
      if (VY + y0 * k < -34 * k) continue;
      const n = i * 4 + j * 5;
      const one = (side, m) => at(VX + side * 62 * k * 1.02, VY + y0 * k, [k * 0.8, k * 0.98], 0, s.use(tee, 0, 0, `fill="${cols[m % 9]}"`), i > 4 ? badge[(m + j) % 4]() : '');
      wallL += one(-1, n); wallR += one(1, n + 3);
    }
  }
  const floor = s.form(`M-2,150 L${K(0.3, -60, 72)} L${K(0.3, 60, 72)} L242,150 V184 H-2Z`, '#ffd9a0', l(range(9, (i) => `M${VX + (i - 4) * 5},84 L${VX + (i - 4) * 46},184`) + [88, 94, 103, 116, 134, 158].map((y) => `M-2,${y} H242`).join(''), '#d8925a', 1) + p([[0, 1], [2, 1], [-2, 1], [1, 0], [-1, 0], [1, 2], [-1, 2]].map(([i, j]) => { const y = [94, 103, 116, 134][j], z = [103, 116, 134, 158][j], f = (q, h) => VX + q * (5 + (h - 84) * 0.41); return `M${f(i, y)},${y} H${f(i + 1, y)} L${f(i + 1, z)},${z} H${f(i, z)}Z`; }).join(''), '#f2ad6c'), 1.6);
  // a goat trying on a T-shirt, and a lizard on the lamp
  const shopper = at(17, 133, 0.92, 0, goat(s), p('M-9,-20 Q2,-22 11,-19 L12,-7 Q0,-4 -10,-8Z', C.cob, 1.8), p('M-9,-15 Q0,-13 12,-15 V-11 Q0,-9 -10,-11Z', C.gold, 0.8)) + range(6, (i) => p(`M${216 + (i % 2)},${134 - i * 5} h30 v5 h-30 q-3,-2.5 0,-5Z`, [C.cobD, '#3f74c8', '#1c2f6a', '#6a9ae0', C.cobD, '#3f74c8'][i], 1.4) + l(`M${220 + (i % 2)},${136.6 - i * 5} h24`, C.gold, 0.8, 'stroke-dasharray="1.6 1.2"'));
  const lizard = at(148, 14, 1, 18, l('M8,0 q7,1 9,-5 M-3,-1 l-2,-4 M-3,1 l-2,4 M4,-1 l2,-4 M4,1 l2,4', INK, 2.6) + l('M8,0 q7,1 9,-5 M-3,-1 l-2,-4 M-3,1 l-2,4 M4,-1 l2,-4 M4,1 l2,4', '#c8e070', 1.3) + p('M-12,0 Q-10,-4 -6,-2.4 Q2,-3.4 9,0 Q2,3.4 -6,2.4 Q-10,4 -12,0Z', '#c8e070', 1) + dots([[-9, -1.4], [-9, 1.4]], 1.3, INK));

  // ---- the shirt they both want
  const loud = s.pat(18, 18, r(0, 0, 18, 18, '#12b5c4') + p('M0,14 q5,-6 10,-2 q-5,4 -10,2Z M18,5 q-6,-4 -8,1 q5,3 8,-1Z', C.par, 0.6) + at(5, 5.6, 0.42, 0, range(5, (i) => `<path transform="rotate(${i * 72})" d="M0,0 C-5,-4 -4,-10 0,-10 C4,-10 5,-4 0,0Z" fill="${C.ver}" stroke-width="1.4"/>`), c(0, 0, 2.6, C.gold)) + at(14, 14, 0.4, 20, range(5, (i) => `<path transform="rotate(${i * 72})" d="M0,0 C-5,-4 -4,-10 0,-10 C4,-10 5,-4 0,0Z" fill="${C.gold}" stroke-width="1.4"/>`), c(0, 0, 2.6, C.ver)));
  const shirtInner = (h) => [p(`M8,-4 H60 V${h + 10} H14 Q18,${h * 0.5} 8,-4Z`, '#0a2a5a', 0, INK, 'opacity=".32"'), l(`M-15,10 q-2,${h * 0.4} 1,${h * 0.8} M15,14 q3,${h * 0.3} 1,${h * 0.7}`, '#0a5a6a', 1.2)];
  const shirt = at(120, 65, 1, 0, s.form('M-9,0 Q0,7 9,0 L22,4 L39,11 L34,25 L21,19 L23,56 Q0,60 -23,56 L-21,19 L-34,25 L-39,11 L-22,4Z', loud, [shirtInner(56), l('M36,10 L31,25 M-36,10 L-31,25', C.gold, 2)], 3.2), p('M-9,0 Q-4,5 0,6 L-6,14 L-14,2Z M9,0 Q4,5 0,6 L6,14 L14,2Z', '#0e8f9c', 1.6), l('M0,7 V57', INK, 1), dots([[0, 16], [0, 25], [0, 34], [0, 43], [0, 52]], 2.4, C.cream, 0.7), p('M12,30 l7,-3 l5,5 v11 h-12Z', C.cream, 1.3), c(18, 31.4, 1.1, C.ver), l('M14.6,37 h7 M14.6,40 h5', INK, 0.9), l('M18,31 Q10,24 4,24', '#fff', 0.9));

  // ---- the seller, five fingers up
  const lime = '#b8e04a', limeD = '#5f9a2a';
  const curls = (h) => p('M-9.6,2 C-14,0 -14.6,-6 -12,-8 C-15,-12 -11,-17 -8,-16 C-7,-21 -1,-21.6 1,-19.4 C5,-22.4 10,-19.6 10,-16 C14,-15 14,-9 11.4,-7.4 C12,-5 11,-4 10.2,-3.4 C10,-6 8.6,-8 6.6,-8 C4,-6 1.6,-9.4 -.6,-7.6 C-3,-6 -5.6,-8 -7,-4 C-6.6,-2 -7,0 -9.6,2Z', h, 1.5) + l('M-9,-9 q2,-4 5,-2 M-3,-14 q3,-4 6,-1 M4,-12 q4,-3 6,1', lite(h, 0.35), 0.9);
  const sellerHead = (o) => head(s, { x: 50, y: 56, s: 1.26, dir: 1, light: 1, skin: SKIN.tan, eyes: 'open', gaze: [0.9, 0], brow: -0.8, mouth: 'grin', hair: curls, hairC: '#20120f', stubble: true, w: 2.1, ...o });
  const tape = l('M41,78 Q40,96 43,112 M60,78 Q62,92 60,104', INK, 5) + l('M41,78 Q40,96 43,112 M60,78 Q62,92 60,104', C.gold, 3.2) + l('M41,78 Q40,96 43,112 M60,78 Q62,92 60,104', INK, 3.2, 'stroke-dasharray=".5 2.4" stroke-linecap="butt"');
  const seller = p('M34,130 h14 v50 h-14Z M54,130 h14 v50 h-14Z', C.cobD, 2.2) + torso(s, { x: 51, y: 77, w: 44, h: 60, flare: 1.02, fill: lime, shade: limeD, light: 1, inner: p('M0,16 l3.4,7 l7.6,1 l-5.6,5.2 l1.4,7.6 l-6.8,-3.8 l-6.8,3.8 l1.4,-7.6 l-5.6,-5.2 l7.6,-1Z', C.ver, 1.2), ink: 3.2 }) + neck(51, 70, 12, 10) + tape + sellerHead({}) +
    limb([[32, 88], [18, 98], [22, 78]], 9.6, lime, { shade: limeD, side: -1 }) + limb([[21.4, 84], [22, 72]], 6.6, SKIN.tan[0], { shade: SKIN.tan[1], hi: SKIN.tan[2] }) + at(22, 71, 1.3, -92, hand('open', SKIN.tan, 1.2)) + limb([[69, 87], [76, 102], [84, 88]], 9.6, lime, { shade: limeD }) + limb([[80, 94], [84, 84]], 6.6, SKIN.tan[0], { shade: SKIN.tan[1], hi: SKIN.tan[2] }) + at(83.4, 84, 1.06, -40, hand('grip', SKIN.tan, 1.3));
  // ---- the customer, one finger up
  const suit = '#e9c58a', suitD = '#a3743f';
  const comb = (h) => HAIR.side(h) + p('M-9.6,-5 C-9,-14 -3,-17 3,-16.6 C9,-16.4 11.6,-11 10.6,-7 C6,-12 0,-13 -9.6,-5Z', h, 1.2) + l('M-7.6,-7 C-3,-13 4,-15 9.6,-9.6 M-5,-11 C-1,-14 4,-15.4 8.6,-12', lite(h, 0.4), 0.8);
  const specs = l('M1.8,-.6 h2 M-4.2,-1 L-8,-2', INK, 1.3) + r(-5.4, -4, 7.4, 7, '#dff4ff', 1.4, 1.4, INK, 'fill-opacity=".25"') + r(3.8, -4.2, 6.6, 7, '#dff4ff', 1.4, 1.4, INK, 'fill-opacity=".25"');
  const uncleHead = (o) => head(s, { x: 190, y: 50, s: 1.24, dir: -1, light: -1, skin: SKIN.wheat, eyes: 'half', gaze: [0.8, 0.1], brow: -1.4, mouth: 'grit', hair: comb, hairC: '#4a3a40', face: specs + MO, w: 2.1, ...o });
  const MO = p('M3.6,5.2 Q7,4.8 8.6,7.2 Q6,7.2 3.7,6.8 Q1.4,7.4 -1,7.6 Q.4,5 3.6,5.2Z', '#4a3a40', 0.6);
  const uncle = p('M174,130 h14 v50 h-14Z M193,130 h14 v50 h-14Z', suitD, 2.2) + torso(s, { x: 190, y: 73, w: 42, h: 66, flare: 1.06, fill: suit, shade: suitD, light: -1, inner: [p('M-10,-2 L0,12 L10,-2 L14,3 L3,20 L0,14 L-3,20 L-14,3Z', lite(suit, 0.35), 1.2), l('M0,14 V66', suitD, 1.2), dots([[0, 24], [0, 34], [0, 44]], 2.4, C.wood, 0.6), r(-17, 22, 12, 11, suit, 1.1) + l('M-17,25 h12', suitD, 1) + l('M-14,22 v-5 M-11,22 v-4', C.ver, 1.6), r(6, 42, 13, 12, suit, 1.1)], ink: 3.2 }) + neck(190, 66, 11, 10, SKIN.wheat) + uncleHead({}) +
    limb([[209, 84], [225, 94], [220, 76]], 9.4, suit, { shade: suitD }) + at(220, 75, 1.24, -92, hand('point', SKIN.wheat, 1.2)) + limb([[172, 84], [164, 102], [157, 90]], 9.4, suit, { shade: suitD, side: -1 }) + at(157, 88, [-1.06, 1.06], 40, hand('grip', SKIN.wheat, 1.3));

  const back = [hall, wallL, wallR, floor, shopper, lizard];
  if (!joke) return s.out([back, seller, uncle, shirt, l('M91,70 q-3,2 -4,5 M149,70 q3,2 4,5', '#fff', 1.2)]);

  // ---- the joke: they pull until it fits them both
  const note = (x, y, rot) => at(x, y, 1, rot, p('M-7,-4 h14 v8 h-14Z', '#7fd08a', 1.2) + c(0, 0, 2.4, '#e6f7d8', 0.8));
  const askL = at(60, 36, 1, 0, bubble(22, -20, 22, 13, [-14, -7, 0, 7, 14].map((x, i) => note(x * 0.8, (i % 2) * 3 - 1.4, (i - 2) * 9)))), askR = at(180, 34, 1, 0, bubble(-18, -18, 15, 11, note(0, 0, -6)));
  const both = s.form('M88,78 Q120,92 152,78 C164,79 176,84 182,92 L206,122 L190,136 L176,120 L180,166 Q120,176 60,166 L64,120 L50,136 L34,122 L58,92 C64,84 76,79 88,78Z', loud, [p('M150,70 H214 V180 H168 Q176,120 150,70Z', '#0a2a5a', 0, INK, 'opacity=".32"'), l('M74,100 q-4,30 0,60 M166,104 q4,30 1,56 M96,92 q-3,20 -2,30 M146,92 q3,20 1,34', '#0a5a6a', 1.6), l('M37,124 L52,138 M203,124 L188,138', C.gold, 3)], 3.8) + p('M88,78 Q104,88 120,89 L108,104 L82,82Z M152,78 Q136,88 120,89 L132,104 L158,82Z', '#0e8f9c', 2) + l('M120,90 V172', INK, 1.3) + dots([[120, 106], [120, 121], [120, 136], [120, 151], [120, 165]], 3.6, C.cream, 0.9);
  const legs = [[72, C.cobD], [94, C.cobD], [132, suitD], [154, suitD]].map(([x, q]) => p(`M${x},160 h13 v24 h-13Z`, q, 2.2)).join('');
  const necks = neck(104, 70, 12, 12) + neck(137, 70, 11, 12, SKIN.wheat);
  const palms = at(43, 131, 1.1, 130, hand('open', SKIN.tan, 1.3)) + at(197, 131, [-1.1, 1.1], -130, hand('open', SKIN.wheat, 1.3));
  const tag = at(150, 112, 1.3, 8, l('M0,0 Q-8,-6 -14,-4', '#fff', 1), p('M-5,1 l5,-4 l5,4 v13 h-10Z', C.cream, 1.4), c(0, 1.4, 1.2, C.ver), l('M-3,6 h6 M-3,9.4 h4', INK, 1));
  return s.out([back, off(1.5, g('class="pullL"', seller), g('class="pullR"', uncle), g('class="tug"', g('class="stretch"', shirt)), between(0.2, 1.1, pop(0.2, askL)), between(0.4, 1.1, pop(0.4, askR))),
    between(1.42, 1.62, zap(120, 90, 30, 74, 16, '#fff', 4)), g('class="one"', legs, necks, both, tag, palms, head(s, { x: 104, y: 54, s: 1.26, dir: 1, light: 1, skin: SKIN.tan, eyes: 'wide', gaze: [1, 0], brow: 2.2, mouth: 'flat', hair: curls, hairC: '#20120f', stubble: true, w: 2.1 }), head(s, { x: 138, y: 52, s: 1.24, dir: -1, light: -1, skin: SKIN.wheat, eyes: 'wide', gaze: [1, 0.2], brow: 2.4, mouth: 'flat', hair: comb, hairC: '#4a3a40', face: specs + MO, w: 2.1 })), pop(2.05, l('M109,20 l8,9 l15,-20', INK, 9), l('M109,20 l8,9 l15,-20', '#5fe06a', 5))],
    `${MOVES}.pullL{transform-origin:50px 180px;animation:pl 1.2s .3s ease-in-out both}@keyframes pl{0%{transform:none}14%{transform:translateX(-7px) rotate(-3deg)}32%{transform:translateX(8px) rotate(3deg)}50%{transform:translateX(-8px) rotate(-4deg)}66%{transform:translateX(-2px) rotate(-2deg)}100%{transform:translateX(-15px) rotate(-9deg)}}
    .pullR{transform-origin:190px 180px;animation:pr 1.2s .3s ease-in-out both}@keyframes pr{0%{transform:none}14%{transform:translateX(-7px) rotate(-3deg)}32%{transform:translateX(8px) rotate(3deg)}50%{transform:translateX(-8px) rotate(-4deg)}66%{transform:translateX(2px) rotate(2deg)}100%{transform:translateX(15px) rotate(9deg)}}
    .tug{animation:tug 1.2s .3s ease-in-out both}@keyframes tug{0%{transform:none}14%{transform:translateX(-11px)}32%{transform:translateX(12px)}50%{transform:translateX(-13px)}66%,100%{transform:none}}
    .stretch{transform-origin:120px 80px;animation:st 1.2s .3s ease-in both}@keyframes st{0%,60%{transform:none}100%{transform:scale(1.72,1.05)}}
    .one{transform-origin:120px 150px;animation:one .4s 1.5s cubic-bezier(.3,1.8,.5,1) both}@keyframes one{0%{transform:scale(.4,.7);opacity:0}1%{opacity:1}}`);
}
paint('karachi-zainab-market', zainab);

// ---------- Clifton: the big wheel by the sea, one ice cream too high up ----------
function clifton(s, joke) {
  const rand = rng(77);
  const CX = 110, CY = 63, R = 44; // middle of the wheel
  // ---- sky, sea, houses
  let sky = r(-2, -2, 244, 100, s.lin([[0, '#18a8c8'], [0.55, '#7fe0d0'], [1, '#fff2b8']])) + c(208, 18, 40, s.glow('#fff6b0')) + l(range(12, (i) => { const a = (i * Math.PI) / 6; return `M${208 + Math.cos(a) * 12.5},${18 + Math.sin(a) * 12.5} L${208 + Math.cos(a) * (i % 2 ? 17 : 20)},${18 + Math.sin(a) * (i % 2 ? 17 : 20)}`; }), '#ffb52e', 2.2) + c(208, 18, 9.6, '#ffd84a', 1.4, '#e08a1c') + l('M202,15 q2,-4 6,-4', '#fff6c8', 1.6);
  sky += puff(s, 62, 20, 0.8, '#fff', '#c8f0e8', '#6fc0c0') + puff(s, 160, 44, 0.7, '#fff', '#c8f0e8', '#6fc0c0') + puff(s, 150, 14, 0.62, '#fff', '#c8f0e8', '#6fc0c0') + bird(172, 26, 0.7, '#fff') + bird(182, 32, 0.6, '#fff') + bird(76, 34, 0.6, '#fff');
  let sea = r(-2, 80, 244, 24, s.lin([[0, '#0f86c8'], [1, '#35d0c4']])) + l('M0,80 H240', '#eafff6', 1.2) + l(range(26, () => `M${rand() * 236},${83 + rand() * 15} q2.6,-1.6 5,0 t5,0`), '#c8fff4', 1) + p('M-2,100 q12,-5 24,-1 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t28,0 V112 H-2Z', '#ffe6a8', 1, '#d8a050') + l('M-2,102.4 q12,-5 24,-1 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t28,0', '#fff', 1.4);
  sea += at(88, 88, 0.8, 0, p('M-10,0 H10 L7,5 H-7Z', C.ver, 1) + p('M0,-1 V-17 L10,-3Z', '#fff', 0.9) + p('M-1.6,-1 V-14 L-8,-3Z', C.gold, 0.9)) + at(136, 90, 0.7, -24, p('M-10,2 C-8,-7 4,-8 10,-1 L14,1 L9,2.4 C3,1 -4,1 -10,2Z', '#6f8fd8', 1.1) + p('M-2,-5.4 q1,-6 5,-6 q-1,4 .6,6.4Z', '#6f8fd8', 0.9) + c(6, -1.6, 0.9, INK)) + l('M126,96 q5,-4 10,0 M133,97 q5,-4 9,0', '#fff', 1.4);
  const bloom = (x, y, w, h, n, col) => dots(list(n, () => [x + rand() * w, y + rand() * h]), 7, '#2f8f4a', 0.6) + dots(list(n, () => [x + rand() * w, y + rand() * h]), 4.4, col, 0.5) + dots(list(n, () => [x + rand() * w, y + rand() * h]), 2.6, lite(col, 0.45));
  // two houses that try to outdo each other
  const left = r(-6, 58, 62, 52, '#fffaf0', 1.6) + r(38, 58, 18, 52, '#d8c8e0', 0, 0, INK, 'opacity=".8"') + r(-8, 54, 66, 5, C.rani, 1.4) + r(6, 38, 36, 17, '#fff3da', 1.4) + r(30, 38, 12, 17, '#d8c8e0', 0, 0, INK, 'opacity=".8"') + r(4, 35, 40, 4, C.teal, 1.2) + c(18, 47, 5.4, '#7fd8f0', 1.4) + l('M18,41.6 v10.8 M12.6,47 h10.8', '#fff', 0.9) + r(28, 42, 9, 9, '#7fd8f0', 1.1) + [4, 22, 40].map((x) => p(arch(x, 66, 11, 22), '#7fd8f0', 1.3) + l(`M${x + 5.5},68 v20 M${x},78 h11 M${x + 2},84 l5,-10`, '#fff', 0.8)).join('') + r(-6, 90, 64, 3, '#fff', 1) + l(range(16, (i) => `M${-4 + i * 4},93 v9`), '#fff', 1.6) + bloom(34, 52, 24, 16, 16, C.rani) + bloom(-6, 84, 20, 14, 14, C.mar);
  const right = r(176, 52, 70, 58, '#ffa88a', 1.6) + r(222, 52, 24, 58, '#d8705a', 0, 0, INK, 'opacity=".7"') + p('M172,52 L180,43 H242 V52Z', C.cob, 1.6) + l(range(12, (i) => `M${182 + i * 6},43 l-3,9`), '#7fb0ff', 1) + [182, 202, 222].map((x) => p(arch(x, 60, 13, 20), '#5a2a5e', 1.3) + p(arch(x + 2.4, 63, 8.2, 17), '#ffe9a8', 0.8) + l(`M${x + 6.5},63 v17`, '#8a5a3a', 0.8)).join('') + r(176, 82, 70, 3, '#fff', 1) + bloom(212, 44, 30, 14, 18, '#ff5a9a');

  // ---- promenade
  const tile = s.pat(24, 12, r(0, 0, 24, 12, '#ffd9c0') + p('M0,6 L12,0 L24,6 L12,12Z', '#ff9f8a') + p('M6,6 L12,3 L18,6 L12,9Z', '#fff3da') + l('M0,6 L12,0 L24,6 L12,12Z', '#c8604a', 0.6));
  const ground = r(-2, 112, 244, 72, tile, 1.6) + r(-2, 112, 244, 72, s.lin([[0, '#fff0b0', 0.35], [1, '#a03a6a', 0.35]])) + r(-2, 109, 244, 4.6, '#fff', 1.5) + r(-2, 110.8, 244, 1.4, C.teal);
  const trees = at(68, 112, 0.94, 0, palm(s, 62, -7)) + at(166, 112, 0.98, 0, palm(s, 58, 7)) + at(236, 116, 1.1, 0, palm(s, 70, -10));

  // ---- the wheel
  const ring = (rad, w, col) => c(CX, CY, rad, 'none', w + 2.6) + c(CX, CY, rad, 'none', w, col);
  const spoke = (n, r1, r2, off0 = 0) => range(n, (i) => { const a = ((i + off0) * Math.PI * 2) / n; return `M${CX + Math.cos(a) * r1},${CY + Math.sin(a) * r1} L${CX + Math.cos(a) * r2},${CY + Math.sin(a) * r2}`; });
  const star = p(range(16, (i) => { const a = (i * Math.PI) / 8, q = i % 2 ? 8 : 17; return `${i ? 'L' : 'M'}${CX + Math.cos(a) * q},${CY + Math.sin(a) * q}`; }) + 'Z', C.ver, 1.8) + c(CX, CY, 9, C.gold, 1.6) + s.put(flower(s, C.cream, C.rani, C.gold), CX, CY, 0.72);
  const legs = l(`M${CX},${CY} L${CX - 33},122 M${CX},${CY} L${CX + 33},122 M${CX - 23},104 H${CX + 23}`, INK, 8) + l(`M${CX},${CY} L${CX - 33},122 M${CX},${CY} L${CX + 33},122 M${CX - 23},104 H${CX + 23}`, C.cob, 5) + l(`M${CX},${CY} L${CX - 33},122 M${CX},${CY} L${CX + 33},122`, C.gold, 1.6, 'stroke-dasharray="4 4"') + r(CX - 42, 119, 18, 6, C.ver, 1.8) + r(CX + 24, 119, 18, 6, C.ver, 1.8);
  const wheel = legs + l(spoke(16, 0, R), INK, 3) + l(spoke(8, 0, R), '#fff', 1.4) + l(spoke(8, 0, R, 0.5), C.gold, 1.4) + ring(R, 3.4, C.rani) + ring(R - 8, 2, C.teal) + l(spoke(32, R - 8, R), '#fff', 1) + ring(22, 1.8, C.mar) + dots(list(32, (i) => [CX + Math.cos((i * Math.PI) / 16) * R, CY + Math.sin((i * Math.PI) / 16) * R]), 2.4, '#fff6c0', 0.5) + star;
  // one cabin: hangs at 0, 0
  const cabin = (n, k, a, b, who, inFront = '', rot = 0) => {
    const g0 = ((n - 2) * Math.PI) / 4;
    return at(CX + Math.cos(g0) * R, CY + Math.sin(g0) * R, k, rot, l('M-10.6,1 V19 M10.6,1 V19', INK, 2.6), l('M-10.6,1 V19 M10.6,1 V19', '#fff', 1.1), who, at(0, 3.4, 1, 0, p('M-13,12.6 H13 C13,20 9,24.4 0,24.4 C-9,24.4 -13,20 -13,12.6Z', a, 1.9), p('M4,13 H13 C13,20 9,24 2,24.4 Q6,19 4,13Z', dark(a, 0.3), 0, INK, 'opacity=".6"'), l('M-12.6,15 H12.6', b, 2.2), range(3, (i) => p(`M${-7 + i * 7},17 l2.4,2.4 l-2.4,2.4 l-2.4,-2.4Z`, b, 0.6))), at(0, -3.6, 1, 0, p('M-14.4,4.6 Q0,-7.6 14.4,4.6 q-2.4,3.4 -4.8,0 q-2.4,3.4 -4.8,0 q-2.4,3.4 -4.8,0 q-2.4,3.4 -4.8,0 q-2.4,3.4 -4.8,0 q-2.4,3.4 -4.8,0Z', b, 1.8), p('M-4.8,4.6 Q-4,-2.6 0,-1.5 Q4,-2.6 4.8,4.6 q-2.4,3.4 -4.8,0 q-2.4,3.4 -4.8,0Z', a, 1), c(0, -2, 1.9, C.gold, 0.9)), inFront);
  };
  const rider = (x, y, k, o) => at(x, y, k, 0, face(o));
  const catRider = at(2.8, 24, 0.68, 0, catUp(s, { col: '#ff9f3c', stripe: '#c8641a' }), p('M-9.6,-19 h6.2 q0,4.6 -3,4.6 q-3,0 -3.2,-4.6Z M-2.6,-19 h6.2 q-.2,4.6 -3.2,4.6 q-3,0 -3,-4.6Z', INK, 1), l('M-8,-18 l2,2.4 M-1,-18 l2,2.4', '#7fd8f0', 1));
  const uncleRide = rider(0, 12, 1.24, { skin: SKIN.tan, hairC: '#20120f', mo: true, mood: 'flat' });
  const goatRide = at(-8, 27, 0.74, 0, goat(s, { col: '#fffaf0' }));
  const cabins = cabin(4, 0.98, C.cob, C.gold, rider(-4.6, 11, 0.92, { skin: SKIN.wheat, fem: true, hair: 'dupatta', hat: C.rani, mood: 'open' }) + rider(5, 11, 0.86, { skin: SKIN.brown, hairC: '#20120f', mood: 'smile' })) + cabin(5, 0.98, C.par, '#fff3da', rider(-4.6, 11, 0.88, { skin: SKIN.brown, hair: 'braid', fem: true, hairC: '#20120f', mood: 'o' }) + rider(5, 11.6, 0.8, { skin: SKIN.tan, hair: 'topi', hat: C.ver, mood: 'open' })) + cabin(6, 1.04, C.mar, C.cob, uncleRide, '', 13) + cabin(7, 0.98, '#8a4be0', C.gold, goatRide) + cabin(3, 0.98, C.rani, C.cream, rider(0, 11, 0.9, { skin: SKIN.wheat, hairC: '#5a5060', mo: true, mood: 'smile' })) + cabin(2, 1.02, C.teal, C.ver, catRider) + cabin(1, 1, C.gold, C.par, rider(-4.4, 11, 0.92, { skin: SKIN.tan, hairC: '#20120f', mood: 'open' }) + rider(5, 11, 0.9, { skin: SKIN.fair, fem: true, hair: 'dupatta', hat: C.gold, mood: 'open' }) + l('M-9,12 l-3,-6', INK, 3) + l('M-9,12 l-3,-6', SKIN.tan[0], 1.6));

  // ---- the ice cream
  const waffle = s.pat(4, 4, r(0, 0, 4, 4, '#f7b04a') + l('M0,0 L4,4 M4,0 L0,4', '#b8681c', 0.7));
  const cone = p('M-6.4,-1 L0,15 L6.4,-1Z', waffle, 1.7) + c(-4, -4, 5, '#ff8fc0', 1.6) + c(4, -4, 5, '#8fe08a', 1.6) + c(0, -10.6, 5.4, '#fffaf0', 1.6) + p('M-8.4,-2.4 q2,3.4 4,.4 q2,4.6 4.4,.2 q2,3.8 4.2,0 q2,2.8 4.2,-.4 q-8,-5 -16.8,-.2Z', '#ffd34d', 1) + c(0, -16.6, 2.4, C.ver, 1.1) + l('M-6.6,-5.6 q1,-2 2.6,-2 M-2.6,-12.6 q1,-2 2.8,-2', '#fff', 1.2) + dots([[2, -10], [-1.6, -8.4], [3, -13], [5.6, -4.4], [2.4, -3]], 1.2, C.rani);
  const kid = (mood, armUp) => cabin(0, 1.18, C.ver, C.gold, at(-1, 10, 1.16, 0, face({ skin: SKIN.brown, hairC: '#20120f', mood }), mood === 'o' ? p('M-4,-3 q-2.6,3 -.4,4 q2,-.6 .4,-4Z M4.4,-3 q2.8,3 .6,4 q-2.2,-.6 -.6,-4Z', '#8fd6ff', 0.6) : ''), armUp);
  const kidArm = l('M7,16 Q14,17 15.4,10', INK, 5) + l('M7,16 Q14,17 15.4,10', C.rani, 3) + c(15.6, 8.6, 2.3, SKIN.brown[0], 1);

  // ---- balloon man: the balloons are stronger than he is
  const heart = (x, y, k, col, rot) => at(x, y, k, rot, p('M0,11 C-14,1 -13,-10 -6,-10.6 C-2,-11 0,-8 0,-6 C0,-8 2,-11 6,-10.6 C13,-10 14,1 0,11Z', col, 1.6), l('M-8.4,-4 q.4,-3.4 3.4,-4', '#fff', 1.6), p('M-1.6,13 L0,10.6 L1.6,13Z', col, 0.8));
  const ball = (x, y, rx, col, extra = '') => p(`M${x - 1.8},${y + rx * 1.18 + 2.4} L${x},${y + rx * 1.14} L${x + 1.8},${y + rx * 1.18 + 2.4}Z`, col, 0.9) + e(x, y, rx, rx * 1.16, col, 1.7) + p(`M${x + rx * 0.2},${y - rx * 1.08} Q${x + rx * 1.3},${y} ${x},${y + rx * 1.12} Q${x + rx * 1.02},${y + rx * 0.7} ${x + rx * 0.94},${y} Q${x + rx * 0.8},${y - rx * 0.8} ${x + rx * 0.2},${y - rx * 1.08}Z`, dark(col, 0.3), 0, INK, 'opacity=".5"') + l(`M${x - rx * 0.6},${y - rx * 0.2} q0,${-rx * 0.5} ${rx * 0.4},${-rx * 0.6}`, '#fff', 1.8) + extra;
  const strings = l('M44,70 Q34,52 26,40 M44,70 Q42,50 40,40 M44,70 Q50,54 54,42 M44,70 Q34,44 32,22 M44,70 Q48,40 48,22 M44,70 Q28,60 20,54 M44,70 Q60,60 62,56', '#fff', 1) + l('M44,70 l-1,5', INK, 1.6);
  const balloons = strings + ball(32, 16, 8.4, C.cob) + ball(49, 15, 8.6, C.par, l('M43,13 q6,4 12,0 M42,18 q7,4 14,0', C.gold, 1.4)) + ball(20, 32, 8.4, C.ver) + ball(40, 32, 9, C.gold, c(37, 30, 1.2, INK) + c(43, 30, 1.2, INK) + l('M36,34 q4,4 8,0', INK, 1.3)) + heart(58, 35, 0.82, C.rani, 10) + ball(17, 50, 7.4, '#9a5be0') + ball(32, 48, 7.8, C.teal) + ball(61, 52, 6.6, C.mar);
  const kurti = s.pat(6, 6, r(0, 0, 6, 6, '#fff3da') + dots([[1.5, 1.5], [4.5, 4.5]], 1.8, C.cob));
  const manB = e(44, 143, 15, 3, '#7a2a4a', 0, INK, 0, 'opacity=".5"') + p('M35,122 h8 l-1,12 h-7Z M46,121 h8 l2,11 h-8Z', '#fff', 1.8) + p('M33,133 q8,-2 10,0 l-1,4 q-6,2 -10,-1Z M47,131 q8,-2 11,0 l-1,4 q-7,2 -10,-1Z', C.wood, 1.4) + limb([[34, 104], [24, 110], [22, 100]], 6.6, kurti, { shade: '#a88a70' }) + at(22, 99, 0.72, -110, hand('open', SKIN.tan, 1.4)) + torso(s, { x: 44, y: 96, w: 25, h: 30, flare: 1.2, fill: kurti, shade: '#c09a70', light: -1, inner: l('M0,0 V12', C.ver, 1.6), ink: 2.6 }) + neck(44, 92, 7.6, 6, SKIN.tan) + head(s, { x: 44, y: 85, s: 0.8, dir: 1, light: 1, skin: SKIN.tan, eyes: 'wide', gaze: [0.3, -0.9], brow: 1.8, mouth: 'shout', mo: 'thin', hair: 'topi', hairC: '#20120f', w: 2.2 }) + limb([[54, 103], [62, 92], [46, 76]], 6.6, kurti, { shade: '#c09a70' }) + at(45.6, 76, 0.76, -120, hand('grip', SKIN.tan, 1.4));

  // ---- the operator, fast asleep at his lever
  const coat = s.pat(9, 9, r(0, 0, 9, 9, C.ver) + r(0, 0, 4.5, 9, '#fff3da'));
  const tufts = (h) => p('M-9.4,3 C-14,1 -14.6,-7 -10,-8.6 C-8,-8 -7,-5 -7,-1Z', h, 1.3) + p('M10,-6 C12.6,-6.4 13,-2 10.6,.6Z', h, 1) + l('M-7,-12.4 Q0,-17.6 9,-11.4 M-7.4,-10.6 Q0,-15.6 9.4,-9.6', h, 1.1) + l('M-3,-12 q2.6,-1.4 5,-1', '#fff', 1.6);
  const opHead = (o, x = 187, y = 76, tilt = -12) => head(s, { x, y, s: 1.32, dir: -1, light: 1, skin: SKIN.tan, eyes: 'shut', brow: 1, mouth: 'o', mo: 'curl', hair: tufts, hairC: '#3a2a30', w: 2.1, blush: 0.8, tilt, ...o });
  const opBody = torso(s, { x: 190, y: 98, w: 48, h: 60, flare: 1.16, fill: coat, shade: '#6a1030', light: 1, inner: p('M-9,-2 L0,9 L9,-2 L12,2 L0,15 L-12,2Z', C.cob, 1.4) + dots([[0, 22], [0, 32]], 3, C.gold, 0.8), ink: 3.2 }) + neck(190, 91, 13, 10, SKIN.tan);
  const deck = p('M148,122 H232 L240,182 H142Z', C.cobD, 3) + p('M144,118 H236 L238,126 H142Z', '#8fc4ff', 2.4) + strip(s, 146, 128, 88, C.gold, C.ver, C.par, 6) + range(4, (i) => s.put(flower(s, i % 2 ? C.gold : C.rani, C.cream, C.ver), 160 + i * 20, 152, 0.86)) + l('M144,170 H236', C.gold, 2.4);
  const lever = l('M158,121 L152,97', INK, 5.4) + l('M158,121 L152,97', '#dfe6f2', 2.8) + c(151.4, 94.6, 5, C.par, 2) + l('M149,93 q1,-2 3,-2', '#fff', 1.2) + p('M151,122 q7,-6 14,0Z', '#3a4a7a', 1.4);
  const forearm = (up) => limb(up ? [[210, 112], [226, 108], [214, 90]] : [[209, 112], [213, 120], [198, 95]], 10, coat, { shade: '#6a1030' });
  const chin = at(199, 95, 1.1, -120, hand('grip', SKIN.tan, 1.3));
  const flatArm = limb([[170, 112], [158, 122], [178, 121]], 10, coat, { shade: '#6a1030', side: -1 }) + at(179, 120.6, 1.05, 6, hand('open', SKIN.tan, 1.3));
  const zz = l('M208,56 h7 l-7,8 h7 M217,42 h8.6 l-8.6,10 h8.6', INK, 4.6) + l('M208,56 h7 l-7,8 h7 M217,42 h8.6 l-8.6,10 h8.6', '#fff', 2.4);
  const mug = at(222, 118, 1, 0, p('M-5,-9 h10 l-1.4,9 h-7.2Z', '#eaf6ff', 1.4) + p('M-4.6,-6 h9.2 l-1,6 h-7.2Z', '#c8803a') + l('M-1,-12 q-2,-3 0,-5 M3,-12 q2,-3 0,-5', '#fff', 1.2));

  const far = [sky, sea, left, right, trees, ground, wheel, cabins];
  if (!joke) return s.out([far, kid('open', kidArm), at(CX + 21, 21, 1.02, 14, cone), balloons, manB, opBody, opHead({}), forearm(false), chin, zz, deck, lever, flatArm, mug]);

  // ---- the joke: three bounces and a party hat
  const melt = p('M168,66 C166,52 178,48 188,49 C200,48 210,54 207,66 Q206,74 203,70 Q201,64 198,68 Q196,82 192.6,78 Q191,68 187,70 Q184,76 181,71 Q178,66 175,71 Q172,82 169,76Z', '#ff8fc0', 2) + p('M190,49 C202,48 210,54 207,66 Q206,74 203,70 Q201,64 198,68 Q196,82 192.6,78 Q191,68 189,68Z', '#8fe08a', 1.4) + p('M174,55 C176,46 200,45 202,55 Q196,62 188,58 Q180,63 174,55Z', '#fffaf0', 1.6) + l('M172,60 q2,-6 8,-8', '#fff', 1.8) + dots([[180, 62], [186, 64], [197, 60], [202, 64], [190, 53], [182, 52]], 1.9, C.rani);
  const hat = p('M179,52 L189,18 L199,52 Q189,57 179,52Z', waffle, 2.2) + p('M192,28 L199,52 Q195,55 190,55Z', '#8a4a10', 0, INK, 'opacity=".35"') + p('M176,52 q3,5 6,.6 q3,6 6.6,.8 q3,5 6.6,0 q3,4 6,-1.4 q-12,-6 -25.2,0Z', '#ffd34d', 1.4) + l('M184,44 L188.4,26', '#ffe6b0', 1.4);
  const lick = p('M170,88 C164,86 160,80 163,76.6 C167,74 171,79 174,85Z', '#ff6a7a', 1.7) + l('M171,85 Q167,83 165,79', '#c8304a', 1.1);
  const beg = [[214, 0.86, '#8d8aa0', '#5b5670'], [230, 0.8, '#ffb45a', '#c8641a']].map(([x, k, col, stripe]) => at(x, 121, k, 0, catUp(s, { col, stripe, eyes: 'happy', mouth: p('M-4.6,-13 h3.8 q0,3 -1.9,3 q-1.9,0 -1.9,-3Z', '#ff6a7a', 0.7) }))).join('');
  return s.out([far, off(0.5, kid('open', kidArm)), on(0.5, kid('o', kidArm)), balloons, manB, opBody, off(1.72, opHead({}), forearm(false), chin, zz), on(1.72, g('class="wake"', off(2.1, opHead({ eyes: 'wide', gaze: [0, -1], brow: 3, mouth: 'o' }, 188, 76, 0)), on(2.1, opHead({ eyes: 'happy', brow: 1.4, mouth: 'grin' }, 188, 76, 0), lick), g('class="splat"', melt, hat))), on(1.72, forearm(true), at(214, 89, 1.06, -120, hand('point', SKIN.tan, 1.3))), deck, lever, flatArm, off(2.2, mug), pop(2.2, beg),
    off(1.72, g('class="bx"', g('class="by"', g('class="spin"', at(CX + 21, 21, 1.02, 14, cone))))), between(1.72, 2.1, zap(189, 52, 28, 40, 9, C.gold, 2.6, Math.PI, Math.PI * 2.1))],
    `${MOVES}.bx{animation:bx 1.27s .45s linear both}@keyframes bx{0%,12%{transform:none}36%{transform:translateX(12px)}66%{transform:translateX(30px)}100%{transform:translateX(58px)}}
    .by{animation:by 1.27s .45s both}@keyframes by{0%{transform:none}12%{transform:translateY(-7px);animation-timing-function:ease-in}36%{transform:translateY(5px);animation-timing-function:ease-out}48%{transform:translateY(-8px);animation-timing-function:ease-in}66%{transform:translateY(34px);animation-timing-function:ease-out}80%{transform:translateY(0);animation-timing-function:ease-in}100%{transform:translateY(28px)}}
    .spin{transform-origin:${CX + 21}px 21px;animation:spin 1.27s .45s linear both}@keyframes spin{0%,12%{transform:none}100%{transform:rotate(526deg)}}
    .splat{transform-origin:188px 62px;animation:splat .34s 1.72s ease-out both}@keyframes splat{0%{transform:scale(1.24,.5)}55%{transform:scale(.92,1.14)}100%{transform:none}}
    .wake{animation:wake .26s 1.72s ease-out both}@keyframes wake{0%{transform:translateY(6px)}60%{transform:translateY(-3px)}100%{transform:none}}`);
}
paint('karachi-clifton', clifton);

// ---------- Do Darya: dinner on stilts, and somebody under the lid is listening ----------
function doDarya(s, joke) {
  const rand = rng(64);
  // ---- night over the creek
  let sky = r(-2, -2, 244, 100, s.lin([[0, '#07304c'], [0.55, '#0f7580'], [1, '#58c8b0']])) + dots(list(34, () => [rand() * 240, rand() * 44]), 1.1, '#e6fff6') + dots(list(8, () => [rand() * 240, rand() * 36]), 2, '#fff6c0') + c(128, 26, 34, s.glow('#fff0b0')) + c(128, 26, 15, '#ffedaa', 1.4, '#e0a84a') + dots([[122, 22], [133, 31], [126, 33]], 5, '#f5d27a') + dots([[132, 20], [137, 25]], 2.6, '#f5d27a') + l('M118,20 q3,-6 9,-6.6', '#fffbe0', 1.6) +
    puff(s, 136, 40, 0.8, '#2f98a0', '#7fd8d0', '#1a6a78') + puff(s, 88, 34, 0.6, '#2f98a0', '#7fd8d0', '#1a6a78') + puff(s, 206, 20, 0.7, '#1f7f8c', '#5fc0c0', '#125868');
  sky += range(11, (i) => { const h = 6 + ((i * 7) % 11), x = -2 + i * 9 + (i > 5 ? 128 : 0); return r(x, 66 - h, 8, h + 2, '#0c5668', 0.7, 0, '#083a4c') + dots(list(4, (k) => [x + 2 + (k % 2) * 4, 69 - h + (k >> 1) * 4]), 1.5, '#ffe08a'); });
  let sea = r(-2, 66, 244, 40, s.lin([[0, '#0f6f86'], [1, '#0a4a68']])) + l('M0,66 H240', '#9ff0dc', 0.9) + l(range(9, (i) => `M${128 - 11 + (i % 3) * 2},${69 + i * 3.4} h${22 - (i % 3) * 6}`), '#ffe9a0', 1.6, 'opacity=".85"') + l(range(22, () => `M${rand() * 236},${69 + rand() * 22} q3,-1.6 6,0`), '#5fd0cc', 0.9);
  sea += at(28, 75, 0.7, 0, p('M-14,-4 Q0,1 16,-6 Q13,4 4,4 H-8 Q-13,3 -14,-4Z', C.ver, 1.4) + l('M0,-3 V-20', INK, 1.8) + p('M1,-20 L12,-6 H1Z', C.gold, 1.1) + p('M-1,-18 L-9,-5 H-1Z', '#fff3da', 1.1) + c(0, -21, 1.6, '#fff6c0', 0.6));

  // ---- rail, poles, lamps
  const pole = (x) => r(x - 2, 14, 4, 80, C.woodL, 1.6) + r(x + 0.4, 14, 1.6, 80, '#7a4420') + l(`M${x - 2},24 h4 M${x - 2},52 h4`, C.gold, 1.4) + c(x, 12.6, 3, C.gold, 1.2);
  const lamp = (x, y, k, a, b) => at(x, y, k, 0, c(0, 6, 15, s.glow('#ffe27a')), l('M0,-6 V0', INK, 1.2), p('M-3,0 H3 L6.4,5 Q7,9 3.6,13 H-3.6 Q-7,9 -6.4,5Z', a, 1.5), p('M-1.6,0 H1.6 L2.6,5 Q3,9 1.6,13 H-1.6 Q-3,9 -2.6,5Z', b, 0.7), l('M-3.6,13 H3.6', C.gold, 1.6), l('M0,14 v4 M-1.6,14 v3 M1.6,14 v3', C.ver, 0.9));
  const cord = l('M18,18 Q58,32 98,18 Q140,34 178,18 Q206,30 234,18', INK, 1.1);
  const lamps = cord + lamp(36, 30, 0.82, '#ffd34d', '#fff0a8') + lamp(80, 28.6, 0.82, '#ff7a4a', '#ffc86a') + lamp(160, 30, 0.82, '#ff6ab0', '#ffc0dc') + lamp(208, 30, 0.82, '#8fe06a', '#e6ffb0');
  const rail = r(-2, 66, 244, 3.4, C.woodL, 1.4) + r(-2, 78, 244, 2.6, C.woodL, 1.2) + l(range(24, (i) => `M${2 + i * 10.4},69 L${7.2 + i * 10.4},78 L${12.4 + i * 10.4},69`), INK, 2.6) + l(range(24, (i) => `M${2 + i * 10.4},69 L${7.2 + i * 10.4},78 L${12.4 + i * 10.4},69`), '#f0a04a', 1.2);
  const poles = pole(18) + pole(98) + pole(178) + pole(234);

  // ---- under the floor
  let deep = r(-2, 100, 244, 84, s.lin([[0, '#22c4b4'], [0.35, '#0f8f9c'], [1, '#063a5c']])) + p('M30,100 L58,100 L36,182 H-6Z M112,100 h26 l-4,82 h-38Z M196,100 h20 l22,82 h-36Z', '#c8fff0', 0, INK, 'opacity=".16"') + p('M-2,166 q20,-9 44,-3 t52,0 t52,-2 t52,2 t46,-1 V184 H-2Z', '#e8c884', 1.4, '#8a6a3a');
  const pile = (x) => r(x - 4, 97, 8, 74, '#8a5228', 2) + r(x + 0.6, 97, 3.2, 74, '#5a3014') + l(`M${x - 4},112 q4,2 8,0 M${x - 4},126 q4,2 8,0`, '#5a3014', 1) + dots([[x - 3, 108], [x + 2, 111], [x - 1.6, 119], [x + 3, 122]], 3, '#e6fff0', 0.7) + l(`M${x - 4},104 q-4,3 -2,8 M${x + 4},106 q4,4 1,9`, '#5fd06a', 1.8);
  deep += pile(18) + pile(74) + pile(142) + pile(226);
  const small = (x, y, k, dir, col, band) => at(x, y, [k * dir, k], 0, p('M-7,0 L-13,-5 L-11.6,0 L-13,5Z', dark(col, 0.15), 1.2) + p('M-9,0 C-5,-7 5,-7 9,-.4 C5,6 -5,6 -9,0Z', col, 1.4) + p('M-2.4,-5 q3.4,5 0,9.6 l2.6,-.2 q3,-4.6 0,-9.4Z', band, 0.6) + p('M-3,-5 Q0,-9 4,-4.4Z', band, 0.9) + c(5, -1.2, 1.9, '#fff', 0.7) + c(5.4, -1.2, 0.9, INK));
  const reader = (o) => at(190, 121, 1.06, 0, p('M12,0 L23,-8 L20.4,0 L23,8Z', '#e08a1c', 1.6), s.form('M15,0 C9,-13 -9,-13 -15,-1 C-10,11 9,12 15,0Z', '#ffb52e', [p('M-16,2 Q0,7 16,0 V13 H-16Z', '#fff0b8'), l('M2,-6 q-3,3 0,7 M7,-5 q-3,3 0,6', '#c8641a', 1)], 2), p('M-3,-10 Q2,-18 9,-8.4Z', '#ff7a4a', 1.4), l('M-3.6,-3 L4,-5', INK, 1.1), c(-7.4, -3, 4, '#eafcff', 1.5), c(-6.6 + o.dx, -2.6 + o.dy, 1.6, INK), l(o.mouth, INK, 1.4));
  deep += small(44, 116, 0.86, 1, '#ff7a5a', '#fff3da') + small(56, 124, 0.66, 1, '#ff7a5a', '#fff3da') + small(98, 113, 0.8, -1, '#8fb8ff', '#2a5bd7') + small(112, 122, 0.7, -1, '#8fb8ff', '#2a5bd7') + at(128, 116, 0.8, 0, p('M-8,0 C-9,-12 9,-12 8,0 q-2,2.6 -4,0 q-2,2.6 -4,0 q-2,2.6 -4,0 q-2,2.6 -4,0Z', '#ffb0e0', 1.4) + l('M-5,2 q-3,5 0,9 M0,2 q3,5 0,10 M5,2 q-2,5 1,9', '#ff8fd0', 1.5) + dots([[-3, -4], [3, -4]], 1.6, INK) + l('M-1.4,-2 q1.4,1.4 2.8,0', INK, 0.8)) + dots([[60, 112], [63, 108], [30, 110], [172, 112], [174, 107], [208, 109]], 2.4, 'none', 0).replace('fill="none"', 'fill="#d8fff6"');
  deep += at(36, 163, 1, 0, crab({ up: 0.4 })) + p('M150,160 h24 v14 h-24Z M150,160 q12,-12 24,0Z', '#b8641c', 2) + l('M150,164 h24', C.gold, 2) + dots([[156, 158], [162, 156], [168, 158]], 4, C.gold, 0.8) + l('M96,168 q-5,-9 0,-18 M102,168 q5,-9 1,-20 M210,168 q-5,-9 0,-16', '#3fb85a', 3);
  const surface = p('M-2,100 q10,-4 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t24,0 V105 q-12,3 -24,0 t-20,0 t-20,0 t-20,0 t-20,0 t-20,0 t-20,0 t-20,0 t-20,0 t-20,0 t-20,0 t-20,0Z', '#8ff0dc', 0) + l('M-2,100 q10,-4 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t24,0', '#eafff6', 1.6);

  // ---- floor
  const deck = r(-2, 90, 244, 9, '#d98f4c', 2.6) + r(-2, 90, 244, 3, '#ffc078') + l(range(16, (i) => `M${6 + i * 15.6},91 v8`), '#7a4420', 1.1) + dots(list(16, (i) => [9.4 + i * 15.6, 95.6]), 1.3, '#5a3014');

  // ---- the family
  const teal = s.pat(8, 8, r(0, 0, 8, 8, '#ff8a3c') + p('M4,1 L7,4 L4,7 L1,4Z', '#ffd34d') + c(4, 4, 1.1, C.ver));
  const pouf = (h) => p('M-9.6,2 C-13,-2 -13.4,-9 -11,-13 C-8,-20 2,-22 8,-19.4 C13,-19 14.6,-13 11.6,-8 C11,-6 10.8,-5 10.4,-4 C9,-8 6,-10 2,-10.4 C-3,-10.6 -6.4,-7 -7,-1 C-7.4,.8 -8.6,1.6 -9.6,2Z', h, 1.5) + l('M-8,-12 C-4,-18 3,-19 9,-16 M-7,-9 C-2,-14.6 4,-15.6 10,-13', lite(h, 0.35), 0.9);
  const dadHead = (o) => head(s, { x: 62, y: 46, s: 1.24, dir: 1, light: 1, skin: SKIN.tan, eyes: 'half', gaze: [0.8, 0.3], brow: 0.4, mouth: 'lipgrin', mo: 'thick', hair: pouf, hairC: '#20120f', w: 2.1, ...o });
  const bib = p('M46,69 Q62,80 78,69 L82,88 H42Z', '#fff', 2) + l('M48,74 Q62,84 77,74', C.ver, 1.4, 'stroke-dasharray="2.4 2"') + at(62, 82, 0.4, 0, crab({ up: 1 }));
  const dad = torso(s, { x: 62, y: 66, w: 44, h: 30, flare: 1.1, fill: teal, shade: '#a8401a', light: 1, ink: 3 }) + neck(62, 60, 14, 9, SKIN.tan) + bib;
  const shawl = '#9a5be0';
  const dupatta = (h) => p('M10.4,-6.4 C8.6,-12 5,-14 2,-13.8 C-5,-13.4 -8.8,-6 -8.4,2 C-6.6,-5 -2,-8.6 3,-9.8 C6.4,-9.8 8.4,-8.4 10.4,-6.4Z', h, 1.1) + p('M11.4,-8 C10,-17 4,-19.6 -1.4,-19 C-11.4,-18.4 -15.4,-10 -14.8,0 C-14.4,8 -16,14 -18,20 L-7.6,20 C-6.6,14 -7.6,9 -8.4,2 C-8.8,-6 -5,-13.4 2.4,-13.8 C6.6,-13.8 9.4,-11.6 11.4,-8Z', shawl, 1.9) + l('M10.8,-9 C8.4,-12.4 6,-13.8 2.4,-13.6 C-5,-13 -8.8,-6 -8.2,2 C-7.4,9 -6.8,14 -7.8,19', C.gold, 1.6) + l('M-10,-10 q2,-5 7,-6 M-12,-2 q-.4,8 -2.4,15', '#d0a8ff', 1.1);
  const mumHead = (o) => head(s, { x: 106, y: 50, s: 1.1, dir: 1, light: 1, skin: SKIN.fair, fem: true, eyes: 'happy', brow: 0.6, mouth: 'smile', hair: dupatta, hairC: '#2a1712', w: 2.1, ...o });
  const mum = torso(s, { x: 106, y: 68, w: 38, h: 26, flare: 1.1, fill: C.rani, shade: '#8a1450', light: 1, ink: 2.8, inner: l('M-10,1 Q0,12 10,1', C.gold, 2.2) }) + neck(106, 62, 10, 8, SKIN.fair) + p('M90,70 Q100,86 122,70 L125,77 Q108,92 88,79Z', shawl, 1.8) + l('M90,76 Q106,88 123,74', C.gold, 1.2);

  // ---- table and food
  const cloth = s.pat(8, 8, r(0, 0, 8, 8, '#fff3da') + r(0, 0, 4, 4, C.ver) + r(4, 4, 4, 4, C.ver) + r(4, 0, 4, 4, '#ff9a88') + r(0, 4, 4, 4, '#ff9a88'));
  const table = l('M48,84 V91 M144,84 V91', INK, 5) + l('M48,84 V91 M144,84 V91', C.woodL, 2.6) + p('M36,79 H156 V84 q-5,5 -10,0 t-10,0 t-10,0 t-10,0 t-10,0 t-10,0 t-10,0 t-10,0 t-10,0 t-10,0 t-10,0 t-10,0Z', cloth, 2.2) + r(35, 77, 122, 3, '#fffaf0', 1.4);
  const plate = (x, w, col = '#eaf6ff') => p(`M${x - w},75.4 H${x + w} Q${x + w * 0.7},78.6 ${x},78.6 Q${x - w * 0.7},78.6 ${x - w},75.4Z`, col, 1.2);
  const fried = at(84, 73, 0.72, 0, p('M-15,-1 L-22,-7 L-20.4,0 L-22,7Z', '#c8641a', 1.5) + p('M-17,0 C-10,-9 6,-10 16,-1 C10,8 -8,8 -17,0Z', '#f29a3a', 1.7) + l('M-8,-5 l3,9 M-2,-6 l3,11 M4,-6 l3,9', '#8a3a0c', 1.4) + l('M9,-3.6 l3,3 M12,-3.6 l-3,3', INK, 1.2) + p('M-3,-8 a4,4 0 0 1 8,0Z', '#e6f06a', 1)) + plate(84, 16);
  const drinks = p('M121,64 h7 l-1,13 h-5Z', '#8fe06a', 1.3, INK) + l('M125,64 l3,-7 h3', INK, 2.4) + l('M125,64 l3,-7 h3', C.rani, 1.3) + p('M40,64 h8 l-1.2,13 h-5.6Z', '#ff9f3c', 1.3) + l('M44,64 l-3,-7 h-3', INK, 2.4) + l('M44,64 l-3,-7 h-3', '#fff', 1.3);
  const dome = (x, y, rot) => at(x, y, 1, rot, p('M-13,0 C-13,-17 13,-17 13,0Z', '#dfe9f6', 2.2), p('M5,-11 C10,-8 12,-4 12,-.6 H5 Q9,-5 5,-11Z', '#8a9cc0'), l('M-9,-4 Q-8,-10 -2,-11.6', '#fff', 2), c(0, -14.6, 2.4, C.gold, 1.2), l('M-13.6,0 H13.6', INK, 2.4), l('M-13,0 H13', C.gold, 1.1));
  const peep = p('M126.4,76 L127,71.4 L152,67.4 L151.6,76Z', '#2a0f22', 1.2) + l('M139,76 v-3 M146,76 v-4', '#ff5a3c', 1.4) + dots([[139, 72.6], [146, 71.4]], 4.6, '#fff', 0.9) + dots([[140, 72.6], [147, 71.4]], 2, INK);

  // ---- waiter
  const vest = '#1c2f6a';
  const wHair = (h) => HAIR.side(h) + p('M-10,-4 C-11,-14 -4,-18.6 3,-18 C10,-17.6 12.6,-12 11,-6.4 C7,-12 0,-12.4 -10,-4Z', h, 1.3) + l('M-7,-9 C-3,-15 5,-16 10,-10 M-4,-11 C0,-15 5,-15 9,-12', '#7a8ac0', 0.9);
  const waiterHead = (o) => head(s, { x: 198, y: 38, s: 1.12, dir: -1, light: -1, skin: SKIN.wheat, eyes: 'happy', brow: 1, mouth: 'smile', mo: 'thin', hair: wHair, hairC: '#1a1420', w: 2.1, ...o });
  const tie = p('M198,59 l-8,-4 v8Z M198,59 l8,-4 v8Z', C.ver, 1.6) + c(198, 59, 1.9, C.verD, 1);
  const waiter = p('M187,78 h9 v11 h-9Z M200,78 h9 v11 h-9Z', '#14204a', 1.8) + p('M183,86.6 h13 v4.6 h-14Z M200,86.6 h11 q3,1 3,4.6 h-14Z', INK, 1) + torso(s, { x: 198, y: 56, w: 32, h: 27, flare: 1, fill: '#fffaf0', shade: '#9ab0d0', light: -1, inner: [p('M-18,3 L-6,0 L0,14 L6,0 L18,3 V30 H-18Z', vest, 1.3), l('M0,14 V30', '#0a1430', 1), dots([[0, 18], [0, 23]], 2.2, C.gold, 0.6)], ink: 2.8 }) + p('M184,76 h28 l1,10 q-15,5 -30,0Z', '#fff', 1.8) + l('M185,80 h27', '#c8d4e6', 0.9) + neck(198, 51, 10, 7, SKIN.wheat) + tie;
  const billArm = limb([[185, 63], [174, 72], [166, 60]], 7.4, '#fffaf0', { shade: '#9ab0d0', side: -1 }) + at(166, 59, [-0.94, 0.94], -60, hand('pinch', SKIN.wheat, 1.4));
  const trayArm = limb([[211, 63], [226, 66], [224, 48]], 7.4, '#fffaf0', { shade: '#9ab0d0' }) + at(224, 47, 0.9, -92, hand('open', SKIN.wheat, 1.4)) + p('M208,38 H240 q-3,5 -10,5 H218 q-8,0 -10,-5Z', '#dfe9f6', 1.8) + p('M213,38 q2,-9 10,-9 q9,0 10,9Z', '#f2a04a', 1.5) + l('M217,34 l2,2 M223,32 l1,3 M228,34 l-1,2', '#8a3a0c', 1.1) + l('M219,27 q-3,-4 0,-7 M226,26 q3,-4 0,-7', '#fff', 1.4);
  // the bill
  const icons = [small(0, 0, 0.42, 1, '#ff7a5a', '#fff3da'), at(0, 2, 0.42, 0, crab({ up: 1 })), p('M-2.4,-3 h4.8 l-1,6 h-2.8Z', '#8fe06a', 0.8), p('M-3.4,2 q0,-5 3.4,-5 q3.4,0 3.4,5Z', '#f2a04a', 0.8)];
  const slip = (n) => r(-7.4, 0, 14.8, n * 9 + 5, '#fffaf0', 1.6) + r(3.4, 1, 3.4, n * 9 + 3, '#d8d0e6') + range(n, (i) => at(-2.8, 7 + i * 9, 0.92, 0, icons[i % 4]) + l(`M1.6,${6 + i * 9} h4 M1.6,${8.4 + i * 9} h2.6`, i % 3 ? INK : C.ver, 1.1));
  const child = (mood) => p('M36,92 q-3,-13 6,-15 q9,0 8,15Z', C.par, 2) + p('M37,94 q-5,6 -3,12 l5,0 q-1,-6 3,-11Z M46,94 q3,6 1,12 l5,0 q1,-7 -1,-12Z', SKIN.wheat[0], 1.5) + at(43, 74, 1.28, 0, face({ skin: SKIN.wheat, hair: 'braid', fem: true, hairC: '#2a1712', mood }));

  const back = [sky, sea, lamps, poles, rail];
  const front = [table, fried, drinks];
  if (!joke) return s.out([back, deep, reader({ dx: 0, dy: -1.6, mouth: 'M-13,4 q2,1.6 4,.4' }), dad, dadHead({}), mum, mumHead({}), deck, surface, waiter, waiterHead({}), front, at(139, 0, 1, 0, plate(0, 17, '#dfe9f6')), dome(139, 69, -9), peep, trayArm, at(158, 58, 1, 0, slip(2)), billArm, child('smile')]);

  // ---- the joke: a very long bill, and a friend with scissors
  const waves = l('M150,103 q4,-3 8,0 t8,0', '#fff', 2);
  const hero = at(139, 76, 1.36, 0, crab({ up: 1.3, eyes: 0.8, mouth: 'M-3,-4.4 q3,3.6 6,0Z' }), p('M-5.4,-13.4 h10.8 M-3.6,-13.6 v-6.4 h7.2 v6.4Z', INK, 1.6), l('M-5.6,-13.4 h11.2', INK, 2), l('M-3.4,-15 h6.8', C.ver, 1.6));
  const longBill = g('class="cut"', `<g clip-path="url(#${s.id}-slot)">${g('class="roll"', at(158, 58, 1, 0, slip(9)), at(158, 146, 1, 0, c(0, 0, 5.4, '#fffaf0', 1.6), c(0, 0, 2.6, 'none', 1)))}</g>`);
  return s.out([`<clipPath id="${s.id}-slot"><rect x="140" y="57" width="40" height="130"/></clipPath>`, back, deep, off(1.05, reader({ dx: 0, dy: -1.6, mouth: 'M-13,4 q2,1.6 4,.4' })), on(1.05, reader({ dx: -1.4, dy: 0, mouth: 'M-12,5 q2,-2.6 4,0 q-2,2.4 -4,0' })), dad, off(0.7, dadHead({})), on(0.7, off(2, g('class="jaw"', dadHead({ eyes: 'wide', gaze: [1, 0.4], brow: 3, mouth: 'shout' }))), on(2, g('class="cheer"', dadHead({ eyes: 'happy', brow: 1.6, mouth: 'grin' })))), mum, off(0.9, mumHead({})), on(0.9, off(2, mumHead({ eyes: 'wide', gaze: [1, 0.4], brow: 2.4, mouth: 'o' })), on(2, mumHead({ eyes: 'open', gaze: [0.2, -1], brow: 2, mouth: 'lipgrin' }))), deck, surface, waiter, off(1.86, waiterHead({})), on(1.86, waiterHead({ eyes: 'wide', gaze: [1, 0.7], brow: 2.6, mouth: 'o' })), front, at(139, 0, 1, 0, plate(0, 17, '#dfe9f6')), off(1.45, peep), trayArm,
    longBill, on(1.8, at(158, 58, 1, 0, p('M-7.4,0 H7.4 V8 l-2.4,-2.4 l-2.6,2.8 l-2.4,-2.8 l-2.6,2.8 l-2.4,-2.8 l-2.4,2.4Z', '#fffaf0', 1.6), at(-1, 3.6, 0.8, 0, icons[2]))), billArm, on(1.45, g('class="up"', hero)), g('class="lid"', dome(139, 69, -9)), off(1.45, peep), between(1.78, 2, zap(158, 66, 8, 17, 9, '#fff', 2.4)), off(2, child('o')), on(2, child('open')), on(1.05, waves), pop(2.1, sweat(216, 26, 1.5))],
    `${MOVES}.roll{animation:roll .85s .3s cubic-bezier(.4,0,.6,1) both}@keyframes roll{from{transform:translateY(-68px)}}
    .cut{animation:cut .8s 1.8s ease-in both}@keyframes cut{0%{transform:none}25%{transform:translate(1px,14px)}100%{transform:translate(4px,48px)}}
    .jaw{transform-origin:62px 62px;animation:jaw .3s .7s ease-out both}@keyframes jaw{0%{transform:scaleY(.9)}50%{transform:scaleY(1.12)}100%{transform:none}}
    .cheer{transform-origin:62px 62px;animation:cheer .5s 2s ease-out both}@keyframes cheer{30%{transform:translateY(-6px) rotate(-4deg)}65%{transform:translateY(-2px) rotate(3deg)}}
    .lid{transform-origin:139px 64px;animation:lid .62s 1.42s both}@keyframes lid{0%{transform:none;animation-timing-function:ease-out}45%{transform:translate(-16px,-62px) rotate(-190deg) scale(1.1);animation-timing-function:ease-in}100%{transform:translate(-34px,-31px) rotate(-363deg) scale(1.2)}}
    .up{animation:up .3s 1.45s cubic-bezier(.3,1.7,.5,1) both}@keyframes up{from{transform:translateY(16px)}}`);
}
paint('karachi-do-darya', doDarya);

// ---------- I.I. Chundrigar Road: towers from the pavement, and a counter that closes for lunch ----------
function chundrigar(s, joke) {
  const rand = rng(88);
  const VX = 126, VY = -46, BY = 134; // the towers lean towards this point high above the street
  const P = (x, t) => { const k = 0.88 ** t; return `${VX + (x - VX) * k},${VY + (BY - VY) * k}`; };
  const quad = (a, b, t0, t1) => `M${P(a, t0)} L${P(b, t0)} L${P(b, t1)} L${P(a, t1)}Z`;
  const tower = (a, b, top, wall, o) => {
    let win = '', lit = '', lines = '';
    const { cols = 4, glass = '#bff4ff', lamp = '#fff3a8', gap = 0.16, side = 0, ink = '#1c3a5a', arches = false } = o;
    const w = (b - a) / cols;
    for (let j = 0; j < top; j++) for (let i = 0; i < cols; i++) { const q = quad(a + w * (i + gap), a + w * (i + 1 - gap), j + 0.2, j + 0.8); if (rand() > 0.24) win += q; else lit += q; }
    for (let j = 0; j <= top; j += arches ? 3 : 1) lines += `M${P(a, j)} L${P(b, j)}`;
    const sideWin = side ? range(top, (j) => quad(side > b ? b + (side - b) * 0.2 : a + (side - a) * 0.2, side > b ? b + (side - b) * 0.8 : a + (side - a) * 0.8, j + 0.24, j + 0.78)) : '';
    return (side ? p(quad(side > b ? b : a, side, 0, top), dark(wall, 0.34), 1.6, ink) + p(sideWin, dark(wall, 0.58)) : '') + p(quad(a, b, 0, top), wall, 1.8, ink) + p(win, glass, 0.5, ink) + p(lit, lamp, 0.5, ink) + l(lines, lite(wall, 0.5), arches ? 1.6 : 0.8) + p(quad(a - 3, b + 3, top, top + 0.42), lite(wall, 0.4), 1.4, ink);
  };
  let sky = r(-2, -2, 244, 140, s.lin([[0, '#1290a8'], [0.5, '#5fe0b8'], [1, '#f2ffb0']])) + c(VX, 20, 70, s.glow('#fdffd0')) + p(range(9, (i) => { const a = 0.5 + i * 0.27; return `M${VX},-20 L${VX + Math.cos(a) * 190},${-20 + Math.sin(a) * 190} L${VX + Math.cos(a + 0.1) * 190},${-20 + Math.sin(a + 0.1) * 190}Z`; }), '#fff', 0, INK, 'opacity=".2"') + puff(s, 92, 26, 0.86, '#fff', '#c8f8e0', '#5fc0a8') + puff(s, 128, 62, 0.8, '#fff', '#c8f8e0', '#5fc0a8') + puff(s, 122, 12, 0.6, '#fff', '#c8f8e0', '#5fc0a8');
  // two kites in the wind between the roofs
  sky += kite(214, 16, 0.9, C.rani, C.gold, 24) + kite(232, 34, 0.6, C.cob, C.cream, -14);
  const towers = tower(92, 126, 7, '#ffb07a', { cols: 4, glass: '#7a3a5a', side: 136, ink: '#6a2a3a' }) + tower(140, 170, 9, '#8f7af0', { cols: 3, glass: '#d8ccff', side: 134, ink: '#2a1a6a' }) +
    tower(-90, 60, 13, '#18a094', { cols: 9, glass: '#a8f8e8', side: 88, ink: '#06433f', gap: 0.1 }) + tower(182, 330, 14, '#ff8a5a', { cols: 8, glass: '#8a2a4a', lamp: '#ffe9a0', side: 166, ink: '#6a1a2a', arches: true });
  // washing line of an office boy, somebody waves
  const life = at(212, 87, 0.62, 6, face({ skin: SKIN.tan, hairC: '#20120f', mood: 'open', mo: true })) + l('M217,90 l5,-7', INK, 3.4) + l('M217,90 l5,-7', SKIN.tan[0], 1.8) + p('M205,91 h16 v3.4 h-16Z', C.gold, 1) + at(211, 91, 0.42, 0, s.use(pigeon(s, '#fffaf0'), -9, 0));
  const flock = at(100, 50, [0.52, 0.52], -12, p('M-10,0 C-4,-3 4,-3 9,-1 L12,0 L9,1 C4,3 -4,3 -10,0Z M0,-2 C-2,-9 -8,-12 -13,-12 C-10,-8 -7,-3 -4,-1Z M0,2 C2,8 -2,12 -7,13 C-6,8 -6,4 -4,1Z', '#fff', 1.4)) + at(152, 40, [-0.6, 0.6], 14, p('M-10,0 C-4,-3 4,-3 9,-1 L12,0 L9,1 C4,3 -4,3 -10,0Z M0,-2 C-2,-9 -8,-12 -13,-12 C-10,-8 -7,-3 -4,-1Z M0,2 C2,8 -2,12 -7,13 C-6,8 -6,4 -4,1Z', '#fff', 1.4));

  // ---- pavement
  const slab = s.pat(26, 13, r(0, 0, 26, 13, '#ffe0a8') + r(0.6, 0.6, 24.8, 11.8, '#ffd08a') + l('M2,2 h20', '#fff3d0', 0.8));
  const ground = r(-2, 120, 244, 64, slab, 2) + r(-2, 120, 244, 64, s.lin([[0, '#fff', 0.2], [1, '#a0407a', 0.4]])) + r(-2, 118, 244, 4, C.gold, 1.4) + l('M-2,120 H242', INK, 4, 'stroke-dasharray="9 9" stroke-linecap="butt"') + e(178, 172, 32, 5, '#7a2a5a', 0, INK, 0, 'opacity=".45"');

  // ---- the counter
  const stone = '#ffe9c0';
  const boothBack = r(16, 34, 74, 80, '#3a1a4a', 0) + r(16, 34, 74, 80, s.lin([[0, '#6a2a6a'], [1, '#ffa85a']])) + r(20, 44, 24, 3, C.woodL, 1) + range(5, (i) => r(21 + i * 4.4, 34 + (i % 2) * 2, 3.8, 10 - (i % 2) * 2, [C.ver, C.gold, C.teal, C.rani, C.par][i], 0.9)) + r(70, 44, 18, 13, '#fff', 1.2) + p('M71,56 l4,-6 l4,3 l4,-7 l4,2', 'none', 1.8, C.ver) + c(28, 60, 6, '#fffaf0', 1.2) + l('M28,60 v-4 M28,60 l3,1', INK, 1.2) + bulbs(s, 18, 36, 88, 36, 5, 6, { s: 0.7, glow: 5 });
  const frame = p('M4,20 H102 V126 H4Z M16,34 V112 H90 V34Z', stone, 2.8, INK, 'fill-rule="evenodd"') + p('M91,21 H101 V125 H91Z', '#d8a068', 0, INK, 'opacity=".7"') + r(-2, 8, 110, 15, C.cobD, 2.6, 2) + l('M2,11.4 h100', '#6f9bff', 1.4) + l('M9,40 v66 M97,40 v66', C.gold, 1.6) + r(0, 122, 106, 62, '#e0a86a', 2.6) + range(4, (i) => r(6 + i * 25, 130, 20, 40, '#f2c48a', 1.4) + s.put(flower(s, C.ver, C.cream, C.gold), 16 + i * 25, 150, 0.7));
  // sign: a coin, a sack, a coin
  const sign = [20, 38, 68, 86].map((x) => c(x, 15.4, 4.6, C.gold, 1.2) + c(x, 15.4, 2.6, 'none', 0.9, '#a8641a')).join('') + p('M46,20 q-2,-6 5,-8 l-1.6,-2 h7.2 l-1.6,2 q7,2 5,8Z', '#fff3da', 1.2) + l('M50,12.4 h6', C.ver, 1.4);
  const slats = s.pat(8, 6, r(0, 0, 8, 6, '#c8d2e6') + r(0, 3.6, 8, 2.4, '#8f9cc0') + l('M0,.6 H8', '#fff', 0.9) + l('M0,5.6 H8', '#4a5680', 0.8));
  const roll = r(15, 28, 76, 13, slats, 2.2) + r(15, 38, 76, 4.4, C.ver, 1.6) + r(47, 40, 12, 4, C.gold, 1.2, 1);
  const ledge = r(0, 108, 106, 8, '#fff3da', 2.6) + r(0, 113, 106, 3.4, '#d8a068');
  const tiffin = p('M20,108 v-6 h15 v6Z', '#dfe9f6', 1.4) + p('M20,102 v-5 h15 v5Z', '#f2a04a', 1.4) + l('M18.6,108 v-15 q9,-6 18,0 v15', INK, 2.8) + l('M18.6,108 v-15 q9,-6 18,0 v15', '#dfe9f6', 1.2) + p('M24,97 q3.6,-5 7.4,0Z', C.par, 1) + p('M70,108 q10,-7 20,0Z', '#e8b060', 1.4) + dots([[76, 105.8], [81, 105], [85, 106.4]], 1.4, '#a8641a');
  // clock with a fork and a spoon for hands
  const clock = c(113, 40, 9.4, C.ver, 2.2) + c(113, 40, 7.2, '#fffaf0', 1.2) + dots([[113, 34.4], [118.6, 40], [113, 45.6], [107.4, 40]], 1.4, INK) + l('M113,40 V35.4 M111.6,35.6 v-1.6 M113,35.6 v-1.6 M114.4,35.6 v-1.6 M111.6,35.6 h2.8', INK, 1) + l('M113,40 l3,2.6', INK, 1.1) + e(117, 43.2, 1.8, 1.3, INK, 0, INK, 40) + l('M103,34 v12', INK, 2.4);

  // ---- the clerk, one bite away from lunch
  const knitted = s.pat(6, 6, r(0, 0, 6, 6, '#3aa86a') + l('M0,1 L3,4 L6,1', '#1f7a48', 1.1));
  const halo = (h) => p('M-9.4,3 C-14,1 -14.6,-7 -10.6,-9 C-8,-8 -7,-5 -7,-1Z', h, 1.3) + p('M10,-6 C12.6,-6.4 13,-2 10.6,.6Z', h, 1) + l('M-7,-12.4 Q0,-17.6 9,-11.4 M-7.4,-10.6 Q0,-15.6 9.4,-9.6', h, 1);
  const low = l('M-4,1 L-9,-2', INK, 1.1) + p('M-5,.6 h7 q0,5.4 -3.5,5.4 q-3.5,0 -3.5,-5.4Z M4,.4 h7 q0,5.4 -3.5,5.4 q-3.5,0 -3.5,-5.4Z', '#dff4ff', 1.3, INK, 'fill-opacity=".16"') + l('M2,1 h2', INK, 1.2);
  const clerk = torso(s, { x: 54, y: 86, w: 46, h: 30, flare: 1.1, fill: knitted, shade: '#145a34', light: 1, inner: p('M-8,-2 L0,16 L8,-2Z', '#fff3da', 1.2) + p('M-2.4,3 h4.8 l1.4,14 l-3.8,4 l-3.8,-4Z', C.ver, 1), ink: 2.8 }) + neck(54, 80, 12, 8, SKIN.brown) + head(s, { x: 54, y: 67, s: 1.16, dir: 1, light: 1, skin: SKIN.brown, eyes: 'half', gaze: [0.8, 0], brow: 1.4, mouth: 'flat', mo: 'thick', hair: halo, hairC: '#dcdce8', face: low, w: 2.1 }) + limb([[75, 98], [84, 104], [79, 88]], 7.6, knitted, { shade: '#145a34' }) + p('M72,78 q8,-7 14,0 q-1,6 -7,5 q-6,2 -7,-5Z', '#e8b060', 1.4) + dots([[77, 78.6], [82, 77.8]], 1.4, '#a8641a') + at(79, 88, 0.94, -92, hand('pinch', SKIN.brown, 1.4));

  // ---- the young woman with everything they asked for
  const pinkD = '#8a1a5a', pink = '#ee4a94';
  const tail = (h) => p('M-9,-12 C-16,-20 -24,-16 -30,-21 C-29,-15 -36,-14 -41,-16 C-37,-10 -40,-6 -44,-5 C-34,-2 -20,0 -9,-5Z', h, 1.7) + l('M-12,-10 C-20,-14 -26,-12 -34,-13 M-13,-7 C-20,-8 -28,-6 -36,-7', lite(h, 0.35), 0.9) + p('M-9.6,2 C-13.4,-6 -12.4,-14 -5,-17.6 C2,-20.4 11,-17.6 11.8,-9 C12,-6 11,-5 10.4,-3.4 C10,-7 8.4,-9.4 5.4,-10.6 C2,-7.6 -3.6,-7 -6.4,-6 C-7.4,-4 -7,-1 -7.4,.6 C-7.6,1.4 -8.6,1.8 -9.6,2Z', h, 1.5) + l('M-7,-11 C-3,-16 4,-17 9,-12.6', lite(h, 0.4), 1) + e(-10.4, -9, 2, 4.2, C.gold, 1.1, INK, 16) + l('M4,-17 q4,-6 9,-5 M1,-18 q0,-5 4,-7', h, 1.3);
  const goggles = l('M-4,-1 L-9,-2.4', INK, 1.1) + c(-1.4, -0.6, 4.3, '#dff4ff', 1.5, INK, 'fill-opacity=".08"') + c(7.4, -0.8, 3.8, '#dff4ff', 1.5, INK, 'fill-opacity=".08"') + l('M2.8,-1 h1', INK, 1.3);
  const girl = (o) => head(s, { x: 176, y: 55, s: 1.22, dir: -1, light: -1, skin: SKIN.tan, fem: true, eyes: 'open', gaze: [0.9, 0.1], brow: 1.6, mouth: 'smile', hair: tail, hairC: '#3a1a14', face: goggles, w: 2.1, ...o });
  const lapel = p('M-7,-2 L0,22 L7,-2 L15,4 L8,16 L11,19 L1,40 H-1 L-11,19 L-8,16 L-15,4Z', lite(pink, 0.25), 1.4) + p('M-6,-2 L0,20 L6,-2Z', '#fffaf0', 1) + dots([[0, 44]], 3, C.gold, 0.9) + r(8, 28, 10, 2.6, pinkD, 0.8);
  const bodyG = p('M160,128 h15 l-1,46 h-13Z M179,128 h15 l-1,46 h-13Z', '#2a3a8a', 2.2) + p('M158,170 h17 v7 h-24 q0,-5 7,-7Z M178,170 h17 v7 h-24 q0,-5 7,-7Z', C.gold, 1.8) + torso(s, { x: 177, y: 77, w: 42, h: 54, flare: 1.1, fill: pink, shade: pinkD, light: -1, inner: lapel, ink: 3.2 }) + neck(177, 70, 10, 10, SKIN.tan) + p('M196,92 l12,28 l-10,6Z', C.wood, 2) + l('M190,80 L204,112', INK, 3.4) + l('M190,80 L204,112', C.wood, 1.6);
  const armFar = limb([[194, 89], [204, 108], [160, 112]], 9.6, pink, { shade: pinkD });
  const armNear = limb([[159, 89], [150, 114], [124, 108]], 10, pink, { shade: pinkD, hi: '#ffa8cc', side: -1 });
  // files
  const colsF = [C.teal, C.gold, C.ver, '#fff3da', C.par, '#8a4be0', C.mar, C.cob, C.rani];
  const file = (w, col, n) => p(`M${-w / 2},-3 H${w / 2} V3 H${-w / 2} q-2.4,-3 0,-6Z`, col, 1.6) + r(-w / 2 + 2.4, -1.5, w - 2, 2.8, '#fffaf0', 0.7) + l(`M${-w / 2 + 4},-.2 h${w - 7}`, '#b8a890', 0.7) + (n % 3 === 1 ? p(`M${w * 0.14},-3 h3 v8 l-1.5,-1.8 l-1.5,1.8Z`, C.ver, 0.7) : n % 3 === 2 ? l(`M${-w * 0.16},-3.4 v6.8`, C.ver, 1.6) : '');
  const place = (i) => [129 + Math.sin(i * 0.9) * 3.4, 103 - i * 6.4, Math.sin(i * 1.7) * 3];
  const pile = range(9, (i) => { const [x, y, a] = place(i); return at(x, y, 1, a, file(35 - (i % 3) * 3, colsF[i], i)); });
  const paper = (col = '#fffaf0') => p('M-7,-9 L6,-10 L8,8 L-6,9Z', col, 1.6) + l('M-4,-5 l7,-.6 M-4,-1.6 l8,-.6 M-3.6,1.8 l5,-.4', '#8a9cc0', 1) + c(3.4, 4.6, 2, 'none', 1, C.ver);
  const loose = at(153, 17, 0.8, 24, paper()) + at(222, 50, 0.72, -30, paper()) + at(217, 113, 0.66, 40, paper()) + at(133, 116, 0.6, 70, paper('#fff3b0'));
  const top = at(130, 48.6, 1.02, 0, s.use(pigeon(s)));
  const hands = at(124, 108, 1.05, 186, hand('open', SKIN.tan, 1.3)) + at(150, 110, 0.9, 186, hand('open', SKIN.tan, 1.3));

  const back = [sky, towers, life, flock, ground];
  if (!joke) return s.out([back, boothBack, clerk, roll, frame, sign, ledge, tiffin, clock, armFar, bodyG, girl({}), pile, top, armNear, hands, loose]);

  // ---- the joke: lunch time, and who is behind the shutter now
  const boss = at(-9, 0, 1, 0, at(46, 109, 4.1, 0, s.use(pigeon(s))) + l('M66,56 L56,52', INK, 2) + c(73, 58, 7.6, '#fffaf0', 2.4) + c(75.4, 59.4, 2.7, INK) + p('M65,58 a8,8 0 0 1 16,-.6 q-8,-2 -16,.6Z', '#7a8cb0', 1.6) + l('M64,47 q7,-6 15,-2', INK, 5) + l('M64,47 q7,-6 15,-2', '#fff', 2.6) + p('M83,68 q-7,-5 -13,1 q-4,4 -8,1 q3,8 11,5 q3,-1 5,-3 q4,4 10,1 q4,-3 3,-6 q-4,3 -8,1Z', '#fff', 1.8) + p('M58,72 l7,-3 l4,6 l-5,5Z', C.ver, 1.6) + p('M63,79 l6,-3 l5,18 l-5,7 l-6,-4Z', C.ver, 1.8) + l('M65,84 l6,-2 M67,91 l6,-2', C.gold, 1.6) + p('M22,92 q-4,-10 6,-14 q14,-4 26,6 q-8,14 -22,14 q-8,0 -10,-6Z', '#7a8cb0', 2.2) + l('M27,90 q10,2 20,-6 M30,94 q10,1 18,-6', '#cfdcf0', 1.4));
  const crumbs = p('M70,108 q3,-5 7,-4 q-1,2 2,4Z', '#e8b060', 1.3) + dots([[84, 107], [88, 105.6], [81, 106.6]], 1.6, '#e8b060', 0.6);
  const stamp = at(97, 100, 1, 0, p('M-6,8 h12 v-4 h-3 q-1,-6 2,-8 q0,-5 -5,-5 q-5,0 -5,5 q3,2 2,8 h-3Z', C.wood, 1.8), r(-7, 5, 14, 3.4, C.ver, 1.4));
  const foot = at(171, 42, 0.94, -8, c(0, 0, 7.4, '#ffd0c0', 0, INK, 'fill-opacity=".85"'), c(0, 0, 7.4, 'none', 1.7, '#e01f1f'), l('M0,4.6 V-1 M0,-1 L-3.6,-4.4 M0,-1 V-5.4 M0,-1 L3.6,-4.4', '#e01f1f', 1.8));
  const land = [[112, 72, -38], [136, 20, 24], [152, 74, -64], [206, 22, 30], [218, 58, 62], [128, 96, 16], [226, 100, -24], [100, 30, -50], [186, 14, -14]];
  const flying = land.map(([x, y, a], i) => { const [px, py, pa] = place(i); return `<g class="fly" style="--x:${f1(px - x)}px;--y:${f1(py - y)}px;--r:${f1(pa - a)}deg;transform-origin:${x}px ${y}px;animation-delay:${f1(0.72 + (i % 3) * 0.03)}s">${at(x, y, 0.94, a, i % 2 ? paper(i % 4 === 1 ? '#fff3b0' : '#fffaf0') : file(30, colsF[i], i))}</g>`; }).join('');
  const onHead = at(180, 32.6, 1.3, 0, s.use(pigeon(s, '#fffaf0')));
  const point = limb([[74, 98], [92, 98], [98, 62]], 7.6, knitted, { shade: '#145a34' }) + at(98, 62, 1.1, -64, hand('point', SKIN.brown, 1.4));
  return s.out([`<clipPath id="${s.id}-win"><rect x="15" y="33" width="76" height="77"/></clipPath>`, back, boothBack, off(0.66, clerk), on(0.66, boss), `<g clip-path="url(#${s.id}-win)">${g('class="shut"', r(15, -36, 76, 76, slats, 1.6), r(15, 36, 76, 5, C.ver, 1.6), r(47, 38, 12, 4, C.gold, 1.2, 1), at(53, 4, 1.5, 0, c(0, 0, 11, '#fffaf0', 1.6), l('M-4,-6 v12 M-6,-6 v3.4 q2,2.4 4,0 v-3.4', INK, 1.4), l('M4,6 V0', INK, 1.4), e(4, -3, 2.4, 3.4, INK)))}</g>`, r(15, 28, 76, 9, slats, 2.2), frame, sign, ledge, off(0.66, tiffin), on(0.66, crumbs), between(0.18, 0.62, point), g('class="tick"', clock),
    g('class="blast"', armFar, bodyG, off(0.72, girl({})), on(0.72, off(2.1, girl({ eyes: 'wide', brow: 3, mouth: 'shout' }))), on(2.1, girl({ eyes: 'wide', gaze: [0.2, -1], brow: 2, mouth: 'flat' })), off(0.72, pile), armNear, hands), off(0.72, top, loose), flying, between(0.62, 0.95, zap(53, 108, 44, 58, 12, '#fff', 3, Math.PI * 1.04, Math.PI * 1.96)),
    g('class="stamp"', stamp), on(2.1, foot), between(2.08, 2.32, zap(171, 42, 12, 22, 10, C.gold, 2.6)), g('class="perch"', onHead)],
    `${MOVES}.shut{animation:shut 1.5s .46s both}@keyframes shut{0%{transform:translateY(-6px);animation-timing-function:cubic-bezier(.7,0,1,.6)}13%{transform:translateY(69px)}17%{transform:translateY(63px)}21%,72%{transform:translateY(69px);animation-timing-function:ease-in-out}100%{transform:translateY(-6px)}}
    .tick{transform-origin:113px 40px;animation:tick .34s .1s ease-in-out both}@keyframes tick{25%{transform:rotate(16deg) scale(1.2)}65%{transform:rotate(-14deg) scale(1.2)}}
    .fly{animation:fly 1.1s .72s cubic-bezier(.1,.8,.3,1) both}@keyframes fly{0%{transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:0}1%{opacity:1}100%{transform:none}}
    .blast{transform-origin:180px 176px;animation:blast .6s .68s ease-out both}@keyframes blast{25%{transform:rotate(7deg)}60%{transform:rotate(-2deg)}}
    .stamp{animation:stamp .5s 1.86s both}@keyframes stamp{0%{transform:none;animation-timing-function:ease-in}48%{transform:translate(68px,-60px) rotate(20deg);animation-timing-function:ease-out}100%{transform:none}}
    .perch{animation:perch .5s 1.3s ease-out both}@keyframes perch{0%{transform:translate(60px,-50px);opacity:0}1%{opacity:1}80%{transform:translateY(-3px)}100%{transform:none}}`);
}
paint('karachi-i-i-chundrigar-road', chundrigar);
