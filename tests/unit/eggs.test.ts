import { beforeEach, describe, expect, it } from 'vitest';
import { EGGS, TOUCHABLES } from '../../src/content/eggs';
import { lineById } from '../../src/content/lines';
import type { CityId, Tile } from '../../src/content/types';
import { EggWatch } from '../../src/engine/eggs';
import type { GameEvent, GameView, Player } from '../../src/engine/types';

const ORDER: CityId[] = ['lahore', 'karachi', 'faisalabad', 'multan', 'islamabad'];
const tiles = Array.from({ length: 30 }, (_, i): Tile => ({ kind: 'gate', city: ORDER[Math.floor(i / 6)] }));
const player = (id: string, tile: number, money = 1000) => ({ id, tile, money, out: false }) as Player;
const view = (...players: Player[]) => ({ tiles, players }) as unknown as GameView;

describe('easter eggs', () => {
  let watch: EggWatch;
  beforeEach(() => (watch = new EggWatch('lahore-gali', 0)));

  it('every egg has a voice line and something real to tap', () => {
    for (const egg of EGGS) {
      expect(lineById.has(egg.line)).toBe(true);
      if (egg.trigger.on === 'tap') expect(TOUCHABLES[egg.city]).toContain(egg.trigger.what);
    }
    for (const city of ORDER) expect(EGGS.filter((egg) => egg.city === city).length).toBeGreaterThanOrEqual(3);
  });
  it('needs quick taps on something in the host city', () => {
    for (let i = 0; i < 4; i += 1) expect(watch.tap('p1', 'nihari', 1000 * i)).toBeNull();
    expect(watch.tap('p1', 'nihari', 4000)).toMatchObject({ egg: { id: 'nihari' }, who: 'p1' });
    for (let i = 0; i < 9; i += 1) expect(watch.tap('p1', 'ghanta', 100_000 + i * 100)).toBeNull();
  });
  it('opens a place joke on three quick taps, one at a time', () => {
    expect([0, 300, 600].map((at) => watch.joke(4, at))).toEqual([false, false, true]);
    expect([700, 900, 1100].map((at) => watch.joke(5, at))).toEqual([false, false, false]);
    expect([9000, 9300, 9600].map((at) => watch.joke(5, at))).toEqual([false, false, true]);
    expect([20_000, 21_500, 23_000].map((at) => watch.joke(4, at))).toEqual([false, false, false]);
  });
  it('forgets slow taps', () => {
    for (let i = 0; i < 9; i += 1) expect(watch.tap('p1', 'nihari', 5000 * i)).toBeNull();
  });
  it('does not repeat itself too soon', () => {
    const tapAll = (at: number) => [0, 1, 2, 3, 4].map((i) => watch.tap('p1', 'nihari', at + i)).filter(Boolean).length;
    expect([tapAll(0), tapAll(60_000), tapAll(300_000)]).toEqual([1, 0, 1]);
  });
  it('floods Karachi on double 1', () => {
    const dice: GameEvent = { e: 'dice', who: 'p1', dice: [1, 1], total: 2, skin: 'karachi-degh', note: null };
    expect(watch.event(dice, view(player('p1', 0)), 0)).toBeNull();
    expect(watch.event(dice, view(player('p1', 7)), 0)).toMatchObject({ egg: { id: 'kashti' } });
  });
  it('spots landings: three in Lahore, a shared tile, and the richest entering Islamabad', () => {
    const land = (to: number, at: number, from = to - 1, ...others: Player[]) => watch.event({ e: 'move', who: 'p1', from, to, steps: 1 }, view(player('p1', to), ...others), at)?.egg.id;
    const rich = player('p2', 10, 9999);
    expect([land(2, 0, 1, rich), land(3, 1, 2, rich), land(4, 2, 3, rich)]).toEqual([undefined, undefined, 'smog']);
    expect(land(13, 100_000, 12, player('p3', 13), rich)).toBe('jugat');
    expect(land(25, 200_000, 20, rich)).toBeUndefined();
    expect(land(25, 300_000, 20)).toBe('protocol');
  });
  it('sends the boars when Islamabad goes quiet', () => {
    const calm = new EggWatch('islamabad-dam', 0);
    expect(calm.quiet(24_000)).toBeNull();
    expect(calm.quiet(25_000)).toMatchObject({ egg: { id: 'soor' }, who: null });
    expect(calm.quiet(26_000)).toBeNull();
  });
});
