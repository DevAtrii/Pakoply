import { describe, expect, it } from 'vitest';
import { MAX_OFFERS, act, bidStep, newGame, nextBid, viewOf } from '../../src/engine/game';
import type { Auction, GameEvent, GameState } from '../../src/engine/types';
import { NO_TRADE, askedOf, basketValue, buzzFor, clockText, decisionKey, deepest, fairness, firstPrice, handOf, isEmpty, mayBuy, nudge, outbid, owing, partnersOf, raisesFor, saleOf, seatIn, sheetStands, storyOf, tradeRoom, waitingOn, whyNot } from '../../src/phone/game/logic';

const start = (rules: Partial<GameState['rules']> = {}): GameState =>
  newGame({ players: ['a', 'b', 'c'].map((id) => ({ id, name: id.toUpperCase(), vehicle: 'truck' as const })), rules: { minutes: 40, trades: true, tradeLimit: null, startMoney: 25_000, ...rules }, board: 'lahore-gali', shape: 'winding', seed: 5 }).state;
const auctionOf = (change: Partial<Auction> = {}): Auction => ({ from: 'a', place: 'x', floor: 900, best: null, passed: [], left: 20_000, most: 75_000, ...change });
const placesIn = (state: GameState) => state.tiles.flatMap((tile) => (tile.kind === 'place' ? [tile.place] : []));

describe('who has to answer', () => {
  it('asks only the player whose turn it is', () => {
    const state = start();
    const [first, second] = state.players.map(({ id }) => id);
    expect(askedOf(state, first)?.ask).toBe('roll');
    expect(askedOf(state, second)).toBeNull();
  });
  it('asks nobody while the game is paused or a trade is open', () => {
    const state = start();
    const who = state.players[0].id;
    const empty = { money: 0, places: [] };
    expect(askedOf({ ...state, paused: true }, who)).toBeNull();
    expect(askedOf({ ...state, trade: { from: who, to: state.players[1].id, give: empty, get: empty, left: 1 } }, who)).toBeNull();
  });
  it('asks nobody while a place is open for all', () => {
    const state = start();
    expect(askedOf({ ...state, auction: auctionOf() }, state.players[0].id)).toBeNull();
  });
  it('asks both sides of a duel, and nobody else', () => {
    const state: GameState = { ...start(), ask: { ask: 'duel', who: 'a', owner: 'b', place: 'x', rolls: { a: null, b: null } } };
    expect(['a', 'b', 'c'].map((id) => askedOf(state, id) !== null)).toEqual([true, true, false]);
  });
});

describe('one tap is one action', () => {
  it('keeps the lock while only the clock moves', () => {
    const state = start();
    const who = state.players[0].id;
    expect(decisionKey({ ...state, left: 1000 }, who)).toBe(decisionKey(state, who));
  });
  it('opens the lock after every accepted action', () => {
    const state = start();
    const who = state.players[0].id;
    const rolled = act(state, who, { a: 'roll' });
    expect(rolled.ok && decisionKey(viewOf(rolled.state), who)).not.toBe(decisionKey(state, who));
  });
  it('opens the lock after a bid of anybody, but not because somebody else passes', () => {
    const at = (change: Partial<Auction>) => decisionKey({ ...start(), auction: auctionOf(change) }, 'b');
    const best = { who: 'c', amount: 1000 };
    expect(at({ best, left: 5 })).toBe(at({ best }));
    expect(at({ best, passed: ['c'] })).toBe(at({ best }));
    expect(at({ best, passed: ['b'] })).not.toBe(at({ best }));
    expect(at({ best: { who: 'c', amount: 1100 } })).not.toBe(at({ best }));
  });
  it('opens the lock after selling one floor, although the debt is the same', () => {
    const state = start();
    const place = placesIn(state)[0];
    const owing: GameState = { ...state, ask: { ask: 'raise', who: 'a', owed: 90_000, to: null }, deeds: { [place]: { owner: 'a', level: 2 } } };
    const sold = act(owing, 'a', { a: 'sell', place });
    expect(sold.ok).toBe(true);
    expect(sold.ok && decisionKey(sold.state, 'a')).not.toBe(decisionKey(owing, 'a'));
  });
});

describe('trading', () => {
  const seat = (state: GameState, id: string) => state.players.find((player) => player.id === id)!;
  it('says why there is no trade', () => {
    const state = start();
    expect(tradeRoom(state, 'a')).toEqual({ ok: true, why: null, left: null, rounds: 0 });
    expect(tradeRoom(start({ trades: false }), 'a').why).toBe('off');
    const limited = start({ tradeLimit: 2 });
    seat(limited, 'a').trades = 2;
    expect(tradeRoom(limited, 'a')).toEqual({ ok: false, why: 'limit', left: 0, rounds: 0 });
    expect(whyNot(tradeRoom(limited, 'a'))).toBe(NO_TRADE.limit);
    expect(partnersOf(limited, 'b').map(({ id }) => id)).toEqual(['c']);
    for (const id of ['b', 'c']) seat(state, id).out = true;
    expect(tradeRoom(state, 'a').why).toBe('who');
  });
  it('counts the rounds a player still has to rest', () => {
    const state = start({ tradeRest: 2 });
    seat(state, 'a').tradeFrom = state.round + 2;
    expect(tradeRoom(state, 'a')).toMatchObject({ ok: false, why: 'soon', rounds: 2 });
    expect(whyNot(tradeRoom(state, 'a'))).toBe('2 rounds');
    expect(whyNot(tradeRoom({ ...state, round: state.round + 1 }, 'a'))).toBe('1 round');
    expect(tradeRoom({ ...state, round: state.round + 2 }, 'a').ok).toBe(true);
  });
  it('lets a trade wait in line when this turn has had enough, but not in debt, where the turn cannot end', () => {
    const state = { ...start(), offers: MAX_OFFERS };
    expect(tradeRoom({ ...state, offers: MAX_OFFERS - 1 }, 'a')).toMatchObject({ ok: true, why: null });
    expect(tradeRoom(state, 'a')).toMatchObject({ ok: true, why: 'busy' });
    const debt: GameState = { ...state, ask: { ask: 'raise', who: 'a', owed: 5000, to: null } };
    expect(tradeRoom(debt, 'a')).toMatchObject({ ok: false, why: 'busy' });
    expect(whyNot(tradeRoom(debt, 'a'))).not.toBe('');
    expect(tradeRoom(debt, 'b').ok).toBe(true);
  });
  it('hides buying offers when the host does not want them', () => {
    expect([start(), start({ buyOffers: true }), start({ buyOffers: false }), start({ trades: false })].map(mayBuy)).toEqual([true, true, false, false]);
  });
  it('starts the lowest price near half the worth, and never above what others can pay', () => {
    const state = start();
    seat(state, 'b').money = 700;
    seat(state, 'c').money = 1250;
    expect(deepest(state, 'a')).toBe(1250);
    expect(firstPrice(2800, 25_000, 100)).toBe(1400);
    expect(firstPrice(3000, 1250, 100)).toBe(1200);
    expect(firstPrice(100, 25_000, 100)).toBe(100);
    expect(firstPrice(1100, 10_000, 40)).toBe(560);
  });
  it('steps to round amounts and stops at both ends', () => {
    expect(nudge(1430, 100, 0, 5000)).toBe(1500);
    expect(nudge(1430, -100, 0, 5000)).toBe(1400);
    expect(nudge(1400, 100, 0, 1450)).toBe(1450);
    expect(nudge(100, -100, 100, 5000)).toBe(100);
  });
  it('knows a plain sale from a swap', () => {
    const none = { money: 0, places: [] };
    const cash = { money: 900, places: [] };
    const thing = { money: 0, places: ['x'] };
    expect(saleOf({ from: 'a', to: 'b', give: cash, get: thing, left: 1 })).toEqual({ place: 'x', money: 900, buyer: 'a', seller: 'b' });
    expect(saleOf({ from: 'a', to: 'b', give: thing, get: cash, left: 1 })).toEqual({ place: 'x', money: 900, buyer: 'b', seller: 'a' });
    for (const [give, get] of [[thing, thing], [thing, none], [none, cash], [{ money: 5, places: ['x'] }, cash], [{ money: 0, places: ['x', 'y'] }, cash]]) expect(saleOf({ from: 'a', to: 'b', give, get, left: 1 })).toBeNull();
  });
  it('drops an open sheet when its place or player is gone', () => {
    const state = start();
    state.deeds = { x: { owner: 'a', level: 0 }, y: { owner: 'b', level: 0 } };
    const stands = (sheet: Parameters<typeof sheetStands>[2]) => sheetStands(state, 'a', sheet);
    expect([stands({ on: 'mine', place: 'x' }), stands({ on: 'all', place: 'x' }), stands({ on: 'one', place: 'x' }), stands({ on: 'one' }), stands({ on: 'buy', place: 'y' }), stands({ on: 'theirs', who: 'b' })]).toEqual(Array(6).fill(true));
    expect([stands({ on: 'mine', place: 'y' }), stands({ on: 'one', place: 'y' }), stands({ on: 'buy', place: 'x' }), stands({ on: 'buy', place: 'z' })]).toEqual(Array(4).fill(false));
    seat(state, 'b').out = true;
    expect(stands({ on: 'theirs', who: 'b' })).toBe(false);
  });
  it('judges a deal from both sides', () => {
    expect(fairness(0, 0)).toEqual({ tilt: 0, tone: 'even' });
    expect(fairness(1000, 1000).tone).toBe('even');
    expect(fairness(1000, 700).tone).toBe('poor');
    expect(fairness(5000, 100).tone).toBe('bad');
    expect(fairness(700, 1000).tone).toBe('good');
    expect(fairness(0, 100)).toEqual({ tilt: 1, tone: 'great' });
    expect(basketValue({ money: 300, places: ['x', 'y'] }, () => 1000)).toBe(2300);
    expect(isEmpty({ money: 0, places: [] })).toBe(true);
  });
});

describe('open for all', () => {
  it('gives every phone its own seat', () => {
    const state = start({ tradeLimit: 1 });
    const now = auctionOf({ best: { who: 'b', amount: 2000 } });
    expect(['a', 'b', 'c'].map((id) => seatIn(state, now, id))).toEqual(['seller', 'lead', 'bid']);
    expect(seatIn(state, { ...now, passed: ['c'] }, 'c')).toBe('passed');
    const c = state.players.find(({ id }) => id === 'c')!;
    c.money = 2099;
    expect(seatIn(state, now, 'c')).toBe('poor');
    c.money = 2100;
    expect(seatIn(state, now, 'c')).toBe('bid');
    c.trades = 1;
    expect(seatIn(state, now, 'c')).toBe('limit');
  });
  it('offers the lowest bid the rules take first, and nothing the player cannot pay', () => {
    const state = start();
    expect(raisesFor(state, auctionOf(), 1400)).toEqual([{ plus: null, amount: 900, can: true }, { plus: 500, amount: 1400, can: true }, { plus: 1000, amount: 1900, can: false }]);
    expect(raisesFor(state, auctionOf({ best: { who: 'b', amount: 2600 } }), 9000).map(({ plus, amount }) => [plus, amount])).toEqual([[100, 2700], [500, 3100], [1000, 3600]]);
  });
  it('raises in bigger steps when everybody starts with more money', () => {
    for (const startMoney of [10_000, 25_000, 60_000, 100_000]) {
      const state = start({ startMoney });
      const step = bidStep(state);
      const now = auctionOf({ best: { who: 'b', amount: 20 * step } });
      const raises = raisesFor(state, now, startMoney);
      expect(raises[0].amount).toBe(nextBid(state, now));
      expect(raises.map(({ plus }) => plus)).toEqual([step, 5 * step, 10 * step]);
    }
  });
  it('every quick bid is one the rules accept', () => {
    const state = start({ startMoney: 100_000 });
    const [place] = placesIn(state);
    state.deeds = { [place]: { owner: 'a', level: 0 } };
    const opened = act(state, 'a', { a: 'auction', place, floor: firstPrice(8000, deepest(state, 'a'), bidStep(state)) });
    if (!opened.ok) throw new Error(opened.why);
    let game = opened.state;
    for (const [who, i] of [['b', 0], ['c', 0], ['b', 1], ['c', 2]] as const) {
      const bid = act(game, who, { a: 'bid', amount: raisesFor(game, game.auction!, 100_000)[i].amount });
      if (!bid.ok) throw new Error(bid.why);
      game = bid.state;
    }
    expect(seatIn(game, game.auction!, 'c')).toBe('lead');
  });
  it('notices only the own bid being beaten', () => {
    const mine = auctionOf({ best: { who: 'b', amount: 1000 } });
    const theirs = auctionOf({ best: { who: 'c', amount: 1100 } });
    expect(outbid(mine, theirs, 'b')).toBe(true);
    expect([outbid(mine, theirs, 'c'), outbid(theirs, mine, 'b'), outbid(null, theirs, 'b'), outbid(mine, { ...theirs, place: 'y' }, 'b'), outbid(mine, mine, 'b')]).toEqual(Array(5).fill(false));
  });
});

describe('what a player holds and owes', () => {
  it('groups places by city and counts what is missing', () => {
    const state = start();
    const [first, second] = placesIn(state);
    state.deeds = { [first]: { owner: 'a', level: 1 }, [second]: { owner: 'b', level: 0 } };
    expect(handOf(state, 'a')).toEqual([{ city: state.tiles[1].city, mine: [{ place: first, level: 1 }], all: 4 }]);
    expect(owing(640, 3400)).toEqual({ missing: 2760, share: 640 / 3400 });
    expect(owing(5000, 3400)).toEqual({ missing: 0, share: 1 });
  });
  it('writes the clock in minutes, and in seconds near the end', () => {
    expect([24 * 60_000, 301_000, 300_000, 61_500, 0].map(clockText)).toEqual(['24 min', '6 min', '5:00', '1:02', '0:00']);
  });
});

describe('telling what happens', () => {
  const state = start();
  const place = placesIn(state)[0];
  const story = (event: GameEvent, you = 'a') => storyOf(event, state, you);
  it('never gives away a result before the TV shows it', () => {
    const dice = story({ e: 'dice', who: 'b', dice: [6, 5], total: 11, skin: 'lahore-eent', note: null });
    const roll = story({ e: 'duelRoll', who: 'b', roll: 6 });
    const pot = story({ e: 'committee', pot: 900, winner: 'b' });
    expect([dice, roll, pot].every(({ secret }) => secret)).toBe(true);
    expect(dice.text + roll.text).not.toMatch(/11|6/);
    expect(pot.who).toBeNull();
  });
  it('colours money by whose it is', () => {
    const rent: GameEvent = { e: 'rent', from: 'a', to: 'b', place, amount: 500, size: 'small', streak: 1 };
    expect(['a', 'b', 'c'].map((you) => story(rent, you).mood)).toEqual(['bad', 'good', 'calm']);
  });
  it('has something to say in every state of a real game', () => {
    let game = start({ tradeLimit: 1 });
    const seen = new Set<string>();
    for (let step = 0; step < 400 && !game.ranking; step += 1) {
      const { ask } = game;
      expect(waitingOn(game).text).not.toBe('');
      const action =
        ask.ask === 'roll' ? (ask.choose ? { a: 'choose' as const, n: 3 } : { a: 'roll' as const })
        : ask.ask === 'buy' ? { a: ask.canPay ? ('buy' as const) : ('skip' as const) }
        : ask.ask === 'paper' ? { a: 'paper' as const, n: 1 }
        : ask.ask === 'pick' ? { a: 'pick' as const, who: ask.from[0] }
        : ask.ask === 'raise' ? { a: 'sell' as const, place: handOf(game, ask.who)[0].mine[0].place }
        : ask.ask === 'end' ? (ask.upgrades[0] ? { a: 'upgrade' as const, place: ask.upgrades[0] } : ask.qabza[0] ? { a: 'qabza' as const, place: ask.qabza[0] } : { a: 'done' as const })
        : { a: 'roll' as const };
      const who = ask.ask === 'duel' ? (ask.rolls[ask.who] === null ? ask.who : ask.owner) : ask.who!;
      const result = act(game, who, action);
      if (!result.ok) throw new Error(`${ask.ask}: ${result.why}`);
      for (const event of result.events) {
        seen.add(event.e);
        expect(storyOf(event, game, 'a').text).not.toMatch(/undefined|^$/);
      }
      game = result.state;
    }
    expect(seen.size).toBeGreaterThan(14);
  });
  it('names the real number when rents go up, and tells a leaver from a loser', () => {
    expect(story({ e: 'mehngai', percent: 45, first: false })).toMatchObject({ who: null, text: 'Mehngai! Rent +45%', mood: 'odd' });
    expect(story({ e: 'bankrupt', who: 'b' }).text).toBe('Diwaliya!');
    expect(story({ e: 'bankrupt', who: 'b', left: true }).text).toBe('Left the game');
  });
  it('tells an auction from the call to the result', () => {
    const open = auctionOf({ place });
    const best = { who: 'b', amount: 1200 };
    expect(story({ e: 'auction', auction: open }, 'b')).toMatchObject({ who: 'a', amount: 900, place });
    expect(story({ e: 'bid', who: 'b', amount: 1200, auction: { ...open, best } }, 'b')).toMatchObject({ who: 'b', amount: 1200, mood: 'good' });
    const end = (how: 'sold' | 'nobody' | 'withdrawn', you: string) => story({ e: 'auctionEnd', how, auction: how === 'sold' ? { ...open, best } : open }, you);
    expect(['a', 'b', 'c'].map((you) => end('sold', you).mood)).toEqual(['good', 'good', 'calm']);
    expect(end('sold', 'c')).toMatchObject({ who: 'b', amount: 1200 });
    expect(new Set([end('sold', 'c'), end('nobody', 'c'), end('withdrawn', 'c')].map(({ text }) => text)).size).toBe(3);
  });
  it('buzzes when an auction opens, when you are outbid, and when it is yours', () => {
    const open = auctionOf({ place });
    const before = { ...open, best: { who: 'b', amount: 1000 } };
    const now = { ...open, best: { who: 'c', amount: 1100 } };
    const buzzed = (event: GameEvent, last?: Auction) => ['a', 'b', 'c'].map((you) => buzzFor(event, you, last) !== null);
    expect(buzzed({ e: 'auction', auction: open })).toEqual([false, true, true]);
    expect(buzzed({ e: 'bid', who: 'c', amount: 1100, auction: now }, before)).toEqual([false, true, false]);
    expect(buzzed({ e: 'auctionEnd', how: 'sold', auction: now })).toEqual([true, false, true]);
    expect(buzzed({ e: 'auctionEnd', how: 'nobody', auction: open })).toEqual([false, false, false]);
  });
  it('buzzes only for your own news, and leaves rent to its own effect', () => {
    expect(buzzFor({ e: 'turn', who: 'a' }, 'a')).not.toBeNull();
    expect(buzzFor({ e: 'turn', who: 'b' }, 'a')).toBeNull();
    expect(buzzFor({ e: 'rent', from: 'a', to: 'b', place, amount: 500, size: 'small', streak: 1 }, 'a')).toBeNull();
  });
});
