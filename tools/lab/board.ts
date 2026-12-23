// ?board=karachi-sahil &shape=rectangle &low=1 &players=8 &mini=1 &keys=1 &auto=1 (drops quality by itself)
// In the console: fire('move', {...}), script('drive'), look()
import '@fontsource/baloo-2/500.css';
import '@fontsource/baloo-2/800.css';
import '@fontsource/bowlby-one/400.css';
import { mount } from 'svelte';
import { unlock } from '../../src/audio/engine';
import type { BoardShape } from '../../src/content/boards';
import { VEHICLES } from '../../src/content/vehicles';
import { newGame, rentFor, viewOf } from '../../src/engine/game';
import { project } from '../../src/engine/project';
import type { GameEvent, GameView } from '../../src/engine/types';
import { BoardView } from '../../src/three/board/BoardView';
import MiniBoard from '../../src/ui/MiniBoard.svelte';
import { Live } from './board-live.svelte';
import '../../src/ui/theme.css';

const ask = new URLSearchParams(location.search);
const count = Number(ask.get('players') ?? 4);
const ids = Array.from({ length: count }, (_, i) => `p${i}`);
const picks = ['rickshaw', 'truck', 'cooker', 'markhor', 'tonga', 'lota', 'chappal', 'gaari'] as const;
const rules = { minutes: 40, trades: true, tradeLimit: null, startMoney: 25_000 };
const { state } = newGame({
  players: ids.map((id, i) => ({ id, name: ['Chai Commander', 'Plot Wala', 'Biryani Boss', 'Samosa Queen'][i % 4], vehicle: picks[i] ?? VEHICLES[i].id })),
  rules, board: ask.get('board') ?? 'lahore-gali', shape: (ask.get('shape') ?? 'winding') as BoardShape, seed: Number(ask.get('seed') ?? 7),
});
const view: GameView = viewOf(state);
// The longest names must fit too.
const longest: Record<string, string[]> = { multan: ['multan-multan-cricket-stadium', 'multan-ghanta-ghar-chowk'], karachi: ['karachi-i-i-chundrigar-road'], lahore: ['lahore-lahore-chidiya-ghar', 'lahore-nawaz-sharif-park'] };
// &places=lahore-anarkali-bazaar,... puts exactly these on the board, to look at new paintings. &look=names shows no paintings.
for (const id of ask.get('places')?.split(',') ?? []) (longest[id.split('-')[0]] ??= []).unshift(id);
for (const [city, names] of Object.entries(longest)) {
  const mine = view.tiles.filter((tile) => tile.kind === 'place' && tile.city === city) as { place: string }[];
  names.filter((name) => !mine.some((tile) => tile.place === name)).slice(0, mine.length).forEach((name, i) => (mine[mine.length - 1 - i].place = name));
}
const places = view.tiles.flatMap((tile, index) => (tile.kind === 'place' ? [{ place: tile.place, index }] : []));
if (!ask.has('bare')) {
  places.forEach(({ place }, i) => {
    if (i % 3 !== 2) view.deeds[place] = { owner: ids[(i * 5 + Math.floor(i / 4)) % count], level: ([0, 1, 0, 3, 2, 0, 0, 1, 2, 3][i % 10]) as 0 | 1 | 2 | 3 };
  });
}
view.players.forEach((player, i) => (player.tile = ask.has('together') ? 7 : [2, 8, 8, 21, 26, 13, 17, 5][i]));

let now = view;
const live = new Live(view);
let board: BoardView | null = null;
if (ask.has('mini')) {
  const target = document.createElement('div');
  target.id = 'mini';
  document.body.append(target);
  mount(MiniBoard, { target, props: { get game() { return live.game; }, get event() { return live.event; }, you: 'p1', touch: (name: string) => console.log('touch', name), rentOf: (place: string) => rentFor(now, place) } });
} else {
  const canvas = document.createElement('canvas');
  canvas.id = 'board';
  document.body.append(canvas);
  board = new BoardView(canvas, { low: ask.has('low'), steady: !ask.has('auto'), touch: (name) => console.log('touch', name), tile: (index) => console.log('tile', index) });
  if (ask.get('look') === 'names') board.setLook('names');
  board.setClarity((ask.get('clarity') ?? 'calm') as 'calm');
  board.setRoad(Number(ask.get('road') ?? 100));
  const inset = ask.get('insets')?.split(',').map(Number);
  if (inset) board.setInsets({ top: inset[0], right: inset[1], bottom: inset[2], left: inset[3] });
  board.load(view);
}
window.addEventListener('pointerup', unlock, true);

async function fire(event: GameEvent): Promise<void> {
  live.event = event;
  await board?.play(event);
  now = project(now, event);
  if (event.e === 'dark') now = { ...now, darkUntil: event.on ? 5 : null };
  live.game = now;
}
const free = () => places.find(({ place }) => !now.deeds[place])!.place;
const owned = (level: number) => places.find(({ place }) => now.deeds[place]?.level === level)!.place;
const drive = (who: string, steps: number): GameEvent => {
  const from = now.players.find((player) => player.id === who)!.tile;
  return { e: 'move', who, from, to: (from + steps + 30) % 30, steps };
};
const scripts: Record<string, () => GameEvent[]> = {
  turn: () => [{ e: 'turn', who: 'p1' }],
  dice: () => [{ e: 'dice', who: 'p0', dice: [5, 6], total: 11, skin: now.dice.lahore, note: null }],
  drive: () => [drive('p0', 9)],
  back: () => [drive('p0', -3)],
  fly: () => [{ e: 'fly', who: 'p1', to: 16 }],
  gate: () => [{ e: 'gate', who: 'p0', city: 'karachi', amount: 500 }],
  bought: () => [{ e: 'bought', who: 'p0', place: free(), price: 1200 }],
  upgrade: () => { const place = owned(1); return [{ e: 'upgrade', who: now.deeds[place].owner, place, level: 2, price: 1000 }]; },
  sold: () => { const place = owned(3); return [{ e: 'sold', who: now.deeds[place].owner, place, level: 3, amount: 900 }]; },
  rent: () => { const place = owned(3); return [{ e: 'fly', who: 'p0', to: places.find((item) => item.place === place)!.index }, { e: 'rent', from: 'p0', to: now.deeds[place].owner, place, amount: 5000, size: 'tabahi', streak: 1 }]; },
  qabza: () => { const place = owned(0); const owner = now.deeds[place].owner; const who = ids.find((id) => id !== owner)!; return [{ e: 'qabza', who, owner, place }, { e: 'qabzaEnd', who, owner, place, won: true, rolls: { [who]: 6, [owner]: 2 } }]; },
  dark: () => [{ e: 'dark', on: now.darkUntil === null }],
  bankrupt: () => [{ e: 'bankrupt', who: 'p2' }],
};
async function script(name: string): Promise<void> {
  for (const event of scripts[name]()) await fire(event);
}
Object.assign(window, { board, fire, script, sync: () => board?.sync(now), look: () => now });

if (ask.has('keys')) {
  const keys = document.createElement('div');
  keys.id = 'keys';
  for (const name of Object.keys(scripts)) {
    const key = document.createElement('button');
    key.textContent = name;
    key.onclick = () => void script(name);
    keys.append(key);
  }
  document.body.append(keys);
}
if (ask.has('info')) {
  const info = document.createElement('div');
  info.id = 'info';
  document.body.append(info);
  let frames = 0;
  setInterval(() => ((info.textContent = `${frames} fps ${JSON.stringify((board as unknown as { stats?: unknown })?.stats ?? '')}`), (frames = 0)), 1000);
  const tick = () => ((frames += 1), requestAnimationFrame(tick));
  tick();
}
