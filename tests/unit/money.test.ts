import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NOTES, fair, fairText, rupees, toNotes } from '../../src/content/money';
import { PLACES } from '../../src/content/places';
import { crackArt, noteArt, sunArt } from '../../src/ui/money/art';
import { LONGEST, buzz, ems, getPlan, kamai, payPlan, runCues, spread, wheels } from '../../src/ui/money/plan';

const sum = (notes: readonly number[]) => notes.reduce((total, note) => total + note, 0);
const AMOUNTS = [10, 90, 200, 300, 550, 800, 1000, 1500, 2700, 3990, 4000, 5000, 8400, 16250, 48000];
const SIZES = ['small', 'big', 'tabahi'] as const;

describe('notes', () => {
  it('splits an amount exactly, biggest first', () => {
    expect(toNotes(8640)).toEqual([5000, 1000, 1000, 1000, 500, 100, 20, 20]);
    for (const amount of AMOUNTS) expect(sum(toNotes(amount))).toBe(amount);
  });
  it('stops at the most it may draw', () => expect(toNotes(48000, 5)).toEqual([5000, 5000, 5000, 5000, 5000]));
  it('writes rupees the same way everywhere', () => expect([rupees(1250000), rupees(-800), rupees(0)]).toEqual(['Rs 1,250,000', 'Rs 800', 'Rs 0']));
  it('changes big notes into a handful without losing a rupee', () => {
    expect(spread(1000, 2, 4)).toEqual([500, 500]);
    for (const amount of AMOUNTS) {
      const notes = spread(amount, 7, 40);
      expect(sum(notes)).toBe(amount);
      expect(notes).toEqual([...notes].sort((a, b) => b - a));
    }
  });
  it('never draws more than it may', () => {
    for (const amount of AMOUNTS) for (const most of [1, 4, 10, 24]) expect(spread(amount, most, most).length).toBeLessThanOrEqual(most);
  });
  it('has nothing to draw for no money', () => expect(spread(0, 5, 7)).toEqual([]));
});

describe('note pictures', () => {
  it('are seven different ones, small, and safe inside url("")', () => {
    const all = NOTES.map(noteArt);
    expect(new Set(all).size).toBe(7);
    for (const url of [...all, crackArt('glass'), sunArt(2)]) {
      expect(url).toMatch(/^data:image\/svg\+xml,[^"'()\s]+$/);
      expect(url).not.toMatch(/NaN|undefined/);
    }
    expect(Math.max(...all.map((url) => url.length))).toBeLessThan(60_000);
  });
});

describe('timing', () => {
  it('keeps every moment in order and inside the limit, for any amount', () => {
    for (const size of SIZES)
      for (const amount of AMOUNTS) {
        const pay = payPlan(amount, size);
        expect(pay.rips).toHaveLength(pay.notes.length);
        expect(pay.notes.length).toBeGreaterThan(0);
        expect([...pay.rips, pay.fall, pay.thud, pay.end]).toEqual([...pay.rips, pay.fall, pay.thud, pay.end].sort((a, b) => a - b));
        const get = getPlan(amount, size);
        expect(get.lands).toHaveLength(get.notes.length);
        expect(Math.max(...get.lands, get.burst, get.count, get.badge)).toBeLessThan(get.slam);
        expect(get.slam).toBeLessThan(get.end);
        expect(Math.max(pay.end, get.end)).toBeLessThanOrEqual(LONGEST);
      }
  });
  it('still shows a note for an odd little amount', () => {
    expect([payPlan(5, 'small').notes, getPlan(5, 'small').notes]).toEqual([[10], [10]]);
    expect(sum(payPlan(88, 'small').notes)).toBe(80);
  });
  it('gets longer and richer with the size', () => {
    for (const plan of [payPlan, getPlan]) {
      const [small, big, tabahi] = SIZES.map((size) => plan(8400, size));
      expect(small!.end < big!.end && big!.end < tabahi!.end).toBe(true);
      expect(small!.notes.length < big!.notes.length && big!.notes.length < tabahi!.notes.length).toBe(true);
    }
  });
  it('builds the badge in three steps', () => expect([0, 1, 2, 3, 4, 9].map(kamai)).toEqual([0, 0, 1, 2, 3, 3]));
  it('turns moments into waits and buzzes', () => expect(buzz([[200, 30], [300, 30], [310, 100]])).toEqual([0, 200, 30, 70, 30, 0, 100]));
});

describe('counter wheels', () => {
  it('stand exactly on the digits at both ends', () => {
    expect(wheels(9800, 10200, 0).map((wheel) => wheel % 10)).toEqual([0, 9, 8, 0, 0]);
    expect(wheels(9800, 10200, 1).map((wheel) => wheel % 10)).toEqual([1, 0, 2, 0, 0]);
    expect(wheels(25000, 24200, 1).map((wheel) => wheel % 10)).toEqual([2, 4, 2, 0, 0]);
    expect(wheels(0, 0, 1)).toEqual([0]);
  });
  it('know how wide an amount is', () => expect(ems(1250000)).toBeGreaterThan(ems(25000)));
});

describe('cues', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());
  const begin = (node?: Element) => {
    const [cue, done] = [vi.fn(), vi.fn()];
    return { cue, done, runner: runCues([[100, cue]], 1000, done, node) };
  };
  it('play and then finish once', () => {
    const { cue, done, runner } = begin();
    vi.advanceTimersByTime(999);
    expect([cue.mock.calls.length, done.mock.calls.length]).toEqual([1, 0]);
    vi.advanceTimersByTime(5000);
    runner.skip();
    expect(done).toHaveBeenCalledTimes(1);
  });
  it('finish once when skipped twice, and stay silent after that', () => {
    const { cue, done, runner } = begin();
    runner.skip();
    runner.skip();
    vi.advanceTimersByTime(5000);
    expect([cue.mock.calls.length, done.mock.calls.length]).toEqual([0, 1]);
  });
  it('never finish after being stopped', () => {
    const { done, runner } = begin();
    runner.stop();
    runner.skip();
    vi.advanceTimersByTime(5000);
    expect(done).not.toHaveBeenCalled();
  });
  it('do not wait for ever for a screen that never paints', () => {
    const asleep = { getAnimations: () => [{ ready: new Promise(() => {}) }] } as unknown as Element;
    const { done } = begin(asleep);
    vi.advanceTimersByTime(1299);
    expect(done).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(done).toHaveBeenCalledTimes(1);
  });
  it('can be skipped before they begin', async () => {
    const waking = { getAnimations: () => [{ ready: Promise.resolve() }] } as unknown as Element;
    const { done, cue, runner } = begin(waking);
    runner.skip();
    await vi.advanceTimersByTimeAsync(5000);
    expect([cue.mock.calls.length, done.mock.calls.length]).toEqual([0, 1]);
  });
});

describe('fair amounts', () => {
  it('changes nothing in a normal game', () => {
    for (const { price } of PLACES) expect(fair(price, 25_000)).toBe(price);
  });
  it('keeps the share of the first money that a place costs', () => {
    for (const start of [10_000, 15_000, 40_000, 50_000, 100_000]) {
      for (const { price } of PLACES) expect(Math.abs(fair(price, start) / start / (price / 25_000) - 1)).toBeLessThan(0.07);
    }
  });
  it('keeps the order of prices, and every amount can be paid in notes', () => {
    for (const start of [10_000, 35_000, 100_000]) {
      const prices = [...PLACES].sort((a, b) => a.price - b.price).map(({ price }) => fair(price, start));
      expect(prices).toEqual([...prices].sort((a, b) => a - b));
      for (const price of prices) expect(sum(toNotes(price))).toBe(price);
    }
  });
  it('works for losses and texts', () => {
    expect([fair(-500, 50_000), fair(0, 50_000), fair(100, 10_000)]).toEqual([-1000, 0, 40]);
    expect(fairText('Pay Rs 500, or take Rs 1,000!', 100_000)).toBe('Pay Rs 2,000, or take Rs 4,000!');
    expect(fairText('Go back 2', 100_000)).toBe('Go back 2');
  });
});
