// The phone's game screens with a made-up game: /tools/lab/phone.html?ask=buy
// ask: roll choose buy poor paper pick raise end offers calm duel duelwait duelend make trade offer watchtrade wait empty out over paused, or e:<event> for one event.
// Trading: their (nobody is busy) bought boughtmore lined soon spent · auction bids lead outbid passed poorbid seller sellerbid won lost sold nobody · buyme sellme · `press=<text>,<text>` taps buttons one after another.
// `run=1` plays with the real GameRunner and the same messages a phone gets. `bots=<most>` lets the others bid up to that. window.bot(id, action) sends for them.
// `start=100000` is the money everybody begins with, and every amount follows it.
// `after=1` offers trades right after buying, `nobuy=1` turns buying offers off, `notrade=1` turns trading off, `rest=2` makes players rest.
// Tap a ticket in `end` to see the upgrade and Qabza questions. `you=<id>`, `board=1` opens the board tab, `rise=45` puts all rents up, `real=1` lets the real rules answer. Sent actions are in window.sent.
import '@fontsource/baloo-2/500.css';
import '@fontsource/baloo-2/800.css';
import '@fontsource/bowlby-one/400.css';
import { mount } from 'svelte';
import { createSubscriber } from 'svelte/reactivity';
import { act, bidStep, canBid, inGame, newGame, nextBid, rentFor, sellValue, upgradePrice, viewOf } from '../../src/engine/game';
import { project } from '../../src/engine/project';
import { GameRunner } from '../../src/net/runner';
import type { Action, Ask, Auction, Deed, GameEvent, GameState, GameView } from '../../src/engine/types';
import GamePhone from '../../src/phone/game/GamePhone.svelte';
import '../../src/ui/theme.css';

const query = new URLSearchParams(location.search);
const what = query.get('ask') ?? 'wait';
const people = Number(query.get('n') ?? 4);
const cast = [['me', 'Plot Wala', 'rickshaw'], ['p2', 'Biryani Boss', 'truck'], ['p3', 'Laddu Seth', 'markhor'], ['p4', 'Signal Tor', 'chingchi'], ['p5', 'Samosa Queen', 'tonga'], ['p6', 'Udhaar Khan', 'lota'], ['p7', 'Kal Pakka', 'gadha'], ['p8', 'File Gum', 'cooker']] as const;
const made = newGame({ players: cast.slice(0, people).map(([id, name, vehicle]) => ({ id, name, vehicle })), rules: { minutes: 40, trades: !query.has('notrade'), tradeLimit: query.has('limit') ? 3 : null, tradeAfterBuy: query.has('after'), buyOffers: !query.has('nobuy'), tradeRest: Number(query.get('rest') ?? 0), startMoney: Number(query.get('start') ?? 25_000) }, board: 'lahore-gali', shape: 'winding', seed: Number(query.get('seed') ?? 7) });
let state: GameState = made.state;
/** An amount of a normal game, in this one. */
const rs = (amount: number) => inGame(state, amount);
const places = state.tiles.flatMap((tile) => (tile.kind === 'place' ? [tile.place] : []));
const own = (owner: string, list: number[], levels: number[] = []) => list.forEach((n, i) => (state.deeds[places[n]] = { owner, level: (levels[i] ?? 0) as Deed['level'] }));
if (what !== 'empty') {
  own('me', query.has('one') ? [2] : query.has('rich') ? [0, 1, 2, 3, 4, 5, 6, 8, 9, 12, 13, 14] : [0, 1, 2, 5, 8, 9], [2, 0, 1, 0, 3, 0]);
  own('p2', [4, 6, 10, 11].filter((n) => !state.deeds[places[n]]));
  own('p3', [15, 17], [1]);
}
state = { ...state, left: 24 * 60_000, turn: state.players.findIndex(({ id }) => id === 'me'), players: state.players.map((player, i) => ({ ...player, money: rs([18450, 9200, 31750, 4100, 12800, 700, 22000, 15000][i]), tile: (i * 5) % 30 })) };
const player = (id: string) => state.players.find((one) => one.id === id)!;
const mine = Object.keys(state.deeds).filter((place) => state.deeds[place].owner === 'me');
const theirs = Object.keys(state.deeds).filter((place) => state.deeds[place].owner === 'p2');
const free = places.filter((place) => !state.deeds[place]);
if (query.has('rise')) state.rise = Number(query.get('rise'));
player('me').money = query.has('money') ? Number(query.get('money')) : rs(18450);

let live = true;
let lined: string[] = [];
let event: GameEvent | null = null;
const ask = (next: Ask) => (state = { ...state, ask: next });
const end: Ask = { ask: 'end', who: 'me', upgrades: mine.filter((place) => state.deeds[place].level < 3).slice(0, 5), qabza: theirs };
const trade = (from: string, to: string) => (state = { ...state, ask: { ask: 'end', who: from, upgrades: [], qabza: [] }, trade: { from, to, give: { money: rs(2500), places: (from === 'me' ? mine : theirs).slice(0, 1) }, get: { money: 0, places: (from === 'me' ? theirs : from === 'p2' && to === 'me' ? mine : []).slice(0, 2) }, left: 23_000 } });
const plain = (from: string, to: string, give: number | string, get: number | string) => {
  const basket = (what: number | string) => (typeof what === 'number' ? { money: rs(what), places: [] } : { money: 0, places: [what] });
  state = { ...state, ask: { ask: 'roll', who: 'p3', choose: false }, trade: { from, to, give: basket(give), get: basket(get), left: 23_000 } };
};
/** An open auction, as it stands in the middle of it. */
const sale = (from: string, best: [string, number] | null, rest: Partial<Auction> = {}): Auction => ({ from, place: (from === 'me' ? mine : theirs)[0], floor: rs(900), best: best && { who: best[0], amount: rs(best[1]) }, passed: [], left: best ? 7200 : 18_000, most: 60_000, ...rest });
const auction = (made: Auction) => (state = { ...state, ask: { ask: 'roll', who: 'p3', choose: false }, auction: made });
const over = (made: Auction, how: 'sold' | 'nobody' | 'withdrawn') => { auction(made); live = false; event = { e: 'auctionEnd', auction: made, how }; };
const rolls = (me: number | null, p2: number | null): Ask => ({ ask: 'duel', who: 'me', owner: 'p2', place: theirs[0], rolls: { me, p2 } });

const SCENES: Record<string, () => void> = {
  roll: () => ask({ ask: 'roll', who: 'me', choose: false }),
  one: () => { player('me').oneDie = true; ask({ ask: 'roll', who: 'me', choose: false }); },
  choose: () => ask({ ask: 'roll', who: 'me', choose: true }),
  buy: () => ask({ ask: 'buy', who: 'me', place: free[0], price: rs(2800), canPay: true }),
  poor: () => { player('me').money = rs(900); ask({ ask: 'buy', who: 'me', place: free[0], price: rs(2800), canPay: false }); },
  paper: () => ask({ ask: 'paper', who: 'me' }),
  pick: () => ask({ ask: 'pick', who: 'me', amount: rs(300), from: state.players.filter(({ id }) => id !== 'me').map(({ id }) => id) }),
  raise: () => { player('me').money = rs(640); ask({ ask: 'raise', who: 'me', owed: rs(3400), to: 'p3' }); },
  end: () => ask(end),
  offers: () => { state = { ...state, offers: 2 }; ask(end); },
  calm: () => ask({ ...end, upgrades: [], qabza: [] } as Ask),
  duel: () => ask(rolls(null, 4)),
  duelwait: () => ask(rolls(5, null)),
  duelend: () => { ask(rolls(5, 4)); live = false; event = { e: 'qabzaEnd', who: 'me', owner: 'p2', place: theirs[0], won: true, rolls: { me: 5, p2: 4 } }; },
  trade: () => trade('me', 'p2'),
  make: () => ask(end),
  bought: () => ask({ ask: 'end', who: 'me', upgrades: [], qabza: [], sell: mine[1] }),
  boughtmore: () => ask({ ...end, sell: mine[1] } as Ask),
  buyme: () => plain('p2', 'me', 2500, mine[0]),
  sellme: () => plain('p2', 'me', theirs[0], 2500),
  buywait: () => plain('me', 'p2', 2500, theirs[0]),
  lined: () => { SCENES.wait(); lined = ['me']; },
  soon: () => { SCENES.wait(); player('me').tradeFrom = state.round + 2; },
  spent: () => { SCENES.wait(); state.rules = { ...state.rules, tradeLimit: 2 }; player('me').trades = 2; },
  auction: () => auction(sale('p2', null)),
  auctionstart: () => { SCENES.wait(); live = false; event = { e: 'auction', auction: sale('p2', null, { left: 20_000 }) }; },
  bids: () => auction(sale('p2', ['p3', 2600], { passed: ['p4'] })),
  lead: () => auction(sale('p2', ['me', 2600], { passed: ['p4'] })),
  outbid: () => auction(sale('p2', ['me', 2600], { passed: ['p4'] })),
  passed: () => auction(sale('p2', ['p3', 2600], { passed: ['p4', 'me'] })),
  poorbid: () => { player('me').money = rs(1200); auction(sale('p2', ['p3', 2600])); },
  bigbid: () => { player('me').money = rs(13_400); auction(sale('p2', ['p3', 12_600], { left: 3_900 })); },
  seller: () => auction(sale('me', null)),
  sellerbid: () => auction(sale('me', ['p3', 2600])),
  won: () => over(sale('p2', ['me', 3100]), 'sold'),
  lost: () => over(sale('p2', ['p3', 3100]), 'sold'),
  sold: () => over(sale('me', ['p3', 3100]), 'sold'),
  nobody: () => over(sale('p2', null), 'nobody'),
  offer: () => trade('p2', 'me'),
  watchtrade: () => trade('p2', 'p3'),
  wait: () => { state = { ...state, turn: 1 }; ask({ ask: 'buy', who: 'p2', place: free[0], price: rs(2800), canPay: true }); },
  their: () => ask({ ask: 'roll', who: 'p2', choose: false }),
  empty: () => ask({ ask: 'roll', who: 'p2', choose: false }),
  paused: () => { live = false; ask(end); state = { ...state, paused: true }; },
  out: () => { player('me').out = true; player('me').money = 0; for (const place of mine) delete state.deeds[place]; ask({ ask: 'roll', who: 'p2', choose: false }); },
  over: () => { const order = query.has('won') ? ['me', 'p3', 'p2', 'p4', 'p5', 'p6', 'p7', 'p8'] : ['p3', 'p2', 'me', 'p4', 'p5', 'p6', 'p7', 'p8']; state = { ...state, ask: { ask: 'over', who: null }, ranking: order.slice(0, people).map((id, i) => ({ id, worth: Math.max(0, 48200 - i * 9400) })) }; },
};
const EVENTS: Record<string, GameEvent> = {
  dice: { e: 'dice', who: 'p2', dice: [4, 3], total: 7, skin: state.dice.karachi, note: null },
  move: { e: 'move', who: 'p2', from: 3, to: 10, steps: 7 },
  card: { e: 'card', who: 'p2', card: 'multan-mehmaan' },
  naka: { e: 'special', who: 'p3', special: 'naka' },
  rishta: { e: 'special', who: 'p3', special: 'rishta' },
  paper: { e: 'paper', who: 'me', picked: 1, result: 'free', papers: ['fine', 'free', 'wait'] },
  committee: { e: 'committee', pot: 1200, winner: 'p2' },
  bank: { e: 'bank', who: 'me', amount: rs(1000), why: 'card' },
  fine: { e: 'bank', who: 'me', amount: rs(-500), why: 'fine' },
  pays: { e: 'pay', from: 'p3', to: 'me', amount: 200, why: 'rishta' },
  payrent: { e: 'rent', from: 'me', to: 'p3', place: places[15], amount: 2650, size: 'big', streak: 1 },
  getrent: { e: 'rent', from: 'p2', to: 'me', place: mine[0], amount: 4800, size: 'tabahi', streak: 3 },
  rent: { e: 'rent', from: 'p2', to: 'p3', place: places[15], amount: 860, size: 'small', streak: 1 },
  bought: { e: 'bought', who: 'p3', place: free[0], price: rs(2800) },
  upgrade: { e: 'upgrade', who: 'me', place: mine[0], level: 3, price: 700 },
  qabza: { e: 'qabza', who: 'p3', owner: 'me', place: mine[1] },
  deal: { e: 'offerEnd', trade: { from: 'p2', to: 'me', give: { money: 100, places: [] }, get: { money: 0, places: [] }, left: 0 }, how: 'done' },
  city: { e: 'cityFull', who: 'p3', city: 'multan' },
  dark: { e: 'dark', on: true },
  mehngai: { e: 'mehngai', percent: 5, first: true },
  mehngai2: { e: 'mehngai', percent: 45, first: false },
};
if (what.startsWith('e:')) { SCENES.wait(); live = false; event = EVENTS[what.slice(2)]; } else SCENES[what]();

let tell = () => {};
const watch = createSubscriber((update) => ((tell = update), () => {}));
let view: GameView = { ...viewOf(state), lined };
const sent: Action[] = [];
Object.assign(window, { sent, reacted: [], touched: [], play: (next: GameEvent) => show(next) });
const show = (next: GameEvent) => { if (event) view = project(view, event); live = false; event = next; tell(); };

/* The real thing: the TV's own runner, and every message arrives as one task of its own, like on a phone. */
const SHOWS: Partial<Record<GameEvent['e'], number>> = { auction: 1600, auctionEnd: 2400, offerEnd: 1500, rent: 2600, bid: 700 };
let runner: GameRunner | null = null;
const later = (run: () => void) => void setTimeout(() => (run(), tell()), Number(query.get('lag') ?? 30));
if (query.has('run')) {
  runner = new GameRunner(state, {
    show: ({ e }) => new Promise((done) => setTimeout(done, SHOWS[e] ?? 1100)),
    tellEvent: (next) => later(() => { if (event) view = project(view, event); live = false; event = next; }),
    changed: (next, may) => later(() => { view = next; live = may; if (may) event = null; }),
    moved: () => {},
    isHere: () => true,
    save: () => {},
  });
  runner.publish();
  const most = Number(query.get('bots') ?? 0);
  const think = () => {
    const now = runner!.state.auction;
    const able = now ? runner!.state.players.filter((one) => one.id !== 'me' && !one.out && one.id !== now.best?.who && canBid(runner!.state, now, one) && nextBid(runner!.state, now) <= most) : [];
    if (now && able.length) runner!.request(able[Math.floor(Math.random() * able.length)].id, { a: 'bid', amount: Math.min(most, nextBid(runner!.state, now) + (Math.random() < 0.25 ? 4 * bidStep(runner!.state) : 0)) });
    setTimeout(think, 180 + Math.random() * Number(query.get('pace') ?? 600));
  };
  if (most) think();
  Object.assign(window, { runner, bot: (id: string, action: Action) => runner!.request(id, action) });
}

function send(action: Action) {
  sent.push(action);
  console.log('send', JSON.stringify(action));
  if (runner) return void setTimeout(() => runner!.request('me', action), Number(query.get('lag') ?? 30));
  if (!query.has('real')) return;
  const result = act(state, 'me', action);
  if (!result.ok) return console.log('refused', result.why);
  state = result.state;
  const list = [...result.events];
  const next = () => {
    const one = list.shift();
    if (one) return show(one), void setTimeout(next, one.e === 'rent' ? 2600 : 1300);
    [view, live, event] = [viewOf(state), true, null];
    tell();
  };
  setTimeout(next, 120);
}

mount(GamePhone, {
  target: document.getElementById('app')!,
  props: {
    get game() { watch(); return view; },
    get live() { watch(); return live; },
    get event() { watch(); return event; },
    you: query.get('you') ?? 'me',
    admin: query.has('admin'),
    boardOnPhones: !query.has('noboard'),
    send,
    react: (one) => void (window as unknown as { reacted: string[] }).reacted.push(one),
    touch: (one) => void (window as unknown as { touched: string[] }).touched.push(one),
    rentOf: (place) => rentFor(view, place),
    upgradePrice: (place) => upgradePrice(view, place),
    sellValue: (place) => sellValue(view, place),
  },
});
const app = document.getElementById('app')!;
app.style.cssText = `padding:${query.get('pad') ?? '10px'};height:100%;overflow:hidden`;
const press = (text: string) => [...document.querySelectorAll('button')].find((button) => button.textContent?.includes(text) || button.ariaLabel?.includes(text))?.click();
(query.get('press') ?? '').split(',').filter(Boolean).forEach((text, i) => setTimeout(() => press(text), 400 + i * 150));
if (what === 'outbid') setTimeout(() => { const made = sale('p2', ['p3', 2700], { passed: ['p4'] }); view = { ...view, auction: made }; live = false; event = { e: 'bid', who: 'p3', amount: rs(2700), auction: made }; tell(); setTimeout(() => { live = true; event = null; tell(); }, 30); }, 500);
if (what === 'make') setTimeout(() => (press('Trade'), setTimeout(() => press('Biryani'), 100)), 400);
if (query.has('board')) setTimeout(() => press('Board'), 400);
