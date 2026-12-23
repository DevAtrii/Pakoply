import type { RoomSnapshot } from './room';

const read = <T>(key: string): T | null => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
};
const write = (key: string, value: unknown): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private browsing can refuse storage. The game still works, it just forgets.
  }
};

export interface SavedScreen {
  at: number;
  room: RoomSnapshot;
}
export const loadScreen = () => read<SavedScreen>('pakoply.screen');
export const saveScreen = (room: RoomSnapshot) => write('pakoply.screen', { at: Date.now(), room });

/** `crypto.randomUUID` is missing on plain http, which is how phones reach a laptop during local play. */
const newToken = (): string => [...crypto.getRandomValues(new Uint8Array(16))].map((byte) => byte.toString(16).padStart(2, '0')).join('');

export interface PhoneMemory {
  token: string;
  name?: string;
  vehicle?: string;
  lastCode?: string;
}
export function phoneMemory(): PhoneMemory {
  const saved = read<PhoneMemory>('pakoply.phone');
  if (saved?.token) return saved;
  const fresh = { token: newToken() };
  write('pakoply.phone', fresh);
  return fresh;
}
export const rememberPhone = (patch: Partial<PhoneMemory>) => write('pakoply.phone', { ...phoneMemory(), ...patch });
