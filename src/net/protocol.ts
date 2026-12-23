import type { RoomView, Route, Settings } from './room';

export type PadKey = 'up' | 'down' | 'left' | 'right' | 'ok' | 'back' | 'in' | 'out';
/** Things the host can make the TV do, besides moving the highlight. */
export type TvCommand = 'full' | 'window' | 'settings' | 'reload';
/** What the host's phone needs to know about the TV. `focus` is the highlighted button. */
export interface TvState {
  /** `touch`: the browser wants one key or click on the TV first. `never`: not possible there. */
  full: 'off' | 'on' | 'touch' | 'never';
  focus: string;
}
export type Refusal = 'full' | 'started' | 'removed' | 'blocked';

export type ToHost =
  | { t: 'hello'; token: string; name?: string; vehicle?: string }
  | { t: 'pong'; n: number }
  | { t: 'me'; name?: string; vehicle?: string; ready?: boolean }
  | { t: 'leave' }
  // Admin only. The host checks the crown before acting on any of these.
  | { t: 'settings'; patch: Partial<Settings> }
  | { t: 'remove'; id: string }
  | { t: 'block'; id: string }
  | { t: 'unblock'; id: string }
  | { t: 'start' }
  | { t: 'lobby' }
  | { t: 'forget' }
  | { t: 'pad'; key: PadKey }
  | { t: 'tv'; run: TvCommand };

export type ToPhone =
  | { t: 'welcome'; you: string }
  | { t: 'room'; room: RoomView }
  | { t: 'tv'; tv: TvState }
  | { t: 'ping'; n: number; rtt: number | null; route: Route }
  | { t: 'no'; why: Refusal };

export const isMessage = (data: unknown): data is { t: string } =>
  typeof data === 'object' && data !== null && typeof (data as { t?: unknown }).t === 'string';

const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ'; // No I, L or O: they look like digits.

export const newCode = (): string =>
  [...crypto.getRandomValues(new Uint8Array(4))].map((byte) => LETTERS[byte % LETTERS.length]).join('');

export const cleanCode = (raw: string): string => raw.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);

export const peerIdFor = (code: string): string => `pakoply-room-${code.toLowerCase()}`;

/** During local play the TV is often opened as localhost, which a phone cannot reach. */
export function joinLink(code: string): string {
  const here = new URL(location.href);
  if (['localhost', '127.0.0.1'].includes(here.hostname) && __LAN_ADDRESS__) here.hostname = __LAN_ADDRESS__;
  return `${here.origin}${here.pathname}#/j/${code}`;
}
