import type { Action, GameEvent, GameView, Reaction } from '../engine/types';
import type { RoomView, Route, Settings } from './room';

export type PadKey = 'up' | 'down' | 'left' | 'right' | 'ok' | 'back' | 'in' | 'out';
/** Things the host can make the TV do, besides moving the highlight. */
/** `whole` shows the whole board again after it was moved. */
export type TvCommand = 'full' | 'window' | 'settings' | 'reload' | 'whole';
/** What the host's phone needs to know about the TV. `focus` is the highlighted button. */
export interface TvState {
  /** `touch`: the browser wants one key or click on the TV first. `never`: not possible there. */
  full: 'off' | 'on' | 'touch' | 'never';
  focus: string;
  /** The board is on show, so it can be moved. */
  board: boolean;
  /** Somebody moved it. */
  moved: boolean;
}
export const NO_TV: TvState = { full: 'off', focus: '', board: false, moved: false };
/** `closed`: the host deleted the room. */
export type Refusal = 'full' | 'removed' | 'blocked' | 'closed';

export type ToHost =
  | { t: 'hello'; token: string; name?: string; vehicle?: string }
  | { t: 'pong'; n: number }
  | { t: 'me'; name?: string; vehicle?: string; ready?: boolean }
  /** `quit`: the player chose to go, so the game does not wait for them. */
  | { t: 'leave'; quit?: boolean }
  /** Take over the seat of a player whose phone is gone. */
  | { t: 'claim'; id: string }
  | { t: 'play'; action: Action }
  | { t: 'react'; what: Reaction }
  /** Tapped something on the board shown on this phone. */
  | { t: 'touch'; what: string }
  // Admin only. The host checks the crown before acting on any of these.
  | { t: 'settings'; patch: Partial<Settings> }
  | { t: 'remove'; id: string }
  | { t: 'block'; id: string }
  | { t: 'unblock'; id: string }
  | { t: 'start' }
  | { t: 'lobby' }
  /** Delete this room and open an empty one. */
  | { t: 'newroom' }
  | { t: 'again' }
  | { t: 'pause'; on: boolean }
  | { t: 'forget' }
  | { t: 'pad'; key: PadKey }
  /** Drag and pinch for the board on the TV, in parts of the screen from 0 to 1. `by` above 1 zooms in around `at`. */
  | { t: 'move'; x: number; y: number; by: number; at: [number, number] }
  | { t: 'tv'; run: TvCommand };

export type ToPhone =
  | { t: 'welcome'; you: string }
  | { t: 'room'; room: RoomView }
  | { t: 'tv'; tv: TvState }
  /** `live` is true when the player who is asked may act. */
  | { t: 'game'; game: GameView | null; live: boolean }
  | { t: 'event'; event: GameEvent }
  | { t: 'ping'; n: number; rtt: number | null; route: Route }
  /** `next`: the code of the new room, only for the phone that asked for it. */
  | { t: 'no'; why: Refusal; next?: string };

export const isMessage = (data: unknown): data is { t: string } =>
  typeof data === 'object' && data !== null && typeof (data as { t?: unknown }).t === 'string';

const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ'; // No I, L or O: they look like digits.

export const newCode = (): string =>
  [...crypto.getRandomValues(new Uint8Array(4))].map((byte) => LETTERS[byte % LETTERS.length]).join('');

export const cleanCode = (raw: string): string => raw.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);

export const peerIdFor = (code: string): string => `pakoply-room-${code.toLowerCase()}`;

const AT_HOME = /^(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)$/;

/** During local play the TV is often opened as localhost, which a phone cannot reach. `lan` is where it can. */
export function linkTo(code: string, href: string, lan = ''): string {
  const here = new URL(href);
  if (lan && AT_HOME.test(here.hostname)) here.hostname = lan;
  return `${here.origin}${here.pathname}#/j/${code}`;
}
