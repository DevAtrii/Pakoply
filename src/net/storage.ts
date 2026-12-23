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

export interface PhoneMemory {
  token: string;
  name?: string;
  vehicle?: string;
  lastCode?: string;
}
export function phoneMemory(): PhoneMemory {
  const saved = read<PhoneMemory>('pakoply.phone');
  if (saved?.token) return saved;
  const fresh = { token: crypto.randomUUID() };
  write('pakoply.phone', fresh);
  return fresh;
}
export const rememberPhone = (patch: Partial<PhoneMemory>) => write('pakoply.phone', { ...phoneMemory(), ...patch });
