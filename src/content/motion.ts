import type { VehicleId } from './vehicles';

/** Speed of each vehicle's big move, in moves per second. Its animation and its sound share this. */
export const RATE = { gaari: 1.7, gadha: 0.95, charpai: 1.6, chappal: 1.9, cooker: 1.35, markhor: 1.5 };

/** How many times the big move has hit by time `t`. A sound plays each time this goes up. */
export const HITS: Partial<Record<VehicleId, (t: number) => number>> = {
  gaari: (t) => Math.floor(t * RATE.gaari),
  // The bray builds up first, so it starts a little ahead of the kick it ends on.
  gadha: (t) => Math.floor(t * RATE.gadha - 0.5),
  charpai: (t) => Math.floor(t * RATE.charpai),
  // Two shoes, half a step apart. Each slaps down 60% of the way through its step.
  chappal: (t) => Math.floor(t * RATE.chappal - 0.6) + Math.floor(t * RATE.chappal - 0.1),
  cooker: (t) => Math.floor(t * RATE.cooker - 0.5),
  markhor: (t) => Math.floor(t * RATE.markhor),
};

/** Vehicles with a running sound under the hits. The other two only ever land. */
export const RUNS: ReadonlySet<VehicleId> = new Set<VehicleId>([
  'rickshaw', 'chingchi', 'phatphati', 'truck', 'gaari', 'tonga', 'gadha', 'charpai', 'lota', 'cooker',
]);
