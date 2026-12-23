import { toNotes, type NoteValue } from '../../content/money';
import type { Size } from '../../engine/types';

/** When everything in the two money effects happens, in milliseconds. Kept apart from the drawing so it can be tested. */

/** No effect may hold up the game longer than this. */
export const LONGEST = 2500;

/** What each note can be changed into. */
const CHANGE: Partial<Record<NoteValue, NoteValue[]>> = {
  5000: [1000, 1000, 1000, 1000, 1000],
  1000: [500, 500],
  500: [100, 100, 100, 100, 100],
  100: [50, 50],
  50: [20, 20, 10],
  20: [10, 10],
};

/** Notes for an amount, biggest first, with some changed into smaller ones so that even Rs 1,000 is a colourful handful. Adds up exactly unless `most` cuts it short. */
export function spread(amount: number, least: number, most: number): NoteValue[] {
  const notes = toNotes(amount, most);
  while (notes.length < least) {
    // Whichever kind there is most of, so every colour ends up in the hand.
    let pick: NoteValue | null = null;
    const count = (note: NoteValue | null) => notes.filter((other) => other === note).length;
    for (const note of new Set(notes)) if (CHANGE[note] && notes.length - 1 + CHANGE[note].length <= most && count(note) > count(pick)) pick = note;
    if (!pick) break;
    notes.splice(notes.indexOf(pick), 1, ...CHANGE[pick]!);
    notes.sort((a, b) => b - a);
  }
  return notes;
}

/** There is no note under 10, but even Rs 5 must show one. */
const some = (notes: NoteValue[]): NoteValue[] => (notes.length ? notes : [10]);
const evenly = (count: number, from: number, to: number): number[] => Array.from({ length: count }, (_, i) => Math.round(from + (count < 2 ? 0 : ((to - from) * i) / (count - 1))));

export interface PayPlan {
  notes: NoteValue[];
  /** When each note tears. */
  rips: number[];
  sob: number;
  drain: number;
  /** The balance starts to fall, and hits the ground. */
  fall: number;
  thud: number;
  end: number;
}
const PAY = {
  small: { least: 2, most: 4, rips: [240, 560], sob: 420, drain: 300, thud: 900, end: 1500 },
  big: { least: 5, most: 7, rips: [260, 940], sob: 480, drain: 360, thud: 1260, end: 2050 },
  tabahi: { least: 8, most: 10, rips: [240, 1120], sob: 460, drain: 340, thud: 1450, end: 2420 },
} as const;
export function payPlan(amount: number, size: Size): PayPlan {
  const { least, most, rips, sob, drain, thud, end } = PAY[size];
  const notes = some(spread(amount, least, most));
  return { notes, rips: evenly(notes.length, rips[0], rips[1]), sob, drain, fall: thud - 240, thud, end };
}

export interface GetPlan {
  notes: NoteValue[];
  /** When each note lands. */
  lands: number[];
  coins: number;
  burst: number;
  /** The counter rolls from here until the slam. */
  count: number;
  slam: number;
  badge: number;
  end: number;
}
const GET = {
  small: { least: 4, most: 6, lands: [300, 620], coins: 8, burst: 520, count: 420, slam: 980, badge: 520, end: 1600 },
  big: { least: 9, most: 13, lands: [280, 940], coins: 18, burst: 620, count: 420, slam: 1320, badge: 640, end: 2150 },
  tabahi: { least: 18, most: 24, lands: [260, 1280], coins: 30, burst: 560, count: 400, slam: 1640, badge: 660, end: 2420 },
} as const;
export function getPlan(amount: number, size: Size): GetPlan {
  const { least, most, lands, ...rest } = GET[size];
  // The biggest note lands last, on top of the pile.
  const notes = some(spread(amount, least, most)).reverse();
  return { ...rest, notes, lands: evenly(notes.length, lands[0], lands[1]) };
}

/** How loud the KAMAI badge is: 0 is no badge, then x2, x3, and x4 or more. */
export const kamai = (streak: number): 0 | 1 | 2 | 3 => (streak < 2 ? 0 : (Math.min(3, Math.floor(streak) - 1) as 1 | 2 | 3));

/** Where each digit wheel stands, biggest place first, `t` of the way from one amount to another. Every wheel turns the whole time and lands exactly on its digit, the small ones fastest. */
export function wheels(from: number, to: number, t: number): number[] {
  const count = String(Math.max(from, to)).length;
  return Array.from({ length: count }, (_, i) => {
    const unit = 10 ** (count - 1 - i);
    const start = Math.floor(from / unit);
    return start + (Math.floor(to / unit) - start) * t;
  });
}

/**
 * Runs the cues of one effect and then `done`, once only. `skip` ends it early, `stop` drops it without calling `done`.
 * With a `node`, time starts when its first animation really does. A cheap phone needs a moment to paint everything, and the sounds must not run ahead.
 */
export function runCues(cues: [at: number, run: () => void][], end: number, done: () => void, node?: Element): { skip: () => void; stop: () => void } {
  let state: 'waiting' | 'running' | 'over' = 'waiting';
  const timers: ReturnType<typeof setTimeout>[] = [];
  const stop = () => {
    state = 'over';
    timers.forEach(clearTimeout);
  };
  const skip = () => {
    if (state === 'over') return;
    stop();
    done();
  };
  const begin = () => {
    if (state !== 'waiting') return;
    state = 'running';
    for (const [at, run] of cues) timers.push(setTimeout(run, at));
    timers.push(setTimeout(skip, Math.min(end, LONGEST)));
  };
  const first = node?.getAnimations?.()[0];
  if (first) {
    // A phone in a pocket never paints, so do not wait for ever.
    timers.push(setTimeout(begin, 300));
    first.ready.then(begin, begin);
  } else begin();
  return { skip, stop };
}

/** Width of an amount as the big counter shows it, in letter heights. Long amounts are drawn smaller. */
export function ems(amount: number): number {
  const digits = String(Math.max(0, Math.round(amount))).length;
  return +(1.3 + digits * 0.79 + Math.floor((digits - 1) / 3) * 0.3).toFixed(2);
}

/** One vibration pattern from the moments that should be felt. Starts with a wait, because the first number of a pattern is always felt. */
export function buzz(hits: [at: number, long: number][]): number[] {
  const pattern = [0];
  let now = 0;
  for (const [at, long] of hits) {
    const wait = Math.max(0, at - now);
    pattern.push(wait, long);
    now += wait + long;
  }
  return pattern;
}

export const calm = (): boolean => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
