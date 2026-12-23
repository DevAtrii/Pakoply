import Peer, { type DataConnection } from 'peerjs';
import { iceConfig } from './ice';
import { isMessage, peerIdFor, type Refusal, type ToHost, type ToPhone, type TvState } from './protocol';
import type { RoomView, Route } from './room';
import { phoneMemory, rememberPhone } from './storage';

const OPEN_WITHIN = 9000;
const SILENT_AFTER = 7000;

export type ClientStatus = 'connecting' | 'joined' | 'retrying' | 'notfound' | 'refused';

/** Runs on a phone. Reconnects by itself, so a player never has to scan twice. */
export class RoomClient {
  status: ClientStatus = 'connecting';
  refusal: Refusal | null = null;
  room: RoomView | null = null;
  you: string | null = null;
  rtt: number | null = null;
  route: Route = 'unknown';
  tv: TvState = { full: 'off', focus: '' };

  private peer: Peer | null = null;
  private conn: DataConnection | null = null;
  private heard = 0;
  private tries = 0;
  private stopped = false;
  private retry: ReturnType<typeof setTimeout> | undefined;
  private watchdog: ReturnType<typeof setInterval> | undefined;
  private code: string;
  private changed: () => void;

  constructor(code: string, changed: () => void) {
    this.code = code;
    this.changed = changed;
  }

  start(): void {
    document.addEventListener('visibilitychange', this.wake);
    window.addEventListener('online', this.wake);
    this.watchdog = setInterval(() => {
      if (this.status === 'joined' && Date.now() - this.heard > SILENT_AFTER) this.again();
    }, 1000);
    this.dial();
  }

  /** For someone the host removed. Blocked phones are refused again. */
  rejoin(): void {
    clearInterval(this.watchdog);
    this.stopped = false;
    this.refusal = null;
    this.room = null;
    this.you = null;
    this.tries = 0;
    this.status = 'connecting';
    this.changed();
    this.start();
  }

  stop(): void {
    this.send({ t: 'leave' });
    this.stopped = true;
    clearTimeout(this.retry);
    clearInterval(this.watchdog);
    document.removeEventListener('visibilitychange', this.wake);
    window.removeEventListener('online', this.wake);
    setTimeout(() => this.peer?.destroy(), 200);
  }

  send(message: ToHost): void {
    if (this.conn?.open) void this.conn.send(message);
  }

  private wake = (): void => {
    if (document.visibilityState !== 'visible' || this.stopped || this.status === 'refused') return;
    if (this.status !== 'joined' || Date.now() - this.heard > 3000) this.again(0);
  };

  private dial(): void {
    if (this.stopped) return;
    this.peer?.destroy();
    const peer = new Peer({ config: iceConfig(), debug: 0 });
    this.peer = peer;
    this.retry = setTimeout(() => this.again(), OPEN_WITHIN);

    peer.on('open', () => {
      const conn = peer.connect(peerIdFor(this.code), { reliable: true, serialization: 'json' });
      this.conn = conn;
      conn.on('open', () => {
        const memory = phoneMemory();
        this.send({ t: 'hello', token: memory.token, name: memory.name, vehicle: memory.vehicle });
      });
      conn.on('data', (data) => conn === this.conn && this.hear(data));
      conn.on('close', () => conn === this.conn && this.again());
    });
    peer.on('error', (error) => {
      if (peer !== this.peer) return;
      if (error.type === 'peer-unavailable' && this.room === null && this.tries >= 2) this.status = 'notfound';
      this.again();
    });
  }

  private hear(data: unknown): void {
    if (!isMessage(data)) return;
    const message = data as ToPhone;
    this.heard = Date.now();
    if (message.t === 'ping') {
      this.send({ t: 'pong', n: message.n });
      this.rtt = message.rtt;
      this.route = message.route;
    } else if (message.t === 'welcome') {
      clearTimeout(this.retry);
      this.tries = 0;
      this.you = message.you;
      this.status = 'joined';
      rememberPhone({ lastCode: this.code });
    } else if (message.t === 'room') {
      this.room = message.room;
    } else if (message.t === 'tv') {
      this.tv = message.tv;
    } else if (message.t === 'no') {
      this.refusal = message.why;
      this.status = 'refused';
      this.stopped = true;
      clearTimeout(this.retry);
      clearInterval(this.watchdog);
    }
    this.changed();
  }

  private again(wait = Math.min(400 * 2 ** this.tries, 4000)): void {
    if (this.stopped) return;
    clearTimeout(this.retry);
    this.conn = null;
    this.rtt = null;
    this.tries += 1;
    if (this.status !== 'notfound') this.status = this.room ? 'retrying' : 'connecting';
    this.changed();
    this.retry = setTimeout(() => this.dial(), wait);
  }
}
