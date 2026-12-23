import { describe, expect, it } from 'vitest';
import { CARDS, cardById } from '../../src/content/cards';
import { CITY_IDS, SPECIAL_IDS } from '../../src/content/cities';
import { DICE } from '../../src/content/dice';
import { PLACES, placeById } from '../../src/content/places';
import { isPlaceTile } from '../../src/content/road';
import type { CityId, SpecialId } from '../../src/content/types';
import { VEHICLES } from '../../src/content/vehicles';
import { AUCTION_MS, BID_MS, TRADE_MS, act, autoAction, award, leave, newGame, rentFor, sellValue, tick, tradeStop, upgradePrice, viewOf, worthOf } from '../../src/engine/game';
import type { Action, Ask, Auction, Deed, GameEvent, GameState, Player, Rules } from '../../src/engine/types';

const RULES: Rules = { minutes: 40, trades: true, tradeLimit: null, startMoney: 25_000 };
const seats = (count: number) => VEHICLES.slice(0, count).map(({ id, label }, i) => ({ id: `p${i + 1}`, name: label, vehicle: id }));
const fresh = (count = 3, rules: Partial<Rules> = {}, seed = 5) => newGame({ players: seats(count), rules: { ...RULES, ...rules }, board: 'lahore-gali', shape: 'winding', seed });

/** Any attempt to write to a frozen state throws, so every call below also proves that its input is left alone. */
function freeze<T>(value: T): T {
  if (typeof value === 'object' && value !== null && !Object.isFrozen(value)) {
    Object.freeze(value);
    Object.values(value).forEach(freeze);
  }
  return value;
}

type Setup = {
  players?: Partial<Player>[];
  deeds?: Record<string, Deed>;
} & Partial<Omit<GameState, 'players' | 'deeds'>>;
/** A game in the middle of play. `a`, `b` and `c` are the players in turn order. It is `a`'s turn. */
function table(setup: Setup = {}, count = 3, rules: Partial<Rules> = {}) {
  const { players, ...rest } = setup;
  const { state } = fresh(count, rules);
  const s: GameState = { ...state, ...rest, players: state.players.map((player, i) => ({ ...player, ...players?.[i] })) };
  const [a, b, c] = s.players.map(({ id }) => id);
  return { s, a, b, c };
}
const player = (s: GameState, id: string): Player => s.players.find((item) => item.id === id)!;
const tens = (amount: number): number => Math.round(amount / 10) * 10;
const cash = (s: GameState): number[] => s.players.map(({ money }) => money);

/** Makes a move that must be allowed. Checks that money only came from, or went to, the bank. */
function go(s: GameState, who: string, action: Action): { s: GameState; events: GameEvent[]; kinds: string[] } {
  const result = act(freeze(s), who, action);
  if (!result.ok) throw new Error(`${JSON.stringify(action)} refused: ${result.why}`);
  const { events } = result;
  if (!events.some(({ e }) => e === 'bankrupt')) {
    const fromBank = events.reduce((sum, event) => sum + (event.e === 'bank' || event.e === 'sold' ? event.amount : event.e === 'bought' || event.e === 'upgrade' ? -event.price : 0), 0);
    const total = (list: GameState) => cash(list).reduce((x, y) => x + y, 0);
    expect(total(result.state) - total(s)).toBe(fromBank);
  }
  return { s: result.state, events, kinds: events.map(({ e }) => e) };
}
const refuse = (s: GameState, who: string, action: unknown): string => {
  const result = act(freeze(s), who, action as Action);
  return result.ok ? 'allowed' : result.why;
};
const only = <K extends GameEvent['e']>(events: GameEvent[], kind: K): Extract<GameEvent, { e: K }>[] => events.filter((event): event is Extract<GameEvent, { e: K }> => event.e === kind);

const wrap = (tile: number): number => (tile + 30) % 30;
/** Puts the player whose turn it is one tile before `tile` and lets them drive onto it. */
function landOn(s: GameState, tile: number) {
  const who = s.players[s.turn].id;
  const ready: GameState = { ...s, ask: { ask: 'roll', who, choose: true }, players: s.players.map((item) => (item.id === who ? { ...item, tile: wrap(tile - 1), chooseDie: true } : item)) };
  return go(ready, who, { a: 'choose', n: 1 });
}
const tileOf = (s: GameState, place: string): number => s.tiles.findIndex((tile) => tile.kind === 'place' && tile.place === place);
const specialTile = (s: GameState, special: SpecialId): number => s.tiles.findIndex((tile) => tile.kind === 'special' && tile.special === special);
const gateTile = (s: GameState, city: CityId): number => s.tiles.findIndex((tile) => tile.kind === 'gate' && tile.city === city);
/** The four places of a city on this board, cheapest first. */
const placesIn = (s: GameState, city: CityId): string[] => s.tiles.flatMap((tile) => (tile.kind === 'place' && tile.city === city ? [tile.place] : []));
/** Tries different luck until this card comes up. */
function drawCard(s: GameState, id: string, fits: (events: GameEvent[]) => boolean = () => true) {
  for (let rng = 1; rng < 4000; rng += 1) {
    const result = landOn({ ...s, rng }, gateTile(s, cardById(id).city));
    if (only(result.events, 'card')[0].card === id && fits(result.events)) return result;
  }
  throw new Error(`never drew ${id}`);
}
const deeds = (owner: string, places: string[], level: Deed['level'] = 0): Record<string, Deed> => Object.fromEntries(places.map((id) => [id, { owner, level }]));

describe('a new game', () => {
  it('lays out 30 tiles: five cities, each with a Gate, places and one special', () => {
    for (let seed = 0; seed < 200; seed += 1) {
      const { state } = fresh(4, {}, seed);
      expect(state.tiles).toHaveLength(30);
      state.tiles.forEach((tile, i) => {
        expect(tile.kind).toBe(isPlaceTile(i) ? 'place' : i % 6 === 0 ? 'gate' : 'special');
        expect(tile.city).toBe(state.tiles[i - (i % 6)].city);
        if (tile.kind === 'place') expect(placeById(tile.place).city).toBe(tile.city);
      });
      expect(new Set(state.tiles.map(({ city }) => city)).size).toBe(5);
      expect(state.tiles.flatMap((tile) => (tile.kind === 'special' ? [tile.special] : [])).sort()).toEqual([...SPECIAL_IDS].sort());
      for (const city of CITY_IDS) expect(placesIn(state, city).map((id) => placeById(id).tier)).toEqual(['cheap', 'middle', 'middle', 'premium']);
      for (const city of CITY_IDS) expect(DICE.find(({ id }) => id === state.dice[city])!.city).toBe(city);
    }
  });

  it('shuffles cities, turn order and places, and repeats exactly with the same seed', () => {
    const seen = Array.from({ length: 60 }, (_, seed) => fresh(4, {}, seed).state);
    expect(new Set(seen.map(({ tiles }) => tiles[0].city)).size).toBe(5);
    expect(new Set(seen.map(({ players }) => players[0].id)).size).toBe(4);
    expect(new Set(seen.flatMap(({ tiles }) => tiles.flatMap((tile) => (tile.kind === 'place' ? [tile.place] : [])))).size).toBe(PLACES.length);
    expect(fresh(4, {}, 9)).toEqual(fresh(4, {}, 9));
  });

  it('avoids the places of the last game', () => {
    const used = (state: GameState) => state.tiles.flatMap((tile) => (tile.kind === 'place' ? [tile.place] : []));
    const first = used(fresh().state);
    for (let seed = 0; seed < 50; seed += 1) {
      const next = newGame({ players: seats(2), rules: RULES, board: 'x', shape: 'rectangle', seed, avoidPlaces: first });
      expect(used(next.state).filter((id) => first.includes(id))).toEqual([]);
    }
    expect(used(newGame({ players: seats(2), rules: RULES, board: 'x', shape: 'rectangle', seed: 1, avoidPlaces: PLACES.map(({ id }) => id) }).state)).toHaveLength(20);
  });

  it('starts everyone at tile 0 with the chosen money, a colour that follows the seat, and a clock', () => {
    const { state, events } = fresh(8, { startMoney: 40_000, minutes: 25 });
    expect(state.players.every(({ tile, money, out }) => tile === 0 && money === 40_000 && !out)).toBe(true);
    for (const { id, color } of state.players) expect(id).toBe(`p${color + 1}`);
    expect(events).toEqual([{ e: 'start', order: state.players.map(({ id }) => id) }, { e: 'turn', who: state.players[0].id }]);
    expect(state.ask).toEqual({ ask: 'roll', who: state.players[0].id, choose: false });
    expect([state.left, fresh(2, { minutes: null }).state.left]).toEqual([25 * 60_000, null]);
  });

  it('hides the luck from phones', () => expect('rng' in viewOf(fresh().state)).toBe(false));
});

describe('throwing and driving', () => {
  it('throws two fair dice with the look of the city, and drives that far', () => {
    const counts = Array(13).fill(0);
    for (let seed = 0; seed < 3000; seed += 1) {
      const { s, a } = table({ rng: seed * 7919 });
      const { events, s: after } = go(s, a, { a: 'roll' });
      const [dice] = only(events, 'dice');
      const [move] = only(events, 'move');
      counts[dice.total] += 1;
      expect(dice.dice).toHaveLength(2);
      expect(dice).toMatchObject({ who: a, skin: s.dice[s.tiles[0].city], total: dice.dice[0] + dice.dice[1], note: null });
      expect(move).toMatchObject({ from: 0, to: dice.total, steps: dice.total });
      expect(after).not.toBe(s);
    }
    expect(counts[7] / 3000).toBeGreaterThan(0.14);
    expect(counts[7] / 3000).toBeLessThan(0.195);
    expect(counts[2]).toBeGreaterThan(40);
    expect(counts[12]).toBeGreaterThan(40);
  });

  it('pays Rs 500 for every Gate passed or reached', () => {
    const { s } = table({ players: [{ tile: 5 }] });
    const past = Array.from({ length: 300 }, (_, rng) => go({ ...s, rng }, s.players[0].id, { a: 'roll' }));
    for (const { events } of past) {
      const total = only(events, 'dice')[0].total;
      expect(only(events, 'gate').length).toBeGreaterThanOrEqual(total >= 7 ? 2 : 1);
      expect(only(events, 'gate')).toHaveLength(only(events, 'bank').filter(({ why }) => why === 'gate').length);
      expect(only(events, 'gate')[0]).toEqual({ e: 'gate', who: s.players[0].id, city: s.tiles[6].city, amount: 500 });
    }
  });

  it('uses one waiting effect per throw: chosen number, then one die, then half', () => {
    const { s, a } = table({ players: [{ oneDie: true, halfRoll: true }] });
    const one = go(s, a, { a: 'roll' });
    expect(only(one.events, 'dice')[0]).toMatchObject({ note: 'oneDie' });
    expect(only(one.events, 'dice')[0].dice).toHaveLength(1);
    expect(player(one.s, a)).toMatchObject({ oneDie: false, halfRoll: true });
    for (let rng = 0; rng < 50; rng += 1) {
      const half = go(table({ rng, players: [{ halfRoll: true }] }).s, a, { a: 'roll' });
      const [dice] = only(half.events, 'dice');
      expect(dice).toMatchObject({ note: 'halfRoll', total: Math.ceil((dice.dice[0] + dice.dice[1]) / 2) });
      expect(player(half.s, a).halfRoll).toBe(false);
    }
    const picked = table({ ask: { ask: 'roll', who: a, choose: true }, players: [{ chooseDie: true, oneDie: true }] });
    expect(refuse(picked.s, a, { a: 'roll' })).toBe('step');
    for (const n of [0, 7, 2.5, '3', undefined, NaN]) expect(refuse(picked.s, a, { a: 'choose', n })).toBe('bad');
    const chosen = go(picked.s, a, { a: 'choose', n: 4 });
    expect(only(chosen.events, 'dice')[0]).toMatchObject({ dice: [4], total: 4, note: 'choose' });
    expect(player(chosen.s, a)).toMatchObject({ tile: 4, chooseDie: false, oneDie: true });
    expect(refuse(table().s, a, { a: 'choose', n: 3 })).toBe('step');
  });
});

describe('buying and rent', () => {
  it('offers a free place, sells it, or lets it go', () => {
    const { s, a, b } = table();
    const [place] = placesIn(s, 'karachi');
    const { price } = placeById(place);
    const asked = landOn(s, tileOf(s, place));
    expect(asked.s.ask).toEqual({ ask: 'buy', who: a, place, price, canPay: true });
    const bought = go(asked.s, a, { a: 'buy' });
    expect(bought.s.deeds).toEqual({ [place]: { owner: a, level: 0 } });
    expect(player(bought.s, a).money).toBe(player(asked.s, a).money - price);
    expect(bought.events[0]).toEqual({ e: 'bought', who: a, place, price });
    const skipped = go(asked.s, a, { a: 'skip' });
    expect(skipped.kinds).toEqual(['skipped', 'turn']);
    expect(skipped.s.ask).toEqual({ ask: 'roll', who: b, choose: false });
    expect([refuse(asked.s, a, { a: 'roll' }), refuse(asked.s, b, { a: 'buy' }), refuse(s, a, { a: 'buy' }), refuse(s, a, { a: 'skip' })]).toEqual(['step', 'turn', 'step', 'step']);
  });

  it('does not sell to someone who cannot pay', () => {
    const { s, a } = table({ players: [{ money: 100 }] });
    const asked = landOn(s, tileOf(s, placesIn(s, 'multan')[3]));
    expect(asked.s.ask).toMatchObject({ canPay: false });
    expect(refuse(asked.s, a, { a: 'buy' })).toBe('money');
  });

  it('works out rent from price, upgrades and city power', () => {
    const { s, a, b } = table();
    const four = placesIn(s, 'lahore');
    const last = four[3];
    const { price } = placeById(last);
    const rent = (count: number, level: Deed['level']) => rentFor({ ...s, deeds: { ...deeds(a, four), ...deeds(b, four.slice(-count), level) } }, last);
    expect([1, 2, 3, 4].map((count) => rent(count, 0))).toEqual([1, 1.5, 2, 3].map((power) => tens(price * 0.12 * power)));
    expect(rentFor(s, last)).toBe(rent(1, 0));
    const levels = ([0, 1, 2, 3] as const).map((level) => rent(2, level));
    levels.slice(1).forEach((value, i) => expect(value / levels[i]).toBeGreaterThan(1.4));
    for (const { id, price: full } of PLACES) {
      expect(upgradePrice({ rules: RULES }, id)).toBe(full / 2);
      for (const level of [0, 1] as const) expect(Number.isInteger(sellValue({ ...s, deeds: deeds(a, [id], level) }, id))).toBe(true);
    }
  });

  it('takes rent by itself, names its size and builds a streak', () => {
    const { s, a, b } = table({ players: [{ streak: 4 }, { streak: 1 }] });
    const four = placesIn(s, 'islamabad');
    const visit = (owned: string[], level: Deed['level'], place: string) => landOn({ ...s, deeds: deeds(b, owned, level) }, tileOf(s, place));
    const small = visit([four[0]], 0, four[0]);
    const [rent] = only(small.events, 'rent');
    expect(rent).toEqual({ e: 'rent', from: a, to: b, place: four[0], amount: rentFor({ ...s, deeds: deeds(b, [four[0]]) }, four[0]), size: 'small', streak: 2 });
    expect([player(small.s, a).streak, player(small.s, b).streak]).toEqual([0, 2]);
    expect(player(small.s, b).money).toBe(25_000 + rent.amount);
    expect(only(visit(four, 0, four[3]).events, 'rent')[0].size).toBe('big');
    expect(only(visit(four, 3, four[3]).events, 'rent')[0].size).toBe('tabahi');
  });

  it('lets owners rest on their own place', () => {
    const { s, a } = table({}, 3, { trades: false });
    const [place] = placesIn(s, 'lahore');
    expect(landOn({ ...s, deeds: deeds(a, [place]) }, tileOf(s, place)).kinds).toEqual(['dice', 'move', 'turn']);
  });

  it('cheers for a whole city', () => {
    const { s, a } = table();
    const four = placesIn(s, 'faisalabad');
    const asked = landOn({ ...s, deeds: deeds(a, four.slice(1)) }, tileOf(s, four[0]));
    expect(only(go(asked.s, a, { a: 'buy' }).events, 'cityFull')).toEqual([{ e: 'cityFull', who: a, city: 'faisalabad' }]);
  });

  it('raises rents after the chosen time, only between rounds, and says so each time', () => {
    const { s } = table();
    const [place] = placesIn(s, 'lahore');
    const normal = tens(placeById(place).price * 0.12);
    /** Everyone does as little as possible until the next round. */
    const round = (from: GameState) => {
      let [now, seen] = [from, [] as GameEvent[]];
      while (now.round === from.round) {
        const next = autoAction(now)!;
        const done = go(now, next.who, next.action.a === 'buy' ? { a: 'skip' } : next.action);
        [now, seen] = [done.s, [...seen, ...done.events]];
      }
      return { now, said: only(seen, 'mehngai') };
    };
    const after = (riseAfter: number | null, minutes: number): GameState => tick({ ...s, left: null, rules: { ...s.rules, minutes: null, riseAfter } }, minutes * 60_000).state;

    expect(round(after(30, 29)).said).toEqual([]);
    expect(round(after(null, 500)).now.rise).toBe(0);
    const late = after(30, 34);
    expect(rentFor(late, place)).toBe(normal);
    const { now, said } = round(late);
    expect(said).toEqual([{ e: 'mehngai', percent: 60, first: true }]);
    expect(rentFor(now, place)).toBe(tens(placeById(place).price * 0.12 * 1.6));
    const later = round(tick(now, 120_000).state);
    expect([later.said, later.now.rise]).toEqual([[{ e: 'mehngai', percent: 90, first: false }], 90]);
  });
});

describe('upgrades', () => {
  const ready = (count: number, level: Deed['level'] = 0, money = 25_000) => {
    const { s, a } = table({ players: [{ money, qabzaUsed: true }] });
    const mine = placesIn(s, 'multan').slice(0, count);
    return { a, mine, ...landOn({ ...s, deeds: deeds(a, mine, level) }, tileOf(s, mine[0])) };
  };
  it('needs two places in the city and allows one upgrade per turn', () => {
    expect(ready(1).s.ask.ask).toBe('roll');
    const { s, a, mine } = ready(2);
    expect(s.ask).toEqual({ ask: 'end', who: a, upgrades: mine, qabza: [] });
    const built = go(s, a, { a: 'upgrade', place: mine[1] });
    expect(built.events[0]).toEqual({ e: 'upgrade', who: a, place: mine[1], level: 1, price: upgradePrice({ rules: RULES }, mine[1]) });
    expect(built.s.deeds[mine[1]]).toEqual({ owner: a, level: 1 });
    expect(built.s.ask.ask).toBe('roll');
    expect(built.s.ask.who).not.toBe(a);
    expect(refuse({ ...s, upgraded: true, ask: { ask: 'end', who: a, upgrades: [], qabza: [] } }, a, { a: 'upgrade', place: mine[0] })).toBe('place');
  });
  it('stops at level 3, at an empty pocket, and at places of others', () => {
    expect(ready(2, 3).s.ask.ask).toBe('roll');
    expect(ready(2, 2).s.ask).toMatchObject({ upgrades: expect.arrayContaining([expect.any(String)]) });
    expect(ready(2, 0, 100).s.ask.ask).toBe('roll');
    const { s, a } = ready(2);
    for (const place of [placesIn(s, 'lahore')[0], 'nowhere', '__proto__', undefined, {}]) expect(refuse(s, a, { a: 'upgrade', place })).toBe('place');
    expect(refuse(table().s, a, { a: 'upgrade', place: 'x' })).toBe('step');
  });
});

describe('special tiles', () => {
  const visit = (special: SpecialId, setup: Setup = {}, rules: Partial<Rules> = {}) => {
    const made = table(setup, 3, rules);
    return { ...made, ...landOn(made.s, specialTile(made.s, special)) };
  };
  it('Chai Dhaba gives Rs 300', () => {
    const { s, a, events } = visit('chai');
    expect(events.slice(2, 4)).toEqual([{ e: 'special', who: a, special: 'chai' }, { e: 'bank', who: a, amount: 300, why: 'chai' }]);
    expect(player(s, a).money).toBe(25_300);
  });

  it('Rishta Aunty collects Rs 200, but never more than someone has', () => {
    const { s, a, b, c, events } = visit('rishta', { players: [{}, { money: 50 }, {}] });
    expect(only(events, 'pay')).toEqual([{ e: 'pay', from: b, to: a, amount: 50, why: 'rishta' }, { e: 'pay', from: c, to: a, amount: 200, why: 'rishta' }]);
    expect(cash(s)).toEqual([25_250, 0, 24_800]);
  });

  it('Committee gives the whole pot to one player, and anyone can win', () => {
    const winners = new Set<string>();
    for (let rng = 0; rng < 60; rng += 1) {
      const { s, events } = visit('committee', { rng, players: [{}, { money: 100 }, {}] });
      const [spin] = only(events, 'committee');
      expect(spin.pot).toBe(700);
      winners.add(spin.winner);
      expect(cash(s).reduce((x, y) => x + y, 0)).toBe(50_100);
      expect(player(s, spin.winner).money).toBeGreaterThanOrEqual(700);
    }
    expect(winners.size).toBe(3);
  });

  it('Police Naka hides one free, one fine and one missed turn', () => {
    const seen = new Set<string>();
    for (let rng = 0; rng < 60; rng += 1) {
      const { s, a, b } = visit('naka', { rng }, { trades: false });
      expect(s.ask).toEqual({ ask: 'paper', who: a });
      const n = rng % 3;
      const { s: after, events } = go(s, a, { a: 'paper', n });
      const [paper] = only(events, 'paper');
      expect([...paper.papers].sort()).toEqual(['fine', 'free', 'wait']);
      expect([paper.picked, paper.result]).toEqual([n, paper.papers[n]]);
      seen.add(`${n}${paper.result}`);
      expect(player(after, a)).toMatchObject({ money: paper.result === 'fine' ? 24_500 : 25_000, wait: paper.result === 'wait' ? 1 : 0 });
      expect(after.ask.who).toBe(b);
    }
    expect(seen.size).toBe(9);
    const { s, a } = visit('naka');
    for (const n of [-1, 3, 0.5, '1', null]) expect(refuse(s, a, { a: 'paper', n })).toBe('bad');
    expect(refuse(table().s, a, { a: 'paper', n: 1 })).toBe('step');
  });

  it('a missed turn is skipped once', () => {
    const { s, b, c } = table({ players: [{}, { wait: 1 }, {}] }, 3, { trades: false });
    const chai = specialTile(s, 'chai');
    const first = landOn(s, chai);
    expect(first.events.slice(-2)).toEqual([{ e: 'missed', who: b }, { e: 'turn', who: c }]);
    const second = landOn(landOn(first.s, chai).s, chai);
    expect(second.s.players[1].wait).toBe(0);
    expect(second.s.ask.who).toBe(b);
  });

  it.each([0, 1, 2])('Load Shedding by player %i stops rent for exactly one full round', (turn) => {
    const { s } = table({ turn }, 3, { trades: false });
    const [place] = placesIn(s, 'karachi');
    const owner = s.players[(turn + 1) % 3].id;
    let now = landOn({ ...s, deeds: deeds(owner, [place]), players: s.players.map((item) => ({ ...item, qabzaUsed: true })) }, specialTile(s, 'loadshedding'));
    expect(only(now.events, 'dark')).toEqual([{ e: 'dark', on: true }]);
    for (let i = 1; i <= 2; i += 1) {
      expect(now.s.darkUntil).not.toBeNull();
      const visitor = now.s.players[now.s.turn].id;
      now = landOn(now.s, tileOf(s, place));
      if (visitor !== owner) expect(only(now.events, 'noRent')).toEqual([{ e: 'noRent', who: visitor, place, why: 'dark' }]);
      expect(only(now.events, 'rent')).toEqual([]);
    }
    expect(only(now.events, 'dark')).toEqual([{ e: 'dark', on: false }]);
    expect([now.s.turn, now.s.darkUntil]).toEqual([turn, null]);
    expect(only(landOn(now.s, tileOf(s, place)).events, 'rent')).toHaveLength(1);
  });
});

describe('city cards', () => {
  const START = 25_500; // The Gate itself pays Rs 500 on the way in.
  const plain = (setup: Setup = {}, count = 3) => table({ ...setup, players: Array.from({ length: count }, (_, i) => ({ qabzaUsed: true, ...setup.players?.[i] })) }, count, { trades: false });

  it('has a test for every card', () => {
    const tested = ['money', 'step', 'nextGate', 'giveAll', 'takeAll', 'payPoorest', 'pickPayer', 'perPlace', 'perUpgrade', 'oneDie', 'halfRoll', 'chooseDie', 'noRent', 'freeRent', 'hostVisitor', 'swapRandom', 'again'];
    expect([...new Set(CARDS.map(({ effect }) => effect.do))].sort()).toEqual(tested.sort());
  });

  it.each(CARDS.flatMap((card) => (card.effect.do === 'money' ? [[card.id, card.effect.amount] as const] : [])))('%s changes money by %i', (id, amount) => {
    const { s, a, b } = plain();
    const result = drawCard(s, id);
    expect(cash(result.s)).toEqual([START + amount, 25_000, 25_000]);
    expect(only(result.events, 'bank').at(-1)).toEqual({ e: 'bank', who: a, amount, why: 'card' });
    expect(result.s.ask.who).toBe(b);
  });

  it.each(CARDS.flatMap((card) => (card.effect.do === 'step' ? [[card.id, card.effect.by] as const] : [])))('%s drives %i and uses the tile there', (id, by) => {
    const { s, a } = plain();
    const gate = gateTile(s, cardById(id).city);
    const { s: after, events } = drawCard(s, id);
    const moves = only(events, 'move');
    const to = wrap(gate + by);
    expect(moves[1]).toEqual({ e: 'move', who: a, from: gate, to, steps: by });
    expect(only(events, 'gate')).toHaveLength(by > 6 ? 2 : 1);
    const tile = s.tiles[to];
    if (tile.kind === 'place') expect(after.ask).toMatchObject({ ask: 'buy', who: a, place: tile.place });
    else expect(only(events, 'special')).toHaveLength(1);
  });

  it('karachi-kashti sails to the next Gate and draws there too', () => {
    const { s } = plain();
    const { events } = drawCard(s, 'karachi-kashti');
    expect(only(events, 'move')[1]).toMatchObject({ steps: 6, to: wrap(gateTile(s, 'karachi') + 6) });
    expect(only(events, 'card').length).toBeGreaterThanOrEqual(2);
    expect(only(events, 'gate').length).toBeGreaterThanOrEqual(2);
  });

  it('lahore-mehmaan gives everyone Rs 200', () => expect(cash(drawCard(plain().s, 'lahore-mehmaan').s)).toEqual([START - 400, 25_200, 25_200]));
  it.each([['karachi-scene', 200], ['faisalabad-hans', 100]])('%s takes from everyone what they have, up to %i', (id, amount) => {
    expect(cash(drawCard(plain({ players: [{}, {}, { money: 30 }] }).s, id).s)).toEqual([START + amount + 30, 25_000 - amount, 0]);
  });

  it('faisalabad-ulti pays the poorest, counting what they own', () => {
    const { s, c } = plain({ players: [{}, { money: 24_000 }, { money: 24_500 }] });
    expect(cash(drawCard(s, 'faisalabad-ulti').s)).toEqual([START - 300, 24_300, 24_500]);
    expect(player(drawCard({ ...s, deeds: deeds(s.players[1].id, [placesIn(s, 'lahore')[0]]) }, 'faisalabad-ulti').s, c).money).toBe(24_800);
  });

  it('faisalabad-jugat lets the player choose who pays', () => {
    const { s, a, b, c } = plain({ players: [{}, {}, { money: 120 }] });
    const asked = drawCard(s, 'faisalabad-jugat');
    expect(asked.s.ask).toEqual({ ask: 'pick', who: a, amount: 300, from: [b, c] });
    for (const who of [a, 'nobody', undefined, {}]) expect(refuse(asked.s, a, { a: 'pick', who })).toBe('who');
    expect(refuse(asked.s, b, { a: 'pick', who: c })).toBe('turn');
    expect(refuse(s, a, { a: 'pick', who: b })).toBe('step');
    expect(only(go(asked.s, a, { a: 'pick', who: b }).events, 'pay')).toEqual([{ e: 'pay', from: b, to: a, amount: 300, why: 'pick' }]);
    expect(cash(go(asked.s, a, { a: 'pick', who: c }).s)).toEqual([START + 120, 25_000, 0]);
    // With one rival there is nothing to choose.
    expect(cash(drawCard(plain({}, 2).s, 'faisalabad-jugat').s)).toEqual([START + 300, 24_700]);
  });

  it('multan-aam pays for places and islamabad-notice charges for upgrades', () => {
    const { s, a } = plain();
    const owned = { ...s, upgraded: true, deeds: { ...deeds(a, placesIn(s, 'lahore').slice(0, 1), 3), ...deeds(a, placesIn(s, 'karachi').slice(0, 1), 2), ...deeds(a, placesIn(s, 'multan').slice(0, 1)) } };
    expect(cash(drawCard(owned, 'multan-aam').s)[0]).toBe(START + 450);
    expect(cash(drawCard(owned, 'islamabad-notice').s)[0]).toBe(START - 1000);
    expect(cash(drawCard(s, 'multan-aam').s)[0]).toBe(START);
    expect(cash(drawCard(s, 'islamabad-notice').s)[0]).toBe(START);
  });

  it.each([['lahore-smog', 'oneDie'], ['karachi-traffic', 'halfRoll'], ['multan-aaram', 'chooseDie'], ['islamabad-khali', 'freeRent'], ['multan-mehmaan', 'hostVisitor']] as const)('%s is remembered as %s', (id, flag) => {
    const { s, a } = plain();
    expect(player(drawCard(s, id).s, a)[flag]).toBe(true);
  });

  it('multan-aaram asks for a number on the next turn', () => {
    const { s, a } = plain();
    const chai = specialTile(s, 'chai');
    const back = landOn(landOn(drawCard(s, 'multan-aaram').s, chai).s, chai);
    expect(back.s.ask).toEqual({ ask: 'roll', who: a, choose: true });
  });

  it('islamabad-khali makes one rent free, and only when there is rent', () => {
    const { s, a, b } = plain({ players: [{ freeRent: true }] });
    const [place] = placesIn(s, 'lahore');
    const owned = { ...s, deeds: deeds(b, [place]) };
    const dark = landOn({ ...owned, darkUntil: 5 }, tileOf(s, place));
    expect(only(dark.events, 'noRent')[0].why).toBe('dark');
    expect(player(dark.s, a).freeRent).toBe(true);
    const free = landOn(owned, tileOf(s, place));
    expect(only(free.events, 'noRent')).toEqual([{ e: 'noRent', who: a, place, why: 'free' }]);
    expect(player(free.s, a)).toMatchObject({ freeRent: false, money: 25_000 });
  });

  it('multan-mehmaan lets one visitor stay free and pays the owner double', () => {
    const { s, a, b } = plain({ players: [{ freeRent: true }, { hostVisitor: true }] });
    const [place] = placesIn(s, 'lahore');
    const { s: after, events } = landOn({ ...s, deeds: deeds(b, [place]) }, tileOf(s, place));
    expect(only(events, 'noRent')[0].why).toBe('visitor');
    expect(cash(after)).toEqual([25_000, 25_000 + rentFor(s, place) * 2, 25_000]);
    expect([player(after, a).freeRent, player(after, b).hostVisitor]).toEqual([true, false]);
  });

  it('karachi-bijli stops only the Karachi rent of that player, for one full round', () => {
    const { s, a, b } = plain();
    const [karachi, lahore] = [placesIn(s, 'karachi')[0], placesIn(s, 'lahore')[0]];
    const owned = { ...s, deeds: deeds(a, [karachi, lahore]) };
    const cut = drawCard(owned, 'karachi-bijli').s;
    expect(player(cut, a).noRent).toEqual({ city: 'karachi', until: 2 });
    expect(only(landOn(cut, tileOf(s, lahore)).events, 'rent')).toHaveLength(1);
    const visit = landOn(cut, tileOf(s, karachi));
    expect(only(visit.events, 'noRent')).toEqual([{ e: 'noRent', who: b, place: karachi, why: 'bijli' }]);
    const second = landOn(visit.s, tileOf(s, karachi));
    expect(only(second.events, 'noRent')).toHaveLength(1);
    expect(player(second.s, a).noRent).toBeNull();
  });

  it('multan-aandhi swaps two players and uses the new tile', () => {
    const { s, a } = plain({ players: [{}, { tile: 8 }, { tile: 8 }] });
    const place = s.tiles[8];
    const { s: after, events } = drawCard(s, 'multan-aandhi');
    const [mine, theirs] = only(events, 'fly');
    expect(mine).toEqual({ e: 'fly', who: a, to: 8 });
    expect(theirs.to).toBe(gateTile(s, 'multan'));
    expect(player(after, theirs.who).tile).toBe(gateTile(s, 'multan'));
    expect(after.ask).toMatchObject({ ask: 'buy', place: place.kind === 'place' ? place.place : '' });
    // Nothing to swap when everyone is on the same tile.
    const gate = gateTile(s, 'multan');
    expect(only(drawCard(plain({ players: [{}, { tile: gate }, { tile: gate }] }).s, 'multan-aandhi').events, 'fly')).toEqual([]);
  });

  it('islamabad-protocol gives the same player another turn', () => {
    const { s, a } = plain();
    const { s: after, events } = drawCard({ ...s, upgraded: true }, 'islamabad-protocol');
    expect(events.at(-1)).toEqual({ e: 'turn', who: a });
    expect(after).toMatchObject({ ask: { ask: 'roll', who: a }, turn: 0, round: 1, upgraded: false });
    expect(drawCard({ ...s, left: 0 }, 'islamabad-protocol').s.ask.ask).toBe('over');
  });

  it('never chains cards for ever', () => {
    let longest = 0;
    for (let rng = 0; rng < 20_000; rng += 1) {
      const { s } = plain({ rng, players: [{}, { tile: 6 }, { tile: 12 }] });
      const { events } = landOn(s, gateTile(s, 'karachi'));
      longest = Math.max(longest, only(events, 'card').length);
    }
    expect(longest).toBeGreaterThan(1);
    expect(longest).toBeLessThanOrEqual(4);
  });
});

describe('running out of money', () => {
  const broke = (money: number, mine: number, level: Deed['level'] = 0) => {
    const { s, a, b, c } = table({ players: [{ money }] }, 3, { trades: false });
    const [four, my] = [placesIn(s, 'islamabad'), placesIn(s, 'lahore').slice(0, mine)];
    const owned: GameState = { ...s, deeds: { ...deeds(b, four, 3), ...deeds(a, my, level) } };
    return { a, b, c, my, rent: rentFor(owned, four[3]), place: four[3], ...landOn(owned, tileOf(s, four[3])) };
  };

  it('asks for a sale, one upgrade at a time and then the place, at half price', () => {
    const { s, a, b, my, rent, place, events } = broke(rent0() - 100, 2, 1);
    expect(only(events, 'broke')).toEqual([{ e: 'broke', who: a, owed: rent }]);
    expect(s.ask).toMatchObject({ ask: 'raise', who: a, owed: rent, to: b, debt: { why: 'rent', place } });
    const sold = go(s, a, { a: 'sell', place: my[0] });
    expect(sold.events[0]).toEqual({ e: 'sold', who: a, place: my[0], level: 1, amount: upgradePrice({ rules: RULES }, my[0]) / 2 });
    expect(sold.s.deeds[my[0]]).toEqual({ owner: a, level: 0 });
    // That was enough, so the rent is paid at once.
    expect(only(sold.events, 'rent')[0]).toMatchObject({ amount: rent, size: 'tabahi' });
    expect(player(sold.s, a).money).toBe(upgradePrice({ rules: RULES }, my[0]) / 2 - 100);
  });
  const rent0 = (): number => {
    const { s } = table();
    const four = placesIn(s, 'islamabad');
    return rentFor({ ...s, deeds: deeds(s.players[1].id, four, 3) }, four[3]);
  };

  it('refuses anything else while money is owed', () => {
    const { s, a, b, my, place } = broke(0, 2);
    for (const action of [{ a: 'done' }, { a: 'roll' }]) expect(refuse(s, a, action)).toBe('step');
    for (const target of [place, 'nowhere', '__proto__', undefined, {}, Object.create(null)]) expect(refuse(s, a, { a: 'sell', place: target })).toBe('place');
    expect(refuse(s, b, { a: 'sell', place: my[0] })).toBe('turn');
    expect(refuse(table().s, a, { a: 'sell', place: my[0] })).toBe('step');
  });

  it('puts a player out when nothing is left, and the owner gets the rest', () => {
    const { s, a, b, my } = broke(70, 1);
    const end = go(s, a, { a: 'sell', place: my[0] });
    const half = placeById(my[0]).price / 2;
    expect(end.events[0]).toEqual({ e: 'sold', who: a, place: my[0], level: 0, amount: half });
    expect(end.kinds).toEqual(['sold', 'rent', 'bankrupt', 'turn']);
    expect(only(end.events, 'rent')[0].amount).toBe(half + 70);
    expect(player(end.s, a)).toMatchObject({ out: true, money: 0 });
    expect(player(end.s, b).money).toBe(25_000 + half + 70);
    expect(Object.values(end.s.deeds).some(({ owner }) => owner === a)).toBe(false);
    expect(end.s.ask.who).toBe(b);
    expect([refuse(end.s, a, { a: 'roll' }), worthOf(end.s, a)]).toEqual(['who', 0]);
    // The turn never comes back to someone who is out.
    const chai = specialTile(s, 'chai');
    const next = landOn(landOn({ ...end.s, deeds: {} }, chai).s, chai);
    expect(next.s.players[next.s.turn].id).toBe(b);
  });

  it('goes straight out with nothing to sell, and the last one standing wins', () => {
    const { s, a, b } = table({ players: [{ money: 10 }] }, 2);
    const four = placesIn(s, 'islamabad');
    const { s: after, kinds } = landOn({ ...s, deeds: deeds(b, four, 3) }, tileOf(s, four[3]));
    expect(kinds.slice(2)).toEqual(['broke', 'rent', 'bankrupt', 'over']);
    expect(after.ranking!.map(({ id }) => id)).toEqual([b, a]);
    expect(after.ranking![0].worth).toBe(worthOf(after, b));
    expect(after.ask).toEqual({ ask: 'over', who: null });
    expect(refuse(after, b, { a: 'roll' })).toBe('over');
  });

  it('shares a debt to everyone fairly, even when it cannot be paid in full', () => {
    const { s, b, c } = table({ players: [{ money: 0 }] }, 3, { trades: false });
    // The Gate pays Rs 500 on the way in, which leaves Rs 101 for a debt of 400.
    const start = { ...s, players: s.players.map((item, i) => (i ? item : { ...item, money: 101 - 500 })) };
    const { s: after, events } = drawCard(start, 'lahore-mehmaan');
    expect(only(events, 'pay').map(({ to, amount }) => [to, amount])).toEqual([[b, 51], [c, 50]]);
    expect(after.players[0].out).toBe(true);
  });
});

describe('Qabza', () => {
  const ready = (setup: Setup = {}) => {
    const { s, a, b, c } = table(setup, 3, { trades: false });
    const [place, built] = placesIn(s, 'multan');
    return { a, b, c, place, built, ...landOn({ ...s, deeds: { ...deeds(b, [place]), ...deeds(b, [built], 1) } }, specialTile(s, 'chai')) };
  };
  it('is offered only for bare places of rivals, once, with double the price in hand', () => {
    const { s, a, place, built } = ready();
    expect(s.ask).toEqual({ ask: 'end', who: a, upgrades: [], qabza: [place] });
    expect(refuse(s, a, { a: 'qabza', place: built })).toBe('place');
    expect(ready({ players: [{ qabzaUsed: true }] }).s.ask.ask).toBe('roll');
    const double = placeById(place).price * 2;
    expect(ready({ players: [{ money: double - 301 }] }).s.ask.ask).toBe('roll');
    expect(ready({ players: [{ money: double - 300 }] }).s.ask.ask).toBe('end');
    expect(refuse(table().s, a, { a: 'qabza', place })).toBe('step');
  });

  it('is settled by one die each, and a tie goes to the owner', () => {
    const results = { won: 0, lost: 0, tie: 0 };
    for (let rng = 0; rng < 600; rng += 1) {
      const { s, a, b, c, place } = ready();
      const { price } = placeById(place);
      const duel = go({ ...s, rng: rng * 104_729 }, a, { a: 'qabza', place });
      expect(duel.events).toEqual([{ e: 'qabza', who: a, owner: b, place }]);
      expect(duel.s.ask).toEqual({ ask: 'duel', who: a, owner: b, place, rolls: { [a]: null, [b]: null } });
      const [first, second] = rng % 2 ? [a, b] : [b, a];
      const half = go(duel.s, first, { a: 'roll' });
      expect([refuse(half.s, first, { a: 'roll' }), refuse(half.s, c, { a: 'roll' }), refuse(half.s, second, { a: 'done' })]).toEqual(['step', 'turn', 'step']);
      const { s: after, events } = go(half.s, second, { a: 'roll' });
      const [{ won, rolls }] = only(events, 'qabzaEnd');
      expect(won).toBe(rolls[a] > rolls[b]);
      results[won ? 'won' : rolls[a] === rolls[b] ? 'tie' : 'lost'] += 1;
      expect(only(events, 'pay')).toEqual([{ e: 'pay', from: a, to: b, amount: won ? price * 2 : 1000, why: 'qabza' }]);
      expect(after.deeds[place]).toEqual({ owner: won ? a : b, level: 0 });
      expect(player(after, a).qabzaUsed).toBe(true);
    }
    expect(results.won / 600).toBeGreaterThan(0.35);
    expect(results.won / 600).toBeLessThan(0.48);
    expect(results.tie).toBeGreaterThan(50);
  });
});

describe('trades', () => {
  const none = { money: 0, places: [] as string[] };
  const market = (rules: Partial<Rules> = {}, setup: Setup = {}) => {
    const made = table(setup, 3, rules);
    const [mine, theirs] = [placesIn(made.s, 'lahore'), placesIn(made.s, 'karachi')];
    const s: GameState = { ...made.s, deeds: { ...deeds(made.a, mine.slice(0, 1), 2), ...deeds(made.b, theirs.slice(0, 2)) } };
    return { ...made, s, mine, theirs };
  };

  it('swaps places, upgrades and money, and counts for both', () => {
    const { s, a, b, mine, theirs } = market();
    const trade = { from: a, to: b, give: { money: 500, places: [mine[0]] }, get: { money: 200, places: theirs.slice(0, 2) } };
    const asked = go(s, a, { a: 'offer', to: b, give: trade.give, get: trade.get });
    expect(asked.events).toEqual([{ e: 'offer', trade: { ...trade, left: TRADE_MS } }]);
    expect([refuse(asked.s, a, { a: 'roll' }), refuse(asked.s, a, { a: 'answer', yes: true }), refuse(asked.s, b, { a: 'withdraw' }), refuse(asked.s, b, { a: 'answer', yes: 1 })]).toEqual(['trade', 'trade', 'trade', 'bad']);
    const done = go(asked.s, b, { a: 'answer', yes: true });
    expect(done.events[0]).toMatchObject({ e: 'offerEnd', how: 'done' });
    expect(done.s.deeds).toEqual({ [mine[0]]: { owner: b, level: 2 }, [theirs[0]]: { owner: a, level: 0 }, [theirs[1]]: { owner: a, level: 0 } });
    expect(cash(done.s)).toEqual([24_700, 25_300, 25_000]);
    expect(done.s.players.map(({ trades }) => trades)).toEqual([1, 1, 0]);
    expect(done.s).toMatchObject({ trade: null, ask: { ask: 'roll', who: a } });
  });

  it('can be refused, withdrawn or forgotten, and then nothing changes', () => {
    const { s, a, b } = market();
    const asked = go(s, a, { a: 'offer', to: b, give: { money: 900, places: [] }, get: none });
    const ends = [go(asked.s, b, { a: 'answer', yes: false }), go(asked.s, a, { a: 'withdraw' }), tick(freeze(asked.s), TRADE_MS)];
    expect(ends.map(({ events }) => only(events, 'offerEnd')[0].how)).toEqual(['refused', 'withdrawn', 'timeout']);
    for (const end of ends) expect('s' in end ? end.s : end.state).toEqual({ ...s, trade: null, offers: 1 });
    expect([refuse(s, b, { a: 'answer', yes: true }), refuse(s, a, { a: 'answer', yes: true }), refuse(s, a, { a: 'withdraw' })]).toEqual(['turn', 'step', 'step']);
  });

  it('allows two offers in a turn, because the clock stops for each one', () => {
    const { s, a, b } = market();
    const ask: Action = { a: 'offer', to: b, give: { money: 5, places: [] }, get: none };
    const again = (state: GameState) => go(go(state, a, ask).s, b, { a: 'answer', yes: false }).s;
    expect(refuse(again(again(s)), a, ask)).toBe('busy');
  });

  it('refuses every unfair or broken offer', () => {
    const { s, a, b, mine, theirs } = market();
    const offer = (give: unknown, get: unknown, to: unknown = b, state = s) => refuse(state, a, { a: 'offer', to, give, get });
    expect(offer(none, none)).toBe('empty');
    expect([offer({ money: 25_001, places: [] }, none), offer(none, { money: 25_001, places: [] })]).toEqual(['money', 'money']);
    for (const money of [-1, 1.5, NaN, Infinity, '5', null]) expect(offer({ money, places: [] }, none)).toBe('bad');
    for (const places of [null, 'x', { length: 1 }, [null], new Array(2), [mine[0], mine[0]], Array(99).fill(mine[0])]) expect(offer({ money: 0, places }, none)).toBe('bad');
    for (const places of [[theirs[0]], [mine[1]], ['__proto__']]) expect(offer({ money: 0, places }, none)).toBe('place');
    expect(offer(none, { money: 0, places: [mine[0]] })).toBe('place');
    expect([offer(null, none), offer(none, 5)]).toEqual(['bad', 'bad']);
    for (const to of [a, 'nobody', null, '__proto__']) expect(offer({ money: 5, places: [] }, none, to)).toBe('who');
    expect(offer({ money: 5, places: [] }, none, b, { ...s, players: s.players.map((item) => (item.id === b ? { ...item, out: true } : item)) })).toBe('who');
    expect(refuse(s, b, { a: 'offer', to: a, give: none, get: none })).toBe('empty');
    const buying = landOn(s, tileOf(s, mine[3]));
    expect(refuse(buying.s, a, { a: 'offer', to: b, give: { money: 5, places: [] }, get: none })).toBe('step');
  });

  it('obeys the setting and the limit of both players', () => {
    const gift: Action = { a: 'offer', to: '', give: { money: 5, places: [] }, get: none };
    const off = market({ trades: false });
    expect(refuse(off.s, off.a, { ...gift, to: off.b })).toBe('off');
    for (const players of [[{ trades: 1 }], [{}, { trades: 1 }]]) {
      const { s, a, b, c } = market({ tradeLimit: 1 }, { players });
      expect(refuse(s, a, { ...gift, to: b })).toBe('limit');
      expect(refuse(s, a, { ...gift, to: c })).toBe(players.length === 1 ? 'limit' : 'allowed');
    }
  });

  it('drops extra things a phone may send', () => {
    const { s, a, b } = market();
    const sent = { a: 'offer', to: b, give: { money: 5, places: [], hack: 1 }, get: { ...none, hack: 1 }, left: 9e9 } as unknown as Action;
    expect(JSON.stringify(go(s, a, sent).s.trade)).not.toMatch(/hack|9000000000/);
  });

  it('is allowed at the end of the turn, and cheers for a completed city', () => {
    const { s, a, b, mine } = market();
    const owned = { ...s, deeds: { ...deeds(a, mine.slice(0, 3)), ...deeds(b, mine.slice(3)) } };
    const end = landOn(owned, specialTile(s, 'chai'));
    expect(end.s.ask.ask).toBe('end');
    const asked = go(end.s, a, { a: 'offer', to: b, give: { money: 9000, places: [] }, get: { money: 0, places: [mine[3]] } });
    const done = go(asked.s, b, { a: 'answer', yes: true });
    expect(only(done.events, 'cityFull')).toEqual([{ e: 'cityFull', who: a, city: 'lahore' }]);
    expect(done.s.ask).toMatchObject({ ask: 'end', qabza: [], upgrades: mine });
  });
});

describe('who may start a trade, and when', () => {
  const none = { money: 0, places: [] as string[] };
  const gift = (to: string): Action => ({ a: 'offer', to, give: { money: 5, places: [] }, get: none });
  const setup = (rules: Partial<Rules> = {}, count = 3) => {
    const made = table({}, count, rules);
    const [mine, theirs] = [placesIn(made.s, 'lahore'), placesIn(made.s, 'karachi')];
    return { ...made, mine, theirs, s: { ...made.s, deeds: { ...deeds(made.a, mine.slice(0, 2)), ...deeds(made.b, theirs.slice(0, 2)) } } as GameState };
  };

  it('lets anyone start one, not only the player whose turn it is', () => {
    const { s, a, b, theirs } = setup();
    expect(go(s, b, gift(a)).s.trade).toMatchObject({ from: b, to: a });
    expect(go(s, b, { a: 'auction', place: theirs[0], floor: 300 }).s.auction).toMatchObject({ from: b, place: theirs[0] });
    expect(go(go(s, b, gift(a)).s, a, { a: 'answer', yes: true }).s.ask).toEqual(s.ask);
  });
  it('makes a player rest after starting one, but not the others', () => {
    const { s, a, b } = setup({ tradeRest: 2 });
    const after = go(go(s, a, gift(b)).s, b, { a: 'answer', yes: false }).s;
    expect([tradeStop(after, a), tradeStop(after, b)]).toEqual(['soon', null]);
    expect(refuse(after, a, gift(b))).toBe('soon');
    const later = (rounds: number) => tradeStop({ ...after, offers: 0, round: s.round + rounds }, a);
    expect([later(1), later(2)]).toEqual(['soon', null]);
  });
  it('counts all trades of a turn together, whoever started them', () => {
    const { s, a, b, c } = setup();
    let now: GameState = s;
    for (const [from, to] of [[a, b], [b, c]]) now = go(go(now, from, gift(to)).s, to, { a: 'answer', yes: false }).s;
    expect([a, b, c].map((id) => tradeStop(now, id))).toEqual(['busy', 'busy', 'busy']);
  });
  it('can forbid offers for places of others', () => {
    const { s, a, b, mine, theirs } = setup({ buyOffers: false });
    const buy: Action = { a: 'offer', to: b, give: { money: 900, places: [] }, get: { money: 0, places: [theirs[0]] } };
    expect(refuse(s, a, buy)).toBe('off');
    expect(refuse(setup().s, a, buy)).toBe('allowed');
    expect(refuse(s, a, { ...buy, give: { money: 0, places: [mine[0]] } })).toBe('allowed');
  });
  it('asks to sell on right after buying, only when the host wants that', () => {
    for (const tradeAfterBuy of [true, false]) {
      const { s, a, b, mine } = setup({ tradeAfterBuy });
      const buying = landOn({ ...s, players: s.players.map((item) => ({ ...item, qabzaUsed: true })), deeds: {} }, tileOf(s, mine[2]));
      const bought = go(buying.s, a, { a: 'buy' }).s;
      if (!tradeAfterBuy) {
        expect(bought.ask).toMatchObject({ ask: 'roll', who: b });
        continue;
      }
      expect(bought.ask).toEqual({ ask: 'end', who: a, upgrades: [], qabza: [], sell: mine[2] });
      const sold = go(go(bought, a, { a: 'auction', place: mine[2], floor: 100 }).s, b, { a: 'bid', amount: 700 });
      // Once it is sold there is nothing left to do, so the turn passes on.
      expect(go(sold.s, a, { a: 'sold' }).s.ask).toMatchObject({ ask: 'roll', who: b });
    }
  });
  it('lets someone in debt sell to others, but not give things away', () => {
    const made = setup({ tradeRest: 3 });
    const { a, b, c, mine, theirs } = made;
    const s: GameState = { ...made.s, players: made.s.players.map((item) => (item.id === a ? { ...item, money: 100, tradeFrom: 99 } : item)), ask: { ask: 'raise', who: a, owed: 900, to: b, debt: { why: 'rent', place: theirs[0] } } };
    expect(refuse(s, a, { a: 'offer', to: c, give: { money: 0, places: mine.slice(0, 1) }, get: none })).toBe('step');
    expect(refuse(s, a, { a: 'offer', to: c, give: { money: 5, places: mine.slice(0, 1) }, get: { money: 50, places: [] } })).toBe('step');
    expect(refuse(s, b, gift(c))).toBe('step');
    const sale = go(go(s, a, { a: 'auction', place: mine[0], floor: 100 }).s, c, { a: 'bid', amount: 1500 });
    const paid = go(sale.s, a, { a: 'sold' });
    expect(only(paid.events, 'rent')).toMatchObject([{ from: a, to: b, amount: 900 }]);
    expect(player(paid.s, a).money).toBe(700);
  });
});

describe('auctions', () => {
  const sale = (rules: Partial<Rules> = {}, setup: Setup = {}, count = 4) => {
    const made = table(setup, count, rules);
    const place = placesIn(made.s, 'multan')[0];
    const s: GameState = { ...made.s, deeds: deeds(made.a, [place], 2) };
    return { ...made, place, d: s.players[3]?.id, s, open: go(s, made.a, { a: 'auction', place, floor: 500 }).s };
  };

  it('goes to the highest bid when time runs out', () => {
    const { open, a, b, c, place } = sale();
    expect(open.auction).toEqual({ from: a, place, floor: 500, best: null, passed: [], left: AUCTION_MS, most: 75_000 });
    const first = go(open, b, { a: 'bid', amount: 500 });
    expect(first.events).toEqual([{ e: 'bid', who: b, amount: 500, auction: first.s.auction }]);
    const second = go(first.s, c, { a: 'bid', amount: 1200 });
    const end = tick(freeze(second.s), AUCTION_MS);
    expect(end.events).toEqual([{ e: 'auctionEnd', auction: second.s.auction, how: 'sold' }]);
    // Upgrades stay on it.
    expect(end.state.deeds[place]).toEqual({ owner: c, level: 2 });
    expect(cash(end.state)).toEqual([26_200, 25_000, 23_800, 25_000]);
    expect(end.state.players.map(({ trades }) => trades)).toEqual([1, 0, 1, 0]);
    expect(end.state).toMatchObject({ auction: null, ask: { ask: 'roll', who: a } });
  });
  it('gives time after every bid, but never goes on for ever', () => {
    const { open, b, c } = sale();
    let now = tick(open, AUCTION_MS - 1000).state;
    now = go(now, b, { a: 'bid', amount: 500 }).s;
    expect(now.auction!.left).toBe(BID_MS);
    let amount = 500;
    let spent = AUCTION_MS - 1000;
    while (now.auction) {
      now = tick(now, 5000).state;
      spent += 5000;
      amount += 100;
      if (now.auction) now = go(now, now.auction.best!.who === b ? c : b, { a: 'bid', amount }).s;
    }
    expect(spent).toBeLessThanOrEqual(80_000);
  });
  it('ends at once when nobody else can or wants to bid', () => {
    const { open, a, b, c, d } = sale();
    const passed = go(go(go(open, b, { a: 'bid', amount: 600 }).s, c, { a: 'pass' }).s, d, { a: 'pass' });
    expect(only(passed.events, 'auctionEnd')).toMatchObject([{ how: 'sold' }]);
    const nobody = [b, c, d].reduce((state, id) => go(state, id, { a: 'pass' }).s, open);
    expect(nobody).toMatchObject({ auction: null, deeds: open.deeds });
    const poor = sale({}, { players: [{}, { money: 900 }, { money: 400 }, { money: 400 }] });
    expect(go(poor.open, poor.b, { a: 'bid', amount: 900 }).s.auction).toBeNull();
    expect(go(open, a, { a: 'withdraw' }).events).toMatchObject([{ e: 'auctionEnd', how: 'withdrawn' }]);
  });
  it('lets someone who passed come back while it is open', () => {
    const { open, b, c } = sale();
    const back = go(go(go(open, b, { a: 'pass' }).s, c, { a: 'bid', amount: 500 }).s, b, { a: 'bid', amount: 900 }).s;
    expect(back.auction).toMatchObject({ best: { who: b, amount: 900 }, passed: [] });
  });
  it('refuses every broken request', () => {
    const { s, open, a, b, place } = sale();
    for (const target of ['nowhere', '__proto__', null, undefined, {}]) expect(refuse(s, a, { a: 'auction', place: target, floor: 500 })).toBe('place');
    expect(refuse(s, b, { a: 'auction', place, floor: 500 })).toBe('place');
    for (const floor of [0, 99, -5, 1.5, NaN, Infinity, '500', null]) expect(refuse(s, a, { a: 'auction', place, floor })).toBe('bad');
    expect(refuse(s, a, { a: 'auction', place, floor: 25_001 })).toBe('money');
    for (const amount of [0, 499, 500.5, NaN, Infinity, '900', null, undefined]) expect(refuse(open, b, { a: 'bid', amount })).toBe('bad');
    expect(refuse(open, b, { a: 'bid', amount: 25_001 })).toBe('money');
    const lead = go(open, b, { a: 'bid', amount: 500 }).s;
    expect([refuse(lead, b, { a: 'bid', amount: 900 }), refuse(lead, b, { a: 'pass' }), refuse(lead, a, { a: 'withdraw' }), refuse(open, a, { a: 'sold' }), refuse(open, a, { a: 'bid', amount: 900 }), refuse(open, a, { a: 'roll' })]).toEqual(['step', 'step', 'trade', 'trade', 'trade', 'trade']);
    expect(refuse(lead, s.players[2].id, { a: 'bid', amount: 500 + 100 - 1 })).toBe('bad');
    for (const action of [{ a: 'bid', amount: 900 }, { a: 'pass' }, { a: 'sold' }]) expect(refuse(s, a, action)).toBe('step');
  });
  it('obeys the trade limit of both sides', () => {
    const { open, s, a, b, c, d, place } = sale({ tradeLimit: 1 }, { players: [{}, { trades: 1 }] });
    expect(refuse(open, b, { a: 'bid', amount: 900 })).toBe('limit');
    // The one who may not trade is not waited for.
    expect(go(go(open, c, { a: 'pass' }).s, d, { a: 'pass' }).s.auction).toBeNull();
    expect(refuse({ ...s, players: s.players.map((item) => (item.id === a ? { ...item, trades: 1 } : item)) }, a, { a: 'auction', place, floor: 500 })).toBe('limit');
  });
});

describe('the end of a turn', () => {
  it('is skipped when there is nothing to do', () => {
    const after = (rules: Partial<Rules>, owner: number | null, setup: Setup = {}) => {
      const { s } = table({ ...setup, players: [{ qabzaUsed: true }] }, 3, rules);
      return landOn({ ...s, deeds: owner === null ? {} : deeds(s.players[owner].id, [placesIn(s, 'lahore')[0]]) }, specialTile(s, 'chai')).s.ask.ask;
    };
    expect(after({}, null)).toBe('roll');
    // Trades start from the place cards at any time, so they alone never hold up the turn.
    expect(after({}, 0)).toBe('roll');
    expect(after({}, 1)).toBe('roll');
    expect(after({ trades: false }, 1)).toBe('roll');
    expect(after({ tradeLimit: 0 }, 1)).toBe('roll');
  });
  it('passes on with done, and counts rounds', () => {
    const { s, a, b } = table({ turn: 2, deeds: {} });
    const end = landOn({ ...s, deeds: deeds(a, [placesIn(s, 'lahore')[0]]) }, specialTile(s, 'chai'));
    expect(refuse(end.s, b, { a: 'done' })).toBe('turn');
    expect(refuse(s, a, { a: 'done' })).toBe('step');
    const next = go(end.s, s.players[2].id, { a: 'done' });
    expect(next.s).toMatchObject({ turn: 0, round: 2, ask: { ask: 'roll', who: a } });
  });
});

describe('the clock', () => {
  it('warns once at five minutes and ends after the turn', () => {
    const { s, a, b } = table({ left: 6 * 60_000 }, 2, { trades: false });
    expect(tick(freeze(s), 30_000)).toMatchObject({ state: { left: 330_000 }, events: [] });
    const late = tick(s, 60_000);
    expect(late.events).toEqual([{ e: 'fiveLeft' }]);
    const up = tick(late.state, 999_999);
    expect([up.state.left, up.events, up.state.ask.ask]).toEqual([0, [], 'roll']);
    const richer = { ...up.state, players: up.state.players.map((item) => (item.id === b ? { ...item, money: 90_000 } : item)) };
    const end = landOn(richer, specialTile(s, 'chai'));
    expect(end.events.at(-1)).toEqual({ e: 'over', ranking: [{ id: b, worth: 90_000 }, { id: a, worth: 25_300 }] });
    expect(tick(end.s, 5000)).toEqual({ state: end.s, events: [] });
  });
  it('stands still while paused, during a trade, and without a time limit', () => {
    const { s, a, b } = table({ left: 60_000 });
    const paused = { ...s, paused: true };
    expect(tick(paused, 5000).state).toBe(paused);
    expect(refuse(paused, a, { a: 'roll' })).toBe('paused');
    const trading = go(s, a, { a: 'offer', to: b, give: { money: 5, places: [] }, get: { money: 0, places: [] } }).s;
    expect(tick(trading, TRADE_MS - 1000).state).toMatchObject({ left: 60_000, trade: { left: 1000 } });
    expect(tick(tick(trading, TRADE_MS - 1000).state, 1000).state).toMatchObject({ left: 60_000, trade: null });
    expect(tick({ ...s, left: null }, 5000).state.left).toBeNull();
    for (const ms of [0, -5, NaN]) expect(tick(s, ms).state).toBe(s);
  });
  it('ranks by everything owned, not only cash', () => {
    const { s, a, b } = table({ left: 0, players: [{ money: 24_000 }] }, 2, { trades: false });
    const four = placesIn(s, 'lahore').slice(0, 2);
    const owned = { ...s, deeds: deeds(a, four, 1), players: s.players.map((item) => ({ ...item, qabzaUsed: true })) };
    expect(worthOf(owned, a)).toBe(24_000 + four.reduce((sum, id) => sum + placeById(id).price * 1.5, 0));
    const end = landOn(owned, specialTile(s, 'loadshedding'));
    expect(end.s.ranking).toBeNull(); // The upgrade for this turn is still possible, so the turn is not over.
    expect(go(end.s, a, { a: 'done' }).s.ranking!.map(({ id }) => id)).toEqual([a, b]);
  });
});

describe('leaving', () => {
  it('gives places back to the bank and passes the turn on', () => {
    const { s, a, b } = table();
    const owned = freeze({ ...s, deeds: deeds(a, placesIn(s, 'lahore')) });
    const { state, events } = leave(owned, a);
    expect(events).toEqual([{ e: 'bankrupt', who: a, left: true }, { e: 'turn', who: b }]);
    expect(state.deeds).toEqual({});
    expect(player(state, a)).toMatchObject({ out: true, money: 0 });
    expect(leave(state, a)).toEqual({ state, events: [] });
    expect(leave(state, 'nobody').state).toBe(state);
    const last = leave(state, b);
    expect(last.state.ranking!.map(({ id }) => id)).toEqual([s.players[2].id, b, a]);
    expect(leave(last.state, s.players[2].id).state).toBe(last.state);
  });

  it('is safe in every step, for every player, in every size of game', () => {
    for (const count of [2, 3, 8]) {
      const { s, a, b } = table({ players: [{ money: 5000 }] }, count);
      const [mine, theirs] = [placesIn(s, 'lahore'), placesIn(s, 'karachi')];
      const owned: GameState = { ...s, deeds: { ...deeds(a, mine.slice(0, 2)), ...deeds(b, theirs) } };
      const everyone = s.players.slice(1).map(({ id }) => id);
      const asks: Ask[] = [
        { ask: 'roll', who: a, choose: false },
        { ask: 'buy', who: a, place: mine[3], price: placeById(mine[3]).price, canPay: true },
        { ask: 'paper', who: a },
        { ask: 'pick', who: a, amount: 300, from: everyone },
        { ask: 'raise', who: a, owed: 9000, to: b, debt: { why: 'rent', place: theirs[0] } },
        { ask: 'raise', who: a, owed: 9000, to: null, debt: { why: 'fine' } },
        { ask: 'raise', who: a, owed: 900 * everyone.length + 4100, to: null, debt: { why: 'card', all: everyone } },
        { ask: 'end', who: a, upgrades: mine.slice(0, 2), qabza: theirs, sell: mine[0] },
        { ask: 'duel', who: a, owner: b, place: theirs[0], rolls: { [a]: null, [b]: null } },
        { ask: 'duel', who: a, owner: b, place: theirs[0], rolls: { [a]: 5, [b]: null } },
      ];
      const trade = { from: a, to: b, give: { money: 10, places: [mine[0]] }, get: { money: 0, places: [theirs[0]] }, left: 9000 };
      const sales = [null, { who: b, amount: 900 }].map((best): Auction => ({ from: a, place: mine[0], floor: 500, best, passed: [], left: 9000, most: 60_000 }));
      const states: GameState[] = asks.flatMap((ask) => [{ ...owned, ask }, ...(ask.ask === 'roll' || ask.ask === 'end' ? [{ ...owned, ask, trade }] : []), ...(ask.ask === 'roll' || ask.ask === 'end' || ask.ask === 'raise' ? sales.map((auction) => ({ ...owned, ask, auction })) : [])]);
      for (const state of states) {
        for (const { id } of s.players) {
          const { state: after, events } = leave(freeze(state), id);
          expect(player(after, id).out).toBe(true);
          expect(Object.values(after.deeds).some(({ owner }) => owner === id)).toBe(false);
          expect(events.filter(({ e }) => e === 'bankrupt')).toHaveLength(1);
          expect(after.players.every(({ money }) => money >= 0)).toBe(true);
          if (count === 2) expect(after.ranking).toHaveLength(2);
          else expect(player(after, after.ask.who!).out).toBe(false);
          if (state.trade) expect(after.trade === null).toBe(id === a || id === b || after.ranking !== null);
          if (state.auction) expect(after.auction?.best?.who).not.toBe(id);
          if (state.auction && (id === a || after.ranking)) expect(after.auction).toBeNull();
          // The game must be able to go on from here.
          let now = after;
          for (let i = 0; i < 40 && !now.ranking; i += 1) {
            const auto = autoAction(now)!;
            now = go(now, auto.who, auto.action).s;
          }
        }
      }
    }
  });

  it('settles what it interrupts', () => {
    const { s, a, b, c } = table({ players: [{ money: 700, qabzaUsed: true }] }, 3, { trades: false });
    const place = placesIn(s, 'karachi')[0];
    const owned: GameState = { ...s, deeds: { ...deeds(b, [place]), ...deeds(a, placesIn(s, 'multan').slice(0, 1)) } };
    const duel: GameState = { ...owned, ask: { ask: 'duel', who: a, owner: b, place, rolls: { [a]: 3, [b]: null } } };
    expect(player(leave(duel, b).state, a)).toMatchObject({ qabzaUsed: false, money: 700 });
    const rent: GameState = { ...owned, ask: { ask: 'raise', who: a, owed: 9000, to: b, debt: { why: 'rent', place } } };
    expect(player(leave(rent, a).state, b).money).toBe(25_700); // Running away does not save the rent.
    expect(player(leave(rent, b).state, a)).toMatchObject({ money: 700, out: false });
    const all: GameState = { ...owned, ask: { ask: 'raise', who: a, owed: 800, to: null, debt: { why: 'card', all: [b, c] } } };
    expect(cash(leave(all, b).state)).toEqual([300, 0, 25_400]);
    const pick: GameState = { ...owned, ask: { ask: 'pick', who: a, amount: 300, from: [b, c] } };
    expect(leave(pick, b).state.ask).toMatchObject({ from: [c] });
  });
});

describe('gifts', () => {
  it('come from the bank, only for those still playing', () => {
    const { s, a, b, c } = table({ players: [{}, { out: true, money: 0 }] });
    const { state, events } = award(freeze(s), [a, b, c, 'nobody', a], 88);
    expect(events).toEqual([a, c].map((who) => ({ e: 'bank', who, amount: 88, why: 'egg' })));
    expect(cash(state)).toEqual([25_088, 0, 25_088]);
    for (const amount of [0, -5, 1.5, NaN]) expect(award(s, [a], amount).state).toBe(s);
    expect(award(s, [b], 88).state).toBe(s);
  });
  it('can rescue a purchase or a debt', () => {
    const { s, a, b } = table({ players: [{ money: 1150 }] });
    const [place] = placesIn(s, 'lahore');
    const { price } = placeById(place);
    const asked = landOn({ ...s, players: s.players.map((item) => (item.id === a ? { ...item, money: price - 50 } : item)) }, tileOf(s, place));
    expect(asked.s.ask).toMatchObject({ canPay: false });
    expect(award(asked.s, [a], 88).state.ask).toMatchObject({ canPay: true });
    const debt: GameState = { ...s, deeds: deeds(a, [place]), ask: { ask: 'raise', who: a, owed: 1200, to: b, debt: { why: 'card' } } };
    expect(cash(award(debt, [a], 88).state).slice(0, 2)).toEqual([38, 26_200]);
  });
});

describe('playing for someone who is away', () => {
  it('is careful with their money', () => {
    const { s, a, b, c } = table();
    const [place] = placesIn(s, 'lahore');
    const { price } = placeById(place);
    const auto = (ask: Ask, money = 25_000, more: Partial<GameState> = {}) => autoAction({ ...s, ...more, ask, players: s.players.map((item) => (item.id === a ? { ...item, money } : item)) });
    const buy = (money: number) => auto({ ask: 'buy', who: a, place, price, canPay: money >= price }, money)!.action.a;
    expect([buy(price - 1), buy(price * 1.5 - 1), buy(price * 1.5), buy(25_000)]).toEqual(['skip', 'skip', 'buy', 'buy']);
    expect(auto({ ask: 'roll', who: a, choose: false })).toEqual({ who: a, action: { a: 'roll' } });
    expect(auto({ ask: 'end', who: a, upgrades: [place], qabza: [place] })).toEqual({ who: a, action: { a: 'done' } });
    const trade = { from: a, to: b, give: { money: 5, places: [] }, get: { money: 0, places: [] }, left: 5 };
    expect(auto({ ask: 'roll', who: a, choose: false }, 9, { trade })).toEqual({ who: b, action: { a: 'answer', yes: false } });
    expect(auto({ ask: 'pick', who: a, amount: 300, from: [b, c] }, 0, { deeds: {} })!.action.a).toBe('pick');
    const four = placesIn(s, 'multan');
    expect(auto({ ask: 'raise', who: a, owed: 9e9, to: b }, 0, { deeds: { ...deeds(a, four.slice(1)), ...deeds(b, four.slice(0, 1)) } })!.action).toEqual({ a: 'sell', place: [...four.slice(1)].sort((x, y) => placeById(x).price - placeById(y).price)[0] });
    expect(auto({ ask: 'over', who: null })).toBeNull();
    expect(autoAction({ ...s, paused: true })).toBeNull();
  });
  it('chooses a number that avoids rent', () => {
    const { s, a, b } = table({ players: [{ chooseDie: true }] });
    const [first, second] = s.tiles.slice(1, 3).map((tile) => (tile.kind === 'place' ? tile.place : ''));
    const n = autoAction({ ...s, ask: { ask: 'roll', who: a, choose: true }, deeds: { ...deeds(b, [first, second]), ...deeds(b, s.tiles.slice(4, 6).flatMap((tile) => (tile.kind === 'place' ? [tile.place] : []))) } })!.action;
    expect(n).toMatchObject({ a: 'choose' });
    expect([3, 6]).toContain((n as { n: number }).n);
  });
});

describe('junk from phones', () => {
  it('is refused without throwing, whatever the game is waiting for', () => {
    const { s, a } = table();
    for (const action of [undefined, null, 5, 'roll', [], {}, { a: null }, { a: {} }, { a: 'toString' }, { a: '__proto__' }, { a: Symbol('x') }]) expect(refuse(s, a, action)).toBe('bad');
    for (const who of ['', 'nobody', '__proto__', undefined, null, 5, {}]) expect(refuse(s, who as string, { a: 'roll' })).toBe('who');
  });
});
