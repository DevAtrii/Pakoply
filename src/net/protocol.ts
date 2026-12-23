import type { RoomView, Route, Settings } from './room';

export type PadKey = 'up' | 'down' | 'left' | 'right' | 'ok' | 'back' | 'in' | 'out';
export type Refusal = 'full' | 'started' | 'removed';

export type ToHost =
  | { t: 'hello'; token: string; name?: string; vehicle?: string }
  | { t: 'pong'; n: number }
  | { t: 'me'; name?: string; vehicle?: string; ready?: boolean }
  | { t: 'leave' }
  // Admin only. The host checks the crown before acting on any of these.
  | { t: 'settings'; patch: Partial<Settings> }
  | { t: 'remove'; id: string }
  | { t: 'start' }
  | { t: 'lobby' }
  | { t: 'forget' }
  | { t: 'pad'; key: PadKey };

export type ToPhone =
  | { t: 'welcome'; you: string }
  | { t: 'room'; room: RoomView }
  | { t: 'ping'; n: number; rtt: number | null; route: Route }
  | { t: 'no'; why: Refusal };

export const isMessage = (data: unknown): data is { t: string } =>
  typeof data === 'object' && data !== null && typeof (data as { t?: unknown }).t === 'string';

const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ'; // No I, L or O: they look like digits.

export const newCode = (): string =>
  [...crypto.getRandomValues(new Uint8Array(4))].map((byte) => LETTERS[byte % LETTERS.length]).join('');

export const cleanCode = (raw: string): string => raw.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);

export const peerIdFor = (code: string): string => `pakoply-room-${code.toLowerCase()}`;

export const joinLink = (code: string): string => `${location.origin}${location.pathname}#/j/${code}`;
