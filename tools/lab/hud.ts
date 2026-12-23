// ?event=<name>&players=2..8&state=<paused|over|last|dark|deal|money|buy|rise|auction|lined>&scale=<text scale>
// &money=10000..100000 is the start money, which every amount follows
// Auction: show('auction'), then bid('p3') as often as you like, or show('bids'), show('once'), show('hammer'), show('nobody'), show('withdrawn')
// &real=karachi-sahil puts the real 3D board behind it, and both play the events together
// In the console: show('rent'), react('p2', 'tamatar'), look({ paused: true }), auto(60) plays a real game for a minute and reports
import '@fontsource/bowlby-one';
import '@fontsource/baloo-2/500.css';
import '@fontsource/baloo-2/600.css';
import '@fontsource/baloo-2/800.css';
import '../../src/ui/theme.css';
import { flushSync, mount, unmount } from 'svelte';
import { createSubscriber } from 'svelte/reactivity';
import { CITY_IDS, SPECIAL_IDS } from '../../src/content/cities';
import { DICE } from '../../src/content/dice';
import { PLACES } from '../../src/content/places';
import { PLAYER_COLORS } from '../../src/content/colors';
import type { Tile } from '../../src/content/types';
import { FUNNY_NAMES, VEHICLES } from '../../src/content/vehicles';
import type { Action, Auction, Deed, GameEvent, GameView, Reaction, TradeOffer } from '../../src/engine/types';
import { act, autoAction, BID_MS, canBid, inGame, newGame, nextBid, viewOf, worthOf } from '../../src/engine/game';
import { project } from '../../src/engine/project';
import Hud from '../../src/screen/game/Hud.svelte';
import { BoardView } from '../../src/three/board/BoardView';

const ask = new URLSearchParams(location.search);
const count = Number(ask.get('players') ?? 4);
const app = document.getElementById('app')!;
app.style.setProperty('--scale', ask.get('scale') ?? '1');

const places = CITY_IDS.flatMap((city) => {
  const own = PLACES.filter((place) => place.city === city);
  return [own[1], own[4], own[6], own[9]].map(({ id }) => id);
});
const tiles: Tile[] = CITY_IDS.flatMap((city, i): Tile[] => [
  { kind: 'gate', city },
  { kind: 'place', city, place: places[i * 4] },
  { kind: 'place', city, place: places[i * 4 + 1] },
  { kind: 'special', city, special: SPECIAL_IDS[i] },
  { kind: 'place', city, place: places[i * 4 + 2] },
  { kind: 'place', city, place: places[i * 4 + 3] },
]);
const rides = [0, 3, 8, 9, 11, 6, 10, 4];
const players = Array.from({ length: count }, (_, i) => ({
  id: `p${i + 1}`, name: FUNNY_NAMES[i], vehicle: VEHICLES[rides[i]].id, color: i, money: [25_400, 8_150, 112_300, 640, 18_000, 9_900, 31_250, 4_400][i], tile: i * 3,
  out: count > 5 && i === 6, wait: i === 3 ? 1 : 0, qabzaUsed: i === 4, trades: [1, 3, 0, 2, 0, 1, 0, 0][i], streak: i === 1 ? 3 : 0, oneDie: false, halfRoll: false, chooseDie: false, freeRent: false, hostVisitor: false, noRent: null,
}));
const deeds: Record<string, Deed> = {};
places.forEach((place, i) => {
  const owner = [0, 0, 0, 0, 1, 1, null, 2, 2, 1, 3, null, 4, 5, 1, 2, 0, null, 7, 4][i];
  if (owner !== null && players[owner] && !players[owner].out) deeds[place] = { owner: players[owner].id, level: ([3, 2, 1, 0, 1, 0, 0, 2, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0] as const)[i] };
});
const ranking = () => players.map(({ id }) => ({ id, worth: worthOf(game, id) })).sort((a, b) => b.worth - a.worth);
const trade: TradeOffer = { from: 'p1', to: 'p2', give: { money: 4500, places: [places[0], places[2]] }, get: { money: 0, places: [places[4]] }, left: 28_000 };
const money: TradeOffer = { from: count > 2 ? 'p3' : 'p2', to: 'p1', give: { money: 6500, places: [] }, get: { money: 0, places: [places[2]] }, left: 28_000 };
const auction: Auction = { from: 'p1', place: places[2], floor: 2000, best: null, passed: [], left: 20_000, most: 75_000 };

let game: GameView = {
  board: 'lahore-gali', shape: 'winding', tiles,
  dice: Object.fromEntries(CITY_IDS.map((city) => [city, DICE.find((skin) => skin.city === city)!.id])) as GameView['dice'],
  rules: { minutes: 40, trades: true, tradeLimit: null, startMoney: Number(ask.get('money') ?? 25_000), tradeAfterBuy: true }, players, deeds, turn: 1, round: 7, upgraded: false,
  ask: { ask: 'roll', who: 'p2', choose: false }, trade: null, darkUntil: null, left: 14 * 60_000 + 25_000, paused: false, ranking: null,
};
/** Every example amount in this game's money. */
const fit = <T>(thing: T): T =>
  JSON.parse(JSON.stringify(thing), (key, value: unknown) => (['money', 'amount', 'price', 'floor', 'owed', 'pot', 'worth'].includes(key) && typeof value === 'number' ? inGame(game, value) : value)) as T;
players.forEach((player) => (player.money = inGame(game, player.money)));
const real = ask.get('real');
if (real) {
  const made = viewOf(newGame({ players: players.map(({ id, name, vehicle }) => ({ id, name, vehicle })), rules: game.rules, board: real, shape: 'winding', seed: 5 }).state);
  game = { ...game, board: made.board, tiles: made.tiles, dice: made.dice, deeds: {} };
}
const state = ask.get('state');
if (state === 'paused') game = { ...game, paused: true };
if (state === 'last') game = { ...game, left: 42_000 };
if (state === 'rise') game = { ...game, rise: 45 };
if (state === 'dark') game = { ...game, darkUntil: 8 };
if (state === 'over') game = { ...game, ranking: ranking(), ask: { ask: 'over', who: null } };
if (state === 'deal') game = { ...game, trade: fit(trade) };
if (state === 'money') game = { ...game, trade: fit(money) };
if (state === 'lined') game = { ...game, lined: ['p1', 'p3', 'p5'] };
if (state === 'auction') game = { ...game, auction: fit({ ...auction, best: { who: 'p2', amount: 4300 }, passed: count > 3 ? ['p4'] : [], left: 12_000 }) };
if (state === 'sell') game = { ...game, ask: { ask: 'end', who: 'p2', upgrades: [], qabza: [], sell: places[4] } };
if (state === 'buy') game = { ...game, ask: { ask: 'buy', who: 'p2', place: places[6], price: inGame(game, 2800), canPay: true } };

const [me, you] = ['p2', 'p1'];
const free = places[6];
const events: Record<string, GameEvent> = fit<Record<string, GameEvent>>({
  start: { e: 'start', order: players.map(({ id }) => id) },
  turn: { e: 'turn', who: count > 2 ? 'p3' : 'p1' },
  missed: { e: 'missed', who: me },
  dice: { e: 'dice', who: me, dice: [4, 3], total: 7, skin: 'karachi-chrome', note: null },
  dice12: { e: 'dice', who: me, dice: [6, 6], total: 12, skin: 'karachi-chrome', note: null },
  half: { e: 'dice', who: me, dice: [5, 4], total: 5, skin: 'karachi-chrome', note: 'halfRoll' },
  oneDie: { e: 'dice', who: me, dice: [5], total: 5, skin: 'karachi-chrome', note: 'oneDie' },
  gate: { e: 'gate', who: me, city: 'karachi', amount: 500 },
  bank: { e: 'bank', who: me, amount: 800, why: 'card' },
  fine: { e: 'bank', who: me, amount: -500, why: 'fine' },
  pay: { e: 'pay', from: me, to: you, amount: 300, why: 'pick' },
  card: { e: 'card', who: me, card: ask.get('card') ?? 'karachi-kashti' },
  chai: { e: 'special', who: me, special: 'chai' },
  naka: { e: 'special', who: me, special: 'naka' },
  rishta: { e: 'special', who: me, special: 'rishta' },
  pot: { e: 'special', who: me, special: 'committee' },
  paper: { e: 'paper', who: me, picked: 1, result: 'free', papers: ['fine', 'free', 'wait'] },
  dark: { e: 'dark', on: true },
  light: { e: 'dark', on: false },
  committee: { e: 'committee', pot: count * 300, winner: players[count - 1].out ? me : `p${count}` },
  rent: { e: 'rent', from: me, to: you, place: places[0], amount: 640, size: 'small', streak: 1 },
  rentBig: { e: 'rent', from: me, to: you, place: places[2], amount: 2350, size: 'big', streak: 3 },
  tabahi: { e: 'rent', from: me, to: you, place: places[3], amount: 7920, size: 'tabahi', streak: 4 },
  noRent: { e: 'noRent', who: me, place: places[0], why: 'free' },
  noRentDark: { e: 'noRent', who: me, place: places[0], why: 'dark' },
  bought: { e: 'bought', who: me, place: free, price: 2800 },
  skipped: { e: 'skipped', who: me, place: free },
  cityFull: { e: 'cityFull', who: you, city: 'lahore' },
  upgrade: { e: 'upgrade', who: me, place: places[4], level: 2, price: 700 },
  sold: { e: 'sold', who: me, place: places[5], level: 0, amount: 1100 },
  qabza: { e: 'qabza', who: me, owner: you, place: places[3] },
  duelRoll: { e: 'duelRoll', who: me, roll: 5 },
  qabzaWon: { e: 'qabzaEnd', who: me, owner: you, place: places[3], won: true, rolls: { [me]: 5, [you]: 2 } },
  qabzaLost: { e: 'qabzaEnd', who: me, owner: you, place: places[3], won: false, rolls: { [me]: 2, [you]: 6 } },
  offer: { e: 'offer', trade },
  offerDone: { e: 'offerEnd', trade, how: 'done' },
  offerNo: { e: 'offerEnd', trade, how: 'refused' },
  offerLate: { e: 'offerEnd', trade, how: 'timeout' },
  money: { e: 'offer', trade: money },
  moneyDone: { e: 'offerEnd', trade: money, how: 'done' },
  auction: { e: 'auction', auction },
  hammer: { e: 'auctionEnd', auction: { ...auction, best: { who: me, amount: 7800 } }, how: 'sold' },
  nobody: { e: 'auctionEnd', auction, how: 'nobody' },
  withdrawn: { e: 'auctionEnd', auction, how: 'withdrawn' },
  broke: { e: 'broke', who: me, owed: 9200 },
  bankrupt: { e: 'bankrupt', who: me },
  left: { e: 'bankrupt', who: me, left: true },
  mehngai: { e: 'mehngai', percent: 15, first: true },
  mehngaiBig: { e: 'mehngai', percent: 105, first: true },
  mehngaiAgain: { e: 'mehngai', percent: 60, first: false },
  fiveLeft: { e: 'fiveLeft' },
  over: { e: 'over', ranking: [] },
});
events.over = { e: 'over', ranking: ranking() };

/** Something bright to look at while the real board is made elsewhere. */
const back = document.createElement('div');
app.append(back);
const loopTiles = Array.from({ length: 30 }, (_, i) => {
  const a = (i / 30) * Math.PI * 2;
  const color = ['#e4382b', '#2a5bd7', '#f7a81b', '#17a3b8', '#1fa35a'][Math.floor(i / 6)];
  return `<g transform="translate(${640 + 430 * Math.cos(a)} ${370 + 185 * Math.sin(a)}) rotate(${(a * 180) / Math.PI + 90})"><rect x="-38" y="-30" width="76" height="60" rx="8" fill="#14110f"/><rect x="-34" y="-26" width="68" height="52" rx="6" fill="#fff3da"/><rect x="-34" y="-26" width="68" height="18" rx="6" fill="${color}"/></g>`;
}).join('');
const homes = Array.from({ length: 26 }, (_, i) => {
  const [x, y] = [((i * 211) % 1240) + 10, i % 2 ? 90 + ((i * 53) % 90) : 560 + ((i * 37) % 110)];
  return `<path d="M${x} ${y}v-46l22-16 22 16v46z" fill="${PLAYER_COLORS[i % 8]}"/><path d="M${x} ${y - 46}l22-16 22 16z" fill="#a3261c"/>`;
}).join('');
const canvas = document.createElement('canvas');
canvas.id = 'back';
if (real) back.append(canvas);
else back.innerHTML = `<svg id="back" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="720" fill="#58b368"/><rect width="1280" height="190" fill="#ff9d5c"/><path d="M0 190q160-70 320-10t320-20 320 10 320-10v80H0z" fill="#3f9a57"/>${homes}<ellipse cx="640" cy="370" rx="430" ry="185" fill="none" stroke="#39424c" stroke-width="84"/><ellipse cx="640" cy="370" rx="250" ry="90" fill="#46c2e0"/>${loopTiles}</svg>`;

let live = true;
let changed = () => {};
/** Lets plain code change what the component sees. */
const watch = createSubscriber((update) => {
  changed = update;
});
const make = () =>
  mount(Hud, {
    target: app,
    props: {
      get game() {
        watch();
        return game;
      },
      get live() {
        watch();
        return live;
      },
      seats: players.map(({ id }, i) => ({ id, online: i !== 5, admin: i === 0 })),
      nets: Object.fromEntries(players.map(({ id }, i) => [id, { rtt: i === 5 ? null : [12, 48, 95, 210, 30, 0, 22, 130][i], route: 'lan' as const }])),
      code: 'RKSH', again: () => console.log('again'), lobby: () => console.log('lobby'),
    },
  });
let hud = make();
const board = real ? new BoardView(canvas, { steady: true }) : null;
if (board) {
  flushSync();
  board.setInsets(hud.insets());
  board.load(game);
}
/** Starts with this state instead. */
const look = (patch: Partial<GameView>) => {
  game = { ...game, ...patch };
  void unmount(hud);
  hud = make();
  flushSync();
};
/** One more bid, told the way the host does it: the event first, and the new state right after it. */
function bid(who: string, more = 0) {
  const now = game.auction ?? fit(auction);
  const amount = nextBid(game, now) + more;
  const next: Auction = { ...now, best: { who, amount }, passed: now.passed.filter((id) => id !== who), left: Math.max(now.left, BID_MS) };
  void hud.play({ e: 'bid', who, amount, auction: next });
  game = { ...game, auction: next };
  changed();
}
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
/** Everything here happens inside an auction that stays open. */
const inside: Record<string, () => void | Promise<void>> = {
  async bids() {
    const crowd = players.filter(({ id, out }) => id !== 'p1' && !out).map(({ id }) => id);
    for (let i = 0; i < 6; i += 1) {
      bid(crowd[i % crowd.length], 300);
      await wait(260);
    }
  },
  onebid: () => bid(me, 900),
  once: () => look({ auction: fit({ ...auction, best: { who: me, amount: 4300 }, passed: ['p4'], left: 5900 }) }),
  twice: () => look({ auction: fit({ ...auction, best: { who: me, amount: 4300 }, passed: ['p4'], left: 3900 }) }),
  gone: () => look({ auction: fit({ ...auction, best: { who: me, amount: 4300 }, passed: ['p4'], left: 1900 }) }),
  quiet: () => look({ auction: fit({ ...auction, left: 9000 }) }),
  passed: () => look({ auction: fit({ ...auction, best: { who: me, amount: 23_900 }, passed: ['p3', 'p5'], left: 9000 }) }),
};
async function show(name: string): Promise<void> {
  if (name in inside) return inside[name]();
  const event = events[name];
  if (!event) throw new Error(`No event ${name}`);
  let still: (() => void) | undefined;
  const settled = event.e === 'dice' && board ? new Promise<void>((done) => (still = done)) : undefined;
  await Promise.all([board?.play(event, still).finally(still), hud.play(event, settled)]);
  if (event.e !== 'auction') return;
  game = project(game, event);
  changed();
}
const react = (who: string, what: Reaction) => hud.react(who, what);
/** A real game with the real rules, shown the way the host does it. Says which events came, how long each took and whether the strips were right. */
async function auto(seconds: number) {
  const seen: Record<string, number> = {};
  const wrong: string[] = [];
  const end = performance.now() + seconds * 1000;
  const start = newGame({ players: players.map(({ id, name, vehicle }) => ({ id, name, vehicle })), rules: { ...game.rules, startMoney: ask.has('money') ? game.rules.startMoney : 6000 }, board: game.board, shape: game.shape, seed: Number(ask.get('seed') ?? 5) });
  let state = start.state;
  look(viewOf(state));
  const tell = async (list: GameEvent[]) => {
    live = false;
    changed();
    for (const event of list) {
      if (event.e === 'bid') {
        const begun = performance.now();
        await hud.play(event);
        seen.bid = Math.max(seen.bid ?? 0, Math.round(performance.now() - begun));
        game = project(game, event);
        continue;
      }
      const begun = performance.now();
      await hud.play(event);
      seen[event.e] = Math.max(seen[event.e] ?? 0, Math.round(performance.now() - begun));
      game = project(game, event);
      changed();
      flushSync();
      const strips = [...document.querySelectorAll('.rail > .seat')];
      const money = strips.map((strip) => strip.querySelector('[aria-label^="Rs"]')?.getAttribute('aria-label') ?? 'out').join(' | ');
      const real = game.players.map((player) => (player.out ? 'out' : `Rs ${Math.max(0, player.money).toLocaleString('en')}`)).join(' | ');
      if (money !== real) wrong.push(`${event.e}: ${money} but really ${real}`);
      if (performance.now() > end) break;
    }
    game = viewOf(state);
    live = true;
    changed();
    flushSync();
    await new Promise((done) => setTimeout(done, 120));
  };
  await tell(start.events);
  let step = 0;
  let sales = 0;
  while (performance.now() < end && !state.ranking) {
    step += 1;
    const next = autoAction(state);
    if (!next) break;
    let { who, action }: { who: string; action: Action } = next;
    if (state.ask.ask === 'buy') action = { a: 'buy' };
    else if (state.auction) {
      // A few quick bids, sometimes none at all, and then everybody passes.
      const now = state.auction;
      const keen = state.players.find((player) => !player.out && player.id !== now.best?.who && canBid(state, now, player));
      if (keen && sales % 3 !== 2 && (now.best?.amount ?? 0) < now.floor + 500) [who, action] = [keen.id, { a: 'bid', amount: nextBid(game, now) }];
    } else if (state.trade) action = { a: 'answer', yes: step % 2 === 0 };
    else if (state.ask.ask === 'end') {
      const other = state.players.find(({ id, out }) => id !== who && !out)!;
      const mine = Object.keys(state.deeds).filter((id) => state.deeds[id].owner === who);
      if (state.ask.upgrades.length) action = { a: 'upgrade', place: state.ask.upgrades[0] };
      else if (state.ask.qabza.length && step % 3 === 0) action = { a: 'qabza', place: state.ask.qabza[0] };
      else if (mine.length && !state.offers) {
        sales += 1;
        action = { a: 'auction', place: mine[0], floor: 500 };
      } else if (mine.length && step % 4 === 0) action = { a: 'offer', to: other.id, give: { money: 0, places: [mine[0]] }, get: { money: 100, places: [] } };
    }
    let result = act(state, who, action);
    if (!result.ok) {
      if (action.a === 'auction' || action.a === 'bid') console.log('refused', action.a, result.why);
      result = act(state, next.who, next.action);
    }
    if (!result.ok) break;
    state = result.state;
    await tell(result.events);
  }
  return { seen, wrong, round: state.round };
}
Object.assign(window, { board, show, bid, auto, look, react, events, insets: () => hud.insets(), again: () => look({}) });

const wanted = ask.get('event');
if (wanted) setTimeout(() => void wanted.split(',').forEach((name) => void show(name)), 900);
