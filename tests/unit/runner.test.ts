import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { GameView } from '../../src/engine/types';
import { GameRunner } from '../../src/net/runner';

const players = [
  { id: 'a', name: 'A', vehicle: 'rickshaw' as const },
  { id: 'b', name: 'B', vehicle: 'tonga' as const },
];
const rules = { minutes: 20, trades: true, tradeLimit: null, startMoney: 25_000 };

describe('game runner', () => {
  let seen: GameView[];
  let here: Set<string>;
  let runner: GameRunner;
  const last = () => seen[seen.length - 1];
  beforeEach(() => {
    vi.useFakeTimers();
    seen = [];
    here = new Set(['a', 'b']);
    runner = GameRunner.start({ players, rules, board: 'lahore-gali', shape: 'winding', avoidPlaces: [] }, {
      show: () => new Promise((done) => setTimeout(done, 1500)),
      tellEvent: () => {},
      changed: (view) => seen.push(view),
      moved: (view) => seen.push(view),
      isHere: (id) => here.has(id),
      save: () => {},
    });
  });
  afterEach(() => {
    runner.stop();
    vi.useRealTimers();
  });

  it('shows the time that animations use up, even when players never stop to think', async () => {
    const minutes = 60_000;
    for (let i = 0; i < 40; i += 1) {
      const { ask } = runner.state;
      if (runner.live && ask.ask === 'roll') runner.request(ask.who, { a: 'roll' });
      else if (runner.live && ask.ask === 'buy') runner.request(ask.who, { a: 'skip' });
      else if (runner.live && ask.ask === 'end') runner.request(ask.who, { a: 'done' });
      await vi.advanceTimersByTimeAsync(700);
    }
    const spent = 20 * minutes - last().left!;
    expect(spent).toBeGreaterThan(40 * 700 - 4000);
    expect(spent).toBeLessThanOrEqual(40 * 700);
    const times = seen.map((view) => view.left!);
    expect(times).toEqual([...times].sort((x, y) => y - x));
  });
  it('stops the clock while paused', async () => {
    await vi.advanceTimersByTimeAsync(8000);
    runner.setPaused(true);
    const { left } = last();
    await vi.advanceTimersByTimeAsync(30_000);
    expect(last().left).toBe(left);
    runner.setPaused(false);
    await vi.advanceTimersByTimeAsync(5000);
    expect(last().left!).toBeLessThan(left!);
  });
  it('keeps a trade that comes at a bad moment, and starts it when the game stands still', async () => {
    const place = runner.state.tiles.flatMap((tile) => (tile.kind === 'place' ? [tile.place] : []))[0];
    runner.state = { ...runner.state, deeds: { [place]: { owner: 'b', level: 0 } } };
    expect(runner.live).toBe(false);
    runner.request('b', { a: 'auction', place, floor: 300 });
    expect(last().lined).toEqual(['b']);
    await vi.advanceTimersByTimeAsync(8000);
    expect(runner.state.auction).toMatchObject({ from: 'b', place });
    expect(last().lined).toEqual([]);
    runner.request('a', { a: 'bid', amount: 300 });
    // Nobody else can bid, so it is sold.
    await vi.advanceTimersByTimeAsync(3000);
    expect(runner.state).toMatchObject({ auction: null, deeds: { [place]: { owner: 'a' } } });
  });
  it('forgets a waiting trade that was taken back or is not possible', async () => {
    runner.request('b', { a: 'auction', place: 'nowhere', floor: 300 });
    runner.request('a', { a: 'offer', to: 'b', give: { money: 5, places: [] }, get: { money: 0, places: [] } });
    expect(last().lined).toEqual(['b', 'a']);
    runner.request('a', { a: 'withdraw' });
    expect(last().lined).toEqual(['b']);
    await vi.advanceTimersByTimeAsync(8000);
    expect(last().lined).toEqual([]);
    expect(runner.state).toMatchObject({ auction: null, trade: null });
  });
  it('plays on for someone who has gone', async () => {
    await vi.advanceTimersByTimeAsync(8000);
    const { ask } = runner.state;
    const gone = 'who' in ask ? ask.who! : 'a';
    here.delete(gone);
    await vi.advanceTimersByTimeAsync(18_000);
    expect(runner.state.ask).toMatchObject({ ask: 'roll', who: gone });
    await vi.advanceTimersByTimeAsync(30_000);
    expect(runner.state.ask).not.toMatchObject({ ask: 'roll', who: gone });
  });
});
