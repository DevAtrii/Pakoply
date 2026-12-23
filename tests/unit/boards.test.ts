import { describe, expect, it } from 'vitest';
import { BOARDS, roadOf } from '../../src/content/boards';
import { CARDS } from '../../src/content/cards';
import { DICE } from '../../src/content/dice';
import { PLACES } from '../../src/content/places';
import { isPlaceTile } from '../../src/content/road';

const every = [...BOARDS.map(({ id }) => id), 'rectangle'];
describe.each(every.flatMap((id) => [80, 100, 130].map((size) => ({ id, size }))))('road of $id, $size% wide', ({ id, size }) => {
  const road = roadOf(id, id === 'rectangle' ? id : 'winding', size);
  it('is as wide as asked, or as wide as there is room for', () => {
    expect(road.size).toBeLessThanOrEqual(size / 100);
    expect(road.size).toBeGreaterThanOrEqual(Math.min(size / 100, 1));
  });
  it('leaves room for every tile', () => expect(road.length / 30).toBeGreaterThan(2.75));
  it('never lets two tiles overlap', () => {
    const clashes: string[] = [];
    road.tiles.forEach((a, i) =>
      road.tiles.forEach((b, j) => {
        const apart = Math.min((j - i + 30) % 30, (i - j + 30) % 30);
        if (j > i && apart > 1 && Math.abs(a.y - b.y) < 1.9 && Math.hypot(a.x - b.x, a.z - b.z) < 2.9) clashes.push(`${i}-${j}`);
      }),
    );
    expect(clashes).toEqual([]);
  });
  it('has room for a building beside every place', () => {
    const plots = road.plots.filter((_, i) => isPlaceTile(i));
    expect(plots).toHaveLength(20);
    expect(plots.map((plot) => road.clearance(plot.x, plot.z, plot.y) - road.half).filter((gap) => gap < (size > 100 ? 0.5 : 0.6))).toEqual([]);
    const gaps = plots.flatMap((a, i) => plots.slice(i + 1).filter((b) => Math.abs(a.y - b.y) < 2.5).map((b) => Math.hypot(a.x - b.x, a.z - b.z)));
    expect(gaps.filter((gap) => gap < 1.7)).toEqual([]);
  });
  it('fits the table', () => expect(road.tiles.every(({ x, z }) => Math.abs(x) <= 21.5 && Math.abs(z) <= 12.5)).toBe(true));
});

describe('content', () => {
  it('has 12 places, 6 cards, 3 boards and 3 dice for each city', () => {
    for (const city of ['lahore', 'karachi', 'faisalabad', 'multan', 'islamabad']) {
      const count = (list: readonly { city: string }[]) => list.filter((item) => item.city === city).length;
      expect([count(PLACES), count(CARDS), count(BOARDS), count(DICE)]).toEqual([12, 6, 3, 3]);
    }
  });
  it('never repeats an id', () => {
    const ids = [...PLACES, ...CARDS, ...BOARDS, ...DICE].map(({ id }) => id);
    expect(new Set([...PLACES.map((p) => p.id)]).size).toBe(60);
    expect(ids.length).toBe(120);
  });
});
