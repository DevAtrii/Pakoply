/** Watches frame times and asks for less work when they stay slow. Pure, so it can be tested. */
export class Pace {
  /** 0 is everything, 1 no shadows, 2 fewer pixels, 3 simple scenery, 4 the fewest pixels that still read well. */
  level: number;
  private frames: number[] = [];
  private slow = 0;
  private before = 0;
  private stuck = 0;
  private rest = 1.5;

  constructor(level = 0) {
    this.level = level;
  }

  /** Call after anything that is known to cause a hitch. */
  pardon(seconds = 1.2): void {
    this.rest = seconds;
    this.frames = [];
    this.slow = 0;
  }

  /** @returns true when the level just went down. */
  add(seconds: number): boolean {
    if (this.rest > 0) {
      this.rest -= seconds;
      return false;
    }
    this.frames.push(seconds);
    if (this.frames.length < 40) return false;
    // The middle value ignores single hiccups.
    const usual = [...this.frames].sort((a, b) => a - b)[20];
    this.frames = [];
    this.slow = usual > 0.0235 ? this.slow + 1 : 0;
    if (this.slow < 2 || this.level >= 4) return false;
    // Some screens only ever show 30 frames. Making the picture worse would not help them.
    const capped = Math.abs(usual - 1 / 30) < 0.0012;
    this.stuck = capped && Math.abs(usual - this.before) < 0.0012 ? this.stuck + 1 : 0;
    this.before = usual;
    if (this.stuck >= 1) return false;
    this.level += 1;
    this.pardon();
    return true;
  }
}
