import { xchacha20poly1305 } from '@noble/ciphers/chacha.js';
import { scrypt } from '@noble/hashes/scrypt.js';
import { Mqtt } from './mqtt';

/**
 * The second way for a phone and the TV to find each other, for when the first one (PeerJS) is
 * busy or down. Free public message services pass on short notes. Every note is sealed with a
 * key made from the room code, so somebody watching the service sees only noise.
 */
const SERVICES = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://broker-cn.emqx.io:8084/mqtt'];
const AGAIN_AFTER = 4000;
const NONCE = 24;
/** Nothing in this game comes near this size. */
const BIGGEST = 200_000;

export interface Seal {
  topic: string;
  key: Uint8Array;
}
const hex = (bytes: Uint8Array): string => [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('');
const seals = new Map<string, Seal>();
/** Slow on purpose, so codes cannot be guessed quickly. Works without a secure page, which local play has not. */
export function sealOf(code: string): Seal {
  let seal = seals.get(code);
  if (!seal) {
    const bytes = scrypt(new TextEncoder().encode(code), new TextEncoder().encode('pakoply room 1'), { N: 2 ** 13, r: 8, p: 1, dkLen: 48 });
    seal = { topic: hex(bytes.subarray(32)), key: bytes.slice(0, 32) };
    seals.set(code, seal);
  }
  return seal;
}
export function shut(letter: object, { key }: Seal): Uint8Array {
  const nonce = crypto.getRandomValues(new Uint8Array(NONCE));
  const inside = xchacha20poly1305(key, nonce).encrypt(new TextEncoder().encode(JSON.stringify(letter)));
  const out = new Uint8Array(NONCE + inside.length);
  out.set(nonce);
  out.set(inside, NONCE);
  return out;
}
export function unseal(bytes: Uint8Array, { key }: Seal): unknown {
  if (bytes.length > BIGGEST) return null;
  try {
    return JSON.parse(new TextDecoder().decode(xchacha20poly1305(key, bytes.subarray(0, NONCE)).decrypt(bytes.subarray(NONCE))));
  } catch {
    return null; // Not written by anybody in this room.
  }
}

/** What the two ends tell each other. `s` names one attempt to connect, so late notes of an old one are ignored. */
export type Note =
  | { k: 'knock' | 'here' | 'relay' | 'bye'; s: string }
  | { k: 'offer' | 'answer'; s: string; sdp: string }
  | { k: 'ice'; s: string; list: RTCIceCandidateInit[] }
  /** Part of the game itself, when no direct connection is possible. `n` counts up from 0. */
  | { k: 'data'; s: string; n: number; body: unknown }
  /** Two TVs with one room code: the newer one asks, and picks another if somebody answers. */
  | { k: 'claim' | 'taken'; s: string };

interface Letter {
  id: string;
  from: string;
  note: Note;
}
export interface PostEvents {
  /** The first service works. */
  open?(): void;
  /** `via` is the service it came through. */
  note(from: string, note: Note, via: number): void;
}

export const TV = 'tv';
export const newId = (): string => hex(crypto.getRandomValues(new Uint8Array(9)));

export class Post {
  private services: (Mqtt | null)[] = SERVICES.map(() => null);
  private timers = new Set<ReturnType<typeof setTimeout>>();
  private seen = new Set<string>();
  private seal: Seal;
  private gone = false;
  private me: string;
  private events: PostEvents;

  /** @param me `TV`, or an id from `newId`. */
  constructor(code: string, me: string, events: PostEvents) {
    this.seal = sealOf(code);
    this.me = me;
    this.events = events;
    SERVICES.forEach((_, i) => this.join(i));
  }

  get ready(): boolean {
    return this.services.some((service) => service?.ready);
  }

  /** @param via Only through this service. Otherwise through all of them, and the first one wins. */
  send(to: string, note: Note, via?: number): void {
    const letter: Letter = { id: newId(), from: this.me, note };
    const bytes = shut(letter, this.seal);
    for (const [i, service] of this.services.entries()) if (via === undefined || via === i) service?.publish(this.topic(to), bytes);
  }

  works(via: number): boolean {
    return this.services[via]?.ready ?? false;
  }

  close(): void {
    this.gone = true;
    this.timers.forEach(clearTimeout);
    this.services.forEach((service) => service?.close());
  }

  private topic(who: string): string {
    return `pk1/${this.seal.topic}/${who}`;
  }

  private join(i: number): void {
    this.services[i] = new Mqtt(SERVICES[i], this.topic(this.me), {
      open: () => {
        if (this.services.filter((service) => service?.ready).length === 1) this.events.open?.();
      },
      message: (bytes) => {
        const letter = unseal(bytes, this.seal) as Letter | null;
        if (this.gone || !letter || typeof letter.from !== 'string' || typeof letter.note?.k !== 'string' || this.seen.has(letter.id)) return;
        this.seen.add(letter.id);
        if (this.seen.size > 600) this.seen.delete(this.seen.values().next().value!);
        this.events.note(letter.from, letter.note, i);
      },
      close: () => {
        if (this.gone) return;
        const timer = setTimeout(() => {
          this.timers.delete(timer);
          this.join(i);
        }, AGAIN_AFTER);
        this.timers.add(timer);
      },
    });
  }
}
