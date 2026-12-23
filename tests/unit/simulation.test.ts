import { describe, expect, it } from 'vitest';
import { CITY_IDS } from '../../src/content/cities';
import { placeById } from '../../src/content/places';
import type { CityId } from '../../src/content/types';
import { VEHICLES } from '../../src/content/vehicles';
import { act, autoAction, canBid, inGame, newGame, nextBid, priceOf, rentFor, tick, tradeStop, upgradePrice, viewOf, worthOf } from '../../src/engine/game';
import { project } from '../../src/engine/project';
import type { Action, Auction, GameEvent, GameState, Player, Rules, TradeOffer } from '../../src/engine/types';

/** Whole games played by bots. `greedy` plays like a sensible person, `random` presses any button that works. */

type Style = 'greedy' | 'random';
type Move = { who: string; action: Action };
const RULES: Rules = { minutes: null, trades: true, tradeLimit: null, tradeAfterBuy: true, buyOffers: true, tradeRest: 1, startMoney: 25_000, riseAfter: 55 };
const TURN_SECONDS = 14;
/** GitHub plays fewer games, so publishing stays fast. `npm test` here plays all of them. */
const QUICK = !!process.env.CI;

/** Separate from the engine's own luck, so bots never change the dice. */
function luckOf(seed: number): () => number {
  let a = seed | 0;
  return () => {
    a = (a + 0x9e3779b9) | 0;
    let t = Math.imul(a ^ (a >>> 16), 0x21f0aaad);
    t = Math.imul(t ^ (t >>> 15), 0x735a2d97);
    return ((t ^ (t >>> 15)) >>> 0) / 4294967296;
  };
}
const any = <T>(luck: () => number, list: readonly T[]): T => list[Math.floor(luck() * list.length)];
const cityOf = (place: string): CityId => placeById(place).city;
const owned = (s: GameState, who: string): string[] => Object.keys(s.deeds).filter((id) => s.deeds[id].owner === who);
const inCity = (s: GameState, who: string, city: CityId): number => owned(s, who).filter((id) => cityOf(id) === city).length;
const find = (s: GameState, who: string): Player => s.players.find(({ id }) => id === who)!;

/** Every legal move, with a random pick where there are too many. */
function legal(s: GameState, luck: () => number): Move[] {
  const { ask, trade } = s;
  if (trade) return [...[true, false].map((yes): Move => ({ who: trade.to, action: { a: 'answer', yes } })), { who: trade.from, action: { a: 'withdraw' } }];
  if (s.auction) {
    const { auction } = s;
    const seller: Move = { who: auction.from, action: { a: auction.best ? 'sold' : 'withdraw' } };
    return [seller, ...s.players.filter((one) => !one.out && one.id !== auction.best?.who && canBid(s, auction, one)).flatMap((one): Move[] => [{ who: one.id, action: { a: 'pass' } }, { who: one.id, action: { a: 'bid', amount: nextBid(s, auction) + Math.floor(luck() * (one.money - nextBid(s, auction)) * 0.3) } }])];
  }
  if (ask.who === null) return [];
  const { who } = ask;
  const moves: Action[] = [];
  switch (ask.ask) {
    case 'roll':
      moves.push(ask.choose ? { a: 'choose', n: 1 + Math.floor(luck() * 6) } : { a: 'roll' });
      break;
    case 'buy':
      moves.push({ a: 'skip' });
      if (ask.canPay) moves.push({ a: 'buy' }, { a: 'buy' });
      break;
    case 'paper':
      moves.push({ a: 'paper', n: Math.floor(luck() * 3) });
      break;
    case 'pick':
      moves.push({ a: 'pick', who: any(luck, ask.from) });
      break;
    case 'raise':
      moves.push({ a: 'sell', place: any(luck, owned(s, who)) });
      break;
    case 'end':
      moves.push({ a: 'done' }, ...ask.upgrades.map((place): Action => ({ a: 'upgrade', place })));
      if (ask.qabza.length) moves.push({ a: 'qabza', place: any(luck, ask.qabza) });
      break;
    case 'duel':
      return Object.keys(ask.rolls).filter((id) => ask.rolls[id] === null).map((id) => ({ who: id, action: { a: 'roll' } }));
  }
  if ((ask.ask === 'roll' || ask.ask === 'end') && !tradeStop(s, who) && luck() < 0.15) {
    const other = any(luck, s.players.filter(({ id, out }) => id !== who && !out));
    const side = (id: string) => ({ money: Math.floor(luck() * find(s, id).money * 0.3), places: owned(s, id).filter(() => luck() < 0.2) });
    const [limit, give, get] = [s.rules.tradeLimit ?? Infinity, side(who), side(other.id)];
    if (find(s, who).trades < limit && other.trades < limit && give.money + get.money + give.places.length + get.places.length && (s.rules.buyOffers !== false || give.places.length)) moves.push({ a: 'offer', to: other.id, give, get });
  }
  if ((ask.ask === 'roll' || ask.ask === 'end' || ask.ask === 'raise') && !tradeStop(s, who) && owned(s, who).length && s.players.some((one) => one.id !== who && !one.out && one.money >= inGame(s, 500) && one.trades < (s.rules.tradeLimit ?? Infinity)) && luck() < 0.2) moves.push({ a: 'auction', place: any(luck, owned(s, who)), floor: inGame(s, 500) });
  return moves.map((action) => ({ who, action }));
}

/** What a set of places is worth to someone, counting how many they have in each city. */
function valueOf(s: GameState, places: string[]): number {
  const count = {} as Record<CityId, number>;
  for (const id of places) count[cityOf(id)] = (count[cityOf(id)] ?? 0) + 1;
  return places.reduce((sum, id) => sum + priceOf(s, id) * [0, 1, 1.5, 1.9, 2.4][count[cityOf(id)]] + s.deeds[id].level * upgradePrice(s, id), 0);
}
const swapGain = (s: GameState, who: string, gives: string[], gets: string[]): number => {
  const mine = owned(s, who);
  return valueOf(s, [...mine.filter((id) => !gives.includes(id)), ...gets]) - valueOf(s, mine);
};

function idea(s: GameState, who: string, luck: () => number): Action | null {
  const me = find(s, who);
  const limit = s.rules.tradeLimit ?? Infinity;
  if (tradeStop(s, who) || luck() > 0.25) return null;
  const wanted = Object.keys(s.deeds).filter((id) => s.deeds[id].owner !== who && s.deeds[id].level === 0 && inCity(s, who, cityOf(id)) > 0);
  if (!wanted.length) return null;
  const place = any(luck, wanted);
  const other = find(s, s.deeds[place].owner);
  if (other.trades >= limit) return null;
  const spare = owned(s, who).filter((id) => s.deeds[id].level === 0 && inCity(s, who, cityOf(id)) === 1 && cityOf(id) !== cityOf(place));
  const swap = spare.length && luck() < 0.7 ? [any(luck, spare)] : [];
  const theirs = swapGain(s, other.id, [place], swap);
  const cash = Math.max(0, Math.round((-theirs * 1.15) / 100) * 100);
  if (s.rules.buyOffers === false && !swap.length) return null;
  if (cash > me.money - inGame(s, 4000) || swapGain(s, who, swap, [place]) < cash * 0.9) return null;
  return { a: 'offer', to: other.id, give: { money: cash, places: swap }, get: { money: 0, places: [place] } };
}
function likes(s: GameState, { to, give, get }: TradeOffer): boolean {
  return find(s, to).money - get.money >= inGame(s, 1500) && swapGain(s, to, get.places, give.places) + give.money - get.money > 0;
}

/** Everybody bids up to what the place is worth to them. */
function bidding(s: GameState, auction: Auction): Move {
  const { who, action } = autoAction(s)!;
  if (action.a !== 'pass') return { who, action };
  const amount = nextBid(s, auction);
  const me = find(s, who);
  return { who, action: canBid(s, auction, me) && me.money - amount >= inGame(s, 2000) && swapGain(s, who, [], [auction.place]) * 0.9 >= amount ? { a: 'bid', amount } : action };
}

function sensible(s: GameState, luck: () => number): Move {
  const { ask, trade } = s;
  if (trade) return { who: trade.to, action: { a: 'answer', yes: likes(s, trade) } };
  if (s.auction) return bidding(s, s.auction);
  const auto = autoAction(s)!;
  const { who } = auto;
  const me = find(s, who);
  const reserve = inGame(s, Math.min(3000, 1000 + s.round * 100));
  if (ask.ask === 'roll') {
    // Anyone may start a trade between two turns.
    const anyone = any(luck, s.players.filter(({ out }) => !out));
    const offer = idea(s, anyone.id, luck);
    if (offer) return { who: anyone.id, action: offer };
  }
  if (ask.ask === 'raise' && !tradeStop(s, who) && auto.action.a === 'sell') {
    const { place } = auto.action;
    const floor = Math.ceil(priceOf(s, place) / 200) * 100;
    if (s.players.some((one) => one.id !== who && !one.out && one.money >= floor && one.trades < (s.rules.tradeLimit ?? Infinity))) return { who, action: { a: 'auction', place, floor } };
  }
  if (ask.ask === 'buy') return { who, action: { a: ask.canPay && me.money - ask.price >= (inCity(s, who, cityOf(ask.place)) ? inGame(s, 500) : reserve) ? 'buy' : 'skip' } };
  if (ask.ask === 'end') {
    const best = ask.upgrades.filter((id) => me.money - upgradePrice(s, id) >= reserve).sort((a, b) => rentFor(s, b) - rentFor(s, a))[0];
    if (best) return { who, action: { a: 'upgrade', place: best } };
    const target = ask.qabza.find((id) => inCity(s, who, cityOf(id)) >= 1 && me.money - priceOf(s, id) * 2 >= reserve + inGame(s, 2000));
    if (target && luck() < 0.3) return { who, action: { a: 'qabza', place: target } };
    const offer = idea(s, who, luck);
    if (offer) return { who, action: offer };
  }
  return auto;
}

/** Nothing in here may ever be accepted, whatever the game is waiting for. */
const JUNK: unknown[] = [
  null, undefined, 7, 'roll', [], {}, { a: 'nuke' }, { a: 'toString' }, { a: ['roll'] }, { a: 'choose', n: 7 }, { a: 'choose', n: '3' }, { a: 'choose' }, { a: 'paper', n: -1 }, { a: 'paper', n: 1.5 },
  { a: 'pick' }, { a: 'pick', who: '__proto__' }, { a: 'upgrade' }, { a: 'upgrade', place: '__proto__' }, { a: 'qabza', place: {} }, { a: 'sell', place: 'constructor' }, { a: 'sell', place: Object.create(null) },
  { a: 'answer' }, { a: 'answer', yes: 'yes' }, { a: 'auction' }, { a: 'auction', place: '__proto__', floor: 500 }, { a: 'auction', place: ['x'], floor: NaN }, { a: 'bid' }, { a: 'bid', amount: 1e15 }, { a: 'bid', amount: '900' }, { a: 'bid', amount: -100 }, { a: 'offer' }, { a: 'offer', to: 'p1', give: null, get: null }, { a: 'offer', to: 'nobody', give: { money: 1, places: [] }, get: { money: 0, places: [] } },
  ...[-5, NaN, Infinity, 1e15, 0.5, '9', null].flatMap((money) => ['p1', 'p2'].map((to) => ({ a: 'offer', to, give: { money, places: [] }, get: { money: 0, places: [] } }))),
  ...[['nowhere'], ['__proto__'], [null], 'abc', { length: 1 }, new Array(3), new Array(5000).fill('x')].flatMap((places) => ['p1', 'p2'].map((to) => ({ a: 'offer', to, give: { money: 0, places }, get: { money: 0, places: [] } }))),
];

function problems(s: GameState): string[] {
  const bad: string[] = [];
  for (const player of s.players) {
    if (!Number.isInteger(player.money) || player.money < 0) bad.push(`${player.id} has ${player.money}`);
    if (!Number.isInteger(player.tile) || player.tile < 0 || player.tile > 29) bad.push(`${player.id} is on tile ${player.tile}`);
  }
  for (const [place, { owner, level }] of Object.entries(s.deeds)) {
    if (find(s, owner).out || level < 0 || level > 3) bad.push(`${place} belongs to ${owner} at level ${level}`);
  }
  if (s.ask.who !== null && find(s, s.ask.who).out) bad.push(`waiting for ${s.ask.who}, who is out`);
  if (s.ask.who === null && !s.ranking) bad.push('waiting for nobody');
  return bad;
}

interface Played {
  state: GameState;
  turns: number;
  minutes: number;
  duels: number;
  duelsWon: number;
  /** Rent collected in each city. */
  rent: Record<CityId, number>;
  /** Strongest city of each player after 10 rounds. */
  home: Record<string, CityId>;
}

function playGame(seed: number, count: number, styles: Style[], rules: Rules, thorough: boolean): Played {
  const luck = luckOf(seed * 31 + 7);
  const players = VEHICLES.slice(0, count).map(({ id, label }, i) => ({ id: `p${i + 1}`, name: label, vehicle: id }));
  let { state, events } = newGame({ players, rules, board: 'lahore-gali', shape: 'winding', seed });
  const out: Played = { state, turns: 0, minutes: 0, duels: 0, duelsWon: 0, rent: Object.fromEntries(CITY_IDS.map((city) => [city, 0])) as Record<CityId, number>, home: {} };
  const styleOf = (who: string) => styles[(Number(who.slice(1)) - 1) % styles.length];
  const count_ = (list: GameEvent[]) => {
    for (const event of list) {
      if (event.e === 'turn') out.turns += 1;
      else if (event.e === 'qabzaEnd') {
        out.duels += 1;
        out.duelsWon += Number(event.won);
      } else if (event.e === 'rent') out.rent[cityOf(event.place)] += event.amount;
    }
  };
  count_(events);
  for (let step = 0; !state.ranking; step += 1) {
    if (out.turns > 6000) throw new Error(`game ${seed} with ${count} players does not end`);
    const actor = state.trade?.to ?? autoAction(state)!.who;
    const move = styleOf(actor) === 'greedy' ? sensible(state, luck) : any(luck, legal(state, luck));
    if (thorough && step % 9 === 0) {
      const who = any(luck, [...players.map(({ id }) => id), 'stranger', '__proto__']);
      const junk = any(luck, JUNK) as Action;
      const refused = act(state, who, junk);
      if (refused.ok) throw new Error(`accepted junk ${JSON.stringify(junk)} from ${who}`);
    }
    const before = state;
    const result = act(state, move.who, move.action);
    if (!result.ok) throw new Error(`game ${seed}: ${JSON.stringify(move)} refused with ${result.why} during ${JSON.stringify(state.ask)}`);
    ({ state, events } = result);
    if (thorough) {
      const wrong = problems(state);
      if (wrong.length) throw new Error(`game ${seed}: ${wrong.join(', ')}`);
      // Every rupee and every place must be explained by the events, or the TV would show something else.
      const shown = events.reduce(project, viewOf(before));
      const facts = (view: Pick<GameState, 'players' | 'deeds'>) => JSON.stringify([view.players.map(({ id, money, tile, out: gone, streak }) => [id, money, tile, gone, streak]), Object.entries(view.deeds).sort(([a], [b]) => (a < b ? -1 : 1))]);
      if (facts(shown) !== facts(state)) throw new Error(`game ${seed}: events do not explain ${JSON.stringify(move)}\n${facts(shown)}\n${facts(state)}`);
    }
    count_(events);
    if (state.round === 11 && !Object.keys(out.home).length) {
      for (const { id } of state.players) {
        const strength = (city: CityId) => valueOf(state, owned(state, id).filter((place) => cityOf(place) === city));
        if (owned(state, id).length) out.home[id] = CITY_IDS.reduce((a, b) => (strength(b) > strength(a) ? b : a));
      }
    }
    if (events.some(({ e }) => e === 'turn')) {
      out.minutes += TURN_SECONDS / 60;
      state = tick(state, TURN_SECONDS * 1000).state;
    }
  }
  out.state = state;
  return out;
}

const middle = (list: number[]): number => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)];
const mean = (list: number[]): number => list.reduce((a, b) => a + b, 0) / list.length;
const percent = (part: number, all: number): string => `${((100 * part) / all).toFixed(1)}%`;

describe('simulated games', () => {
  it('sensible players finish a game without a clock in good time, and no city is best', () => {
    const lines: string[] = [];
    const wins = Object.fromEntries(CITY_IDS.map((city) => [city, 0])) as Record<CityId, number>;
    const homes = { ...wins };
    const rent = { ...wins };
    let [duels, duelsWon] = [0, 0];
    const average: Record<number, number> = {};
    const GAMES = QUICK ? 100 : 250;
    for (const count of [2, 4, 8]) {
      const games = Array.from({ length: GAMES }, (_, i) => playGame(count * 10_000 + i, count, ['greedy'], RULES, false));
      const minutes = games.map((game) => game.minutes);
      average[count] = mean(minutes);
      const sorted = [...minutes].sort((a, b) => a - b);
      lines.push(`${count} players: ${mean(games.map(({ turns }) => turns)).toFixed(0)} turns, ${average[count].toFixed(0)} min on average, middle ${middle(minutes).toFixed(0)}, 10% to 90%: ${sorted[GAMES * 0.1].toFixed(0)} to ${sorted[GAMES * 0.9].toFixed(0)}, longest ${sorted[GAMES - 1].toFixed(0)}`);
      for (const game of games) {
        duels += game.duels;
        duelsWon += game.duelsWon;
        for (const city of CITY_IDS) rent[city] += game.rent[city];
        for (const city of Object.values(game.home)) homes[city] += 1;
        const winner = game.home[game.state.ranking![0].id];
        if (winner) wins[winner] += 1;
      }
    }
    const [allWins, allRent] = [wins, rent].map((table) => Object.values(table).reduce((a, b) => a + b, 0));
    for (const city of CITY_IDS) lines.push(`${city}: strongest city of ${percent(wins[city], allWins)} of winners, ${percent(rent[city], allRent)} of all rent`);
    lines.push(`Qabza won ${percent(duelsWon, duels)} of ${duels}`);
    console.log(lines.join('\n'));

    expect(average[4]).toBeGreaterThan(60);
    expect(average[4]).toBeLessThan(100);
    for (const city of CITY_IDS) {
      expect(wins[city] / allWins).toBeGreaterThan(0.13);
      expect(wins[city] / allWins).toBeLessThan(0.27);
    }
    expect(duelsWon / duels).toBeGreaterThan(0.35);
    expect(duelsWon / duels).toBeLessThan(0.5);
  }, 60_000);

  it('a game is just as long and as close, however much money people start with', () => {
    const [low, normal, high] = [10_000, 25_000, 100_000].map((startMoney) => mean(Array.from({ length: QUICK ? 60 : 150 }, (_, i) => playGame(70_000 + i, 4, ['greedy'], { ...RULES, startMoney }, false).minutes)));
    console.log(`4 players start with 10,000: ${low.toFixed(0)} min, 25,000: ${normal.toFixed(0)} min, 100,000: ${high.toFixed(0)} min`);
    for (const other of [low, high]) expect(Math.abs(other / normal - 1)).toBeLessThan(0.15);
  }, 60_000);

  it.each([2, 3, 4, 5, 6, 7, 8])('%i players: every kind of game ends cleanly', (count) => {
    const kinds: Style[][] = [['greedy'], ['random'], ['greedy', 'random']];
    for (let i = 0; i < (QUICK ? 66 : 330); i += 1) {
      const rules: Rules = {
        minutes: i % 3 === 0 ? null : 10 + (i % 7) * 10,
        trades: i % 4 !== 1,
        tradeLimit: i % 5 === 0 ? 3 : null,
        tradeAfterBuy: i % 2 === 0,
        buyOffers: i % 7 !== 3,
        tradeRest: i % 4,
        startMoney: [10_000, 25_000, 100_000][i % 11 === 0 ? 2 : i % 2],
        riseAfter: 30 + (i % 4) * 15,
      };
      const game = playGame(count * 1000 + i, count, kinds[i % kinds.length], rules, i % 3 === 0);
      const { ranking, players, left } = game.state;
      expect(problems(game.state)).toEqual([]);
      expect(ranking!.map(({ id }) => id).sort()).toEqual(players.map(({ id }) => id).sort());
      if (rules.minutes !== null) expect(game.minutes).toBeLessThan(rules.minutes + 0.5);
      if (left !== 0) expect(players.filter(({ out }) => !out)).toHaveLength(1);
      expect(ranking!.every(({ id, worth }, at) => worth === worthOf(game.state, id) && (at === 0 || worth <= ranking![at - 1].worth))).toBe(true);
    }
  }, 60_000);
});
