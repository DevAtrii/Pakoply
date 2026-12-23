// Super Market: gold leaves, a downhill arcade, a list with one item on it, and Nani, who does not brake.
import { Art, C, INK, at, bird, c, cloud, coarse, dark, dots, during, e, light, ln, mix, motion, mv, n, p, person, poly, r, small, times, tufts } from '../kit-b.mjs';

const list = (count, f) => Array.from({ length: count }, (_, i) => f(i));

function picture(egg = false) {
  const a = new Art('islamabad-super-market', 27);
  const leafA = a.stamp(p('M0 7V3C-5 5 -7 1 -5 -1C-8 -4 -4 -6 -3 -5C-3 -9 0 -9 0 -9C0 -9 3 -9 3 -5C4 -6 8 -4 5 -1C7 1 5 5 0 3Z', '#ff9a2a', 0.9) + ln('M0 3V-5M0 0L-3 -2M0 0L3 -2', 0.6, '#b8480f'));
  const leafB = a.stamp(p('M0 7V3C-5 5 -7 1 -5 -1C-8 -4 -4 -6 -3 -5C-3 -9 0 -9 0 -9C0 -9 3 -9 3 -5C4 -6 8 -4 5 -1C7 1 5 5 0 3Z', '#e8402a', 0.9) + ln('M0 3V-5M0 0L-3 -2M0 0L3 -2', 0.6, '#7a1220'));
  const leafC = a.stamp(p('M0 6C-5 2 -5 -4 0 -8C5 -4 5 2 0 6Z', '#ffd23a', 0.9) + ln('M0 8V-5', 0.6, '#b8780f'));
  const leaves = (count, x0, x1, y0, y1, s0 = 0.5, s1 = 0.9) => list(count, (i) => [leafA, leafB, leafC][i % 3](a.between(x0, x1), a.between(y0, y1), a.between(s0, s1), a.between(0, 360))).join('');
  // --- crisp blue morning; everything else leans, because so does the hill
  const sky = r(-2, -2, 244, 184, a.fade([[0, '#3fa0e0'], [0.6, '#bfe8f0'], [1, '#fff0c8']])) + cloud(a, 150, 10, 0.55, '#fff', '#9ab8d8');
  let world = p('M-30 70L6 44L34 58L70 34L104 56L140 38L176 60L214 40L270 66V110H-30Z', '#6fa88a', 1.2) + p('M-30 82Q30 60 90 74T200 70T272 76V110H-30Z', '#4f9470', 1);
  // arcade
  const X0 = -30, X1 = 270;
  world += p(`M${X0} 34H${X1}V128H${X0}Z`, '#e8c890', 0) + p(`M${X0} 26H${X1}V38H${X0}Z`, '#fffaf0', 2.2) + p(`M${X0} 34H${X1}V38H${X0}Z`, '#1f8a5a', 1.2) + ln(`M${X0} 30H${X1}`, 0.9, '#d0c0a0') + p(`M${X0} 38H${X1}V50H${X0}Z`, '#8a5a3a', 0, INK, { opacity: 0.45 });
  const bay = (x, inner, col, sign) => p(`M${x} 52H${x + 46}V126H${x}Z`, a.fade([[0, '#fff0b8'], [1, '#ffc46a']]), 1.6) + inner + p(`M${x} 44H${x + 46}V55H${x}Z`, col, 1.6) + sign;
  const shelf = (x, y) => ln(`M${x + 2} ${y}h42`, 1.6, '#8a4a22');
  const mithai = (x, y, col) => [[0, 0], [4, 0], [8, 0], [2, -3.4], [6, -3.4], [4, -6.8]].map(([u, v]) => c(x + u, y + v - 2, 2.2, col, 0.7)).join('');
  const shoe = (x, y, col) => p(`M${x} ${y}q0 -6 3 -5q3 3 8 3q2 0 2 2Z`, col, 0.9);
  world += bay(-24, [72, 90, 108].map((y) => shelf(-24, y) + mithai(-18, y, '#ff9a2a') + mithai(-5, y, '#fff6e0') + mithai(8, y, '#8fdc7a')).join(''), C.pink, [-12, -2, 8].map((x) => c(x, 49.6, 3, C.gold, 0.9)).join(''));
  world += bay(32, [72, 90, 108].map((y, j) => shelf(32, y) + [36, 50, 64].map((x, i) => shoe(x, y, [C.red, C.blue, '#8a4a22', C.gold, C.teal][(i + j * 2) % 5])).join('')).join(''), C.teal, p('M46 52q0 -6 3 -5q4 3 10 3q3 0 3 2Z', '#fff', 0.9));
  world += bay(88, [70, 86, 102].map((y, j) => shelf(88, y) + list(5, (i) => p(`M${92 + i * 8} ${y}v${-8 - ((i + j) % 3) * 2}h5.6v${8 + ((i + j) % 3) * 2}Z`, [C.red, C.gold, C.blue, C.green, C.pink][(i + j) % 5], 0.8)).join('')).join(''), C.red, ln('M100 50h22', 3, '#fff', { 'stroke-dasharray': '4 2' }));
  world += bay(144, list(12, (i) => { const x = 150 + (i % 4) * 11, y = 74 + Math.floor(i / 4) * 17; return ln(`M${x} ${y + 8}V${y}`, 1.2, '#2f7a3a') + times(5, (k) => c(x + Math.cos(k * 1.257) * 2.6, y - 1 + Math.sin(k * 1.257) * 2.6, 2, [C.pink, C.gold, '#fff', C.red][i % 4], 0.6)) + c(x, y - 1, 1.4, C.gold); }).join('') + p('M147 116h40l-3 10h-34Z', C.green, 1.4), C.green, times(4, (i) => c(158 + i * 6, 49.6, 2.4, C.pink, 0.8)));
  world += bay(200, [72, 90, 108].map((y) => shelf(200, y) + times(4, (i) => p(`M${204 + i * 10} ${y}q-1 -9 3.4 -9t3.4 9Z`, ['#fff', C.teal, C.gold][(i + y) % 3], 0.8))).join(''), C.gold, ln('M212 49.6h22', 3, C.red, { 'stroke-dasharray': '2 3' }));
  world += [-30, 26, 82, 138, 194, 250].map((x) => p(`M${x} 38H${x + 7}V128H${x}Z`, '#fffaf0', 2) + p(`M${x + 4.4} 38H${x + 7}V128H${x + 4.4}Z`, '#c9b8a0') + p(`M${x - 2} 36h11v5h-11ZM${x - 2} 120h11v8h-11Z`, '#1f8a5a', 1.4)).join('');
  // pavement: marble chips and a river of leaves
  world += p(`M${X0} 126H${X1}V230H${X0}Z`, '#e9dfcf', 2.2) + ln(times(9, (i) => `M${-10 + i * 36} 126L${-50 + i * 44} 230`) + `M${X0} 144H${X1}M${X0} 168H${X1}`, 1, '#b8a890') + leaves(26, -20, 260, 132, 190, 0.7, 1.2);
  const tree = (x, s) => at(x, 128, s, 0, ln('M0 2Q-3 -30 3 -56M1 -34Q12 -44 18 -52M0 -28Q-10 -40 -16 -46', 11) + ln('M0 2Q-3 -30 3 -56M1 -34Q12 -44 18 -52M0 -28Q-10 -40 -16 -46', 7, '#8a5a3a') + a.solid(tufts([[-34, -52], [-38, -74], [-22, -96], [6, -104], [32, -92], [40, -70], [32, -50], [4, -44]], 7, 3.4), '#ffb52a', { w: 2.4, sh: '#d85a1a', hi: '#ffe88a', dy: -6, dx: 4, inside: ln('M-22 -70q4 -4 7 0t7 0M-4 -86q4 -4 7 0t7 0M10 -66q4 -4 7 0t7 0M-14 -56q4 -4 7 0', 1.6, '#d85a1a') }));
  world += tree(8, 1.05) + tree(238, 0.95);

  // --- the only man who saw it coming
  const man = person(a, { x: 214, y: 132, s: 0.74, line: 2.4, cloth: '#8fc4f0', legs: '#fff', vest: '#7a4a2a', skin: C.skin[0], hair: 'bald', stache: 'thick', turn: -0.6, look: [-1.4, 0], eyes: 'wide', mouth: 'shout', brow: -3, lean: 8, tilt: 6, feet: [[-13, -2], [12, -9]], ...(egg && { cls: 'pm', moods: [{ look: [-0.4, -1.5], turn: -0.2, mouth: 'ooh', tilt: -8 }] }), arms: { l: [-25, -80, 'open'], r: [26, -78, 'open'] } });

  // --- the trolley, one wheel obeying, three free
  const wheel = (x, y) => c(x, y, 5.4, '#2a2630', 2) + c(x, y, 2.2, '#dfe5ea', 0.9);
  const goods = p('M-24 -26h14v-22h-14Z', C.gold, 1.8) + p('M-24 -44h14v8h-14Z', C.red, 1) + c(-17, -31, 3, '#fff', 0.8) + p('M20 -24l5 -30q4 -4 7 0l-3 30Z', '#e0a55c', 1.8) + ln('M25 -48l6 2M24 -42l6 2M23 -36l6 2', 1.2, '#8a4a22') + p('M-10 -24q-2 -16 3 -18h5q5 2 3 18Z', '#7fd0a0', 1.6) + p('M-7 -46h5v5h-5Z', C.blue, 1.2);
  const cage = p('M-34 -28H36L29 6H-24Z', '#eef4f8', 0, INK, { opacity: 0.35 }) + ln(times(8, (i) => `M${n(-26 + i * 8.4)} -28L${n(-18 + i * 6.4)} 6`) + 'M-32 -19H34M-29 -10H32M-27 -2H30', 2.6) + ln(times(8, (i) => `M${n(-26 + i * 8.4)} -28L${n(-18 + i * 6.4)} 6`) + 'M-32 -19H34M-29 -10H32M-27 -2H30', 1, '#dfe8f0') + ln('M-34 -28H36L29 6H-24Z', 4.6) + ln('M-34 -28H36L29 6H-24Z', 2, '#c9d4de') + ln('M-34 -28L-44 -36M-24 6L-20 18H26', 4.6) + ln('M-34 -28L-44 -36M-24 6L-20 18H26', 2, '#c9d4de') + ln('M-48 -36H-38', 6) + ln('M-48 -36H-38', 3.4, C.red);
  const boy = (o = {}) => person(a, { x: 4, y: 18, s: 0.86, line: 2.7, kid: 1, feet: null, cloth: C.red, skin: C.skin[2], hair: 'short', turn: 0.5, eyes: 'happy', mouth: 'grin', arms: { l: [-24, -70, 'fist'], r: [28, -78, 'fist', { over: at(30, -84, 1, 24, ln('M0 6V-20', 3.6) + ln('M0 6V-20', 1.6, '#e0a55c') + c(0, -25, 6.4, '#c9d4de', 1.8) + ln('M-3 -28q2 -2 4 -1', 1.2, '#fff')) }] }, ...o }) + at(4, 18, 0.86, 0, a.solid('M-17 -90C-17 -106 -8 -111 1 -111S18 -106 18 -90Q0 -85 -17 -90Z', '#c9d4de', { w: 2.4, sh: '#8a98b0', hi: '#fff', inside: dots([[-10, -98], [-4, -103], [3, -104], [10, -100], [-6, -95], [1, -97], [8, -94]], 2.2, '#4a5670') }) + ln('M-17 -91Q0 -86 18 -91', 3.6) + ln('M-17 -91Q0 -86 18 -91', 1.6, '#eef4f8') + p('M-16 -91q-6 -1 -6 4t5 3ZM17 -91q6 -1 6 4t-5 3Z', '#c9d4de', 1.6));
  const trolley = (o) => goods + boy(o) + cage + wheel(-18, 23) + wheel(24, 22);

  // --- Nani: seventy-one years old, zero hesitation
  const capeD = 'M-8 -68C-30 -70 -52 -58 -70 -64C-66 -56 -72 -50 -80 -46C-68 -42 -66 -34 -72 -26C-54 -30 -34 -22 -12 -36Z';
  const cape = a.solid(capeD, C.red, { w: 2.6, sh: '#8f1a33', hi: '#ff8a6a', dy: -4, dx: 0, inside: ln('M-14 -60Q-40 -56 -66 -58M-14 -50Q-40 -44 -68 -46M-14 -42Q-36 -34 -62 -32', 1.4, '#8f1a33') + ln('M-70 -62q-2 8 -8 16q8 4 7 18', 3, C.gold, { 'stroke-dasharray': '2 2' }) });
  const nani = (o = {}) => person(a, { x: 0, y: 0, s: 1.14, line: 3.3, lady: 1, dupatta: C.red, cloth: '#7a45b0', print: a.pattern(11, 11, c(3, 3, 1.4, '#ffd0e8') + ln('M7 8h3M8.5 6.5v3', 0.9, '#ffe27a')), legs: '#fff3da', shoe: '#fff', skin: C.skin[4], hairColor: '#f4f2ee', glasses: 'clear', rim: '#2b2140', turn: 0.7, look: [1.2, 0], eyes: 'open', mouth: 'grin', brow: 3, ...o });
  const run = { x: 74, y: 134, lean: 12, feet: [[-24, -12], [18, -2]], knees: [0.4, -0.4], tilt: -6, arms: { l: [28, -42, 'fist', { bangles: [C.gold, C.green] }], r: [32, -42, 'fist', { bangles: [C.gold, C.green] }] } };
  return { a, sky, world, leaves, leafA, leafB, leafC, man, trolley, cape, nani, run };
}

const TILT = 7;
const lean = (inner) => at(120, 100, 1, TILT, at(-120, -100, 1, 0, inner));

// leaves in the air, placed by hand so that none of them lands on a face
const air = (q) => [[0, 34, 98, 1, 30], [1, 84, 25, 1, 200], [2, 142, 24, 0.9, 70], [1, 171, 26, 1.2, 10], [2, 189, 27, 1, 200], [0, 211, 39, 0.9, 100], [1, 229, 28, 0.9, 40], [2, 122, 128, 0.9, 40], [0, 62, 118, 0.9, 210], [1, 12, 122, 1, 300], [2, 196, 122, 0.8, 100]].map(([k, x, y, s, rot]) => [q.leafA, q.leafB, q.leafC][k](x, y, s, rot)).join('');
const speed = ln('M6 74h22M2 88h16M20 108h24M106 112h12M100 122h16', 2.4, '#fff', { opacity: 0.9 });

export function painting() {
  const q = picture(), { a } = q;
  q.a.save(q.sky + lean(q.world + q.man + at(74, 134, 1.14, 12, q.cape) + q.nani(q.run) + at(152, 116, 1, -9, q.trolley())) + speed + air(q));
}

/** The joke: there is a loose tile at the bottom of the hill. The rest is aviation. */
export function joke() {
  const q = picture(true), { a } = q, T = 2600, UP = 640;
  // --- the city from where only kites go
  const HZ = 98;
  let high = r(0, 0, 240, 180, a.fade([[0, '#1f7fd0'], [0.5, '#7fd0f0'], [0.6, '#fff0b0'], [1, '#fff0b0']])) + a.clip('M0 0H240V180H0Z', times(16, (i) => { const t = (i * Math.PI) / 8, x = 150, y = 76; return p(`M${x} ${y}L${n(x + Math.cos(t) * 260)} ${n(y + Math.sin(t) * 260)}L${n(x + Math.cos(t + 0.19) * 260)} ${n(y + Math.sin(t + 0.19) * 260)}Z`, '#ffe27a', 0, INK, { opacity: 0.5 }); }));
  high += p(`M-2 ${HZ}L18 88L36 94L58 84L84 95L110 86L138 95L166 85L192 94L216 86L242 ${HZ}V182H-2Z`, '#5a9a86', 1.4) + p(`M-2 ${HZ}H242V182H-2Z`, '#c9c2a8', 1);
  // sectors: F, G, H, all in a row, exactly as planned
  const flat = (x, z) => [120 + ((x - 0) * 260) / z, HZ + 120 / z];
  high += list(5, (j) => list(12, (i) => { const x0 = (i - 6) * 1.05, z0 = 1.6 + j * j * 0.45 + j * 0.5, z1 = z0 + 0.45 + j * 0.42; const q4 = [flat(x0, z0), flat(x0 + 0.88, z0), flat(x0 + 0.88, z1), flat(x0, z1)]; if (q4.every(([x]) => x < -8 || x > 248)) return ''; return p(poly(q4), ['#5fbf6a', '#8fd07a', '#3f9f5a'][(i + j) % 3], 0.9) + (j < 3 ? dots(list(4, (k) => flat(x0 + 0.2 + (k % 2) * 0.45, z0 + (z1 - z0) * (0.25 + Math.floor(k / 2) * 0.45))), 5 - j * 1.4, ['#fff', C.red, C.gold][(i * 2 + j) % 3]) : ''); }).join('')).join('');
  high += cloud(a, 14, 124, 1, '#fff', '#8ab8dc') + cloud(a, 214, 126, 1.1, '#fff', '#8ab8dc') + cloud(a, 24, 14, 0.7, '#fff', '#8ab8dc');
  // a plane, and everybody on its left-hand side
  const plane = at(112, 20, 0.92, -6, p('M-38 4L-46 -14H-38L-28 -4Z', C.green, 2) + a.solid('M-40 2C-34 -9 10 -11 28 -8C38 -6 42 0 42 3C40 9 28 11 10 11H-26C-34 11 -40 8 -40 2Z', '#fff', { w: 2.4, sh: '#a8b8d0', dy: -3, dx: 0, inside: ln('M-42 8H44', 2, C.green) }) + p('M30 -6Q38 -4 40 1H31Z', '#8fd0f0', 1.2) + list(5, (i) => c(-26 + i * 11, 0, 4.4, '#cfeaf6', 1.3) + c(-26 + i * 11, 1, 3, C.skin[i % 5]) + dots([[-27.2 + i * 11, 0.4], [-24.8 + i * 11, 0.4]], 1.1, INK) + c(-26 + i * 11, 2.8, 0.9, '#6d1220')).join('') + p('M-6 7H14L-4 22H-14Z', C.green, 1.8));
  const crow = at(214, 34, 0.9, -8, p('M-12 2C-8 -4 0 -6 6 -5C8 -10 16 -9 16 -4L21 -2L15 0C12 5 2 6 -4 4L-14 7Z', '#2b2a3a', 1.6) + p('M-2 -3C-6 -14 2 -18 8 -20C6 -14 8 -8 5 -3Z', '#4a4a66', 1.6) + c(12, -4.6, 3, '#9fe0ff', 1.3) + ln('M9 -4.6H4', 1.4, C.red) + dots([[12.6, -4.6]], 1.4, INK));
  // Super Nani
  const FX = 92, FY = 116, K = 1.14;
  const hero = at(FX + 58, FY + 38, K, 10, q.cape) + q.nani({ x: FX, y: FY, lean: 62, feet: [[-7, 1], [6, -4]], knees: [0.2, 0.2], toes: [-1, -1], tilt: -56, turn: 0.4, look: [0.8, -0.2], brow: 3, cls: undefined, arms: { l: [-23, -40, 'fist', { bangles: [C.gold, C.green] }], r: [15, -87, 'fist', { bangles: [C.gold, C.green] }] } });
  const tow = ln('M76 72Q92 92 98 104', 3.6) + ln('M76 72Q92 92 98 104', 1.6, C.red);
  const loot = at(18, 72, 1, -20, p('M-5 -7H5V7H-5Z', '#8fdc9a', 1.5) + ln('M-5 -2H5', 1, '#fff')) + at(8, 92, 1, 0, e(0, 0, 4, 5, '#fff', 1.5)) + at(20, 100, 0.9, 30, e(0, 0, 4, 5, '#fff', 1.6)) + c(8, 60, 4.4, '#ff9a2a', 1.5);
  const ride = at(42, 100, 0.92, -8, q.trolley({ eyes: 'happy', mouth: 'shout', arms: { l: [-22, -84, 'open'], r: [24, -84, 'open'] } }));
  const shake = list(9, (i) => [i * 70, mv(i % 2 ? 1.6 : -1.6, i % 2 ? -2.4 : 0, i % 2 ? -1 : 1)]);
  const css = motion(T, {
    sgo: { origin: [110, 130], stops: [[0, mv()], ...shake.slice(1), [UP, mv(4, 2, 5)], [720, mv(10, -26, -14)], [960, mv(60, -230, -30)], [T, mv(60, -230, -30)]] },
    pmh: { stops: during(0, 780) }, pmh1: { stops: during(780) },
    sland: { stops: [[0, mv()], [1150, mv()], [1440, mv(0, 250)], [T, mv(0, 250)]] },
    shigh: { stops: [[0, mv(0, -190)], [1130, mv(0, -190)], [1440, mv()], [T, mv()]] },
    sfly: { origin: [120, 90], stops: [[0, mv(-230, 110, -10)], [1440, mv(-230, 110, -10)], [1800, mv(8, -5, -3)], [1960, mv(-2, 2, 1)], [2160, mv(1, -3)], [2380, mv(0, 1)], [T, mv()]] },
    sside: { stops: [[0, 'opacity:0'], [1740, 'opacity:0'], [1800, 'opacity:1'], [T, 'opacity:1']] },
    stile: { stops: during(UP) },
  });
  const crack = ln('M150 136l6 -7l4 4l6 -9M156 129l-3 -6M168 134l7 -5', 2.4) + p('M160 126l8 -5l5 5l-7 5Z', '#e9dfcf', 1.6);
  a.joke(q.sky + `<g class="sland">${lean(q.world + `<g class="stile">${crack}</g>` + q.man)}</g><g class="sgo">${lean(at(74, 134, 1.14, 12, q.cape) + q.nani(q.run) + at(152, 116, 1, -9, q.trolley()))}${speed}</g><g class="sland">${air(q)}</g>` +
    `<g class="shigh">${high}${plane}${crow}</g><g class="sfly">${tow}${loot}${ride}${hero}</g><g class="sside">${ln('M4 120h20M62 126h30M186 104h34M204 114h26', 2.6, '#fff')}</g>`, css);
}
