import { existsSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LINES } from '../../src/content/lines';
import type { GameEvent, GameView } from '../../src/engine/types';

const said: { id: string; rate: number }[] = [];
vi.mock('../../src/audio/mixer', () => ({ speak: async (url: string, rate: number) => void said.push({ id: url.match(/(\w+)\.mp3$/)![1], rate }) }));
const { announce, announceAfter, linesFor, notice, setVoiceSpeed, slowNet, tradeLine } = await import('../../src/screen/voice');

const view = { tiles: [], players: [] } as unknown as GameView;
const naka = (result: 'free' | 'fine' | 'wait'): GameEvent => ({ e: 'paper', who: 'p1', picked: 0, result, papers: ['free', 'fine', 'wait'] });

describe('announcer', () => {
  afterEach(() => vi.restoreAllMocks());

  it('has a sound file for every line', () => {
    expect(LINES.filter(({ id }) => !existsSync(`public/voice/${id}.mp3`)).map(({ id }) => id)).toEqual([]);
  });
  it('says the rare Police Naka line about one time in five', async () => {
    said.length = 0;
    let seed = 7;
    vi.spyOn(Math, 'random').mockImplementation(() => (seed = (seed * 48_271) % 2_147_483_647) / 2_147_483_647);
    for (let i = 0; i < 2000; i += 1) {
      announce(naka('wait'), view);
      await new Promise(process.nextTick);
    }
    expect(said).toHaveLength(2000);
    expect(new Set(said.map(({ id }) => id))).toEqual(new Set(['V31', 'V42', 'V43']));
    const share = said.filter(({ id }) => id === 'V43').length / said.length;
    expect(share).toBeGreaterThan(0.17);
    expect(share).toBeLessThan(0.23);
  });
  it('keeps the other Naka results as they were', () => {
    expect([linesFor(naka('free'), view)?.ids, linesFor(naka('fine'), view)]).toEqual([['V32'], null]);
  });
  it('screams while the wheel spins, then calls the winner', async () => {
    said.length = 0;
    const wheel: GameEvent = { e: 'committee', pot: 900, winner: 'p1' };
    announce(wheel, view);
    announceAfter(wheel);
    await new Promise((done) => setTimeout(done, 5));
    expect(said.map(({ id }) => id)).toEqual(['V44', 'V36']);
  });
  it('speaks at the chosen speed', async () => {
    said.length = 0;
    setVoiceSpeed(1.5);
    announce(naka('free'), view);
    expect(said).toEqual([{ id: 'V32', rate: 1.5 }]);
  });
  it('has its own words for every kind of trade', () => {
    const give = (places: string[]) => ({ from: 'p1', to: 'p2', give: { money: 100, places }, get: { money: 0, places: ['x'] }, left: 1 });
    const sale = (how: 'sold' | 'nobody' | 'withdrawn') => tradeLine({ e: 'auctionEnd', auction: {}, how } as unknown as GameEvent);
    expect([['y'], []].map((places) => tradeLine({ e: 'offer', trade: give(places) } as GameEvent))).toEqual([['V23'], ['V50']]);
    expect([sale('sold'), sale('nobody'), sale('withdrawn')]).toEqual([['V48'], ['V49'], null]);
    expect(linesFor({ e: 'offerEnd', trade: give([]), how: 'withdrawn' } as GameEvent, view)).toBeNull();
  });
  it('comments on waiting, empty pockets, the hammer, the last trade and a slow net, each only once', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    said.length = 0;
    const game = (patch: object) => ({ round: 1, rules: { tradeLimit: 2 }, players: [{ trades: 1 }], ask: { ask: 'roll', who: 'p1' }, trade: null, auction: null, paused: false, ...patch }) as unknown as GameView;
    const hear = async () => {
      await new Promise((done) => setTimeout(done, 2));
      return said.splice(0).map(({ id }) => id);
    };
    notice(game({}), true, 0);
    notice(game({}), true, 19_000);
    expect(await hear()).toEqual([]);
    for (const now of [20_000, 21_000, 30_000]) notice(game({}), true, now);
    expect(await hear()).toEqual(['V11']);
    for (const now of [1, 2]) notice(game({ ask: { ask: 'buy', who: 'p1', canPay: false } }), true, now);
    expect(await hear()).toEqual(['V16']);
    for (const left of [9000, 4000, 3000]) notice(game({ auction: { place: 'x', from: 'p1', best: { who: 'p2', amount: 1 }, left } }), true, 3);
    expect(await hear()).toEqual(['V47']);
    for (const trades of [2, 2]) notice(game({ players: [{ trades }] }), true, 4);
    expect(await hear()).toEqual(['V27']);
    for (const now of [0, 5000]) slowNet([20, null, 400], now);
    slowNet([20, null], 900_000);
    expect(await hear()).toEqual(['V06']);
  });
});
