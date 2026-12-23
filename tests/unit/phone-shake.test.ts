import { describe, expect, it } from 'vitest';
import { Shaker, type ShakeStep } from '../../src/phone/game/shake';

/** Feeds 60 readings a second. Gravity is always there, as on a real phone. */
function run(shaker: Shaker, from: number, ms: number, force: (t: number) => number): ShakeStep[] {
  const steps: ShakeStep[] = [];
  for (let t = from; t < from + ms; t += 1000 / 60) {
    const step = shaker.feed(force(t), 0, 9.8, t);
    if (step) steps.push(step);
  }
  return steps;
}
const still = () => 0;
const hard = (t: number) => 22 * Math.sign(Math.sin(t / 25));

describe('shaking the phone', () => {
  it('does nothing while the phone is held', () => expect(run(new Shaker(), 0, 3000, still)).toEqual([]));
  it('builds up while shaking and throws once on release', () => {
    const shaker = new Shaker();
    run(shaker, 0, 300, still);
    expect(run(shaker, 300, 900, hard)).toEqual(['start']);
    expect(shaker.power).toBeGreaterThan(0.6);
    expect(run(shaker, 1200, 1500, still)).toEqual(['throw']);
    expect(shaker.power).toBe(0);
  });
  it('does not throw after one bump', () => {
    const shaker = new Shaker();
    run(shaker, 0, 300, still);
    expect([...run(shaker, 300, 60, () => 20), ...run(shaker, 360, 1500, still)]).toEqual(['start', 'stop']);
  });
  it('does not take turning the phone over for a shake', () => {
    const shaker = new Shaker();
    expect(Array.from({ length: 180 }, (_, i) => shaker.feed(9.8 * Math.sin(i / 57), 0, 9.8 * Math.cos(i / 57), (i * 1000) / 60)).filter(Boolean)).toEqual([]);
  });
});
