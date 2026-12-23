import { describe, expect, it } from 'vitest';
import { BOARDS, roadOf } from '../../src/content/boards';
import { PLACES } from '../../src/content/places';
import { TILE_COUNT, isPlaceTile } from '../../src/content/road';
import { breaks, fit, ribbon, wordsOf } from '../../src/three/board/letters';
import { Moves } from '../../src/three/board/moves';
import { Pace } from '../../src/three/board/quality';
import { Track, inset, inside, middleOf, parking, type P2 } from '../../src/three/board/shape';
import { Spring, aim, axes } from '../../src/three/board/view';

/** About what the board's bold letters measure. */
const width = (line: string) => line.length * 0.64 + 0.1;
/** GitHub looks at the widest roads only, which are the hardest. */
const roads = (process.env.CI ? [130] : [80, 100, 130]).flatMap((size) => [
  ...BOARDS.map(({ id }) => ({ name: `${id} ${size}%`, road: roadOf(id, 'winding', size) })),
  { name: `rectangle ${size}%`, road: roadOf('lahore-gali', 'rectangle', size) },
]);

describe.each(roads)('tiles of $name', ({ road }) => {
  const track = new Track(road);
  it('keeps every tile edge going forwards', () => {
    const folds: string[] = [];
    track.shapes.forEach(({ rows }, index) =>
      rows.slice(4, -4).forEach(({ left, right }, i) => {
        const { heading } = road.tiles[index];
        const calm = Math.abs(track.bend(index / TILE_COUNT)) < 0.3;
        for (const [now, before] of [[left, rows[i + 3].left], [right, rows[i + 3].right]]) {
          const ahead = (now[0] - before[0]) * Math.cos(heading) - (now[2] - before[2]) * Math.sin(heading);
          if (calm && ahead < 0) folds.push(`${index}:${i}`);
        }
      }),
    );
    expect(folds).toEqual([]);
  });
  it('fits every name in letters big enough for a TV', () => {
    const small: string[] = [];
    track.shapes.forEach(({ outline }, index) => {
      const room = inset(outline, 0.29);
      expect(inside(middleOf(room), room)).toBe(true);
      for (const { name } of PLACES.filter((place) => /Cricket|Chundrigar|Chidiya|Ghanta Ghar Chowk/.test(place.name))) {
        const { size } = fit({ words: name.toUpperCase().split(' '), width, foot: [3.8, 1] }, room, road.tiles[index].heading);
        if (size < (road.size < 1 ? 0.155 : 0.2)) small.push(`${index} ${name} ${size.toFixed(2)}`);
      }
    });
    expect(small).toEqual([]);
  });
  it('leaves most of a painted tile free and still fits its ribbon', () => {
    const poor: string[] = [];
    track.shapes.forEach(({ outline }, index) => {
      if (!isPlaceTile(index)) return;
      for (const yaw of [0, Math.PI / 2]) {
        for (const name of ['MULTAN CRICKET STADIUM', 'TARIQ ROAD']) {
          const { size, top, box } = ribbon({ words: wordsOf(name), width, foot: [3.8, 1] }, inset(outline, 0.26), road.tiles[index].heading - yaw);
          const share = (box[3] - top) / (box[3] - box[1]);
          if (size < (road.size < 1 ? 0.13 : 0.17) || share < 0.2 || share > 0.44) poor.push(`${index} ${name} ${size.toFixed(2)} ${share.toFixed(2)}`);
        }
      }
    });
    expect(poor).toEqual([]);
  });
  it('finds room for the model beside every special tile', () => {
    for (let index = 3; index < TILE_COUNT; index += 6) expect(track.sideSpot(index).size).toBeGreaterThanOrEqual(0.45);
  });
});

describe('board helpers', () => {
  it('breaks names into at most three lines and keeps every word', () => {
    const all = breaks(['A', 'B', 'C', 'D']);
    expect(all.every((lines) => lines.length <= 3 && lines.join(' ') === 'A B C D')).toBe(true);
    expect(all).toHaveLength(7);
    expect(breaks(wordsOf('DAMAN-E-KOH')).map((lines) => lines.join('/'))).toContain('DAMAN-/E-KOH');
    expect(wordsOf('E-7 DAMAN-E-KOH')).toEqual(['E-7', 'DAMAN-', 'E-KOH']);
  });
  it('keeps letters inside the tile', () => {
    const tile: P2[] = [[-1.4, -1.1], [1.4, -1.1], [1.4, 1.1], [-1.4, 1.1]];
    const { lines, size, tilt } = fit({ words: ['MULTAN', 'CRICKET', 'STADIUM'], width, foot: [3.8, 1] }, tile, 0);
    expect(lines).toHaveLength(3);
    expect(tilt).toBe(0);
    expect(Math.max(...lines.map(width)) * size).toBeLessThanOrEqual(2.8);
  });
  it('parks up to eight vehicles without overlap', () => {
    for (let count = 1; count <= 8; count += 1) {
      const slots = parking(count, -1);
      expect(slots).toHaveLength(count);
      slots.forEach((a, i) => slots.slice(i + 1).forEach((b) => {
        const apart = Math.abs(a.at[0] - b.at[0]) >= 1.3 || Math.abs(a.at[1] - b.at[1]) >= a.size * 0.98;
        expect(apart).toBe(true);
      }));
    }
  });
  it('shows every point and no more than needed', () => {
    const points: [number, number, number][] = [[-20, 0, -12], [20, 0, 12], [-20, 3, 12], [20, 0, -12]];
    for (const [yaw, wide, high] of [[0, 0.5, 0.28], [Math.PI / 2, 0.2, 0.42]]) {
      const { target, far } = aim(points, yaw, 0.95, wide, high);
      const { right, up, back } = axes(yaw, 0.95);
      const dot = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      const eye = target.map((v, i) => v + back[i] * far);
      const seen = points.map((point) => {
        const gap = point.map((v, i) => v - eye[i]);
        const deep = -dot(gap, back);
        return Math.max(Math.abs(dot(gap, right)) / deep / wide, Math.abs(dot(gap, up)) / deep / high);
      });
      expect(Math.max(...seen)).toBeCloseTo(1, 3);
    }
  });
  it('settles springs on their goal at any frame rate', () => {
    for (const dt of [1 / 120, 1 / 30, 1 / 20]) {
      const spring = new Spring(0);
      spring.goal = 10;
      let most = 0;
      for (let t = 0; t < 3; t += dt) {
        spring.update(dt, 4);
        most = Math.max(most, spring.value);
      }
      expect(spring.value).toBeCloseTo(10, 1);
      expect(most).toBeLessThan(10.3);
    }
  });
  it('finishes every move at once when nobody is watching', async () => {
    const moves = new Moves();
    let last = 0;
    const slow = moves.run(5, (k) => (last = k));
    moves.skip = true;
    moves.finish();
    await slow;
    expect(last).toBe(1);
    await moves.run(5, (k) => (last = k * 2));
    expect(last).toBe(2);
  });
  it('lowers quality only when frames stay slow', () => {
    const feed = (pace: Pace, seconds: number, count: number) => Array.from({ length: count }, () => pace.add(seconds)).filter(Boolean).length;
    const good = new Pace();
    feed(good, 1 / 60, 900);
    expect(good.level).toBe(0);
    const weak = new Pace();
    feed(weak, 0.05, 900);
    expect(weak.level).toBe(4);
    const film = new Pace();
    feed(film, 1 / 30, 900);
    expect(film.level).toBe(1);
  });
});
