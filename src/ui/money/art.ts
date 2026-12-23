import type { NoteValue } from '../../content/money';
import { HEROES, INK, flower } from './heroes';
import { word, wordWidth } from './glyphs';

/** Every painted picture of the money. Each is one SVG used as an <img>, so thirty notes cost thirty elements and not thousands. */

const picture = (width: number, height: number, inside: string): string =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${inside}</svg>`).replace(/[()']/g, (c) => `%${c.charCodeAt(0).toString(16)}`)}`;
const once = <K, V>(make: (key: K) => V): ((key: K) => V) => {
  const made = new Map<K, V>();
  return (key) => {
    if (!made.has(key)) made.set(key, make(key));
    return made.get(key)!;
  };
};
const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i);
const at = (x: number, y: number, r: number, angle: number): string => `${(x + Math.cos(angle) * r).toFixed(1)} ${(y + Math.sin(angle) * r).toFixed(1)}`;
/** Same picture every time, so nothing jumps between two notes of one kind. */
export function seeded(seed: number): () => number {
  let n = seed;
  return () => {
    n = (n * 16807) % 2147483647;
    return n / 2147483647;
  };
}

const CREAM = '#fff3da';
interface Paint { base: string; dark: string; light: string; pop: string }
export const PAINT: Record<NoteValue, Paint> = {
  5000: { base: '#f0ae22', dark: '#7a3d06', light: '#ffe6a0', pop: '#e4382b' },
  1000: { base: '#3b78e0', dark: '#14296b', light: '#cfe2ff', pop: '#f7a81b' },
  500: { base: '#1f9a56', dark: '#07452a', light: '#c9f2cf', pop: '#e5408b' },
  100: { base: '#e2402f', dark: '#701020', light: '#ffd7c9', pop: '#f7a81b' },
  50: { base: '#8a50c8', dark: '#371a66', light: '#e9d6ff', pop: '#f7a81b' },
  20: { base: '#f2832a', dark: '#1b5c38', light: '#ffe0b8', pop: '#1fa35a' },
  10: { base: '#8fbf3a', dark: '#2f5410', light: '#eefac4', pop: '#e4382b' },
};

export const NOTE_WIDTH = 240;
export const NOTE_HEIGHT = 104;

function drawNote(value: NoteValue): string {
  const { base, dark, light, pop } = PAINT[value];
  const text = String(value);
  const big = Math.min(54, (100 / wordWidth(text, 100)) * 100);
  const [hx, hy] = [174, 52];
  const teeth = (y: number, dir: number, fill: string, shift: number) =>
    `<path d="${range(24).map((i) => `M${shift + i * 10} ${y}l5 ${dir * 6.5} 5 ${-dir * 6.5}z`).join('')}" fill="${fill}"/>`;
  const petals = range(16).map((i) => {
    const a = (i / 16) * Math.PI * 2;
    return `<circle cx="${(hx + Math.cos(a) * 36).toFixed(1)}" cy="${(hy + Math.sin(a) * 36).toFixed(1)}" r="8" fill="${i % 2 ? pop : light}" stroke="${dark}" stroke-width="1.5"/>`;
  });
  const rays = range(18).map((i) => `M${hx} ${hy}L${at(hx, hy, 210, (i / 18) * Math.PI * 2)}L${at(hx, hy, 210, ((i + 0.5) / 18) * Math.PI * 2)}z`).join('');
  const corner = wordWidth(text, 13) + 9;
  return picture(
    NOTE_WIDTH,
    NOTE_HEIGHT,
    `<defs><clipPath id="a"><rect width="240" height="104" rx="7"/></clipPath><clipPath id="b"><rect x="8" y="12" width="224" height="80" rx="4"/></clipPath></defs>
    <g clip-path="url(#a)"><rect width="240" height="104" fill="${dark}"/>
    ${teeth(10.5, -1, light, 0)}${teeth(93.5, 1, light, 0)}${teeth(3, 1, pop, -5)}${teeth(101, -1, pop, -5)}
    <g clip-path="url(#b)"><rect width="240" height="104" fill="${base}"/><path d="${rays}" fill="${light}" opacity=".28"/></g>
    <rect x="8" y="12" width="224" height="80" rx="4" fill="none" stroke="${CREAM}" stroke-width="2"/>
    ${flower(121, 24, 7, pop, CREAM)}${flower(121, 80, 7, pop, CREAM)}${flower(222, 24, 7, pop, CREAM)}
    ${petals.join('')}<circle cx="${hx}" cy="${hy}" r="34" fill="${CREAM}" stroke="${dark}" stroke-width="2.4"/><circle cx="${hx}" cy="${hy}" r="30" fill="${light}"/>
    <g transform="translate(${hx} ${hy}) scale(.9)" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${HEROES[value]}</g>
    ${word(text, 62, 53 + big * 0.37, big, `fill="${dark}" stroke="${dark}" stroke-width="${1000 / big}" stroke-linejoin="round"`)}
    ${word(text, 62, 51 + big * 0.37, big, `fill="${CREAM}"`)}
    <rect x="8" y="12" width="${corner}" height="15" rx="4" fill="${dark}"/>${word(text, 8 + corner / 2, 24, 13, `fill="${CREAM}"`)}
    <rect x="${232 - corner}" y="77" width="${corner}" height="15" rx="4" fill="${dark}"/>${word(text, 232 - corner / 2, 89, 13, `fill="${CREAM}"`)}
    ${word('PAKOPLY', (8 + corner + 114) / 2, 24, 11, `fill="${dark}"`)}
    <path d="M12 74H114l-5 7 5 7H12l5-7z" fill="${dark}"/>${word('GAME', 43, 85, 11.5, `fill="${CREAM}"`)}${word('NOTE', 84, 85, 11.5, `fill="${CREAM}"`)}</g>`,
  );
}
export const noteArt = once(drawNote);

/** The wallet comes in two halves with notes between them, in colour or drained of it. */
export const walletArt = once((which: 'back' | 'front' | 'grayBack' | 'grayFront') => {
  const gray = which.startsWith('gray');
  const [face, dark, trim, pop, petal, green] = gray
    ? ['#7d888b', '#3f484b', '#c3cacb', '#6a7477', '#aeb6b8', '#586265']
    : ['#2a5bd7', '#15307c', '#f7a81b', '#e4382b', '#e5408b', '#1fa35a'];
  const pale = gray ? '#e4e8e8' : CREAM;
  if (which.endsWith('ack'))
    return picture(300, 210, `<path d="M20 52Q20 34 38 34H262Q280 34 280 52V190H20z" fill="${dark}" stroke="${INK}" stroke-width="5"/><path d="M31 190V54Q31 45 40 45H260Q269 45 269 54V190" fill="none" stroke="${trim}" stroke-width="3" stroke-dasharray="8 6"/>`);
  const edge = 'M8 84Q8 66 26 66H104Q114 66 122 74Q150 98 178 74Q186 66 196 66H274Q292 66 292 84V182Q292 204 270 204H30Q8 204 8 182z';
  const seam = 'M19 170V86Q19 77 28 77H102Q109 77 115 83Q150 111 185 83Q191 77 198 77H272Q281 77 281 86V170';
  return picture(
    300,
    210,
    `<defs><clipPath id="a"><path d="${edge}"/></clipPath></defs><path d="${edge}" fill="${face}"/>
    <g clip-path="url(#a)"><path d="M8 66H70Q40 120 60 204H8z" fill="#fff" opacity=".13"/>
    <rect y="176" width="300" height="34" fill="${pop}"/><path d="${range(16).map((i) => `M${i * 20 - 10} 206l10-24 10 24z`).join('')}" fill="${trim}"/><path d="${range(16).map((i) => `M${i * 20 - 5} 206l5-12 5 12z`).join('')}" fill="${green}"/>
    <rect y="172" width="300" height="6" fill="${pale}"/></g>
    <path d="${seam}" fill="none" stroke="${trim}" stroke-width="3" stroke-dasharray="8 6" stroke-linecap="round"/>
    ${flower(42, 100, 14, petal, trim, 7)}${flower(258, 100, 14, petal, trim, 7)}${flower(38, 152, 9, pale, pop, 6)}${flower(262, 152, 9, pale, pop, 6)}
    <path d="${edge}" fill="none" stroke="${INK}" stroke-width="6"/>`,
  );
});

export const coinArt = picture(
  64,
  64,
  `<circle cx="32" cy="35" r="28" fill="#8a4a06"/><circle cx="32" cy="31" r="28" fill="#f7a81b" stroke="${INK}" stroke-width="3"/><circle cx="32" cy="31" r="21" fill="#ffd05a" stroke="#c97a0a" stroke-width="2.5" stroke-dasharray="4 3"/>${word('P', 32, 43, 34, 'fill="#a85c06"')}<path d="M13 22Q18 11 29 9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
);

/** Truck-art sun. Bigger money gets more colours, and level 3 is the same sun with the joy gone. */
export const sunArt = once((level: 0 | 1 | 2 | 3) => {
  if (level === 3) return drawSun(['#262f31', '#30393b'], ['#3b4648', '#262f31'], '#465254', '#30393b');
  const paints = [['#f7a81b', '#ffc95c'], ['#f7a81b', '#e4382b', '#ffc95c', '#e5408b'], ['#e4382b', '#f7a81b', '#e5408b', '#ffd05a', '#1fa35a', '#fff3da', '#2a5bd7', '#ffd05a']][level]!;
  return drawSun(paints, level ? ['#e5408b', '#1fa35a', '#2a5bd7'] : ['#e4382b', '#fff3da'], '#ffd05a', level === 2 ? '#e5408b' : '#f7a81b');
});
function drawSun(paints: string[], petals: string[], disc: string, heart: string): string {
  const n = 24;
  const step = (Math.PI * 2) / n;
  const rays = range(n).map((i) => `<path d="M500 500L${at(500, 500, 720, i * step)}L${at(500, 500, 720, (i + 1) * step)}z" fill="${paints[i % paints.length]}"/>`);
  const edges = range(n).map((i) => `M500 500L${at(500, 500, 720, i * step)}`).join('');
  const ring = (count: number, r: number, size: number, fills: string[]) =>
    range(count).map((i) => `<circle cx="${at(500, 500, r, (i / count) * Math.PI * 2).replace(' ', '" cy="')}" r="${size}" fill="${fills[i % fills.length]}" stroke="${INK}" stroke-width="3"/>`).join('');
  return picture(
    1000,
    1000,
    `${rays.join('')}<path d="${edges}" stroke="#fff3da" stroke-width="5" opacity="${paints.length === 2 && paints[0] === '#262f31' ? 0.06 : 0.75}"/>${ring(24, 236, 9, petals)}${ring(18, 132, 21, petals)}<circle cx="500" cy="500" r="128" fill="${disc}" stroke="${INK}" stroke-width="4"/>${ring(14, 104, 13, [petals[0]!, disc])}<circle cx="500" cy="500" r="92" fill="${heart}"/>`,
  );
}

/** Outline of a box whose top edge is liquid. `deep` is how much of its height the waves take, in percent. */
export function wavy(deep: number): string {
  const top = range(61).map((i) => {
    const x = (i / 60) * Math.PI * 2;
    return `${((i / 60) * 100).toFixed(1)}% ${(deep * (0.5 + 0.32 * Math.sin(x * 3 + 0.6) + 0.18 * Math.sin(x * 5 + 2))).toFixed(2)}%`;
  });
  return `polygon(${top.join(',')},100% 100%,0 100%)`;
}

/** One stretch of the hanging fringe seen along the top of every truck. */
export const fringeArt = once((gray: boolean) => {
  const [a, b, c, d] = gray ? ['#59666a', '#7b878a', '#3e494c', '#a0a9ab'] : ['#e4382b', '#1fa35a', '#e5408b', '#f7a81b'];
  const flap = (x: number, fill: string) => `<path d="M${x} 10h30v12Q${x + 30} 38 ${x + 15} 42Q${x} 38 ${x} 22z" fill="${fill}" stroke="${INK}" stroke-width="2.5"/><circle cx="${x + 15}" cy="24" r="6" fill="${gray ? '#c9cfd0' : CREAM}"/><circle cx="${x + 15}" cy="48" r="4.5" fill="${d}" stroke="${INK}" stroke-width="2"/>`;
  return picture(90, 54, `${flap(0, a!)}${flap(30, b!)}${flap(60, c!)}<rect width="90" height="12" fill="${d}"/><path d="${range(9).map((i) => `M${i * 10} 12l5-9 5 9z`).join('')}" fill="${a}"/><path d="M0 12h90" stroke="${INK}" stroke-width="2.5"/>`);
});

const spiky = (x: number, y: number, points: number, far: number, near: number): string =>
  `M${range(points * 2).map((i) => at(x, y, i % 2 ? near : far * (i % 4 ? 0.82 : 1), (i / points) * Math.PI - Math.PI / 2)).join('L')}z`;
export const starArt = once((kind: 'hit' | 'slam') => {
  const [a, b] = kind === 'hit' ? ['#e4382b', '#fff3da'] : ['#e5408b', '#fff3da'];
  return picture(300, 300, `<path d="${spiky(150, 150, 16, 146, 84)}" fill="${a}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="${spiky(150, 150, 16, 112, 66)}" fill="${b}"/>`);
});

/** A marigold head, thrown by the handful when the money is really big. */
export const phoolArt = once((color: 'gold' | 'pink') => {
  const [a, b] = color === 'gold' ? ['#f7a81b', '#e4382b'] : ['#e5408b', '#ffd05a'];
  return picture(60, 60, `<circle cx="30" cy="30" r="28" fill="${INK}"/>${flower(30, 30, 26, a, a, 10)}${flower(30, 30, 16, b, a, 8)}`);
});

/** The KAMAI badge, without its words. Each level keeps the last one and adds to it. `spin` is the part that turns. */
export const kamaiArt = once((which: '1' | '2' | '3' | 'spin1' | 'spin2' | 'spin3') => {
  const level = Number(which.at(-1)) as 1 | 2 | 3;
  const petals = (count: number, r: number, size: number, fills: string[]) =>
    range(count).map((i) => {
      const [x, y] = at(200, 200, r, (i / count) * Math.PI * 2).split(' ');
      return `<circle cx="${x}" cy="${y}" r="${size}" fill="${fills[i % fills.length]}" stroke="${INK}" stroke-width="4"/>`;
    }).join('');
  if (which.startsWith('spin')) {
    const outer = [['#f7a81b', '#e4382b'], ['#e5408b', '#f7a81b', '#2a5bd7', '#f7a81b'], ['#e4382b', '#f7a81b', '#1fa35a', '#ffd05a', '#2a5bd7', '#e5408b']][level - 1]!;
    return picture(400, 400, `${level === 3 ? `<path d="${spiky(200, 200, 24, 198, 150)}" fill="#ffd05a" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` : ''}${petals(level === 1 ? 14 : 18, level === 3 ? 134 : 142, level === 1 ? 34 : 27, outer)}<circle cx="200" cy="200" r="140" fill="${outer[0]}"/>${level > 1 ? petals(28, 128, 7, ['#fff3da', '#ffd05a']) : ''}`);
  }
  const feather = (side: number, turn: number, fill: string) =>
    `<g transform="translate(200 210) scale(${side} 1) rotate(${turn})"><path d="M0 0Q120 -34 188 -8Q200 0 188 8Q120 34 0 0z" fill="${fill}" stroke="${INK}" stroke-width="4"/><circle cx="160" r="15" fill="#f7a81b" stroke="${INK}" stroke-width="3"/><circle cx="162" r="7" fill="#2a5bd7"/></g>`;
  const tails = level > 1 ? `<path d="M130 290L96 392L134 372L158 396L182 310zM270 290L304 392L266 372L242 396L218 310z" fill="${level === 3 ? '#1fa35a' : '#e4382b'}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` : '';
  const crown = level === 3 ? `<path d="M138 96L122 20L166 54L200 4L234 54L278 20L262 96Q200 78 138 96z" fill="#ffd05a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="200" cy="62" r="11" fill="#e4382b"/><circle cx="160" cy="72" r="7" fill="#1fa35a"/><circle cx="240" cy="72" r="7" fill="#1fa35a"/>` : '';
  if (level === 3 && which === '3')
    return picture(400, 400, `${[-52, -28, -4].map((turn, i) => feather(1, turn, ['#1fa35a', '#e5408b', '#2a5bd7'][i]!) + feather(-1, turn, ['#1fa35a', '#e5408b', '#2a5bd7'][i]!)).join('')}${tails}${crown}`);
  return picture(400, 400, tails);
});

/** A thumb-sized hole in the glass and everything that runs from it. */
export const crackArt = once((_: 'glass') => {
  const random = seeded(77);
  const arms = range(15).map((i) => {
    const angle = ((i + random() * 0.7) / 15) * Math.PI * 2;
    let bend = angle;
    return [0, 26, 60, 110, 175, 260, 370, 520, 720].map((r) => {
      bend += (random() - 0.5) * 0.13;
      return [500 + Math.cos(bend) * r, 500 + Math.sin(bend) * r] as const;
    });
  });
  const xy = (p: readonly [number, number]) => `${p[0].toFixed(0)} ${p[1].toFixed(0)}`;
  const lines = arms.map((arm) => `M${arm.map(xy).join('L')}`).join('');
  let webs = '';
  let panes = '';
  arms.forEach((arm, i) => {
    const next = arms[(i + 1) % arms.length]!;
    for (let k = 1; k < 8; k++) {
      if (random() < 0.62 - k * 0.04) webs += `M${xy(arm[k]!)}L${xy(next[k + (random() < 0.3 ? 1 : 0)]!)}`;
      if (random() < 0.34) panes += `<path d="M${xy(arm[k]!)}L${xy(arm[k + 1]!)}L${xy(next[k + 1]!)}L${xy(next[k]!)}z" fill="#fff" opacity="${(0.06 + random() * 0.2).toFixed(2)}"/>`;
    }
  });
  return picture(1000, 1000, `${panes}<path d="${lines}${webs}" fill="none" stroke="#04100f" stroke-width="3.2" opacity=".55" transform="translate(1.5 2)"/><path d="${lines}" fill="none" stroke="#fff" stroke-width="1.9"/><path d="${webs}" fill="none" stroke="#e2f4ff" stroke-width="1.2"/><circle cx="500" cy="500" r="9" fill="#04100f" stroke="#fff" stroke-width="4"/>`);
});
