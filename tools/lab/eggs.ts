// ?egg=<id> &at=<ms to hold still> &who=<p1..p8, or none> &players=2..8 &hud=0 &again=1 (repeats)
// In the console: go('nihari'), seek(1500), quit(), ids
import '@fontsource/bowlby-one';
import '@fontsource/baloo-2/500.css';
import '@fontsource/baloo-2/800.css';
import '../../src/ui/theme.css';
import { flushSync, mount, unmount } from 'svelte';
import { unlock } from '../../src/audio/engine';
import { CITY_IDS } from '../../src/content/cities';
import { DICE } from '../../src/content/dice';
import { EGGS } from '../../src/content/eggs';
import { PLACES } from '../../src/content/places';
import type { Tile } from '../../src/content/types';
import { FUNNY_NAMES } from '../../src/content/vehicles';
import type { Deed, GameView } from '../../src/engine/types';
import EggShow from '../../src/screen/eggs/EggShow.svelte';
import { hold } from '../../src/screen/eggs/kit';
import Hud from '../../src/screen/game/Hud.svelte';

const ask = new URLSearchParams(location.search);
const count = Number(ask.get('players') ?? 4);
const app = document.getElementById('app')!;
app.style.setProperty('--scale', ask.get('scale') ?? '1');

const places = CITY_IDS.flatMap((city) => PLACES.filter((place) => place.city === city).slice(0, 4).map(({ id }) => id));
const tiles: Tile[] = CITY_IDS.flatMap((city, i): Tile[] => [{ kind: 'gate', city }, ...places.slice(i * 4, i * 4 + 4).map((place): Tile => ({ kind: 'place', city, place })), { kind: 'special', city, special: 'chai' }]);
const rides = ['rickshaw', 'truck', 'gadha', 'lota', 'markhor', 'cooker', 'tonga', 'chappal'] as const;
const players = Array.from({ length: count }, (_, i) => ({
  id: `p${i + 1}`, name: FUNNY_NAMES[i], vehicle: rides[i], color: i, money: [25_400, 8_150, 112_300, 640, 18_000, 9_900, 31_250, 4_400][i], tile: i < 2 ? 3 : i * 3,
  out: false, wait: 0, qabzaUsed: false, trades: 0, streak: 0, oneDie: false, halfRoll: false, chooseDie: false, freeRent: false, hostVisitor: false, noRent: null,
}));
const deeds: Record<string, Deed> = Object.fromEntries(places.slice(0, 9).map((place, i) => [place, { owner: players[i % count].id, level: ([2, 1, 0] as const)[i % 3] }]));
const game: GameView = {
  board: 'lahore-gali', shape: 'winding', tiles, dice: Object.fromEntries(CITY_IDS.map((city) => [city, DICE.find((skin) => skin.city === city)!.id])) as GameView['dice'],
  rules: { minutes: 40, trades: true, tradeLimit: null, startMoney: 25_000 }, players, deeds, turn: 1, round: 7, upgraded: false,
  ask: { ask: 'roll', who: 'p2', choose: false }, trade: null, darkUntil: null, left: 14 * 60_000, paused: false, ranking: null,
};

/** Something as busy and bright as a real board. */
const back = document.createElement('div');
back.id = 'back';
app.append(back);
const loopTiles = Array.from({ length: 30 }, (_, i) => {
  const a = (i / 30) * Math.PI * 2;
  const color = ['#e4382b', '#2a5bd7', '#f7a81b', '#17a3b8', '#1fa35a'][Math.floor(i / 6)];
  return `<g transform="translate(${640 + 470 * Math.cos(a)} ${340 + 190 * Math.sin(a)}) rotate(${(a * 180) / Math.PI + 90})"><rect x="-38" y="-30" width="76" height="60" rx="8" fill="#14110f"/><rect x="-34" y="-26" width="68" height="52" rx="6" fill="${color}"/><rect x="-22" y="-6" width="44" height="8" rx="3" fill="#fff3da"/></g>`;
}).join('');
const discs = Array.from({ length: 18 }, (_, i) => `<g transform="translate(${((i * 197) % 1220) + 30} ${(i * 131) % 700})"><circle r="42" fill="#fff3da"/><circle r="34" fill="${['#17a3b8', '#e4382b', '#f7a81b', '#5b3fa0'][i % 4]}"/><circle r="17" fill="#fff3da"/><circle r="10" fill="#e5408b"/></g>`).join('');
if (ask.get('back') !== 'none') back.innerHTML = `<svg width="100%" height="100%" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="720" fill="#ff8a5c"/><path d="M0 80h1280M0 160h1280M0 240h1280M0 320h1280M0 400h1280M0 480h1280M0 560h1280M0 640h1280" stroke="#f0744a" stroke-width="3"/>${discs}<ellipse cx="640" cy="340" rx="470" ry="190" fill="none" stroke="#4b3f8f" stroke-width="84"/>${loopTiles}</svg>`;

if (ask.get('hud') !== '0')
  mount(Hud, {
    target: app,
    props: {
      game, seats: players.map(({ id }, i) => ({ id, online: true, admin: i === 0 })), nets: Object.fromEntries(players.map(({ id }, i) => [id, { rtt: 20 + i * 30, route: 'lan' as const }])),
      live: true, code: 'RKSH', again: () => {}, lobby: () => {},
    },
  });

let show: Record<string, unknown> | null = null;
let ends = 0;
function go(id: string, at: number | null = null): void {
  if (show) void unmount(show);
  show = null;
  const egg = EGGS.find((item) => item.id === id);
  if (!egg) return console.error(`No egg ${id}. There are: ${EGGS.map((item) => item.id).join(', ')}`);
  const from = performance.now();
  show = mount(EggShow, {
    target: app,
    props: {
      egg, game, who: ask.get('who') === 'none' ? null : (ask.get('who') ?? 'p2'),
      done: () => {
        if (at !== null || held) return;
        ends += 1;
        console.log(`${id} was done after ${Math.round(performance.now() - from)} ms`);
        if (show) void unmount(show);
        show = null;
        if (ask.has('again')) setTimeout(() => go(id), 900);
      },
    },
  });
  flushSync();
  if (at !== null) hold(at);
}
let held = false;
const seek = (at: number) => {
  held = true;
  hold(at);
};
/** Takes the show away before its end, as a finished game would. */
const quit = () => {
  if (show) void unmount(show);
  show = null;
};
Object.assign(window, { go, seek, quit, ids: EGGS.map(({ id }) => id), ended: () => ends, open: () => show !== null });
addEventListener('pointerdown', () => unlock());

const at = ask.get('at');
go(ask.get('egg') ?? 'nihari', at === null ? null : Number(at));
