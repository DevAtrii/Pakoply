import { describe, expect, it } from 'vitest';
import { CARDS } from '../../src/content/cards';
import { SPECIAL_IDS } from '../../src/content/cities';
import { PLACES } from '../../src/content/places';
import type { Auction, Deed, GameEvent, GameView, Player } from '../../src/engine/types';
import { awardsOf } from '../../src/screen/game/awards';
import { BID_MS } from '../../src/engine/game';
import { DEAL_HOLDS, JOKE, MEHNGAI, SERIES, WHEEL_SPIN, callOf, clock, isLast, landsAt, lasts, marksOf, sliceAt, taskOf, wheelTurn } from '../../src/screen/game/logic';

const lahore = PLACES.filter(({ city }) => city === 'lahore').map(({ id }) => id);
const karachi = PLACES.filter(({ city }) => city === 'karachi').map(({ id }) => id);

const player = (id: string, patch: Partial<Player> = {}): Player => ({
  id, name: id, vehicle: 'truck', color: 0, money: 1000, tile: 0, out: false, wait: 0, qabzaUsed: false, trades: 0, streak: 0,
  oneDie: false, halfRoll: false, chooseDie: false, freeRent: false, hostVisitor: false, noRent: null, ...patch,
});
const view = (players: Player[], deeds: Record<string, Deed> = {}): GameView => ({
  board: 'lahore-gali', shape: 'winding', tiles: [], dice: {} as GameView['dice'], rules: { minutes: 40, trades: true, tradeLimit: null, startMoney: 25_000 },
  players, deeds, turn: 0, round: 1, upgraded: false, ask: { ask: 'over', who: null }, trade: null, darkUntil: null, left: 0, paused: false, ranking: null,
}) as GameView;

const trade = { from: 'a', to: 'b', give: { money: 100, places: [] }, get: { money: 0, places: [] }, left: 1000 };
const place = lahore[0];
const auction: Auction = { from: 'a', place, floor: 500, best: { who: 'b', amount: 900 }, passed: [], left: 4000, most: 9000 };
const events: GameEvent[] = [
  { e: 'start', order: ['a', 'b'] }, { e: 'turn', who: 'a' }, { e: 'missed', who: 'a' }, { e: 'gate', who: 'a', city: 'lahore', amount: 500 },
  { e: 'dice', who: 'a', dice: [6, 6], total: 12, skin: 'lahore-eent', note: null }, { e: 'dice', who: 'a', dice: [1], total: 1, skin: 'lahore-eent', note: 'oneDie' },
  { e: 'card', who: 'a', card: CARDS[0].id }, { e: 'paper', who: 'a', picked: 0, result: 'free', papers: ['free', 'fine', 'wait'] },
  { e: 'dark', on: true }, { e: 'dark', on: false },
  ...(['small', 'big', 'tabahi'] as const).map((size): GameEvent => ({ e: 'rent', from: 'a', to: 'b', place, amount: 500, size, streak: 1 })),
  { e: 'noRent', who: 'a', place, why: 'dark' }, { e: 'bought', who: 'a', place, price: 1200 }, { e: 'skipped', who: 'a', place }, { e: 'cityFull', who: 'a', city: 'lahore' },
  { e: 'upgrade', who: 'a', place, level: 1, price: 600 }, { e: 'sold', who: 'a', place, level: 0, amount: 600 }, { e: 'qabza', who: 'a', owner: 'b', place },
  { e: 'duelRoll', who: 'a', roll: 4 }, { e: 'qabzaEnd', who: 'a', owner: 'b', place, won: true, rolls: { a: 4, b: 2 } }, { e: 'offer', trade },
  ...(['done', 'refused', 'timeout', 'withdrawn'] as const).map((how): GameEvent => ({ e: 'offerEnd', trade, how })),
  { e: 'auction', auction: { ...auction, best: null } }, { e: 'auctionEnd', auction, how: 'withdrawn' },
  { e: 'broke', who: 'a', owed: 900 }, { e: 'bankrupt', who: 'a' }, { e: 'bankrupt', who: 'a', left: true }, { e: 'fiveLeft' }, { e: 'over', ranking: [] },
  ...(['gate', 'chai', 'card', 'fine'] as const).map((why): GameEvent => ({ e: 'bank', who: 'a', amount: 300, why })),
  { e: 'pay', from: 'a', to: 'b', amount: 100, why: 'qabza' },
  ...SPECIAL_IDS.filter((id) => id !== 'loadshedding').map((special): GameEvent => ({ e: 'special', who: 'a', special })),
];

describe('moments', () => {
  /** Their painting comes alive, which takes 2.6 seconds. */
  const moving = (event: GameEvent) => ['bought', 'upgrade', 'cityFull', 'qabzaEnd'].includes(event.e) || (event.e === 'rent' && event.size === 'tabahi');
  it.each(events)('$e lasts between 0.6 and 2.5 seconds, or as long as its painting moves', (event) => {
    expect(lasts(event)).toBeGreaterThanOrEqual(moving(event) ? JOKE : 600);
    expect(lasts(event)).toBeLessThanOrEqual(moving(event) ? 3700 : 2500);
    expect(landsAt(event)).toBeLessThan(lasts(event));
  });

  it('swaps the places of a deal after their paintings have played, and money alone at once', () => {
    const deal: GameEvent = { e: 'offerEnd', how: 'done', trade: { ...trade, get: { money: 0, places: [place] } } };
    expect(landsAt(deal)).toBeGreaterThan(DEAL_HOLDS);
    expect(lasts(deal)).toBeGreaterThan(landsAt(deal));
    expect(lasts(deal)).toBeLessThanOrEqual(3700);
    expect(lasts({ e: 'offerEnd', how: 'done', trade })).toBeLessThan(2000);
  });
  it('shows the committee winner only after the wheel has stopped', () => {
    const long = lasts({ e: 'committee', pot: 600, winner: 'a' });
    expect(WHEEL_SPIN).toBeGreaterThanOrEqual(3000);
    expect(long - WHEEL_SPIN).toBeGreaterThanOrEqual(1200);
    expect(long).toBeLessThan(6000);
  });
  it('pumps the first Mehngai at length and later ones in a moment', () => {
    const [first, again]: GameEvent[] = [{ e: 'mehngai', percent: 15, first: true }, { e: 'mehngai', percent: 30, first: false }];
    expect(lasts(first)).toBe(4200);
    expect(lasts(again)).toBe(1500);
    // Pump, then burst, then leave, and only then does the little sign show the new number.
    expect([...MEHNGAI.strokes, MEHNGAI.release, MEHNGAI.gone]).toEqual([...MEHNGAI.strokes, MEHNGAI.release, MEHNGAI.gone].sort((a, b) => a - b));
    expect(landsAt(first)).toBe(MEHNGAI.gone);
    for (const event of [first, again]) expect(landsAt(event)).toBeLessThan(lasts(event));
  });
  it('never waits for a bid, and ends an auction with a proper bang', () => {
    expect(lasts({ e: 'bid', who: 'b', amount: 900, auction })).toBe(0);
    expect(landsAt({ e: 'bid', who: 'b', amount: 900, auction })).toBe(0);
    for (const how of ['sold', 'nobody', 'withdrawn'] as const) {
      const event: GameEvent = { e: 'auctionEnd', auction, how };
      expect(lasts(event)).toBeLessThanOrEqual(3200);
      expect(landsAt(event)).toBeLessThan(lasts(event));
    }
  });
  it('leaves driving to the board and hurries payments that come from everyone', () => {
    expect(lasts({ e: 'move', who: 'a', from: 0, to: 4, steps: 4 })).toBe(0);
    expect(lasts({ e: 'pay', from: 'a', to: 'b', amount: 200, why: 'rishta' })).toBe(SERIES);
    expect(lasts({ e: 'bank', who: 'a', amount: -300, why: 'committee' })).toBe(SERIES);
    expect(landsAt({ e: 'pay', from: 'a', to: 'b', amount: 200, why: 'rishta' })).toBeLessThan(SERIES);
  });
});

describe('the committee wheel', () => {
  it('always stops on the winner', () => {
    for (let count = 2; count <= 8; count += 1)
      for (let index = 0; index < count; index += 1)
        for (const lean of [-1, -0.4, 0, 0.7, 1]) expect(sliceAt(count, wheelTurn(count, index, 4, lean))).toBe(index);
  });
  it('turns at least three times, always forwards', () => {
    for (let index = 0; index < 8; index += 1) expect(wheelTurn(8, index, 4, 1)).toBeGreaterThan(3 * 360 - 30);
  });
});

describe('the clock', () => {
  it('shows minutes, then plain seconds', () => {
    expect([clock(65_000), clock(600_000), clock(59_000), clock(1), clock(0), clock(-5)]).toEqual(['1:05', '10:00', '59', '1', '0', '0']);
  });
  it('is tense only in the last minute', () => {
    expect([null, 0, 1000, 59_000, 60_000].map(isLast)).toEqual([false, false, true, true, false]);
  });
});

describe('the auctioneer', () => {
  it('calls ek, do, teen in the last seconds', () => {
    expect([20_000, 6001, 6000, 4001, 4000, 2001, 2000, 0].map(callOf)).toEqual([0, 0, 1, 1, 2, 2, 3, 3]);
  });
  it('starts over after every bid', () => {
    expect(callOf(BID_MS)).toBe(0);
  });
  it('asks a buyer whether they want to sell on', () => {
    const end = { ask: 'end', who: 'a', upgrades: [], qabza: [] } as const;
    expect(taskOf({ ...end, upgrades: [], qabza: [] })?.text).not.toBe(taskOf({ ...end, upgrades: [], qabza: [], sell: place })?.text);
  });
});

describe('strips', () => {
  it('groups places by city and marks a whole city', () => {
    const deeds: Record<string, Deed> = { [karachi[0]]: { owner: 'a', level: 1 }, [karachi[5]]: { owner: 'b', level: 0 } };
    lahore.slice(0, 4).forEach((id, level) => (deeds[id] = { owner: 'a', level: level as Deed['level'] }));
    expect(marksOf(deeds, 'a')).toEqual([{ city: 'lahore', levels: [3, 2, 1, 0], full: true }, { city: 'karachi', levels: [1], full: false }]);
  });
  it('says what everyone is waiting for', () => {
    expect(taskOf({ ask: 'raise', who: 'a', owed: 900, to: null })).toMatchObject({ icon: 'wallet', amount: 900 });
    expect(taskOf({ ask: 'over', who: null })).toBeNull();
  });
});

describe('awards', () => {
  it('gives everybody exactly one, and never the same title twice', () => {
    const players = Array.from({ length: 8 }, (_, i) => player(`p${i}`, { money: 1000 + (i % 3) * 500, out: i > 5, trades: i === 2 ? 2 : 0 }));
    const awards = awardsOf(view(players));
    expect(awards.map(({ who }) => who)).toEqual(players.map(({ id }) => id));
    expect(new Set(awards.map(({ title }) => title)).size).toBe(8);
  });
  it('only says "most" about the real leader', () => {
    const deeds: Record<string, Deed> = {};
    lahore.slice(0, 4).forEach((id) => (deeds[id] = { owner: 'a', level: 2 }));
    karachi.slice(0, 2).forEach((id) => (deeds[id] = { owner: 'b', level: 1 }));
    const [a, b] = awardsOf(view([player('a', { money: 9000 }), player('b', { money: 2000 }), player('c', { money: 100 })], deeds));
    expect(a.title).toBe('Lahore ka Badshah');
    expect(b.why).not.toContain('Most');
  });
  it('works with two players who are exactly equal', () => {
    expect(awardsOf(view([player('a'), player('b')])).every((award) => award.title && !award.why.includes('undefined'))).toBe(true);
  });
});
