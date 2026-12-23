/** Timed steps driven by the frame loop. When nobody is watching they all finish at once, so the game never waits for a hidden page. */
interface Move {
  age: number;
  long: number;
  step: (k: number, dt: number) => void;
  done: () => void;
}

export class Moves {
  private live = new Set<Move>();
  /** True while nothing can be shown. */
  skip = false;

  run(seconds: number, step: (k: number, dt: number) => void = () => {}): Promise<void> {
    if (this.skip || seconds <= 0) {
      step(1, 0);
      return Promise.resolve();
    }
    step(0, 0);
    return new Promise((done) => this.live.add({ age: 0, long: seconds, step, done }));
  }

  update(dt: number): void {
    for (const move of [...this.live]) {
      move.age += dt;
      const k = Math.min(1, move.age / move.long);
      move.step(k, dt);
      if (k < 1) continue;
      this.live.delete(move);
      move.done();
    }
  }

  finish(): void {
    for (const move of [...this.live]) {
      this.live.delete(move);
      move.step(1, 0);
      move.done();
    }
  }
}

export const mix = (a: number, b: number, k: number): number => a + (b - a) * k;
export const clamp = (value: number, low: number, high: number): number => Math.min(high, Math.max(low, value));
export const smooth = (k: number): number => k * k * (3 - 2 * k);
export const outBack = (k: number): number => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
/** Falls, then two small bounces. */
export const drop = (k: number): number => (k < 0.55 ? 1 - (k / 0.55) ** 2 : k < 0.82 ? 0.16 * (1 - ((k - 0.685) / 0.135) ** 2) : 0.04 * (1 - ((k - 0.91) / 0.09) ** 2));
