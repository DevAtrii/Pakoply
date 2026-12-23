/** Turns movement readings into "the player shakes a cup of dice". Release, meaning the hand goes still, throws. */

/** Movement below this is a hand that only holds the phone, in m/s². */
const HARD = 9;
/** Stillness that counts as letting go. */
const STILL_MS = 230;
/** A bump on the table must not throw. */
const ENOUGH = 0.35;

export type ShakeStep = 'start' | 'throw' | 'stop' | null;

export class Shaker {
  /** 0 to 1. How full of energy the throw is. */
  power = 0;
  private moving = false;
  private lastHard = 0;
  private lastTime: number | null = null;
  private calm: [number, number, number] | null = null;

  feed(x: number, y: number, z: number, now: number): ShakeStep {
    const seconds = this.lastTime === null ? 0 : Math.min(0.1, Math.max(0, (now - this.lastTime) / 1000));
    this.lastTime = now;
    // Gravity is a slow part of the reading. Following it slowly leaves only the shaking.
    this.calm ??= [x, y, z];
    const force = Math.hypot(x - this.calm[0], y - this.calm[1], z - this.calm[2]);
    this.calm = this.calm.map((slow, i) => slow + ([x, y, z][i] - slow) * Math.min(1, seconds * 3)) as [number, number, number];

    if (force > HARD) {
      this.lastHard = now;
      this.power = Math.min(1, this.power + seconds * (1 + Math.min(force, 30) / 15));
      if (!this.moving) {
        this.moving = true;
        return 'start';
      }
      return null;
    }
    if (!this.moving || now - this.lastHard < STILL_MS) return null;
    const thrown = this.power >= ENOUGH;
    this.moving = false;
    this.power = 0;
    return thrown ? 'throw' : 'stop';
  }
}
