import type { Attachment } from 'svelte/attachments';
import { loop, play, type PlayOptions } from '../../audio/mixer';
import type { SfxId } from '../../content/sfx';
import type { GameView, Player } from '../../engine/types';

/**
 * One clock for everything in a show. Movements are written as moments in milliseconds since the show began,
 * so any moment can be held still: for reduced motion, and for pictures in the lab.
 * They do not use CSS keyframes, because theme.css cuts those to nothing for reduced motion.
 */
let held: number | null = null;
let began = 0;
const moves = new Set<Animation>();
const drawings = new Set<() => void>();

/** Starts the clock. Call before the parts of a show are made. `still` holds it at that moment. */
export function begin(still: number | null): void {
  held = still;
  began = performance.now();
}
/** Jumps to a moment and stays there. */
export function hold(at: number): void {
  held = at;
  for (const move of moves) {
    move.pause();
    move.currentTime = at;
  }
  for (const draw of drawings) draw();
}
const time = (): number => held ?? performance.now() - began;

// ---- Movement ----

const EASE = {
  line: 'linear',
  in: 'cubic-bezier(0.55, 0, 0.9, 0.45)',
  out: 'cubic-bezier(0.1, 0.65, 0.3, 1)',
  both: 'cubic-bezier(0.45, 0, 0.35, 1)',
  back: 'cubic-bezier(0.3, 1.6, 0.5, 1)',
  /** Stays, then jumps. */
  cut: 'steps(1, end)',
} as const;
type Ease = keyof typeof EASE;
/** Pairs are pixels inside a drawing and em outside it, where 1em is ten of those pixels. */
type Value = number | string | readonly [number, number];
/** `ease` is how it travels towards this value. */
export type Key = readonly [at: number, value: Value, ease?: Ease];
const PROPERTY = { move: 'translate', turn: 'rotate', size: 'scale', fade: 'opacity' } as const;
export type Moves = Partial<Record<keyof typeof PROPERTY, readonly Key[]>>;

function text(kind: keyof typeof PROPERTY, value: Value, unit: string): string {
  if (typeof value === 'string') return value;
  if (kind === 'move') return typeof value === 'number' ? `${value}${unit} 0${unit}` : `${value[0]}${unit} ${value[1]}${unit}`;
  if (kind === 'turn') return `${value}deg`;
  return typeof value === 'number' ? `${value}` : `${value[0]} ${value[1]}`;
}
function animate(node: Element, kind: keyof typeof PROPERTY, keys: readonly Key[], timing: KeyframeAnimationOptions): () => void {
  const unit = node instanceof SVGElement && !(node instanceof SVGSVGElement) ? 'px' : 'em';
  const long = Math.max(keys[keys.length - 1][0], 1);
  const frames: Keyframe[] = keys.map(([at, value], i) => ({ offset: at / long, [PROPERTY[kind]]: text(kind, value, unit), easing: EASE[keys[i + 1]?.[2] ?? 'both'] }));
  if (keys[0][0] > 0) frames.unshift({ ...frames[0], offset: 0, easing: 'linear' });
  if (frames.length === 1) frames.push({ ...frames[0], offset: 1 });
  const move = node.animate(frames, { duration: long, ...timing });
  moves.add(move);
  if (held !== null) {
    move.pause();
    move.currentTime = held;
  }
  return () => {
    moves.delete(move);
    move.cancel();
  };
}
const all = (stops: (() => void)[]) => () => stops.forEach((stop) => stop());
const kinds = (moves: Moves) => Object.entries(moves) as [keyof typeof PROPERTY, readonly Key[]][];

/** Plays once through moments of the show. Rests at the first value before it and at the last value after it. */
export const once = (moves: Moves): Attachment => (node) => all(kinds(moves).map(([kind, keys]) => animate(node, kind, keys, { fill: 'both' })));

/** Repeats. Key times count from the start of each round. Outside `from` to `until` the part rests as it was drawn. */
export const again = (moves: Moves, { from = 0, until = Infinity, shift = 0 }: { from?: number; until?: number; shift?: number } = {}): Attachment => (node) =>
  all(
    kinds(moves).map(([kind, keys]) => {
      const round = keys[keys.length - 1][0];
      return animate(node, kind, keys, { delay: from, iterationStart: shift, iterations: until === Infinity ? Infinity : (until - from) / round });
    }),
  );
/** Swings between two values and back, `ms` for the whole round. */
export const swing = (kind: keyof Moves, ms: number, a: Value, b: Value, when: { from?: number; until?: number; shift?: number } = {}): Attachment =>
  again({ [kind]: [[0, a], [ms / 2, b], [ms, a]] }, when);

/** Calls `draw` on every frame with the time in the show. For canvases, and for strings between moving things. */
export const frames = <T extends Element>(draw: (at: number, node: T) => void): Attachment<T> => (node) => {
  let next = 0;
  const now = () => draw(time(), node);
  const tick = () => {
    now();
    if (held === null) next = requestAnimationFrame(tick);
  };
  drawings.add(now);
  tick();
  return () => {
    drawings.delete(now);
    cancelAnimationFrame(next);
  };
};

/** Makes a canvas as sharp as the screen needs, up to a full HD picture. Returns its size in drawing pixels, where the screen is always 1280 x 720 or a little more. */
export function paper(canvas: HTMLCanvasElement): { ink: CanvasRenderingContext2D; wide: number; high: number } {
  const [w, h] = [canvas.clientWidth || 1, canvas.clientHeight || 1];
  const sharp = Math.min(devicePixelRatio, 1920 / w, 1.5);
  const [real, tall] = [Math.round(w * sharp), Math.round(h * sharp)];
  if (canvas.width !== real || canvas.height !== tall) [canvas.width, canvas.height] = [real, tall];
  const ink = canvas.getContext('2d')!;
  const unit = Math.min(w / 1280, h / 720);
  ink.setTransform(sharp * unit, 0, 0, sharp * unit, 0, 0);
  return { ink, wide: w / unit, high: h / unit };
}

// ---- Sound ----

export type Cue = readonly [at: number, sound: SfxId, options?: PlayOptions & { until?: number }];
/** Sounds at moments of the show. With `until` the sound repeats. Returns what silences the rest. */
export function cues(list: readonly Cue[]): () => void {
  if (held !== null) return () => {};
  const stops: (() => void)[] = [];
  for (const [at, sound, { until, ...options } = {}] of list) {
    const timer = setTimeout(() => {
      if (until === undefined) return play(sound, options);
      const quiet = loop(sound, options);
      stops.push(quiet);
      const end = setTimeout(quiet, until - at);
      stops.push(() => clearTimeout(end));
    }, at);
    stops.push(() => clearTimeout(timer));
  }
  return all(stops);
}

// ---- Players ----

const still = (game: GameView): Player[] => game.players.filter((player) => !player.out);
/** The richest player who is still in. */
export const leaderOf = (game: GameView): Player => [...still(game)].sort((a, b) => b.money - a.money)[0] ?? game.players[0];
/** Whoever set the surprise off. When the TV itself was touched, the player whose turn it is. */
export const finderOf = (game: GameView, who: string | null): Player => game.players.find((player) => player.id === who) ?? game.players[game.turn] ?? leaderOf(game);
/** The other player on the same tile, or the next one in line. */
export function partnerOf(game: GameView, who: string | null): Player {
  const first = finderOf(game, who);
  const others = still(game).filter((player) => player.id !== first.id);
  return others.find((player) => player.tile === first.tile) ?? others[0] ?? first;
}
export const inGame = still;

/** The same number between 0 and 1 for the same `n`, so a held moment always looks the same. */
export const dice = (n: number): number => {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};
export const between = (n: number, a: number, b: number): number => a + (b - a) * dice(n);
/** 0 before `a`, 1 after `b`. */
export const part = (at: number, a: number, b: number): number => Math.min(1, Math.max(0, (at - a) / (b - a)));
