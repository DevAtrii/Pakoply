import { Art, C, INK, at, bird, c, cloud, coarse, comb, dots, during, e, light, limb, ln, dark, mass, mix, motion, mv, n, p, person, pine, poly, r, small, times, tube, tufts } from '../kit-b.mjs';

// ===== Daman-e-Koh: morning over the green grid, and somebody wants that phone =====
/** The thief, sitting, 100 units tall. Returned in layers so the joke can move them. */
function thief(a, proud = false) {
  const FUR = '#c98a45', DEEP = '#8f5426', PALE = '#f3d3a0', SKIN = '#ef9f8c', RED = '#d8685f';
  const lw = 2.6;
  /** A furry limb: shaded inside its own outline, joined to the body without a seam. */
  const furry = (pts, half, col, inside, seam) => a.solid(tube(pts, half), col, { w: lw, sh: mix(col, '#5a2a18', 0.45), hi: light(col, 0.3), dx: -2.6, dy: -1.6, inside }) + (seam ? c(pts[0][0] + seam[0], pts[0][1] + seam[1], half[0] * 0.92, col) : '');
  const tail = furry([[-20, -10], [-40, -4], [-47, 14], [-38, 28], [-27, 24]], [4.6, 4.4, 4, 3.6, 3], FUR, ln('M-32 -10l3 5M-40 -6l4 4M-46 2l5 1M-47 12l5 0M-44 22l4 -2M-36 28l1 -4', 1, DEEP));
  const bodyD = tufts([[-13, -62], [-28, -48], [-35, -26], [-31, -4], [-14, 3], [14, 3], [31, -4], [35, -26], [28, -48], [13, -62]], 6.4, 2.2);
  const body = a.solid(bodyD, FUR, { w: lw, sh: DEEP, hi: '#f0b56a', dx: -4, dy: -2, inside: p(tufts([[-2, -56], [-16, -40], [-18, -16], [-8, -2], [10, -2], [18, -16], [14, -42]], 6, 2), PALE) + p('M8 -52C18 -40 22 -14 12 0L20 0L24 -40Z', '#d9a56a', 0, INK, { opacity: 0.6 }) + ln(comb(a, 0, -24, 15, 24, 26, 5), 0.9, '#d8a565') + ln(comb(a, -25, -28, 7, 22, 16, 5, 110), 1, '#eab468') + ln(comb(a, 26, -26, 6, 20, 12, 5, 70), 1, '#6d3b1a') });
  const leg = (k) => furry([[k * 12, -8], [k * 30, -24], [k * 24, -1]], [10, 10, 6], k < 0 ? FUR : mix(FUR, DEEP, 0.25), ln(k < 0 ? 'M-34 -24q-1 -6 4 -8M-36 -17q-2 -6 0 -9M-30 -12q-1 -5 0 -8M-24 -20q0 -4 2 -6' : 'M34 -22q1 -5 -2 -8M30 -14q1 -5 0 -8M24 -20q0 -4 -2 -6', 1, k < 0 ? '#f0b56a' : '#6d3b1a')) +
    p(k < 0 ? 'M-16 -4C-22 -7 -31 -6 -34 -2C-37 1 -38 5 -35 6Q-33 6.6 -32.4 4Q-32 7.6 -29.4 7.4Q-27 7.4 -27 4.6Q-26 7.8 -23.4 7.2Q-21.6 6.6 -21.8 4Q-20 6 -18 4.6Q-13 0 -16 -4Z' : 'M16 -4C22 -7 31 -6 34 -2C37 1 38 5 35 6Q33 6.6 32.4 4Q32 7.6 29.4 7.4Q27 7.4 27 4.6Q26 7.8 23.4 7.2Q21.6 6.6 21.8 4Q20 6 18 4.6Q13 0 16 -4Z', k < 0 ? SKIN : dark(SKIN, 0.22), lw * 0.8);
  // hand with the corn, close to the mouth
  const cob = at(-15, -35, 1.05, 24, a.solid('M-4.6 0C-6 -14 -4 -25 0 -28C4 -25 6 -14 4.6 0Z', '#ffd23f', { w: 1.8, sh: '#e08a1c', inside: ln('M-2.4 -26V0M0 -28V0M2.4 -26V0M-5 -22H5M-5.4 -18H5.4M-6 -14H6M-6 -10H6M-5.4 -6H5.4M-5 -2H5', 0.6, '#b8660c') + p('M-1 -30H6L6 -19Q3 -20 3 -22Q0 -21 1 -24Q-2 -25 -1 -30Z', '#fff4c0', 1) + dots([[-3.6, -16], [-1.2, -12], [1.2, -16], [-3.4, -8]], 1.2, '#fff6c0') }) + p('M-5 -3C-12 -2 -13 8 -9 13C-7 8 -5 5 -3 4C-3 9 -1 13 2 15C3 10 3 7 3 4C6 6 8 9 9 12C13 6 10 -2 5 -3Q0 1 -5 -3Z', '#8cc152', 1.6) + ln('M-7 1q-2 4 -2 8M0 5v6M6 1q2 3 3 6', 0.8, '#4f7f2a'));
  const eatArm = cob + furry([[-22, -52], [-40, -32], [-19, -30]], [8.4, 7.6, 5], FUR, ln('M-32 -47l-4 4M-37 -42l-4 5M-41 -35l-2 5M-36 -28l0 5M-30 -27l0 4M-25 -44l-3 5', 1, '#f0b56a'), [4, 3]) + p('M-24 -35C-20 -40 -14 -40 -11 -37Q-9 -35 -12 -33.6Q-8 -33 -10 -30.4Q-11.6 -29 -14 -29.6Q-11 -27.6 -13 -26Q-17 -24.6 -23 -26Z', SKIN, lw * 0.75) + ln('M-16 -34l4 .4M-17 -30l3 .4', 0.9);
  // the long sneaky arm
  const reach = furry([[23, -52], [39, -38], [56, -57]], [8.4, 7.2, 4.8], mix(FUR, DEEP, 0.12), ln('M27 -55l3 4M33 -50l3 4M39 -45l2 4M45 -47l4 3M50 -53l4 3', 1, '#f0b56a'), [-4, 3]) + p('M53 -59C56 -64 60 -66 63 -65L68 -69Q71 -70 70.6 -67.4L67 -63.6L73 -65Q75.6 -64.8 74 -62.4L67.6 -60L73 -59.6Q75 -58.4 73 -57L66.6 -56.6L70 -54.6Q71 -52.8 69 -52.4L62 -53.4C59 -52.6 57 -52.6 55 -54Z', SKIN, lw * 0.75) + ln('M63 -63l3 -2M64 -59.6h3M62.6 -56.4h3', 0.8);
  // head
  const ear = (k) => a.solid(`M${k * 20} -86C${k * 25} -95 ${k * 36} -92 ${k * 35} -82C${k * 34} -73 ${k * 26} -70 ${k * 20} -74Z`, k < 0 ? SKIN : dark(SKIN, 0.2), { w: lw, inside: p(`M${k * 24} -84Q${k * 31} -88 ${k * 31} -81Q${k * 30} -76 ${k * 24} -77Z`, RED) });
  const skull = tufts([[-10, -103], [-23, -95], [-28, -80], [-30, -66], [-18, -55], [0, -52], [18, -55], [30, -66], [28, -80], [23, -95], [10, -103], [0, -105]], 6, 2.6);
  const headFur = a.solid(skull, FUR, { w: lw * 1.15, sh: DEEP, hi: '#f0b56a', dx: -4, dy: -2, inside: ln('M-4 -104q-1 6 -4 9M2 -105q1 6 0 9M8 -103q2 5 3 8M-12 -101q-3 5 -7 7M14 -100q4 4 6 8', 1.1, DEEP) + ln('M-26 -72l-3 4M-27 -65l-3 3M-22 -60l-3 4M-14 -57l-2 4M26 -72l3 4M26 -65l3 3M21 -60l3 4', 1.1, '#f6c988') });
  const crownFur = ln(comb(a, -2, -98, 15, 5, 12, 5, 80), 1, '#f0b56a') + ln('M-25 -88l-4 3M-26 -80l-4 3M-27 -76l-3 3M25 -88l4 3M26 -80l4 3M-19 -58l-2 4M20 -57l2 4M-8 -55l-1 4M12 -55l1 4', 1.1, DEEP);
  const face = p('M1 -94C-7 -100 -20 -95 -20 -83C-20 -75 -17 -72 -16 -68C-15 -58 -7 -54 3 -54C13 -54 20 -58 20 -68C21 -72 23 -75 23 -83C23 -95 9 -100 1 -94Z', SKIN, lw * 0.8) + p('M14 -94C22 -92 23 -86 23 -83C23 -75 21 -72 20 -68C20 -58 13 -54 3 -54C15 -60 17 -70 16 -80Z', RED, 0, INK, { opacity: 0.55 }) + e(-15, -70, 5, 4, RED, 0, INK, { opacity: 0.5 }) + p('M-17 -90Q-10 -97 -3 -92', null, 1.6, '#ffc7b4');
  const eye = (x) => e(x, -82, 6.6, 6.4, '#fffaf0', 1.5) + c(x + 2.4, -81.6, 3.9, '#c96a12') + c(x + 2.8, -81.6, 2.3, INK) + c(x + 1.4, -83.4, 1.2, '#fff');
  const lids = p('M-16 -83Q-9 -87 -1.4 -83L-1.6 -91L-15 -91ZM4 -83Q11 -87 18.6 -83L18 -91L4 -91Z', SKIN) + ln('M-16.4 -82.6Q-9 -87 -1.2 -83M3.6 -83Q11 -87 18.8 -82.6', 1.9) + ln('M-17 -90Q-9 -95 -1 -89.4M4 -89.4Q12 -95 20 -90', 3, DEEP);
  const muzzle = a.solid('M-13 -66C-12 -73 -4 -75 3 -75C10 -75 18 -73 19 -66C20 -58 12 -53.6 3 -53.6C-6 -53.6 -14 -58 -13 -66Z', '#f8bba4', { w: lw * 0.7, sh: '#d8776a', dx: -3, inside: '' }) + p('M0 -72.6Q-3 -71 -2 -69.6M6.4 -72.6Q9 -71 8 -69.6', null, 1.8) + ln('M-9 -63Q3 -57 16 -65.6Q17.4 -67 16.6 -68.6', 2) + ln('M3 -69v4', 0.9) + dots([[-6, -60], [-1, -58.6], [12, -59.6]], 1, '#b5574c') + dots([[-10.6, -66], [-8, -58.6]], 2.4, INK) + dots([[-10.6, -66], [-8, -58.6]], 1.4, '#ffd23f');
  // stolen sunglasses, pushed up
  const shades = at(1, -97, 1, -5, p('M-18 -4H-3Q-1 5 -10 6Q-19 6 -18 -4ZM5 -4H20Q21 6 12 6Q4 5 5 -4Z', '#2b1a4a', 2, C.pink) + ln('M-3 -3Q1 -5.6 5 -3', 2, C.pink) + ln('M-15 -1l3 -2M8 -1l3 -2', 1.4, '#fff'));
  const teeth = 'M-13 -68Q3 -61 19 -70.6C19 -58 12 -54.6 3 -54.6C-6 -54.6 -13 -59 -13 -68Z';
  const boast = a.solid('M-15 -67C-14 -74 -4 -75 3 -75C10 -75 20 -74 21 -68C22 -57 12 -51.6 3 -51.6C-6 -51.6 -16 -57 -15 -67Z', '#f8bba4', { w: lw * 0.7, sh: '#d8776a', dx: -3 }) + p('M0 -73.6Q-3 -72 -2 -70.6M6.4 -73.6Q9 -72 8 -70.6', null, 1.8) + a.solid(teeth, '#fffdf2', { w: 2, sh: '#e6d3b0', dx: -1, dy: -2.4, inside: ln('M-8 -68V-53M-3 -68V-53M2 -68V-53M7 -68V-53M12 -68V-53M-13 -61Q3 -57 19 -62', 1, '#b9a184') }) + ln('M-10.6 -90Q-9 -96 -2 -93M6 -93.4Q13 -97 18 -92', 3.2, DEEP) + at(1.4, -83, 1.18, -4, p('M-18 -4H-2Q-1 7 -10 7Q-19 7 -18 -4ZM4 -4H20Q21 7 12 7Q3 7 4 -4Z', '#2b1a4a', 2, C.pink) + ln('M-3 -3Q1 -5.6 5 -3', 2.4, C.pink) + ln('M-15 0l5 -3M7 0l5 -3M-14 3.4l2 -1.2M8 3.4l2 -1.2', 1.6, '#fff'));
  if (proud) return { head: ear(-1) + ear(1) + headFur + crownFur + face + boast };
  return { tail, body: body + leg(-1) + leg(1), eatArm: eatArm + ln(comb(a, -20, -48, 5, 5, 8, 5, 120), 1, '#eab468') + ln(comb(a, -21, -45, 5, 5, 5, 5, 120), 1, DEEP), reach, reachFur: ln(comb(a, 22, -48, 5, 5, 8, 5, 60), 1, '#eab468') + ln(comb(a, 23, -45, 5, 5, 5, 5, 60), 1, DEEP), head: ear(-1) + ear(1) + headFur + crownFur + face + [-8.6, 11.2].map(eye).join('') + lids + muzzle + shades };
}

function damanEKoh(egg = false) {
  const a = new Art('islamabad-daman-e-koh', 5);
  // --- sky and far country
  let back = r(0, 0, 240, 60, a.fade([[0, '#4fc3d9'], [0.55, '#b9ecdf'], [1, '#fff2c9']])) + c(30, 20, 9, '#fff6cf') + c(30, 20, 14, '#fff6cf', 0, INK, { opacity: 0.4 }) + cloud(a, 196, 17, 0.6, '#ffffff', '#4aa7b8') + cloud(a, 128, 11, 0.36, '#ffffff', '#4aa7b8') + cloud(a, 232, 32, 0.4, '#ffffff', '#4aa7b8');
  back += bird(163, 20, 1.1) + bird(172, 28, 0.8) + bird(150, 30, 0.6, '#4a6b6a');
  back += at(178, 30, 0.8, -8, p('M-15 -4C-10 -9 -5 -7 -1.6 -2.6L1.6 -2.6C5 -7 10 -9 15 -4C10 -4.6 6 -2 3 1.4L3 5L0 4L-3 5L-3 1.4C-6 -2 -10 -4.6 -15 -4Z', '#7a4a2a', 1.4) + ln('M-12 -4.6l1 2M-9 -5l1 3M9 -5l-1 3M12 -4.6l-1 2', 0.7, '#e0a05c'));
  back += p('M96 46L112 38L124 42L140 33L156 41L170 35L186 42L204 34L222 41L240 36V60H90Z', '#8fc4d4') + p('M96 50L118 44L134 47L152 41L168 47L190 42L212 48L240 43V62H90Z', '#6fb0bd') + ln('M140 33l-5 8M140 33l4 9M204 34l-6 9M204 34l3 9M170 35l4 7', 0.6, '#d8f0ee');
  // the plain: straight avenues, sectors, trees and white houses
  const VP = [168, 49];
  const on = (u, v) => { const z = Math.pow(v, 1.7); return [VP[0] + (u - VP[0]) * (0.1 + z * 0.9), VP[1] + z * 62]; };
  let plain = p('M88 49H240V120H60Z', '#8fd08a');
  const rows = [0.12, 0.26, 0.4, 0.54, 0.68, 0.82, 0.98];
  const cols = [-90, -30, 30, 84, 138, 192, 246, 300, 360];
  const tint = ['#a8dd8f', '#79c47c', '#c4e59a', '#6bbd84'];
  let blocks = '';
  rows.forEach((v, i) => cols.slice(0, -1).forEach((u, j) => { if (i) blocks += p(poly([on(u + 4, rows[i - 1] + 0.02), on(cols[j + 1] - 4, rows[i - 1] + 0.02), on(cols[j + 1] - 4, v - 0.02), on(u + 4, v - 0.02)]), tint[(i * 3 + j * 2) % 4]); }));
  plain += blocks + ln(rows.map((v) => `M${on(-90, v).map(n).join(' ')}L${on(360, v).map(n).join(' ')}`).join('') + cols.map((u) => `M${on(u, 0.02).map(n).join(' ')}L${on(u, 1).map(n).join(' ')}`).join(''), 1.3, '#fdf6dc');
  let trees = [], houseWall = '', houseSide = '', roofs = '', panes = '';
  rows.slice(1).forEach((v, i) => cols.slice(0, -1).forEach((u) => {
    for (let k = 0; k < 4; k++) {
      const [x, y] = on(u + 12 + k * 11, v - 0.035), s = 0.5 + v * 2.6;
      if (x < 92 || x > 246) continue;
      const tall = (u === 138 && k === 3 ? 3.4 : u === 192 && k === 0 ? 4.2 : 1) * a.between(0.9, 1.5);
      houseWall += `M${n(x)} ${n(y)}h${n(s * 1.5)}v${n(-s * tall)}h${n(-s * 1.5)}Z`;
      houseSide += `M${n(x + s * 1.5)} ${n(y)}l${n(s * 0.5)} ${n(-s * 0.3)}v${n(-s * tall)}l${n(-s * 0.5)} ${n(s * 0.3)}Z`;
      roofs += `M${n(x)} ${n(y - s * tall)}h${n(s * 1.5)}l${n(s * 0.5)} ${n(-s * 0.3)}h${n(-s * 1.5)}Z`;
      if (i > 1) panes += times(tall > 2.5 ? 4 : 1, (m) => `M${n(x + s * 0.2)} ${n(y - s * (0.5 + m * 0.8))}h${n(s * 1.1)}`);
      trees.push([[x - s * 0.9, y - s * 0.2], s]);
    }
  }));
  const bySize = {};
  for (const [q, s] of trees) (bySize[Math.max(1, Math.round(s * 2))] ??= []).push(q);
  plain += Object.entries(bySize).map(([s, q]) => dots(q, s * 0.62, '#2d8a57') + dots(q.map(([x, y]) => [x - s * 0.06, y - s * 0.08]), s * 0.3, '#8edb7a')).join('');
  plain += p(houseWall, '#fffdf4', 0.3) + p(houseSide, '#a9c3c9', 0.3) + p(roofs, '#f0785a', 0.3) + ln(panes, 0.6, '#5aa0b4');
  // the lake, silver in the morning
  plain += p('M176 53C184 49.6 200 50 208 52C218 51 232 52 236 55C232 59 214 58 206 60C196 62 188 59 182 58C176 57 172 55 176 53Z', '#dff7fb', 0.7, '#4d9fb2') + ln('M184 54h8M196 56h10M212 54h9M190 58h7M216 57h6', 0.7, '#6cc4da') + p('M200 54.6h4l-1 1.2h-2ZM222 55.6h3l-.8 1h-1.6Z', C.red);
  plain += ln('M100 62q20 -3 40 0t44 -1M150 74q24 -4 50 0t40 -2', 4, '#ffffff', { opacity: 0.35 });
  back += mass(plain, 4).replace(/ opacity/g, ' opacity');

  // --- hill shoulders with pines, and the road that climbs up
  const tree = pine(a), pale = pine(a, '#3f8f72', '#63b586', '#b4e4a0');
  let hills = p('M0 34C18 36 34 44 50 58C68 72 88 84 116 92L124 126H0Z', '#4aa56a', 1.2) + p('M0 44C20 48 40 62 56 76C74 90 92 98 110 104V130H0Z', '#2f8a5a', 1.2);
  hills += ln('M6 50q10 3 18 10M20 64q12 6 20 14M44 78q12 8 22 12M8 74q10 5 18 12M70 94q8 4 16 6', 1, '#7cc77a') + pale(12, 44, 0.42) + pale(24, 48, 0.4) + pale(36, 55, 0.42) + pale(48, 64, 0.42);
  hills += ln('M58 116C40 112 30 104 40 100C50 96 34 90 22 84C12 80 8 74 0 72', 2.6, '#e8cf94') + ln('M58 116C40 112 30 104 40 100C50 96 34 90 22 84C12 80 8 74 0 72', 0.5, '#a9834a', { 'stroke-dasharray': '1.6 2' });
  hills += [[7, 78, 0.44], [20, 76, 0.4], [31, 86, 0.44], [52, 92, 0.46], [12, 98, 0.5], [27, 108, 0.52], [64, 102, 0.42]].map(([x, y, z]) => tree(x, y, z)).join('');
  hills += ln(times(16, (i) => `M${n(4 + (i * 37) % 62)} ${n(70 + (i * 23) % 46)}q1.6 -3 3 0q1.6 -2.6 3 .2`), 1, '#7cd07a');
  hills += [[15, 82, C.red], [18.6, 83.4, C.gold], [22.4, 85, '#fff']].map(([x, y, col]) => p(`M${x - 1} ${y}q-.2 -3.4 1 -3.4q1.4 0 1.2 3.4Z`, col, 0.5) + dots([[x, y - 4.4]], 2.2, INK) + dots([[x, y - 4.2]], 1.4, '#c98a5a')).join('');
  hills += p('M240 66C224 72 214 84 196 92C180 99 166 102 150 104V140H240Z', '#3b9b62', 1.2);
  // hairpin road with a truck grinding uphill
  hills += ln('M240 88C222 90 206 98 210 103C214 108 236 104 240 112', 6.6, INK) + ln('M240 88C222 90 206 98 210 103C214 108 236 104 240 112', 5.2, '#c9c2b4') + ln('M240 88C222 90 206 98 210 103C214 108 236 104 240 112', 0.6, '#fff', { 'stroke-dasharray': '3 2.4' });
  hills += at(222, 95.5, 0.42, -10, p('M-12 0V-13H4V0Z', C.gold, 1.8) + p('M-12 -13Q-4 -19 4 -13Z', C.red, 1.8) + p('M4 0V-9H9L12 -4V0Z', C.green, 1.8) + p('M6 -7.6h2.4l1.6 3H6Z', '#c9f0f5', 0.8) + dots([[-9, -9], [-4, -9], [1, -9]], 3.4, C.pink) + dots([[-6.6, -4], [-1.4, -4]], 3, '#fff') + dots([[-8, 1], [0, 1], [8, 1]], 5.6, INK) + dots([[-8, 1], [0, 1], [8, 1]], 2, '#c9d4dc')) + at(224, 106, 0.4, 6, p('M-9 0V-4L-5 -8H3L7 -4H10V0Z', C.blue, 1.8) + p('M-4 -7H2L5 -4H-6Z', '#d9f4f8', 0.8) + dots([[-5, 0], [6, 0]], 5, INK));
  hills += tree(230, 84, 0.5) + tree(217, 88, 0.46) + tree(203, 96, 0.44) + pale(190, 99, 0.36);

  // --- the wall we lean on: rubble stone with a marble top
  const TOP = 116;
  const stones = a.pattern(34, 22, r(0, 0, 34, 22, '#8a7f74') + p('M1 1H10L11 9L1 10ZM12 1H22L23 7L13 9ZM24 1H33V10L25 9Z', '#d9c9a8', 0.6) + p('M1 12L8 11L10 20L1 21ZM10 11L20 9L22 20L12 21ZM23 11L33 12V21L24 21Z', '#c4ae8a', 0.6) + ln('M2 2.4h6M13 2.4h7M25 2.4h6M2 13h4M12 12.4l6 -1M25 13h6', 0.9, '#f4e8c8') + dots([[6, 7], [17, 6], [29, 7], [5, 18], [16, 17], [28, 18]], 1, '#9a8564'));
  let wall = r(-2, TOP + 6, 244, 34, stones, 2) + r(-2, TOP + 6, 244, 5, '#5a3f4a', 0, INK, { opacity: 0.35 });
  wall += p(`M-2 ${TOP}H242V${TOP + 7}H-2Z`, '#f4f1e4', 2.4) + p(`M-2 ${TOP + 4}H242V${TOP + 7}H-2Z`, '#c3c9bd') + ln(`M30 ${TOP}v7M74 ${TOP}v7M122 ${TOP}v7M168 ${TOP}v7M212 ${TOP}v7`, 0.9, '#7f8b80') + ln(`M8 ${TOP + 2}q8 2 14 0M44 ${TOP + 3}q10 -2 20 0M90 ${TOP + 2}q12 3 22 0M132 ${TOP + 3}q12 -2 24 1M180 ${TOP + 2}q12 2 24 0`, 0.7, '#a9b8ac');
  const fern = a.stamp(p('M0 0C-6 -6 -10 -6 -13 -4C-9 -9 -4 -8 -1 -4C-3 -11 -2 -14 1 -17C2 -12 3 -8 1 -4C5 -9 10 -9 13 -5C8 -6 4 -4 0 0Z', '#3fa55e', 1) + ln('M0 -1Q-5 -6 -10 -5.6M.4 -3Q0 -9 .8 -13M1 -1Q6 -6 10 -6', 0.6, '#b6e88f'));
  wall += p('M-2 150H242V182H-2Z', '#e6d3b0', 2) + ln('M-2 158H242M-2 169H242M20 150L10 158M58 150L52 158M96 150L94 158M134 150L136 158M172 150L178 158M210 150L220 158M34 158L24 169M80 158L76 169M126 158L128 169M170 158L178 169M214 158L228 169M8 169L-4 180M56 169L48 180M104 169L102 180M152 169L156 180M200 169L212 180', 0.9, '#a98d66') + ln('M14 153h16M100 153h20M180 154h18M40 162h22M136 162h18M12 173h22M112 174h26M164 173h20', 0.8, '#fbeed0');
  wall += fern(20, 152, 0.8) + fern(108, 152, 0.7) + fern(224, 152, 0.9);
  // --- no-feeding sign, and what the monkeys think of it
  const sign = at(-7, 6, 1, 0, p('M41 116V66H45V116Z', '#b9c4c9', 1.4) + p('M43 116V66H45V116Z', '#7d8f99') + c(43, 58, 13.4, '#fff', 2) + c(43, 58, 11.4, null, 3, C.red) +
    p('M37 60C36 54 39 51 43 51C47 51 50 54 49 60C48 64 46 66 43 66C40 66 38 64 37 60Z', '#3a2a24') + c(36.6, 57, 2, '#3a2a24') + c(49.4, 57, 2, '#3a2a24') + e(43, 59.6, 4.2, 4.6, '#fff') + dots([[41.4, 57.6], [44.8, 57.6]], 1.3, '#3a2a24') + ln('M41 62q2 1.4 4 0', 0.8, '#3a2a24') + ln('M35 50L51 66', 3, C.red));
  // a youngster with his whole head in the packet
  const cub = at(127, TOP + 1, 0.42, 0, limb([[14, -4], [32, 2], [40, 18], [32, 26]], [3.6, 3.2, 3, 2.6], '#c98a45', 3.2) + p(tufts([[-10, -40], [-22, -22], [-18, 0], [0, 4], [18, 0], [22, -22], [10, -40]], 7, 2.4), '#d59a55', 3.4) + p('M-9 -30Q-12 -10 -6 0H8Q12 -12 8 -30Z', '#f3d3a0') + limb([[-16, -32], [-26, -44], [-14, -56]], [5, 4.6, 3.6], '#d59a55', 3.2) + limb([[16, -32], [27, -44], [15, -56]], [5, 4.6, 3.6], '#b5763a', 3.2) +
    p('M-17 -42L-20 -84L-14 -80L-8 -85L-2 -80L4 -85L10 -80L16 -85L20 -80L17 -42Q0 -34 -17 -42Z', C.red, 3.4) + p('M8 -82L10 -80L16 -85L20 -80L17 -42L9 -39Z', '#96203a') + c(-2, -62, 8.6, C.gold, 1.6) + ln('M-6 -66q3 -4 6 0t6 0M-6 -60q3 -4 6 0t6 0', 1.8, '#fff') + ln('M-15 -76l1 28', 2, '#ff9a80') + p('M-12 0Q-18 -2 -20 3Q-18 6 -8 5ZM12 0Q18 -2 20 3Q18 6 8 5Z', '#ef9f8c', 2.4)) + p('M138 118l3 -2l2 2.4l-3 1ZM116 119l3 -.6l0 2l-3 .4ZM112 116.6l3 -1.6l1.6 2l-3 1Z', C.gold, 0.7);
  const lunch = at(106, 0, 1, 0, p('M106 117L107.4 107H115L116.4 117Q111 119 106 117Z', '#fff', 1.3) + p('M112 118L112.6 107H115L116.4 117Z', '#c9d4dc') + e(111.2, 107.2, 3.9, 1.2, '#9a5a2c', 1) + ln('M109 104q-2 -3 0 -5t0 -5M113 104q2 -3 0 -5', 1, '#fff', { opacity: 0.85 }) + p('M107.4 111h8l.3 2.6h-8.6Z', C.pink));

  // --- people who came for a nice family photo
  const flower = a.pattern(13, 13, p('M3.4 1q2 -1 2.4 1q2 .4 1 2.4q0 2 -2 1.6q-2 1 -2.6 -1q-2 -1 -.4 -2.4q-.4 -1.6 1.6 -1.6Z', '#fff3da') + c(4, 3.4, 0.9, C.gold) + p('M9.6 8q2 -.6 2 1.2q1.6 1 .2 2.2q-.6 1.6 -2 .6q-1.8 .2 -1.6 -1.4q-1 -1.8 1.4 -2.6Z', C.gold) + ln('M1 9q2 -1 3 1M9 3q1.6 .6 2.6 -.6', 0.8, '#8ff0c0'));
  const STICK = [[151, 108], [140, 42]];
  const father = person(a, { x: 183, y: 174, s: 0.98, line: 2.6, legs: '#3a4a7a', belly: 0.8, cloth: '#e23a6e', print: flower, hem: -30, turn: -0.45, hair: 'quiff', stache: 'thick', eyes: 'happy', mouth: 'grin', tilt: -7, skin: C.skin[2], ...(egg && { cls: 'df', moods: [{ eyes: 'wide', mouth: 'shout', brow: 1.6, look: [-1, -0.7], tilt: -12 }] }), arms: { l: [-30, -61, 'fist'], r: [31, -84, 'vee', { turnHand: -20 }] } });
  const stick = ln(`M${STICK[0].join(' ')}L${STICK[1].join(' ')}`, 4.4) + ln(`M${STICK[0].join(' ')}L${STICK[1].join(' ')}`, 2.4, '#d5dde3') + ln('M154 118L150 98', 6.4) + ln('M154 118L150 98', 4, '#2b2f3f');
  const phone = at(...STICK[1], 1, -9, p('M-4 -1H4V4H-4Z', '#2b2f3f', 1.4) + a.solid('M-15 -18Q-15 -20 -13 -20H13Q15 -20 15 -18V-2Q15 0 13 0H-13Q-15 0 -15 -2Z', '#30364a', { w: 2, hi: '#8fa0bf', inside: r(-12.6, -17.8, 25.2, 15.6, '#9fe3e8') + p('M-12 -2C-10 -8 -4 -8 -2 -2Z', '#c98a45', 0.8) + c(-7, -9.6, 4.4, '#c98a45', 0.8) + c(-7, -8.8, 2.6, '#ef9f8c') + p('M1 -2C2 -8 11 -8 12 -2Z', '#e23a6e', 0.8) + c(6.4, -9.8, 4.2, '#dda670', 0.8) + p('M2 -11q4 -6 9 -1l-1 1.6q-4 -2 -8 -.6Z', INK) + ln('M4.6 -8.4q2 2 4 0', 0.9) }));
  const kid = person(a, { x: 150, y: 166, s: 0.6, line: 2, kid: 1, cloth: '#ffcf3f', legs: '#2a5bd7', hem: -26, lady: 1, hair: 'bunches', turn: -0.5, look: [-1, -0.9], eyes: 'wide', mouth: 'shout', skin: C.skin[2], ...(egg && { cls: 'dk', moods: [{ eyes: 'happy', mouth: 'grin', turn: -0.4 }] }), arms: { l: [-27, -78, 'point'], r: [20, -70, 'open'] } });

  const m = thief(a);
  const seat = (inner) => at(82, TOP + 1, 0.94, 0, inner);
  // a pine bough hangs in from above
  const fan = (from, to, count, len) => times(count, (i) => { const t = ((from + ((to - from) * i) / (count - 1)) * Math.PI) / 180, l = len * (0.8 + ((i * 7) % 5) * 0.09); return `M0 0q${n(Math.cos(t) * l * 0.6)} ${n(Math.sin(t) * l * 0.45)} ${n(Math.cos(t) * l)} ${n(Math.sin(t) * l + 3)}`; });
  const spray = a.stamp(ln(fan(-12, 192, 17, 15), 2.6, '#0f4a34') + ln(fan(-12, 192, 17, 14.4), 1.3, '#2fa160') + ln(fan(95, 185, 7, 12), 0.8, '#b6ea8a') + c(0, 0, 2, '#9a5a2c', 1));
  const cone = a.stamp(p('M-4 0Q-5 9 0 13Q5 9 4 0Q0 -2.6 -4 0Z', '#9a5a2c', 1.3) + ln('M-4 3l4 2.4l4 -2.4M-4 6.6l4 2.4l4 -2.4M-2.6 10l2.6 1.6l2.6 -1.6', 0.8, '#e0a05c'));
  const bough = limb([[-6, 2], [18, 9], [40, 10], [58, 5]], [3.4, 2.8, 2, 1.2], '#7a4a2a', 1.6) + spray(8, 4, 0.9, -10) + spray(20, 14, 0.85, 20) + spray(32, 7, 0.8, -8) + spray(44, 13, 0.8, 14) + spray(56, 6, 0.75, -4) + cone(27, 14, 0.8, 8) + cone(48, 14, 0.7, -8);
  return { a, back: back + hills, wall, sign, cub, lunch, m, seat, father, stick, phone, kid, bough };
}

export function painting() {
  const { a, back, wall, sign, cub, lunch, m, seat, father, stick, phone, kid, bough } = damanEKoh();
  a.save(back + sign + wall + lunch + cub + seat(m.tail + m.body + m.head + m.eatArm) + stick + phone + seat(m.reach + m.reachFur) + father + kid + bough);
}

/** The joke: he takes the phone, and the best photo of the day is his own. */
export function joke() {
  const { a, back, wall, sign, cub, lunch, m, seat, father, stick, phone, kid, bough } = damanEKoh(true);
  const view = a.def((id) => `<g id="${id}">${back}</g>`), young = a.def((id) => `<g id="${id}">${cub}</g>`);
  const star = thief(a, true);
  // the photo: a phone screen filled by one proud face
  const frame = 'M22 8H218Q226 8 226 16V148Q226 156 218 156H22Q14 156 14 148V16Q14 8 22 8Z';
  const shocked = person(a, { x: 189, y: 196, s: 1.16, line: 2.6, cloth: '#e23a6e', feet: null, turn: -0.5, look: [-1.2, -0.2], hair: 'quiff', stache: 'thick', eyes: 'wide', mouth: 'shout', brow: 2, tilt: 8, skin: C.skin[2], arms: { l: [-24, -66, 'open'], r: [25, -88, 'open'] } });
  const laughing = small(a, { x: 146, y: 178, s: 0.72, line: 2.2, kid: 1, lady: 1, cloth: '#ffcf3f', feet: null, hair: 'bunches', turn: -0.2, eyes: 'happy', mouth: 'grin', tilt: -8, skin: C.skin[2], arms: { l: [-23, -90, 'vee'], r: [22, -52, 'fist'] } });
  const arm = p(tube([[52, 166], [30, 128], [-4, 96]], [15, 14, 12]), '#c98a45', 3) + ln('M40 134l-7 4M34 124l-7 5M26 116l-6 5M18 107l-5 6', 1.6, '#f0b56a');
  const heart = a.stamp(p('M0 5C-10 -2 -7 -9 -2.6 -8.4Q-.6 -8 0 -5.6Q.6 -8 2.6 -8.4C7 -9 10 -2 0 5Z', C.red, 1.6) + ln('M-4 -5.4q.6 -1.4 2 -1.4', 1.2, '#ffb3a6'));
  const shot = a.clip(frame, `<use href="#${view}" transform="translate(-24 -14) scale(1.24)"/>` + p('M0 128H240V180H0Z', '#f4f1e4', 2.4) + p('M0 139H240V180H0Z', '#8a7f74', 2) + ln('M0 148H240M40 139v9M96 139v9M150 139v9M66 148v10M124 148v10M200 148v10', 1.2, '#5d5048') + `<use href="#${young}" transform="translate(-26 -54) scale(1.42)"/>` + shocked + laughing + at(75, 226, 1.72, -7, p(tufts([[-34, -62], [-42, -20], [42, -20], [34, -62], [0, -56]], 7, 2.4), '#c98a45', 2.6) + p(tufts([[-20, -54], [0, -46], [21, -53], [27, -36], [22, -18], [-20, -18]], 6, 2), '#f3d3a0') + ln(comb(a, 0, -36, 16, 10, 12, 5), 1, '#d8a565') + star.head) + arm);
  const screen = p('M20 0H220Q234 0 234 14V152Q234 166 220 166H20Q6 166 6 152V14Q6 0 20 0Z', '#2b2f3f', 4) + ln('M22 3.6H218', 1.6, '#8fa0bf') + shot + p(frame, null, 2.4) + ln('M24 28V18H34M206 18H216V28M24 136V146H34M206 146H216V136', 2.6, '#fff') + c(120, 161, 2.6, '#8fa0bf', 0.8);
  const T = 2600, SNAP = 1240, arc = [103.6, 68.1], turnBy = (rot) => `transform:rotate(${rot}deg)`;
  const grab = [[0, turnBy(0)], [240, turnBy(0)], [330, turnBy(5)], [520, turnBy(-34)], [600, turnBy(-27)], [T, turnBy(-27)]];
  const css = motion(T, {
    dr: { origin: [23, -52], stops: grab },
    dp: { origin: arc, stops: grab },
    dm: { origin: [2, -56], stops: [[0, turnBy(0)], [240, turnBy(0)], [340, turnBy(-5)], [560, turnBy(7)], [T, turnBy(7)]] },
    dfh: { stops: during(0, 640) },
    dfh1: { stops: during(640) },
    dfl: { origin: [-12.5, -57], stops: [[0, turnBy(0)], [560, turnBy(0)], [700, turnBy(62)], [820, turnBy(48)], [940, turnBy(62)], [1060, turnBy(48)], [T, turnBy(56)]] },
    dfr: { origin: [12.5, -57], stops: [[0, turnBy(0)], [560, turnBy(0)], [700, turnBy(-24)], [820, turnBy(-8)], [940, turnBy(-24)], [1060, turnBy(-8)], [T, turnBy(-8)]] },
    dkh: { stops: during(0, 760) },
    dkh1: { stops: during(760) },
    dflash: { stops: [[0, 'opacity:0'], [SNAP - 60, 'opacity:0'], [SNAP, 'opacity:1'], [SNAP + 90, 'opacity:1'], [SNAP + 420, 'opacity:0'], [T, 'opacity:0']] },
    dshot: { origin: [120, 78], stops: [[0, 'opacity:0;' + mv(0, 0, 0, 0.6)], [SNAP + 10, 'opacity:0;' + mv(0, 0, 0, 0.6)], [SNAP + 20, 'opacity:1;' + mv(0, 2, -8, 0.7)], [SNAP + 260, 'opacity:1;' + mv(0, 4, -1, 1.04)], [SNAP + 380, 'opacity:1;' + mv(0, 4, -3, 0.99)], [T, 'opacity:1;' + mv(0, 4, -3, 1)]] },
    ...Object.fromEntries([[1900, 0], [2060, 1], [2220, 2]].map(([t, i]) => [`dl${i}`, { origin: [[196, 40], [212, 60], [182, 56]][i], stops: [[0, 'opacity:0;' + mv(0, 40, 0, 0.2)], [t, 'opacity:0;' + mv(0, 40, 0, 0.2)], [t + 60, 'opacity:1;' + mv(0, 26, -14, 0.7)], [t + 280, 'opacity:1;' + mv(0, -3, 8, 1.15)], [Math.min(T, t + 380), 'opacity:1;' + mv()], ...(t + 380 < T ? [[T, 'opacity:1;' + mv()]] : [])] }])),
  });
  a.joke(`<use href="#${view}"/>` + sign + wall + lunch + `<use href="#${young}"/>` + seat(m.tail + m.body + `<g class="dm">${m.head}</g>` + m.eatArm) + `<g class="dp">${stick}${phone}</g>` + seat(`<g class="dr">${m.reach}</g>${m.reachFur}`) + father + kid + bough +
    r(0, 0, 240, 180, '#fff', 0, INK, { class: 'dflash' }) + `<g class="dshot">${screen}<g class="dl0">${heart(196, 40, 1.5)}</g><g class="dl1">${heart(212, 60, 1)}</g><g class="dl2">${heart(182, 56, 0.8)}</g></g>`, css);
}
