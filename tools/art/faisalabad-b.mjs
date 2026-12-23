// Six Faisalabad places. Run: node tools/art/faisalabad-b.mjs [part of a name]
import { Art, C, INK, ask, at, bird, c, camera, cloud, coarse, dark, dots, e, g, head, light, ln, mass, mix, motion, motorbike, n, p, patang, pigeon, poly, r, small, times, wall } from './kit-b.mjs';

const wanted = process.argv[2] ?? '';
const TAU = Math.PI * 2;
const xy = (q) => `${n(q[0])} ${n(q[1])}`;
const list = (count, f) => Array.from({ length: count }, (_, i) => f(i));

// ===== Ghanta Ghar: from a kite's height, eight bazaars run out of the plaza like coloured threads =====
const THREADS = ['#17a3b8', '#8a4bd0', '#e4382b', '#1fa35a', '#f7a81b', '#e5408b', '#ff7a2a', '#2a5bd7'];
const EYE = { dist: 14.4, height: 13.4, pitch: 0.6, zoom: 122, cy: 87 };
function ghantaGhar(egg = false) {
  const a = new Art('faisalabad-ghanta-ghar', 11);
  const see = camera(EYE);
  const polar = (rad, ang, z = 0) => [Math.cos(ang) * rad, Math.sin(ang) * rad, z];
  const quad = (pts, fill, w, ink) => p(poly(pts), fill, w, ink);
  const circle = (rad) => poly(list(20, (i) => see(polar(rad, (i * TAU) / 20))));
  const PLAZA = 7;

  // --- sky: late sun, painted rays, mill chimneys, kites
  let sky = r(0, 0, 240, 60, a.fade([[0, '#2489ad'], [0.4, '#ffd06a'], [0.8, '#ff9a4f']]));
  sky += mass(p(times(13, (i) => { const t = Math.PI + 0.1 + i * 0.245; return poly([[46, 38], ...[t, t + 0.12].map((q) => [46 + Math.cos(q) * 200, 38 + Math.sin(q) * 200])]); }), '#fff0b8', 0, INK, { opacity: 0.34 }), 1);
  sky += c(46, 32, 12, '#fff3c0', 1.2, '#e8692f') + c(46, 32, 8.6, '#ffd84a') + cloud(a, 189, 14, 0.62) + cloud(a, 78, 13, 0.42) + cloud(a, 14, 12, [-0.5, 0.5]);
  sky += bird(150, 15, 0.7, '#5b2a3a') + bird(158, 19, 0.55, '#5b2a3a') + bird(145, 20, 0.5, '#5b2a3a');
  sky += p('M0 44V34h8v-4h9v4h6v-12h3v12h12v-5h12v5h9v-14h3v14h10v-3h14v3h22v-4h10v4h30v-6h13v6h12v-15h3.4v15h11v-4h16v4h10v-7h10v7h12V52H0Z', '#d06a8e') + p('M0 50V40h14v-3h10v3h20v-4h16v4h18v-3h12v3h40v-3h14v3h20v-4h14v4h22v-3h14v3h26v14H0Z', '#a8507e');
  sky += ln('M24.6 21q-3 -4 1 -7t0 -7M61.6 19q-3 -4 1 -7t-1 -7M173 18q3 -4 0 -7t2 -6', 1.8, '#fff0d8', { opacity: 0.75 }) + ln('M23.4 26h2.6M23.4 29h2.6M59.6 24h2.8M59.6 27h2.8M172 23h3M172 26h3M10 43h3M32 41h4M70 42h4M206 42h4', 0.9, '#ffdf9c');

  // --- ground, streets, plaza
  const street = (k) => {
    const ang = (k * TAU) / 8;
    const across = (rad, side) => see([Math.cos(ang) * rad - Math.sin(ang) * 1.4 * side, Math.sin(ang) * rad + Math.cos(ang) * 1.4 * side, 0]);
    return quad([across(PLAZA, 1), across(k === 6 ? 10 : 36, 1), across(k === 6 ? 10 : 36, -1), across(PLAZA, -1)], mix(THREADS[k], '#ffe2b0', 0.4));
  };
  let ground = p('M0 46H240V180H0Z', '#d98a72') + mass(times(8, street)) + mass(p(circle(PLAZA), '#f6d59a', 0.9, '#a4603c') + p(circle(5.6), '#eebd78', 0.6, '#a4603c') + p(circle(4.6), '#f6d59a', 0.5, '#a4603c') + ln(times(26, (i) => `M${xy(see(polar(5.6, (i * TAU) / 26)))}L${xy(see(polar(PLAZA, (i * TAU) / 26)))}`) + times(13, (i) => `M${xy(see(polar(4.6, ((i + 0.5) * TAU) / 13)))}L${xy(see(polar(5.6, ((i + 0.5) * TAU) / 13)))}`), 0.45, '#b9774a') + p(circle(3.9), '#58a84f', 1) + p(circle(3.45), '#f0c98c', 0.6));
  const ringId = a.def((id) => coarse(`<path id="${id}" d="${circle(3.68)}"/>`));
  ground += [[0, INK, 2.4], [0, C.red, 1.8], [3, '#fff', 1.8], [6, C.gold, 1.8]].map(([off, col, w]) => `<use href="#${ringId}" stroke-dasharray="${col === INK ? '.1 2.9' : '.1 8.9'}" stroke-dashoffset="${off}" stroke="${col}" stroke-width="${w}"/>`).join('');
  ground += quad([see([-1, -2, 0]), see([3, -2.4, 0]), see([12, 2.2, 0]), see([12, 5.4, 0]), see([2, 2, 0])], '#6a2a5c', 0, INK).replace('/>', ' opacity=".38"/>');

  // --- roofs and shops between the streets
  const HALF = 1.45;
  const lane = (ang, side, rad) => { const along = Math.sqrt(rad * rad - HALF * HALF); return [Math.cos(ang) * along - Math.sin(ang) * HALF * side, Math.sin(ang) * along + Math.cos(ang) * HALF * side]; };
  const CUTS = [PLAZA + 0.15, 10.4, 14.4, 20.5, 30];
  const city = [];
  for (let k = 2; k < 6; k++) for (let i = 0; i < 4; i++) {
    const corners = [lane((k * TAU) / 8, 1, CUTS[i]), lane((k * TAU) / 8, 1, CUTS[i + 1] - 0.15), lane(((k + 1) * TAU) / 8, -1, CUTS[i + 1] - 0.15), lane(((k + 1) * TAU) / 8, -1, CUTS[i])];
    const mid = [0, 1].map((m) => corners.reduce((s, q) => s + q[m] / 4, 0));
    if (mid[1] > -12) city.push({ corners, tall: [2.7, 3.4, 2.6, 3.1, 3.7][(i + k * 2) % 5], mid, k, i });
  }
  city.sort((q, t) => t.mid[1] - q.mid[1]);
  const WALLS = ['#ffd694', '#ef9468', '#fff0c4', '#e07a52', '#a5dccf', '#ffc0ac', '#ffe2a6'];
  const things = {
    tank: a.stamp(p('M-3.4 0V-7.6Q-3.4 -9.4 0 -9.4Q3.4 -9.4 3.4 -7.6V0Q0 1.8 -3.4 0Z', '#2f86d6', 0.9) + p('M1 1Q3 .6 3.4 0V-7.6L1.4 -8.6Z', '#1c4f94') + ln('M-3.4 -5.4q3.4 1.6 6.8 0M-3.4 -2.6q3.4 1.6 6.8 0', 0.5, '#bfe0ff')),
    bed: a.stamp(ln('M-6 -2V1.6M-3 .4V4M8 -2.4V1.4', 0.8) + p('M-7 -2L4 -5.4L8.6 -2.6L-3 1.2Z', '#fff3da', 0.8) + p('M-6 -2.6Q0 -6.6 3 -5.6L5 -3.4L-3 -.4Z', C.pink, 0.6) + ln('M-4 -3l3 1.6M-1 -4.6l3 1.8', 0.5, '#fff') + c(4.6, -5, 1.8, '#b87545', 0.6) + p('M2.9 -5.4a1.8 1.8 0 0 1 3.4 -.4Z', INK)),
    dish: a.stamp(ln('M0 1V-6', 1) + p('M-4.6 -9.6Q3 -11 5 -4Q-3 -2 -4.6 -9.6Z', '#f4f6f8', 0.8) + p('M-3 -7Q0 -4 5 -4Q-3 -2 -4 -7Z', '#a9b3c6') + ln('M0 -6l3 -4', 0.6)),
    loft: a.stamp(p('M-5 1V-6H5V1Z', '#3fae8f', 0.8) + ln('M-3 1V-6M-1 1V-6M1 1V-6M3 1V-6M-5 -2.6H5', 0.45) + p('M-6 -6L0 -9L6 -6Z', C.gold, 0.8) + c(-2, -1, 1, '#fff') + c(2, -4, 1, '#fff')),
    chilli: a.stamp(e(0, 0, 7.4, 3, '#f0d9a0', 0.7) + p('M-5 0Q-3 -5 0 -5.4Q3.4 -5 5 0Q0 2.4 -5 0Z', C.red, 0.7) + ln('M-2.6 -1l1.4 -1.4M.4 -.4l1.6 -1M-.6 -3l1.6 .6M2.6 -1.6l.6 1', 0.6, '#ff8a6a')),
    plants: a.stamp(times(3, (i) => p(`M${-5 + i * 4} 0l.6 -2.6h2.4l.6 2.6Z`, '#c9552f', 0.5) + p(`M${-5.4 + i * 4} -2.4q-.6 -4.6 2.2 -4.4q3 -.2 2.2 4.4Z`, i % 2 ? '#2f9d55' : '#58b84d', 0.5))),
    washing: a.stamp(ln('M-10 1V-9M10 1V-9', 1, '#7a4a2a') + ln('M-10 -8Q0 -5.6 10 -8', 0.5) + p('M-9 -7.6L-5 -7L-5.4 0L-9.2 -.6Z', C.red, 0.7) + p('M-4 -6.8L0 -6.6L.6 .6L-4 0Z', '#fff', 0.7) + p('M1.4 -6.6H4L3.6 -1H2.8L2.6 -4L2.2 -1H1Z', C.blue, 0.7) + p('M5 -6.8L9 -7.6L9.4 -1L5.4 -.2Z', C.gold, 0.7)),
    cricket: a.stamp([[-7, C.gold], [7, C.green], [1, C.pink]].map(([x, col], i) => p(`M${x - 1.8} ${i === 2 ? -3 : 0}q0 -5 1.8 -5t1.8 5Z`, col, 0.7) + dots([[x, i === 2 ? -9.4 : -6.4]], 3, '#b87545') + p(`M${x - 1.6} ${i === 2 ? -10 : -7}a1.6 1.6 0 0 1 3.2 0Z`, INK)).join('') + ln('M-5 -4L-2.6 0', 1.5, '#e8b56a') + ln('M9.4 -4l1.6 -3M12 0V-4M13.4 .3v-4', 0.8) + dots([[3, -13]], 1.4, C.red)),
    solar: a.stamp(p('M-7 0L-4.6 -6H7.6L5.6 0Z', '#2a4fa8', 0.9) + ln('M-3 0L-.8 -6M1.4 0L3.4 -6M-6 -3H6.6', 0.5, '#bfe0ff')),
  };
  const kinds = Object.keys(things);
  const house = ({ corners, tall, mid, k, i }) => {
    // three steps of haze and four of ink keep the palette small
    const haze = mid[1] < 5 ? 0 : mid[1] < 13 ? 0.22 : 0.45;
    const tone = (col) => (haze ? mix(col, '#dc7690', haze) : col);
    const near = see.size([...mid, 0]);
    const lw = near > 11 ? 1.4 : near > 7.5 ? 1.1 : near > 5 ? 0.8 : 0.5;
    const sides = corners.map((q, j) => [q, corners[(j + 1) % 4]]).filter(([q, t]) => (t[1] - q[1]) * -q[0] - (t[0] - q[0]) * (-EYE.dist - q[1]) > 0);
    let walls = '', panes = '', trims = '', mouths = '', glow = '', goods = '', cover = '', stripes = '';
    for (const [q, t] of sides) {
      const f = wall(see, q, t), len = Math.hypot(t[0] - q[0], t[1] - q[1]);
      const cells = (count, u0, u1, z0, z1) => list(count, (m) => poly([f((m + u0) / count, z0), f((m + u1) / count, z0), f((m + u1) / count, z1), f((m + u0) / count, z1)])).join('');
      walls += quad([f(0, 0), f(1, 0), f(1, tall), f(0, tall)], Math.abs(t[1] - q[1]) < len * 0.5 ? '' : 'currentColor', lw);
      trims += `M${xy(f(0, tall - 0.2))}L${xy(f(1, tall - 0.2))}`;
      panes += cells(Math.max(2, Math.round(len / 1.6)), 0.24, 0.76, 1.85, tall - 0.42);
      if (i > 1 || q[1] + t[1] < -19) continue;
      const bays = Math.max(2, Math.round(len / 1.5));
      mouths += poly([f(0, 0), f(1, 0), f(1, 1.3), f(0, 1.3)]);
      glow += cells(bays, 0.12, 0.88, 0.06, 0.95);
      goods += cells(bays, 0.12, 0.6, 0.06, 0.5);
      const [nx, ny] = [(t[1] - q[1]) / len, -(t[0] - q[0]) / len];
      const lip = (u) => see([q[0] + (t[0] - q[0]) * u + nx * 0.62, q[1] + (t[1] - q[1]) * u + ny * 0.62, 1.12]);
      cover += poly([f(0, 1.66), f(1, 1.66), lip(1), lip(0)]);
      stripes += times(bays, (m) => poly([f((m + 0.05) / bays, 1.66), f((m + 0.55) / bays, 1.66), lip((m + 0.55) / bays), lip((m + 0.05) / bays)]));
    }
    let s = walls + (i < 3 ? p(panes, tone((k + i) % 3 ? '#2f7d92' : '#ffcb52'), lw * 0.6) : '');
    if (i < 2) s += ln(trims, lw * 0.6, '#a8506a');
    if (mouths) s += p(mouths, '#5a2440') + p(glow, '#ffc04a') + p(goods, THREADS[(k + i + 3) % 8]) + p(cover, tone('#fff3da'), lw * 0.7) + p(stripes, tone(THREADS[(k + 2 + i * 3) % 8]), lw * 0.4);
    const spot = (u, v, z = 0) => see([0, 1].map((m) => (corners[0][m] * (1 - u) + corners[1][m] * u) * (1 - v) + (corners[3][m] * (1 - u) + corners[2][m] * u) * v).concat(tall + z));
    const rim = [spot(0.07, 0.07), spot(0.93, 0.07), spot(0.93, 0.93), spot(0.07, 0.93)];
    const floor = tone(['#e8a06c', '#f2bd8a'][(k + i) % 2]);
    s += quad([spot(0, 0), spot(1, 0), spot(1, 1), spot(0, 1)], tone('#fff0cc'), lw) + quad(rim, floor, lw * 0.6);
    // roof tiles, a stair room, and somebody's things
    if (i < 3) s += ln(times(i < 2 ? 4 : 2, (m) => { const u = 0.07 + ((m + 1) * 0.86) / (i < 2 ? 5 : 3); return `M${xy(spot(u, 0.07))}L${xy(spot(u, 0.93))}`; }) + times(i < 2 ? 3 : 1, (m) => { const v = 0.07 + ((m + 1) * 0.86) / (i < 2 ? 4 : 2); return `M${xy(spot(0.07, v))}L${xy(spot(0.93, v))}`; }), 0.4, dark(floor, 0.25));
    const id = a.def((q) => mass(s).replace('<g ', `<g id="${q}" `));
    const z = near / 9;
    return [0, 1].map((m) => {
      const kk = m ? (11 - k) % 8 : k, col = tone(WALLS[(kk * 3 + i * 2) % 7]);
      const stuff = i > 2 ? '' : [[0.3, 0.3], [0.72, 0.68], [0.3, 0.78]].slice(0, 3 - i).map(([u, v], w) => { const [x, y] = spot(m ? 1 - u : u, v); return x > 4 && y < 150 ? things[kinds[(kk * 2 + i + w) % 6]](m ? 240 - x : x, y, z * a.between(0.9, 1.15)) : ''; }).join('');
      return `<use href="#${id}" fill="${col}"${s.includes('currentColor') ? ` color="${m ? light(col, 0.3) : mix(col, '#a8385e', 0.38)}"` : ''}${m ? ' transform="matrix(-1 0 0 1 240 0)"' : ''}/>${stuff}`;
    }).join('');
  };

  // --- cloth strung across each bazaar in its own colour
  const strung = (k) => {
    const ang = (k * TAU) / 8;
    const across = (rad, side) => see([Math.cos(ang) * rad - Math.sin(ang) * 1.55 * side, Math.sin(ang) * rad + Math.cos(ang) * 1.55 * side, 2.7]);
    const rows = [8, 9.6, 11.2, 12.9, 14.8, 17, 19.8, 23.5].filter((q) => Math.sin(ang) * q > -9.4);
    let shine = '';
    const two = ['', ''];
    rows.forEach((rad, m) => {
      const wide = 1 + rad * 0.012;
      const [q, t, u, v] = [across(rad, 1), across(rad, -1), across(rad + wide, -1), across(rad + wide, 1)];
      const sag = see.size([Math.cos(ang) * rad, Math.sin(ang) * rad, 2]) * 0.34;
      const bow = (b, d, k1 = 0.5) => `${n(b[0] + (d[0] - b[0]) * k1)} ${n((b[1] + d[1]) / 2 + sag)}`;
      two[m % 2] += `M${xy(q)}Q${bow(q, t)} ${xy(t)}L${xy(u)}Q${bow(u, v)} ${xy(v)}Z`;
      const lerp = (b, d, w) => [b[0] + (d[0] - b[0]) * w, b[1] + (d[1] - b[1]) * w];
      if (m < 5) shine += [0.3, 0.72].map((w) => { const [b, d] = [lerp(q, v, w), lerp(t, u, w)]; return `M${xy(b)}Q${bow(b, d)} ${xy(d)}`; }).join('');
    });
    const cloth = mass(p(two[1], 'currentColor', 0.9) + p(two[0], '', 0.9) + ln(shine, 0.5, '#fff', { opacity: 0.6 }));
    return cloth.includes('<path') && a.def((id) => cloth.replace('<g ', `<g id="${id}" `));
  };
  const drawn = {};
  const cloths = (k) => {
    const left = { 0: 4, 1: 3, 7: 5 }[k], id = (drawn[left ?? k] ??= strung(left ?? k));
    const haze = k > 0 && k < 4 ? 0.34 : 0;
    if (!id) return '';
    return `<use href="#${id}" fill="${mix(THREADS[k], '#e07a90', haze)}" color="${mix(light(THREADS[k], 0.5), '#e07a90', haze)}"${left ? ' transform="matrix(-1 0 0 1 240 0)"' : ''}/>`;
  };

  // --- the crowd: shoulders, heads and shadows from above
  const crowd = (spots) => {
    const by = {}, sizes = {};
    let under = '';
    for (const [x, y] of spots) {
      const [px, py] = see([x, y, 0]), z = see.size([x, y, 0]) * 0.13;
      const col = a.pick(['#fff3da', '#fff', C.red, C.pink, C.green, C.blue, '#7fd0d8']);
      by[col] = `${by[col] ?? ''}M${n(px - 2.2 * z)} ${n(py)}q${n(-0.2 * z)} ${n(-6.7 * z)} ${n(2.2 * z)} ${n(-6.8 * z)}q${n(2.4 * z)} .1 ${n(2.2 * z)} ${n(6.8 * z)}Z`;
      (sizes[Math.max(1, Math.round(z * 4))] ??= []).push([px, py - 8 * z]);
      under += `M${n(px)} ${n(py - 0.5 * z)}h${n(5 * z)}`;
    }
    const heads = Object.entries(sizes).map(([z, q]) => dots(q, z, INK) + dots(q.map(([x, y]) => [x + z * 0.03, y + z * 0.16]), z * 0.72, '#c98a5a')).join('');
    return mass(ln(under, 1.4, '#a45a5c') + Object.entries(by).map(([col, d]) => p(d, col, 0.5)).join('') + heads, 4);
  };

  // --- the tower, in boxes turned a little so one clock looks straight at us
  const turn = -0.24;
  const at3 = (u, v, z, h) => see([u * h * Math.cos(turn) - v * h * Math.sin(turn), u * h * Math.sin(turn) + v * h * Math.cos(turn), z]);
  const BR = '#e2512d', CR = '#ffe6b0', JOIN = '#b5703c';
  const front = (h) => (u, z) => at3(u, -1, z, h);
  const right = (h) => (u, z) => at3(1, u, z, h);
  const shadow = (col, s) => (s ? dark(col, 0.45) : col);
  const strip = (f, u0, u1, z0, z1, fill, w = 0, ink) => quad([f(u0, z0), f(u1, z0), f(u1, z1), f(u0, z1)], fill, w, ink);
  const arch = (f, u, half, z0, z1, rise, fill, w) => p(poly([f(u - half, z0), ...list(7, (i) => { const t = Math.PI - (i * Math.PI) / 6; return f(u + Math.cos(t) * half, z1 + Math.sin(t) * rise); }), f(u + half, z0)]), fill, w);
  // brickwork is one small pattern, laid along each wall
  const brick = a.def((id) => `<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0H8V8H0Z" fill="${BR}"/><path d="M4.6 .4h3v3.2h-3Z" fill="#f2744a"/><path d="M.4 4.4h2.8v3.2H.4Z" fill="#c43d22"/><path d="M0 0H8M0 4H8M4 0V4M0 4V8" stroke="#8e2b1c" stroke-width=".7"/></pattern>`);
  const laid = (f, z0, z1) => {
    const [o, x1, y1] = [f(0, (z0 + z1) / 2), f(1, (z0 + z1) / 2), f(0, (z0 + z1) / 2 - 1)];
    const m = [(x1[0] - o[0]) / 14, (x1[1] - o[1]) / 14, (y1[0] - o[0]) / 11, (y1[1] - o[1]) / 11].map((v) => Math.round(v * 1000) / 1000);
    return `url(#${a.def((id) => `<pattern id="${id}" href="#${brick}" patternTransform="matrix(${m.join(' ')} ${xy(o)})"/>`)})`;
  };
  const box = (h, z0, z1, col, w = 1.6, top) => {
    const [f, s] = [front(h), right(h)];
    const wallOf = (q, sideOn) => { const d = poly([q(-1, z0), q(1, z0), q(1, z1), q(-1, z1)]); return col === BR ? p(d, laid(q, z0, z1), w) + (sideOn ? p(d, '#3a0f4a', 0, INK, { opacity: 0.5 }) : '') : p(d, shadow(col, sideOn), w); };
    return wallOf(s, 1) + wallOf(f, 0) + (top ? quad([at3(-1, -1, z1, h), at3(1, -1, z1, h), at3(1, 1, z1, h), at3(-1, 1, z1, h)], top, w) : '');
  };
  const both = (h, draw) => draw(right(h), 1) + draw(front(h), 0);
  /** Cream corner stones up both edges of a wall. */
  const quoins = (f, s, z0, z1, u, step) => (s ? '' : strip(f, -1, -u, z0, z1, shadow(CR, s), 0.8) + strip(f, u, 1, z0, z1, shadow(CR, s), 0.8) + (s ? '' : mass(ln(times(Math.floor((z1 - z0) / step), (i) => `M${xy(f(-1, z0 + (i + 0.8) * step))}L${xy(f(-u, z0 + (i + 0.8) * step))}M${xy(f(u, z0 + (i + 0.8) * step))}L${xy(f(1, z0 + (i + 0.8) * step))}`), 0.5, '#a8683c'))));
  const teeth = (h, z0, z1, count) => [[front(h), 0]].map(([f, s]) => mass(ln(times(count, (i) => { const u = -0.93 + (i * 1.86) / (count - 1); return `M${xy(f(u, z0))}L${xy(f(u, z1))}`; }), 0.8, shadow(JOIN, s)))).join('');

  let base = box(2.8, 0, 0.3, CR, 1.4, '#fff0cc') + box(2.5, 0.3, 0.6, '#f4cf92', 1.3, '#fff0cc') + box(2.15, 0.6, 2.8, BR, 2.8);
  base += both(2.15, (f, s) => quoins(f, s, 0.6, 2.8, 0.76, 0.38) + arch(f, 0, 0.62, 0.6, 1.8, 0.95, shadow(CR, s), 1.2) + arch(f, 0, 0.47, 0.6, 1.8, 0.74, '#3a1730', 1) + arch(f, 0, 0.36, 0.6, 1.4, 0.6, shadow('#ff9d3c', s)) + ln(`M${xy(f(0, 0.6))}L${xy(f(0, 2))}M${xy(f(-0.36, 1.4))}L${xy(f(0.36, 1.4))}`, 0.8, '#5a2440'));
  base += box(2.45, 2.8, 3.1, CR, 1.7, '#fff0cc') + teeth(2.45, 2.8, 3, 12);
  let shaft = box(1.8, 3.1, 5.4, BR, 2.8);
  shaft += both(1.8, (f, s) => quoins(f, s, 3.1, 5.2, 0.74, 0.38) + strip(f, -0.74, 0.74, 3.14, 3.42, shadow('#1f9a8f', s), 0.7) + times(6, (i) => { const [x, y] = f(-0.62 + i * 0.25, 3.28); return c(x, y, 0.8, i % 2 ? '#fff' : C.gold); }) +
    [-0.35, 0.35].map((u) => arch(f, u, 0.27, 3.5, 4.45, 0.5, shadow(CR, s), 1) + arch(f, u, 0.18, 3.62, 4.4, 0.4, s ? '#2a4a66' : '#4fb8cc', 0.8) + (s ? '' : ln(`M${xy(f(u, 3.62))}L${xy(f(u, 4.75))}M${xy(f(u - 0.18, 3.98))}L${xy(f(u + 0.18, 3.98))}M${xy(f(u - 0.18, 4.36))}L${xy(f(u + 0.18, 4.36))}`, 0.6, '#fff3da'))).join(''));
  const CL = 2.95, Z0 = 5.45, Z1 = 9.3, ZC = 7.4;
  let top = both(1.8, (f, s) => { const o = (s ? right : front)(CL); return quad([f(-1, 5), f(1, 5), o(1, Z0), o(-1, Z0)], shadow(CR, s), 1.6) + ln(times(9, (i) => `M${xy(f(-0.88 + i * 0.22, 5))}L${xy(o(-0.88 + i * 0.22, Z0))}`), 0.9, shadow(JOIN, s)); });
  top += box(CL, Z0, Z1, BR, 3.2) + both(CL, (f, s) => quoins(f, s, Z0, Z1, 0.87, 0.42) + (s ? '' : [[-0.7, Z0 + 0.38], [0.7, Z0 + 0.38], [-0.7, Z1 - 0.38], [0.7, Z1 - 0.38]].map(([u, z]) => { const [x, y] = f(u, z); return p(times(5, (i) => { const t = (i * TAU) / 5; return `M${n(x)} ${n(y)}Q${n(x + Math.cos(t - 0.5) * 3.4)} ${n(y + Math.sin(t - 0.5) * 3.4)} ${n(x + Math.cos(t) * 3.2)} ${n(y + Math.sin(t) * 3.2)}Q${n(x + Math.cos(t + 0.5) * 3.4)} ${n(y + Math.sin(t + 0.5) * 3.4)} ${n(x)} ${n(y)}Z`; }), '#ffd9e2', 0.4) + c(x, y, 0.9, C.gold, 0.3); }).join('')));
  const curl = (k) => `M0 1.4C${k * 4} 0 ${k * 8} 2 ${k * 10} 4C${k * 13} 5.4 ${k * 15} 2 ${k * 13} -.6C${k * 17} 1 ${k * 16} 8.6 ${k * 10} 8.4C${k * 5} 8.6 ${k * 2} 7 0 5Z`;
  const clockFace = `<g class="ggf">${c(0, 0, 16, '#fffbe8')}${p('M9 -13A16 16 0 0 1 -9 13.2A19 19 0 0 0 9 -13Z', '#ecd3a0')}${p('M-7 7Q0 9.4 7 7Q7 15.4 0 15.6Q-7 15.4 -7 7Z', '#6d1220', 1.2)}${p('M-5 13.6Q0 10.6 5 13.6Q3 15.4 0 15.4Q-3 15.4 -5 13.6Z', '#f0686a')}${[-5.8, 5.8].map((x) => e(x, -6.6, 5.2, 6, '#fff', 1.4) + c(x - 1.6, -4.2, 2.7, INK) + c(x - 2.6, -5.4, 1, '#fff') + ln(`M${x - 5} ${x < 0 ? -13.4 : -14.6}Q${x} ${-17.6} ${x + 5} ${x < 0 ? -14.6 : -13.4}`, 2.4)).join('')}${p(curl(1) + curl(-1), INK, 0.6)}</g>`;
  const dial = (f, cls, hour, minute) => {
    const [o, x1, y1] = [f(0, ZC), f(0.76, ZC), f(0, ZC - 1.78)];
    const m = [x1[0] - o[0], x1[1] - o[1], y1[0] - o[0], y1[1] - o[1]].map((v) => Math.round((v / 22) * 1000) / 1000);
    const hand = (ang, len, w, k) => `<g${egg ? ` class="gg${cls}${k}"` : ` transform="rotate(${ang})"`}>${p(`M0 3.4L${n(-w)} 0L${n(-w * 0.5)} ${n(-len * 0.55)}L${n(-w * 1.5)} ${n(-len * 0.66)}L0 ${-len}L${n(w * 1.5)} ${n(-len * 0.66)}L${n(w * 0.5)} ${n(-len * 0.55)}L${n(w)} 0Z`, INK, 0.9)}</g>`;
    const main = cls === 'k';
    if (!main) return `<g transform="matrix(${m.join(' ')} ${xy(o)})">${c(0, 0, 21, '#a58fa0', 2.6)}${c(0, 0, 16.6, '#cdbfae', 1.4)}</g>`;
    const inner = c(0, 0, 22, CR, 2.6) + c(0, 0, 19.8, C.teal, 0.9) + (main ? c(0, 0, 18.4, null, 1.7, '#fff', { 'stroke-dasharray': '.1 4.7' }) + c(0, 0, 18.4, null, 1.7, C.gold, { 'stroke-dasharray': '.1 4.7', 'stroke-dashoffset': '2.4' }) : '') + c(0, 0, 17, '#fffbe8', 1.5) + p('M12 -12A17 17 0 0 1 -12 12A21 21 0 0 0 12 -12Z', '#ecd3a0') +
      ln(times(12, (i) => { const t = (i * TAU) / 12, l = i % 3 ? 13.6 : 11.6; return `M${n(Math.sin(t) * 15.4)} ${n(-Math.cos(t) * 15.4)}L${n(Math.sin(t) * l)} ${n(-Math.cos(t) * l)}`; }), 2) +
      (egg ? clockFace : '') + hand(hour, 9.6, 1.9, 'h') + hand(minute, 13.6, 1.5, 'm') + c(0, 0, egg ? 2.8 : 2.2, egg ? C.red : C.gold, 0.9);
    return `<g transform="matrix(${m.join(' ')} ${xy(o)})">${egg ? `<g class="ggdial">${inner}</g>` : inner}</g>`;
  };
  top += dial(front(CL), 'k', 152, 18);
  const DK = 9.65;
  top += box(3.3, Z1, DK, CR, 2, '#ffedc4') + teeth(3.3, Z1, Z1 + 0.26, 15);
  // a low flat parapet with flower pots at the corners
  const RIM = 3.18, EDGE = DK + 0.42;
  const rail = (q, t, col) => quad([at3(...q, DK, RIM), at3(...t, DK, RIM), at3(...t, EDGE, RIM), at3(...q, EDGE, RIM)], col, 1.3);
  const holes = (q, t, count, col) => mass(p(list(count, (i) => { const f = (w, z) => { const v = (i + w) / count; return at3(q[0] + (t[0] - q[0]) * v, q[1] + (t[1] - q[1]) * v, z, RIM); }; return poly([f(0.24, DK + 0.1), f(0.76, DK + 0.1), f(0.76, DK + 0.3), f(0.24, DK + 0.3)]); }).join(''), col), 4);
  const pot = a.stamp(p('M-3.6 -3.4H3.6L2.6 1.4H-2.6Z', '#c9552f', 1) + ln('M-3 -1.4H3', 0.7, '#ffd08a') + p('M-5 -3.4C-7 -6 -5 -8.4 -3 -7.6C-2.4 -10 2.4 -10 3 -7.6C5 -8.4 7 -6 5 -3.4Z', '#2f9d55', 1) + dots([[-3.6, -5.4], [0.4, -4.8], [3.4, -5.8], [-0.8, -7.6]], 2, C.pink) + dots([[-1.6, -5.6], [2, -7.2]], 1.4, C.gold));
  const potAt = (u, v, s) => pot(...at3(u, v, EDGE, RIM), s);
  let crown = rail([-1, 1], [1, 1], '#e6c48e') + rail([-1, -1], [-1, 1], '#d9b07c') + potAt(-0.96, 0.96, 0.7) + potAt(0.96, 0.96, 0.7) + box(1.55, DK, 10.6, BR, 2.2);
  crown += both(1.55, (f, s) => arch(f, 0, 0.6, DK, 10.05, 0.42, shadow(CR, s), 0.9) + arch(f, 0, 0.46, DK, 10.02, 0.34, '#3a1730', 0.7)) + (([x, y]) => p(`M${n(x - 2.6)} ${n(y + 3)}Q${n(x - 1.8)} ${n(y - 1.6)} ${n(x)} ${n(y - 2)}Q${n(x + 1.8)} ${n(y - 1.6)} ${n(x + 2.6)} ${n(y + 3)}Z`, C.gold, 0.7) + c(x, y + 3.7, 0.8, INK))(front(1.55)(0, 10.05));
  const slope = [[1.9, 10.6], [1.62, 10.95], [1.1, 11.35], [0.55, 11.7], [0.12, 12.2]];
  const roof = (f) => poly([...slope.map(([h, z]) => f(h)(-1, z)), ...[...slope].reverse().map(([h, z]) => f(h)(1, z))]);
  crown += p(roof(right), '#1c6a63', 2) + p(roof(front), '#38bd9d', 2) + ln([-0.5, 0, 0.5].map((u) => `M${xy(front(1.62)(u, 10.95))}L${xy(front(1.1)(u, 11.35))}L${xy(front(0.55)(u, 11.7))}`).join(''), 0.8, '#b7f5dc');
  const [vx, vy] = at3(0, 0, 12.1, 1);
  crown += ln(`M${n(vx)} ${n(vy)}v-6`, 1.5) + c(vx, vy - 1, 1.6, C.gold, 0.9) + p(`M${n(vx - 7)} ${n(vy - 6.6)}l3 1h5l-.6 -1.8l5 2.6l-5 2.6l.6 -1.8h-5l-3 1Z`, C.gold, 0.9) + rail([1, -1], [1, 1], shadow(CR, 1)) + rail([-1, -1], [1, -1], CR) + holes([-1, -1], [1, -1], 14, '#b5703c') + potAt(-0.97, -0.97, 0.85) + potAt(0.97, -0.97, 0.85) + potAt(0.12, -1, 0.7);
  const pg = pigeon(a);
  const flock = pg(...front(RIM)(-0.62, EDGE), 0.55) + pg(...front(RIM)(0.62, EDGE), [-0.55, 0.55]);
  crown += egg ? `<g class="ggp">${flock}</g>` : flock + pg(...front(RIM)(-0.3, EDGE), 0.5);

  // --- people we can recognise, on the plaza in front
  const bike = motorbike(a, { tank: C.red, lw: 2.6 });
  const bag = (x, y, col, s = 1) => at(x, y, s, 0, ln('M-3 -8q3 -6 6 0', 1.4) + p('M-6 -8H6L7 6H-7Z', col, 2) + c(0, -1, 2.4, '#fff3da', 0.8));
  const father = { line: 2.4, hat: 'helmet', hatColor: C.gold, stache: 'thick', turn: 0.7, eyes: 'wide', mouth: 'flat' };
  a.lite = true;
  const dizzy = egg ? coarse(at(-3, -11, 0.78, 0, at(0, -80, 1, 0, head(a, { ...father, turn: 0.2, eyes: 'dizzy', mouth: 'sad', lw: 1.9 })))) : '';
  a.lite = false;
  const family = [
    bike + small(a, { x: -21, y: -10, s: 0.74, line: 2.4, lady: 1, dupatta: C.pink, cloth: '#20a08f', legs: C.gold, turn: 0.6, skin: C.skin[2], mouth: 'shout', brow: 1, feet: [[-2, -2], [9, 0]], arms: { l: [-27, -92, 'point'] }, cls: egg ? 'ggw' : undefined }) +
      small(a, { ...father, x: -3, y: -11, s: 0.78, cloth: '#f7f0dc', legs: '#f7f0dc', feet: [[4, -2], [15, 0]], toes: [1, 1], arms: { r: [21, -42] } }),
    small(a, { x: 10, y: -20, s: 0.46, line: 2.2, kid: 1, hair: 'curly', cloth: C.blue, legs: '#23408f', turn: 0.5, mouth: 'grin', eyes: 'happy', feet: [[12, -4]], arms: { l: [-22, -92, 'open'], r: [24, -92, 'open'] } }) + bag(-33, -14, C.green, 0.9) + bag(-25, -10, '#ff7a2a', 0.8),
  ];
  const roll = list(6, (i) => [-13 + (i % 3) * 13 + (i > 2 ? 2 : 0), -106 - Math.floor(i / 3) * 11]);
  const rolls = dots(roll, 15.6, INK) + roll.map((q, i) => dots([q], 11.6, [C.blue, C.gold, C.pink, C.green, C.red, C.teal][i])).join('') + dots(roll, 6, '#fff3da') + dots(roll, 2.4, INK);
  const porter = small(a, { s: 0.3, line: 1, flip: 1, stache: 'handlebar', hat: 'pagri', hatColor: '#fff3da', cloth: '#ff9b3d', legs: '#fff3da', hem: -30, turn: 0.4, eyes: 'wide', mouth: 'grin', feet: [[-12, 0], [11, -2]], arms: { l: [-17, -98, 'open'], r: [17, -98, 'open'] } }).replace(/<\/g>$/, `${rolls}</g>`);
  const lost = small(a, { s: 0.3, line: 1, hat: 'cap', hatColor: C.green, glasses: 'clear', cloth: '#5b7fe0', legs: '#6b4a34', turn: -0.4, eyes: 'wide', mouth: 'ooh', look: [0, 1] }).replace(/<\/g>$/, `${egg ? '<g class="ggmap">' : ''}${p('M-22 -52L-8 -56L6 -52L22 -56V-30L6 -26L-8 -30L-22 -26Z', '#fff8dc', 2.6)}${dots([[-22, -40], [22, -42]], 9, INK)}${dots([[-22, -40], [22, -42]], 6, '#c98a5a')}${ln('M-8 -56V-30M6 -52V-26', 1.6)}${ln('M-16 -48L16 -34M-16 -34L16 -48M0 -52V-30M-18 -41H18', 1.8, C.red)}${egg ? '</g>' : ''}</g>`);
  const goat = p('M-9 -9C-6 -13 4 -12 7 -10L11 -16L14 -16L17 -12L15 -10L12 -10L9 -4L8 0H6L5 -4H-4L-5 0H-7L-8 -5Z', '#fff6e4', 1) + p('M11 -16q-2 -4 -5 -4M13 -16l-3 1.4l1 1.8Z', '#7a4a2a', 0.7) + c(13.8, -13.4, 0.6, INK) + p('M-4 -11q3 3 6 0q-3 -1.6 -6 0Z', '#a8643a') + ln('M-9 -9l-2 -2M15 -10l1 2', 0.9);

  const behind = city.filter((q) => q.mid[1] > -1), before = city.filter((q) => q.mid[1] <= -1);
  const spots = [];
  for (let i = 0; i < 13; i++) { const t = a.between(0, TAU), rad = a.between(4.6, 6.7); if (Math.sin(t) > -0.35) spots.push([Math.cos(t) * rad, Math.sin(t) * rad]); }
  for (const k of [0, 1, 3, 4, 5, 7]) for (let i = 0; i < 3; i++) { const rad = a.between(7.2, 11.5), w = a.between(-0.95, 0.95), t = (k * TAU) / 8; const q = [Math.cos(t) * rad - Math.sin(t) * w, Math.sin(t) * rad + Math.cos(t) * w]; if (q[1] > -7) spots.push(q); }
  spots.sort((q, t) => t[1] - q[1]);
  // the city is drawn in plum ink, so the black-inked tower and people stand out from it
  const calm = (inner) => g(inner, { stroke: '#8a3f5c' });
  const parts = {
    back: sky + ground + calm(behind.map(house).join('')),
    farCloth: calm([2, 1, 3].map(cloths).join('')) + crowd(spots.filter((q) => q[1] > 0)) + calm(things.cricket(24, 73, 1) + things.washing(213, 76, 1) + things.washing(27, 55.6, 0.7) + things.solar(203, 58, 1.2)),
    tower: base + shaft + top + crown,
    near: crowd(spots.filter((q) => q[1] <= 0)) + calm(before.map(house).join('')),
    nearCloth: calm([0, 4, 5, 7].map(cloths).join('')),
    others: at(150, 127, 1, 0, e(2, 0, 8, 1.6, '#a45a5c') + porter) + at(128, 128, 1, 0, e(2, 0, 8, 1.6, '#a45a5c') + lost) + at(56, 112, 0.7, 0, goat),
    kites: patang(178, 40, 0.6, 24, C.pink, C.gold) + patang(204, 33, 0.45, -18, C.green, '#fff') + ln('M178 46Q176 74 190 104M203 37Q196 62 176 84', 0.4, '#5b2a3a'),
  };
  return { a, see, polar, parts, family, dizzy, pg };
}
const HOME = [92, 128];
if ('faisalabad-ghanta-ghar'.includes(wanted)) {
  const { a, parts: q, family } = ghantaGhar();
  a.save(q.back + q.farCloth + q.tower + q.near + q.nearCloth + q.others + at(...HOME, 0.4, 0, e(0, 1, 40, 5, '#a45a5c') + family.join('')) + q.kites);
}
// The joke: whichever bazaar they take, they come out at Ghanta Ghar again. In the end the clock itself laughs.
if ('faisalabad-ghanta-ghar-egg'.includes(wanted)) {
  const { a, see, polar, parts: q, family, dizzy, pg } = ghantaGhar(true);
  const road = (k, rad) => see(polar(rad, (k * TAU) / 8));
  const grow = (k, rad) => see.size(polar(rad, (k * TAU) / 8)) / see.size([0, -5.2, 0]);
  /** Puts the family, drawn at HOME, at another spot, in another size, facing left or right. */
  const put = ([x, y], size, face = 1) => `transform:translate(${n(x - HOME[0] * size * face)}px,${n(y - HOME[1] * size)}px) scale(${n(size * face * 100) / 100},${n(size * 100) / 100})`;
  const on = 'opacity:1;', off = 'opacity:0;';
  const rider = a.def((id) => `<g id="${id}">${at(...HOME, 0.4, 0, family.join('')).replace(/ class="[^"]*"/g, '')}</g>`);
  const leg = (cls) => `<g class="${cls}"><use href="#${rider}"/></g>`;
  const track = (cls, d) => `<g class="${cls}">${ln(d, 4.4, INK, { 'stroke-dasharray': '.1 6' })}${ln(d, 2.6, '#fff', { 'stroke-dasharray': '.1 6' })}</g>`;
  const [g8, g15, v8, v15, t8, y8] = [road(3, 8), road(3, 17), road(1, 8), road(1, 17), road(0, 8), road(4, 8)];
  const css = motion(2600, {
    gga: { ease: 'linear', stops: [[0, on + put(HOME, 1)], [90, on + put([92, 127], 1)], [180, on + put(HOME, 1)], [260, on + put([88, 128], 1)], [440, on + put([68, 108], 0.8, -1)], [600, on + put(g8, grow(3, 8), 1)], [610, off + put(v8, grow(1, 8), -1)], [1090, off + put(v8, grow(1, 8), -1)], [1100, on + put(v8, grow(1, 8), -1)], [1220, on + put([166, 104], 0.75, 1)], [1330, on + put(t8, grow(0, 8), 1)], [1340, off + put(y8, grow(4, 8))], [1690, off + put(y8, grow(4, 8))], [1700, on + put(y8, grow(4, 8))], [1860, on + put([98, 129], 1.04)], [1950, on + put([90, 128], 1)], [2020, on + put(HOME, 1)], [2600, on + put(HOME, 1)]] },
    ggb: { ease: 'linear', stops: [[0, off + put(g8, grow(3, 8))], [600, off + put(g8, grow(3, 8))], [610, on + put(g8, grow(3, 8))], [800, on + put(g15, grow(3, 17))], [810, off + put(v15, grow(1, 17), -1)], [900, off + put(v15, grow(1, 17), -1)], [910, on + put(v15, grow(1, 17), -1)], [1090, on + put(v8, grow(1, 8), -1)], [1100, off + put(v8, grow(1, 8), -1)], [2600, off + put(v8, grow(1, 8), -1)]] },
    ggc: { ease: 'linear', stops: [[0, off + put(t8, grow(0, 8))], [1330, off + put(t8, grow(0, 8))], [1340, on + put(t8, grow(0, 8))], [1500, on + put([262, t8[1]], grow(0, 8))], [1510, off + put([-22, y8[1]], grow(4, 8))], [1540, off + put([-22, y8[1]], grow(4, 8))], [1550, on + put([-22, y8[1]], grow(4, 8))], [1690, on + put(y8, grow(4, 8))], [1700, off + put(y8, grow(4, 8))], [2600, off + put(y8, grow(4, 8))]] },
    ggt1: { stops: [[0, off], [560, off], [700, on], [2600, on]] },
    ggt2: { stops: [[0, off], [1040, off], [1160, on], [2600, on]] },
    ggt3: { stops: [[0, off], [1640, off], [1760, on], [2600, on]] },
    ggkh: { ease: 'linear', stops: [[0, 'transform:rotate(152deg)'], [260, 'transform:rotate(152deg)'], [1900, 'transform:rotate(620deg)'], [2060, 'transform:rotate(626deg)'], [2200, 'transform:rotate(600deg)'], [2330, 'transform:rotate(622deg)'], [2460, 'transform:rotate(606deg)'], [2600, 'transform:rotate(616deg)']] },
    ggkm: { ease: 'linear', stops: [[0, 'transform:rotate(18deg)'], [260, 'transform:rotate(18deg)'], [1900, 'transform:rotate(1920deg)'], [2060, 'transform:rotate(1894deg)'], [2200, 'transform:rotate(1920deg)'], [2330, 'transform:rotate(1898deg)'], [2460, 'transform:rotate(1914deg)'], [2600, 'transform:rotate(1904deg)']] },
    ggf: { stops: [[0, off + 'transform:scaleY(.1)'], [1900, off + 'transform:scaleY(.1)'], [1920, on + 'transform:scaleY(.1)'], [2040, on + 'transform:scaleY(1.1)'], [2120, on + 'transform:scaleY(1)'], [2600, on + 'transform:scaleY(1)']] },
    ggtower: { origin: [120, 118], stops: [[0, 'transform:none'], [1900, 'transform:none'], [2000, 'transform:scale(1.06,.93)'], [2100, 'transform:scale(.97,1.06) rotate(-2deg)'], [2220, 'transform:scale(1.04,.95) rotate(2deg)'], [2340, 'transform:scale(.98,1.04) rotate(-2deg)'], [2460, 'transform:scale(1.02,.98) rotate(-1deg)'], [2600, 'transform:rotate(-3deg)']] },
    ggp: { stops: [[0, 'transform:none'], [1950, 'transform:none'], [2150, 'transform:translate(-3px,-14px)'], [2600, 'transform:translate(-6px,-9px)']] },
    ggbird: { ease: 'linear', stops: [[0, 'transform:none'], [1950, 'transform:none'], [2100, 'transform:translate(-12px,-6px)'], [2380, 'transform:translate(-10.4px,42px)'], [2600, 'transform:translate(-10.4px,42px)']] },
    ggz: { stops: [[0, off], [2010, off], [2020, on], [2600, on]] },
    ggwl: { origin: [-12.5, -57], stops: [[0, 'transform:none'], [2050, 'transform:none'], [2180, 'transform:rotate(34deg)'], [2300, 'transform:rotate(-10deg)'], [2430, 'transform:rotate(34deg)'], [2600, 'transform:rotate(22deg)']] },
    ggdial: { stops: [[0, 'transform:none'], [1880, 'transform:none'], [2020, 'transform:scale(1.42)'], [2140, 'transform:scale(1.18)'], [2260, 'transform:scale(1.36)'], [2380, 'transform:scale(1.22)'], [2500, 'transform:scale(1.33)'], [2600, 'transform:scale(1.3)']] },
    ggmap: { origin: [0, -41], stops: [[0, 'transform:none'], [900, 'transform:none'], [1100, 'transform:rotate(180deg)'], [1900, 'transform:rotate(180deg)'], [2100, 'transform:rotate(385deg)'], [2600, 'transform:rotate(375deg)']] },
    ggq: { origin: [84, 100], stops: [[0, off + 'transform:scale(.2)'], [2080, off + 'transform:scale(.2)'], [2220, on + 'transform:scale(1.25)'], [2320, on + 'transform:scale(1)'], [2600, on + 'transform:scale(1)']] },
  });
  const arrow = (x, y, rot) => at(x, y, 1, rot, p('M-5 -4.6L5 0L-5 4.6L-2.6 0Z', '#fff', 1.4));
  const xyOf = (v) => v.map(n).join(' ');
  const t1 = track('ggt1', `M88 126C62 122 62 100 ${xyOf(g8)}L${xyOf(g15)}C70 34 170 34 ${xyOf(v15)}`);
  const t2 = track('ggt2', `M${xyOf(v15)}L${xyOf(v8)}C158 92 166 100 ${xyOf(t8)}H236`);
  const t3 = `<g class="ggt3">${track('', `M6 ${n(y8[1])}H${n(y8[0])}C78 104 76 116 84 126`).replace(' class=""', '')}${arrow(38, y8[1], 0)}${arrow(196, t8[1], 0)}</g>`;
  a.joke(
    q.back + leg('ggb') + q.farCloth + `<g>${t1}</g><g class="ggtower">${q.tower}</g>` + q.near + leg('ggc') + q.nearCloth + t2 + t3 + q.others +
      `<g class="gga">${at(...HOME, 0.4, 0, `${e(0, 1, 40, 5, '#a45a5c')}${family[0]}<g class="ggz">${dizzy}</g>${family[1]}`)}</g>` +
      `<g class="ggbird">${pg(102.4, 47.4, 0.5)}</g><g class="ggq">${ask(70, 74, 0.95, C.gold)}${ask(58, 90, 0.7, '#fff')}</g>` + q.kites,
    css,
  );
}
