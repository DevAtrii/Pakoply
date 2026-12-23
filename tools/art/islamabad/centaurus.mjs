// Centaurus: cool white marble, a glass roof, three towers looking in, and the first step of the escalator.
import { Art, C, INK, at, c, cloud, coarse, dark, dots, during, e, light, ln, mix, motion, mv, n, p, person, poly, r, small, times, tufts } from '../kit-b.mjs';

const list = (count, f) => Array.from({ length: count }, (_, i) => f(i));
/** Height of the escalator's treads at x. */
const step = (x) => 134 - (x - 52) * 0.42;

/** One pair, toes to the right, soles on y. */
const pair = (a, kind, col) => {
  const one = { khussa: p('M-10 1C-12 -7 -5 -8 -1 -5C4 -2 8 -3 10 -8Q11 -11 8 -12Q15 -14 14 -6C12 0 7 1 1 1Z', col, 1.7) + ln('M-8 -1.4Q0 -3 9 -2.6', 1.3, C.gold) + dots([[3, -4.6]], 1.8, C.gold), sandal: p('M-9 1V-2H9Q11 1 8 1Z', col, 1.6) + ln('M-1 -2Q3 -8 7 -2M-8 -2Q-6 -7 -3 -2', 2.2, dark(col, 0.3)), joggers: p('M-9 1V-7Q-5 -9 -2 -6Q3 -3 9 -3Q11 1 9 1Z', col, 1.7) + ln('M-9 0H10', 1.8, '#fff') + ln('M-1 -5l2 -2M1.4 -4l2 -2', 1, '#fff'), boot: p('M-8 1V-13H1V-5Q9 -5 9 1Z', col, 1.8) + ln('M-7 -10H0', 1.2, '#8a90a8') + ln('M-8 0H9', 1.6, '#5a6078') }[kind];
  return at(3.6, -3.6, 0.94, 0, one) + one;
};

function picture() {
  const a = new Art('islamabad-centaurus', 14);
  // --- the glass roof, and what stands over it
  let roof = r(0, 0, 240, 62, a.fade([[0, '#2f8fe0'], [1, '#c8f0f8']])) + cloud(a, 40, 26, 0.7, '#fff', '#9ac0e0') + cloud(a, 206, 14, 0.6, '#fff', '#9ac0e0');
  const towerAt = (x, w, h, flip) => { const d = `M${x} 62V${62 - h}Q${x + w * 0.1} ${54 - h} ${x + w} ${46 - h}V62Z`; const inner = p(`M${x + w * 0.6} 0H${x + w}V62H${x + w * 0.6}Z`, '#1f6f9a', 0, INK, { opacity: 0.6 }) + ln(times(14, (i) => `M${x} ${60 - i * 5}Q${x + w / 2} ${57 - i * 5} ${x + w} ${55 - i * 5}`), 1, '#d8f8ff') + ln(`M${x + w * 0.3} 0V62M${x + w * 0.6} 0V62`, 0.8, '#d8f8ff') + ln(`M${x + 2.4} 62V${64 - h}`, 1.6, '#fff', { opacity: 0.8 }); return at(flip ? 2 * x + w : 0, 0, [flip ? -1 : 1, 1], 0, a.solid(d, '#4ab0cc', { w: 1.8, sh: '#1f6f9a', dy: 0, inside: inner })); };
  roof += towerAt(74, 20, 34, 0) + towerAt(100, 22, 46, 0) + towerAt(128, 20, 38, 1);
  roof += ln('M-4 44Q120 -34 244 44M-4 62Q120 4 244 62M-4 24Q120 -70 244 24', 3) + ln('M-4 44Q120 -34 244 44M-4 62Q120 4 244 62M-4 24Q120 -70 244 24', 1.5, '#fff') + ln(times(9, (i) => `M${-30 + i * 37.5} -4L${n(18 + i * 25.5)} 62`), 2.4) + ln(times(9, (i) => `M${-30 + i * 37.5} -4L${n(18 + i * 25.5)} 62`), 1.1, '#fff');

  // --- two floors of shops
  let mall = p('M-2 54Q120 40 242 54V136H-2Z', '#eef4f2', 2.2) + p('M-2 54Q120 40 242 54V60Q120 46 -2 60Z', '#1f9a6a', 1.2);
  const shop = (x, y, w, h, glow, inner) => p(`M${x} ${y}h${w}v${h}h${-w}Z`, glow, 1.7) + inner + ln(`M${x + 3} ${y + h - 3}l6 ${-h + 8}`, 1.4, '#fff', { opacity: 0.8 });
  const dress = (x, y, col) => p(`M${x - 3} ${y}h6l1 5l5 15h-18l5 -15Z`, col, 1.1) + c(x, y - 3, 2.2, '#e8d8c8', 0.8) + ln(`M${x - 7} ${y + 16}h14`, 0.9, C.gold);
  mall += shop(4, 66, 40, 58, '#ffe2f0', dress(15, 74, C.pink) + dress(33, 78, '#7a45b0') + p('M4 106h40v18h-40Z', '#ff9ac8', 1.2) + p('M10 106v-6h9v6ZM22 106v-9h8v9ZM33 106v-5h8v5Z', C.gold, 1) + p('M10 100q4.5 -4 9 0M22 97q4 -4 8 0', null, 0.9));
  mall += shop(50, 64, 42, 60, '#fff3c0', [78, 92, 106].map((y, j) => ln(`M51 ${y}h40`, 1.5, '#a3b4bc') + times(4, (i) => at(57 + i * 9.6, y - 1, 0.42, 0, pair(a, ['joggers', 'khussa', 'sandal'][(i + j) % 3], [C.red, C.blue, C.gold, C.green][(i * 3 + j) % 4])))).join(''));
  mall += shop(98, 62, 50, 40, '#c8ecff', times(3, (i) => p(`M${102 + i * 15} 68h12v9h-12Z`, '#1b2a4a', 1.1) + p(`M${103 + i * 15} 69h10v7h-10Z`, [C.teal, C.pink, C.gold][i]) + ln(`M${108 + i * 15} 77v3M${105 + i * 15} 80h6`, 1)));
  mall += shop(154, 61, 40, 34, '#ffd9b0', c(168, 74, 8, C.green, 1.3) + ln('M163 74h10M168 69v10', 1.6, '#fff') + p('M180 66h9l-1.4 18h-6.2Z', '#fff', 1.1) + ln('M180.6 72h7.6', 2.4, C.red)) + shop(200, 63, 44, 30, '#d8f0c0', dots([[208, 82], [216, 82], [224, 82], [232, 82], [212, 75], [220, 75], [228, 75]], 8, INK) + dots([[208, 82], [216, 82], [224, 82], [232, 82], [212, 75], [220, 75], [228, 75]], 6, C.gold));
  // under the escalator: every husband in the building
  const bagOf = (x, y, w, h, col) => ln(`M${x + w * 0.25} ${y - h}q${w * 0.25} -6 ${w * 0.5} 0`, 1.2) + p(`M${x} ${y - h}h${w}v${h}h${-w}Z`, col, 1.5) + p(`M${x + w * 0.72} ${y - h}h${w * 0.28}v${h}h${-w * 0.28}Z`, dark(col, 0.25)) + c(x + w * 0.38, y - h * 0.5, w * 0.16, '#fff', 0);
  const husbands = p('M168 119H238V123H168Z', '#a35a2a', 1.6) + ln('M172 123v7M234 123v7', 2.6) + small(a, { x: 188, y: 133, s: 0.42, line: 1.6, feet: 'sit', cloth: '#8fc4f0', legs: '#fff', skin: C.skin[1], hair: 'bald', stache: 'thick', eyes: 'shut', mouth: 'ooh', tilt: 18 }) + small(a, { x: 217, y: 133, s: 0.42, line: 1.6, feet: 'sit', cloth: '#ff8a2a', legs: '#fff', skin: C.skin[0], hair: 'quiff', eyes: 'shut', mouth: 'flat', tilt: -20 }) + bagOf(170, 132, 9, 11, C.pink) + bagOf(198, 132, 11, 14, C.gold) + bagOf(229, 132, 11, 17, C.teal) + bagOf(203, 119, 8, 9, C.red);

  // --- marble floor
  const floor = p('M-2 128H242V182H-2Z', '#e6f2ec', 2.2) + p(times(4, (j) => times(7, (i) => { const y0 = 128 + j * 13, y1 = y0 + 13, f = (x, y) => 120 + (x - 120) * (1 + (y - 128) * 0.012), x0 = -80 + i * 64 + (j % 2) * 32; return poly([[f(x0, y0), y0], [f(x0 + 32, y0), y0], [f(x0 + 32, y1), y1], [f(x0, y1), y1]]); })), '#7fc4a4') + ln('M20 150q10 -4 18 1t16 -2M130 160q12 -5 20 1t20 -2M190 142q8 -3 14 1', 1.1, '#4f9a7a', { opacity: 0.7 });

  // --- the escalator
  const X0 = 52, X1 = 250;
  const under = a.solid(`M36 137H${X0 + 14}L${X1} ${n(step(X1) + 16)}V${n(step(X1) - 2)}L${X0} ${step(X0) - 1}H36Z`, '#c4d0da', { w: 2.8, sh: '#7f8ea0', hi: '#fff', dy: -4, dx: 0, inside: ln(`M${X0 + 16} 131L${X1} ${n(step(X1) + 9)}`, 2.4, '#1f9a6a') });
  const treads = ln(`M${X0 - 14} ${X0 && 133}H${X0}` + times(17, (i) => `V${n(step(X0 + i * 12) - 5)}h12`), 2.6) + ln(times(17, (i) => `M${X0 + i * 12 + 1} ${n(step(X0 + i * 12) - 4)}h10`), 1.4, '#ffe27a');
  const glass = p(`M44 134V112L${X0 + 8} 106L${X1} ${n(step(X1) - 26)}V${n(step(X1) - 3)}L${X0} 134Z`, '#bfeaf4', 0, INK, { opacity: 0.18 }) + ln(times(4, (i) => `M${92 + i * 44} ${n(step(92 + i * 44) - 6)}V${n(step(92 + i * 44) - 25)}`), 1.2, '#fff', { opacity: 0.9 });
  const railD = `M46 134C34 134 34 108 48 107H${X0 + 6}L${X1} ${n(step(X1) - 27)}`;
  const rail = ln(railD, 6.4) + ln(railD, 3.2, C.red) + ln(`M${X0 + 12} 103.4L${X1} ${n(step(X1) - 28)}`, 0.9, '#ffb0a0');

  // --- the passengers
  const teen = person(a, { x: 142, y: step(142) - 5, s: 0.72, line: 2.4, cloth: '#ffd23a', legs: '#3a4a8a', shoe: '#fff', skin: C.skin[2], hair: 'curly', glasses: 'dark', turn: 0.5, eyes: 'open', mouth: 'smirk', arms: { l: [-18, -34, 'fist'], r: [17, -56, 'fist', { over: at(18, -62, 1, 10, p('M-3.4 -6H3.4V6H-3.4Z', '#2b2140', 1.4) + p('M-2.2 -4.6H2.2V4H-2.2Z', '#8fe0ff')) }] } }) + at(142, step(142) - 5, 0.72, 0, ln('M-14 -78C-16 -104 16 -104 14 -78', 4) + ln('M-14 -78C-16 -104 16 -104 14 -78', 1.8, C.red) + e(-13.4, -78, 4, 6, C.red, 2) + e(13.4, -78, 4, 6, C.red, 2));
  const lady = person(a, { x: 188, y: step(188) - 5, s: 0.72, line: 2.4, lady: 1, dupatta: C.teal, cloth: '#ff7a5a', skin: C.skin[4], turn: 0.6, eyes: 'open', mouth: 'smile', arms: { l: [-24, -32, 'fist'], r: [24, -32, 'fist'] } }) + bagOf(162, step(188) - 14, 14, 16, C.gold) + bagOf(199, step(188) - 14, 14, 18, '#7a45b0');
  // Chacha has crossed rivers. This is different.
  const CH = { line: 2.9, cloth: '#fff3da', legs: '#fff3da', vest: '#1f7a5a', skin: C.skin[1], hat: 'pagri', hatColor: C.pink, stache: 'handlebar', turn: 0.55 };
  const chacha = person(a, { x: 66, y: 134, s: 1, ...CH, shoe: '#c0432f', look: [0.9, 1.6], eyes: 'wide', mouth: 'flat', brow: -4, lean: -4, feet: [[-9, 0], [17, -15]], toes: [1, 1], knees: [0.1, -0.9], arms: { l: [-7, -45, 'open', { turnHand: -20 }], r: [22, -42, 'fist'] } });
  const grip = p('M84 90q5 -4 10 -1q3 4 0 8q-5 3 -10 1q-3 -4 0 -8Z', C.skin[1], 2.2) + ln('M87.4 90l1 6M90.6 89.4l1 6', 0.9);
  const sweat = p('M88 41q4 6 0 9q-4 -3 0 -9ZM43 48q4 6 0 9q-4 -3 0 -9Z', '#8fdcff', 1.3);
  const AU = { lady: 1, dupatta: C.gold, cloth: '#7a45b0', skin: C.skin[0], turn: 0.5 };
  const aunty = person(a, { x: 22, y: 136, s: 0.9, line: 2.7, ...AU, look: [1, 0.4], eyes: 'narrow', mouth: 'flat', brow: 2, arms: { l: [-15, -34, 'fist'], r: [15, -34, 'fist'] } });
  return { a, roof, mall, husbands, floor, under, treads, glass, rail, teen, lady, chacha, grip, sweat, aunty, CH, AU };
}

export function painting() {
  const q = picture();
  q.a.save(q.roof + q.mall + q.floor + q.husbands + q.under + q.treads + q.lady + q.teen + q.aunty + q.chacha + q.sweat + q.glass + q.rail + q.grip);
}

/** The joke: one does not step on somebody's nice clean stairs with shoes on. */
export function joke() {
  const q = picture(), { a, CH, AU } = q, T = 2600;
  const ride = (x) => ({ x, y: step(x) - 5, s: 0.74, line: 2.5 });
  const UX = 170, AX = 132, BX = 97;
  const up = person(a, { ...ride(UX), ...CH, shoe: CH.skin, eyes: 'happy', mouth: 'grin', brow: -2, arms: { l: [-23, -82, 'open'], r: [23, -82, 'open'] } });
  const wife = person(a, { ...ride(AX), ...AU, shoe: AU.skin, eyes: 'happy', mouth: 'smile', arms: { l: [-15, -34, 'fist'], r: [22, -74, 'open'] } });
  const boy = person(a, { ...ride(BX), kid: 1, s: 0.66, cloth: C.red, legs: '#3a4a8a', shoe: C.skin[0], skin: C.skin[0], hair: 'curly', turn: 0.5, eyes: 'happy', mouth: 'grin', arms: { l: [-22, -76, 'open'], r: [22, -76, 'open'] } });
  const guard = person(a, { x: 24, y: 138, s: 0.98, line: 2.9, cloth: '#3f6fc0', legs: '#26366a', skin: C.skin[3], hat: 'cap', hatColor: '#26366a', stache: 'thick', turn: 0.4, look: [0.9, 1.6], eyes: 'wide', mouth: 'ooh', brow: -4, sash: '#26366a', arms: { l: [-18, -34, 'fist'], r: [15, -84, 'open', { turnHand: -40 }] } });
  // how each of them gets from the floor to the ride: x in picture units, k the size against the ride
  const climb = (at0, fromX, fromY, toX, k0, end) => {
    const Y = (x) => step(x) - 5, pose = (x, k, dy = 0) => mv(x - toX, Y(x) - Y(toX) + dy, 0, k);
    return [[0, 'opacity:0;' + mv(fromX - toX, fromY - Y(toX), 0, k0)], [at0 - 6, 'opacity:0;' + mv(fromX - toX, fromY - Y(toX), 0, k0)], [at0, 'opacity:1;' + mv(fromX - toX, fromY - Y(toX), 0, k0)], [at0 + 110, 'opacity:1;' + pose(76, k0 * 0.94, -10)], [at0 + 200, 'opacity:1;' + pose(84, k0 * 0.9)], [end, 'opacity:1;' + pose(toX, 1)], [T, 'opacity:1;' + pose(toX, 1)]];
  };
  const HOP1 = 620, HOP2 = 1120, HOP3 = 1500;
  const pop = (t) => [[0, 'opacity:0;' + mv(0, -12)], [t - 6, 'opacity:0;' + mv(0, -12)], [t, 'opacity:1;' + mv(0, -12)], [t + 80, 'opacity:1;' + mv(0, 1)], [t + 130, 'opacity:1;' + mv(0, -2)], [t + 180, 'opacity:1;' + mv()], [T, 'opacity:1;' + mv()]];
  const shoes = [['khussa', '#d8432f', 80, HOP1], ['sandal', C.gold, 54, HOP2], ['joggers', C.blue, 106, HOP3], ['sandal', C.pink, 132, 1720], ['boot', '#4a5478', 155, 1840]];
  const css = motion(T, {
    ucha: { origin: [66, 134], stops: [[0, 'opacity:1;' + mv()], [130, 'opacity:1;' + mv(2, 0, 3)], [270, 'opacity:1;' + mv(-1, 0, -3)], [400, 'opacity:1;' + mv(2, 0, 3)], [500, 'opacity:1;' + mv(0, 2, 0, [1.04, 0.95])], [HOP1 - 20, 'opacity:1;' + mv(0, -12)], [HOP1 - 6, 'opacity:1;' + mv(0, -12)], [HOP1, 'opacity:0;' + mv(0, -12)], [T, 'opacity:0;' + mv()]] },
    ugrip: { stops: during(0, 480) },
    uold: { stops: [[0, 'opacity:1;' + mv()], [520, 'opacity:1;' + mv()], [1250, 'opacity:1;' + mv(130, -54.6)], [1256, 'opacity:0;' + mv(130, -54.6)], [T, 'opacity:0;' + mv(130, -54.6)]] },
    uau: { origin: [22, 136], stops: [[0, 'opacity:1;' + mv()], [HOP2 - 260, 'opacity:1;' + mv()], [HOP2 - 60, 'opacity:1;' + mv(28, 0)], [HOP2 - 10, 'opacity:1;' + mv(30, -8)], [HOP2, 'opacity:0;' + mv(30, -8)], [T, 'opacity:0;' + mv(30, -8)]] },
    uup: { origin: [UX, step(UX) - 5], stops: climb(HOP1, 66, 122, UX, 1.35, 1900) },
    uwife: { origin: [AX, step(AX) - 5], stops: climb(HOP2, 52, 128, AX, 1.22, 1960) },
    uboy: { origin: [BX, step(BX) - 5], stops: climb(HOP3, 58, 128, BX, 1.2, 2020) },
    uguard: { origin: [24, 138], stops: [[0, mv(-70)], [1880, mv(-70)], [2020, mv(-34, -4, 3)], [2160, mv(3, 0, -2)], [2230, mv()], [T, mv()]] },
    ...Object.fromEntries(shoes.map(([, , , t], i) => [`us${i}`, { stops: pop(t) }])),
  });
  a.joke(q.roof + q.mall + q.floor + q.husbands + q.under + q.treads + `<g class="uold">${q.lady}${q.teen}</g><g class="uup">${up}</g><g class="uwife">${wife}</g><g class="uboy">${boy}</g><g class="uau">${q.aunty}</g><g class="ucha">${q.chacha}${q.sweat}</g>` + q.glass + q.rail + `<g class="ugrip">${q.grip}</g><g class="uguard">${guard}</g>` +
    shoes.map(([kind, col, x], i) => `<g class="us${i}">${at(x, 131, 1.3, 0, pair(a, kind, col))}</g>`).join(''), css);
}
