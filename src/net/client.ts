import Peer from 'peerjs';
import { project } from '../engine/project';
import type { GameEvent, GameView } from '../engine/types';
import { iceConfig } from './ice';
import { isMessage, NO_TV, peerIdFor, type Refusal, type ToHost, type ToPhone, type TvState } from './protocol';
import { newId, Post } from './post';
import type { RoomView, Route } from './room';
import { phoneMemory, rememberPhone } from './storage';
import { callByPost, PeerWire, type PostCall, PostWire, type Wire } from './wire';

const OPEN_WITHIN = 16_000;
/** The first way in gets this head start. Usually it needs about a second. */
const SECOND_WAY_AFTER = 500;
/** How long a TV may take to answer through the second way. */
const ANSWER_WITHIN = 5000;
const SILENT_AFTER = 7000;

export type ClientStatus = 'connecting' | 'joined' | 'retrying' | 'notfound' | 'refused' | 'left';

/** Runs on a phone. Reconnects by itself, so a player never has to scan twice. */
export class RoomClient {
  status: ClientStatus = 'connecting';
  refusal: Refusal | null = null;
  /** Where the room went, for the host who asked for a new one. */
  next: string | null = null;
  room: RoomView | null = null;
  you: string | null = null;
  rtt: number | null = null;
  route: Route = 'unknown';
  tv: TvState = NO_TV;
  game: GameView | null = null;
  live = false;
  /** What the TV is showing right now. */
  event: GameEvent | null = null;

  private peer: Peer | null = null;
  private conn: Wire | null = null;
  /** The second way in, only open while it is needed. */
  private post: Post | null = null;
  private call: PostCall | null = null;
  private plans: ReturnType<typeof setTimeout>[] = [];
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

  /** For someone who left or was removed. Blocked phones are refused again. */
  rejoin(): void {
    clearInterval(this.watchdog);
    this.stopped = false;
    this.refusal = null;
    this.game = null;
    this.event = null;
    this.room = null;
    this.you = null;
    this.tries = 0;
    this.status = 'connecting';
    this.changed();
    this.start();
  }

  /** The player chose to go. Their seat in a running game is kept. */
  quit(): void {
    this.stop(true);
    this.status = 'left';
    this.changed();
  }

  stop(quit = false): void {
    if (!this.stopped) this.send({ t: 'leave', quit });
    this.stopped = true;
    clearTimeout(this.retry);
    this.plans.splice(0).forEach(clearTimeout);
    clearInterval(this.watchdog);
    document.removeEventListener('visibilitychange', this.wake);
    window.removeEventListener('online', this.wake);
    const { peer, conn, post } = this;
    setTimeout(() => {
      conn?.close();
      peer?.destroy();
      setTimeout(() => post?.close(), 100);
    }, 200);
    this.call?.stop();
    this.post = this.call = null;
  }

  send(message: ToHost): void {
    this.conn?.send(message);
  }

  private wake = (): void => {
    if (document.visibilityState !== 'visible' || this.stopped) return;
    if (this.status !== 'joined' || Date.now() - this.heard > 3000) this.again(0);
  };

  /** Two ways lead to the TV. The first one that opens is used. */
  private dial(): void {
    if (this.stopped) return;
    this.plans.splice(0).forEach(clearTimeout);
    this.call?.stop();
    this.call = null;
    this.peer?.destroy();
    const peer = new Peer({ config: iceConfig(), debug: 0 });
    this.peer = peer;
    this.retry = setTimeout(() => this.again(), OPEN_WITHIN);
    this.plans.push(setTimeout(() => this.dialByPost(), this.tries > 0 ? 0 : SECOND_WAY_AFTER));

    peer.on('open', () => {
      if (peer !== this.peer || this.conn) return;
      const wire = new PeerWire(peer.connect(peerIdFor(this.code), { reliable: true, serialization: 'json' }));
      wire.onopen = () => (peer === this.peer && !this.conn ? this.use(wire) : wire.close());
    });
    peer.on('error', () => peer === this.peer && !this.conn && this.dialByPost());
  }

  private dialByPost(): void {
    if (this.stopped || this.call || this.conn) return;
    const s = newId();
    const call = callByPost(() => this.post!, s, (wire) => (call === this.call && !this.conn ? this.use(wire) : wire.close()));
    this.call = call;
    const knock = () => {
      this.call?.knock();
      this.plans.push(setTimeout(() => {
        if (call !== this.call || call.answered || this.conn) return;
        if (this.room === null && this.tries >= 1) this.status = 'notfound';
        this.again();
      }, ANSWER_WITHIN));
    };
    if (this.post?.ready) return knock();
    this.post ??= new Post(this.code, newId(), { open: () => this.call && !this.conn && knock(), note: (_, note, via) => this.call?.hear(note, via) });
  }

  private use(wire: Wire): void {
    this.conn = wire;
    wire.ondata = (data) => wire === this.conn && this.hear(data);
    wire.onclose = () => wire === this.conn && this.again();
    const hello = () => {
      const { token, name, vehicle } = phoneMemory();
      this.send({ t: 'hello', token, name, vehicle });
    };
    if (wire.open) hello();
    else wire.onopen = hello;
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
      this.plans.splice(0).forEach(clearTimeout);
      this.tries = 0;
      this.you = message.you;
      this.tidy();
      this.status = 'joined';
      rememberPhone({ lastCode: this.code });
    } else if (message.t === 'room') {
      this.room = message.room;
    } else if (message.t === 'game') {
      this.game = message.game;
      this.live = message.live;
      if (message.live || !message.game) this.event = null;
    } else if (message.t === 'event') {
      // The one before has finished by now, so its money and moves count.
      if (this.event && this.game) this.game = project(this.game, this.event);
      this.live = false;
      this.event = message.event;
    } else if (message.t === 'tv') {
      this.tv = message.tv;
    } else if (message.t === 'no') {
      this.refusal = message.why;
      this.next = message.next ?? null;
      this.status = 'refused';
      this.stopped = true;
      clearTimeout(this.retry);
      clearInterval(this.watchdog);
    }
    this.changed();
  }

  /** Closes the way in that was not used. The post stays open only when the game itself goes through it. */
  private tidy(): void {
    const { conn, post } = this;
    if (!(conn instanceof PeerWire)) this.peer?.destroy();
    if (!post || conn instanceof PostWire) return;
    this.call?.stop();
    this.call = this.post = null;
    post.close();
  }

  private again(wait = Math.min(400 * 2 ** this.tries, 4000)): void {
    if (this.stopped) return;
    clearTimeout(this.retry);
    const { conn } = this;
    this.conn = null;
    conn?.close();
    this.rtt = null;
    this.tries += 1;
    if (this.status !== 'notfound') this.status = this.room ? 'retrying' : 'connecting';
    this.changed();
    this.retry = setTimeout(() => this.dial(), wait);
  }
}
