import type { SfxId } from '../content/sfx';

/** Placeholder with the final shape. The sound agent fills these in. */
export interface PlayOptions {
  /** 1 is normal. Used for rising steps, hops and counters. */
  pitch?: number;
  /** 0 to 1. */
  gain?: number;
  /** Seconds from now. */
  delay?: number;
}
export function play(_id: SfxId, _options: PlayOptions = {}): void {}
/** Starts a repeating sound and returns the function that stops it. */
export function loop(_id: SfxId, _options: PlayOptions = {}): () => void {
  return () => {};
}
/** Background music: a board id, 'lobby', or null to fade out. */
export function music(_track: string | null): void {}
/** This device's own switches. The game's volume is separate. */
export function mute(_switches: { music?: boolean; sfx?: boolean }): void {}
