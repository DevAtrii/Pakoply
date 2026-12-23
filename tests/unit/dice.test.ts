import * as THREE from 'three';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DICE, type DiceSkinId } from '../../src/content/dice';
import { GOOD_THROWS, makeDice } from '../../src/three/dice';
import { COLUMNS, ROWS, SIDES, makeBody, showing, topValue } from '../../src/three/dice-body';
import { HALF, bestTurn, simulate } from '../../src/three/dice-physics';
import { SKINS } from '../../src/three/dice-skins';

const VALUES = [1, 2, 3, 4, 5, 6];
const FRAME = 1 / 60;

/** Plays a throw to its end and hands back the dice that are showing, with the seconds it took. */
async function roll(values: number[], skin: DiceSkinId, dice = makeDice()): Promise<{ shown: THREE.Object3D[]; seconds: number }> {
  let settled = false;
  void dice.throw(values, skin).then(() => (settled = true));
  let seconds = 0;
  while (!settled && seconds < 5) {
    dice.update(seconds, FRAME);
    seconds += FRAME;
    await Promise.resolve();
  }
  const shown = dice.root.children.filter((item) => item instanceof THREE.Group && item.visible);
  return { shown, seconds };
}

afterEach(() => vi.unstubAllGlobals());

describe.each(DICE.map(({ id }) => id))('%s', (skin) => {
  it('rests flat with the asked value on top, for both dice', async () => {
    for (const value of VALUES) {
      const { shown } = await roll([value, 7 - value], skin);
      expect(shown).toHaveLength(2);
      shown.forEach((die, i) => {
        const asked = i ? 7 - value : value;
        expect(topValue(die.quaternion)).toBe(asked);
        expect(SIDES[asked - 1].n.clone().applyQuaternion(die.quaternion).y).toBeGreaterThan(0.99999);
      });
      expect(shown[1].position.x - shown[0].position.x).toBeGreaterThan(1.7);
    }
  });

  it('works with one die', async () => {
    for (const value of VALUES) {
      const { shown } = await roll([value], skin);
      expect(shown.map((die) => topValue(die.quaternion))).toEqual([value]);
    }
  });

  it('carries each number on the side it belongs to', () => {
    const body = makeBody(SKINS[skin].body);
    const [at, uv] = [body.getAttribute('position'), body.getAttribute('uv')];
    for (const { value, n } of SIDES) {
      const middle = new THREE.Vector3();
      for (let i = 0; i < at.count; i += 1) {
        const cell = Math.floor(uv.getX(i) * COLUMNS) + COLUMNS * Math.floor((1 - uv.getY(i)) * ROWS) + 1;
        if (cell === value) middle.add(new THREE.Vector3().fromBufferAttribute(at, i));
      }
      expect(middle.normalize().dot(n)).toBeGreaterThan(0.95);
    }
  });

  it('touches the floor and never sinks into it', async () => {
    const { shown } = await roll([2, 5], skin);
    for (const die of shown) {
      die.updateMatrixWorld(true);
      const low = new THREE.Box3().setFromObject(die, true).min.y;
      // The glass die's body is all that counts, and every other body and trim must sit on the floor too.
      expect(Math.abs(low)).toBeLessThan(0.03);
    }
  });
});

describe('a throw', () => {
  it.each([1, 2] as const)('of %i dice always comes from a good simulation', (count) => {
    for (const seed of GOOD_THROWS[count]) {
      const rolled = simulate(seed, count)!;
      expect(rolled, `seed ${seed}`).not.toBeNull();
      const last = rolled.frames[rolled.frames.length - 1];
      expect(bestTurn(last).skew).toBeLessThan(15);
      expect(Math.max(...rolled.rest)).toBeLessThan(1.8);
      for (const { p } of last) expect(Math.abs(p[1] - HALF)).toBeLessThan(0.02);
    }
  });

  it('takes between 2.4 and 3 seconds', async () => {
    const dice = makeDice();
    for (let i = 0; i < 40; i += 1) {
      const { seconds } = await roll(i % 2 ? [3] : [3, 5], 'multan-aam', dice);
      expect(seconds).toBeGreaterThan(2.4);
      expect(seconds).toBeLessThan(3);
    }
  });

  it('never jumps: no die turns or moves far in one frame, and the last tenth of a second is gentle', async () => {
    const dice = makeDice();
    for (let i = 0; i < 30; i += 1) {
      let settled = false;
      void dice.throw([4, 1], 'karachi-chrome').then(() => (settled = true));
      const path: { p: THREE.Vector3; q: THREE.Quaternion }[] = [];
      const die = dice.root.children.find((item) => item instanceof THREE.Group)!;
      while (!settled) {
        dice.update(0, FRAME);
        path.push({ p: die.position.clone(), q: die.quaternion.clone() });
        await Promise.resolve();
      }
      const turns = path.slice(1).map(({ q }, k) => q.angleTo(path[k].q));
      const moves = path.slice(1).map(({ p }, k) => p.distanceTo(path[k].p));
      expect(Math.max(...turns)).toBeLessThan(0.55);
      expect(Math.max(...moves)).toBeLessThan(0.85);
      expect(Math.max(...turns.slice(-6))).toBeLessThan(0.05);
    }
  });

  it('is replaced cleanly by the next one, and by hiding', async () => {
    const dice = makeDice();
    const first = dice.throw([6, 6], 'multan-neeli');
    dice.update(0, 0.3);
    const second = dice.throw([1], 'lahore-eent');
    await first;
    dice.hide();
    await second;
    expect(dice.root.visible).toBe(false);
    dice.dispose();
  });

  it('is a short drop when the player asked for less motion', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    const { shown, seconds } = await roll([2, 6], 'islamabad-marble');
    expect(shown.map((die) => topValue(die.quaternion))).toEqual([2, 6]);
    expect(seconds).toBeLessThan(0.7);
  });
});

it('has a turn for every value', () => {
  for (const value of VALUES) expect(topValue(showing(value))).toBe(value);
});
