import Peer from 'peerjs';
import { BOARDS } from '../content/boards';
import type { GameEvent, GameView, Reaction } from '../engine/types';
import { iceConfig } from './ice';
import { isMessage, newCode, NO_TV, peerIdFor, type PadKey, type Refusal, type ToHost, type ToPhone, type TvCommand, type TvState } from './protocol';
import { newId, Post, TV } from './post';
import { cleanSettings, DEFAULT_SETTINGS, MAX_PLAYERS, Room, type Route, type Seat } from './room';
import { GameRunner, type RunnerHooks } from './runner';
import { loadScreen, saveScreen } from './storage';
import { answerPost, PeerWire, type Wire } from './wire';

const PING_EVERY = 2000;
const SILENT_AFTER = 8000;
const SEATS_KEPT_FOR = 30 * 60_000;

interface Link {
  conn: Wire;
  heard: number;
  rtt: number | null;
  route: Route;
}

export interface HostEvents {
  changed(): void;
  pad(key: PadKey): void;
  /** The host's phone moved the board: parts of the screen, zoom, and the point that stays in place. */
  move(x: number, y: number, by: number, at: [number, number]): void;
  command(run: TvCommand): void;
  joined(seat: Seat, rejoined: boolean, first: boolean): void;
  farAway(seat: Seat): void;
  /** Somebody chose to leave. */
  left(seat: Seat): void;
  started(): void;
  /** A new game, a restored one, or null when it is gone. */
  game(view: GameView | null, live: boolean): void;
  /** Shows one event on the TV and resolves when it is over. */
  show(event: GameEvent): Promise<void>;
  react(who: string, what: Reaction): void;
  touch(who: string, what: string): void;
}

/** Runs on the big screen. It owns the room, and phones only send requests. */
export class RoomHost {
  room: Room;
  status: 'opening' | 'open' | 'offline' = 'opening';
  runner: GameRunner | null = null;
  private last: { board: string; places: string[] } | null = null;
  private reacted = new Map<string, number>();
  private tv: TvState = NO_TV;
  /** Between two rooms nobody can come in. */
  private moving = false;
  private links = new Map<string, Link>();
  private peer: Peer | null = null;
  /** The second way in. Open all the time, so phones get in when the first way is busy. */
  private post: Post | null = null;
  private me = newId();
  /** Nobody else answered to this room code. */
  private settled = false;
  private tries = 0;
  private closed = false;
  private timers: ReturnType<typeof setInterval>[] = [];
  private events: HostEvents;

  constructor(events: HostEvents) {
    this.events = events;
    const saved = loadScreen();
    this.last = saved?.last ?? null;
    if (saved && Date.now() - saved.at < SEATS_KEPT_FOR) {
      this.room = Room.restore(saved.room, Date.now());
      if (saved.game && this.room.phase === 'playing') this.runner = new GameRunner(saved.game, this.hooks());
      else this.room.phase = 'lobby';
    } else {
      // A new sitting on the same screen: same code, same admin phone, same settings and blocks, empty seats.
      this.room = new Room(saved?.room.code ?? newCode());
      if (saved) {
        this.room.rememberedAdmin = saved.room.rememberedAdmin;
        this.room.settings = cleanSettings(saved.room.settings, DEFAULT_SETTINGS);
        this.room.blocked = saved.room.blocked ?? [];
      }
    }
  }

  open(): void {
    this.connect();
    this.openPost();
    if (this.runner) this.events.game(this.runner.view, this.runner.live);
    this.timers.push(setInterval(() => this.pingAll(), PING_EVERY), setInterval(() => this.watch(), 1000));
  }

  close(): void {
    this.closed = true;
    this.runner?.stop();
    this.timers.forEach(clearInterval);
    this.peer?.destroy();
    this.post?.close();
  }

  net(seatId: string): { rtt: number | null; route: Route } {
    const seat = this.room.seats.find((item) => item.id === seatId);
    const link = seat && this.links.get(seat.token);
    return { rtt: link?.rtt ?? null, route: link?.route ?? 'unknown' };
  }

  private connect(): void {
    if (this.closed) return;
    if (!this.post?.ready) this.status = 'opening';
    const peer = new Peer(peerIdFor(this.room.code), { config: iceConfig(), debug: 0 });
    this.peer = peer;

    peer.on('open', () => {
      this.tries = 0;
      this.status = 'open';
      this.publish();
    });
    peer.on('connection', (conn) => this.accept(new PeerWire(conn)));
    peer.on('disconnected', () => {
      // Phones already connected keep playing. This only affects new joins.
      if (!this.closed && !peer.destroyed) setTimeout(() => !peer.destroyed && peer.disconnected && peer.reconnect(), 1500);
    });
    peer.on('error', (error) => {
      if (error.type === 'peer-unavailable' || error.type === 'webrtc') return;
      if (peer !== this.peer || peer.open) return;
      peer.destroy();
      this.tries += 1;
      // After a refresh the old name can stay reserved for a moment, so retry before changing the code.
      if (error.type === 'unavailable-id' && this.tries > 5) {
        this.changeCode();
      }
      if (!this.post?.ready) this.status = 'offline';
      this.events.changed();
      // Being told "too many visitors" gets worse by asking often, so a TV with a second way in waits longer.
      setTimeout(() => peer === this.peer && this.connect(), Math.min(1000 * this.tries, this.post?.ready ? 30_000 : 5000));
    });
  }

  private openPost(): void {
    this.post?.close();
    this.settled = false;
    const post = () => this.post!;
    this.post = new Post(this.room.code, TV, {
      open: () => {
        this.post!.send(TV, { k: 'claim', s: this.me });
        setTimeout(() => (this.settled = true), 3000);
        this.status = 'open';
        this.publish();
      },
      note: answerPost(post, this.me, () => this.settled, (wire) => this.accept(wire), () => {
        if (this.settled || this.closed) return;
        this.changeCode();
        this.peer?.destroy();
        this.connect();
      }),
    });
  }

  private changeCode(): void {
    this.room.code = newCode();
    this.tries = 0;
    this.openPost();
  }

  private accept(conn: Wire): void {
    let token: string | null = null;
    conn.ondata = (data) => {
      if (!isMessage(data)) return;
      const message = data as ToHost;
      if (this.moving) return;
      if (message.t === 'hello') {
        if (token === null && typeof message.token === 'string' && message.token.length >= 16 && message.token.length <= 64) {
          token = this.welcome(conn, message) ? message.token : null;
        }
        return;
      }
      if (token !== null && this.links.get(token)?.conn === conn) this.handle(token, message);
    };
    conn.onclose = () => {
      if (token !== null && this.links.get(token)?.conn === conn) this.lose(token);
    };
  }

  private welcome(conn: Wire, hello: Extract<ToHost, { t: 'hello' }>): boolean {
    const result = this.room.join(hello.token, hello);
    if (!result.ok) {
      this.send(conn, { t: 'no', why: result.why });
      return false;
    }
    const old = this.links.get(hello.token);
    this.links.set(hello.token, { conn, heard: Date.now(), rtt: null, route: 'unknown' });
    old?.conn.close();
    this.send(conn, { t: 'welcome', you: result.seat.id });
    this.send(conn, { t: 'game', game: this.runner?.view ?? null, live: this.runner?.live ?? false });
    this.publish();
    this.events.joined(result.seat, result.rejoined, this.room.seats.length === 1);
    this.ping(this.links.get(hello.token)!);
    void this.findRoute(hello.token, conn, result.seat);
    return true;
  }

  private async findRoute(token: string, conn: Wire, seat: Seat): Promise<void> {
    // Browsers try several routes and often start on a slower one, so only a direct local
    // route counts straight away. Anything else has to still be true at the last check.
    let route: Route = 'unknown';
    for (const wait of [600, 2000, 3500]) {
      await new Promise((done) => setTimeout(done, wait));
      if (this.links.get(token)?.conn !== conn) return;
      route = await conn.route().catch((): Route => 'unknown');
      if (route === 'lan') break;
    }
    const link = this.links.get(token);
    if (link?.conn !== conn) return;
    link.route = route;
    this.events.changed();
    if (route === 'internet' || route === 'relay') this.events.farAway(seat);
  }

  private handle(token: string, message: ToHost): void {
    const link = this.links.get(token)!;
    link.heard = Date.now();

    if (message.t === 'pong') {
      const rtt = Date.now() - Number(message.n);
      const first = link.rtt === null;
      if (rtt >= 0 && rtt < 60_000) link.rtt = link.rtt === null ? rtt : Math.round(link.rtt * 0.6 + rtt * 0.4);
      if (first) this.ping(link);
      this.events.changed();
      return;
    }
    if (message.t === 'me') {
      this.room.update(token, message);
      this.publish();
      return;
    }
    if (message.t === 'leave') {
      link.conn.close();
      if (message.quit !== true) return this.lose(token);
      this.links.delete(token);
      const gone = this.room.quit(token, Date.now());
      this.publish();
      if (gone) this.events.left(gone);
      return;
    }
    const seat = this.room.byToken(token);
    if (!seat) return;
    if (message.t === 'claim') return this.claim(token, seat, message.id);
    if (message.t === 'play') {
      if (typeof message.action === 'object' && message.action !== null) this.runner?.request(seat.id, message.action);
      return;
    }
    if (message.t === 'react') {
      const now = Date.now();
      const known = ['tamatar', 'phool', 'taali', 'chappal'].includes(message.what);
      if (!this.runner || !known || now - (this.reacted.get(seat.id) ?? 0) < 350) return;
      this.reacted.set(seat.id, now);
      this.events.react(seat.id, message.what);
      return;
    }
    if (message.t === 'touch') {
      if (this.runner && typeof message.what === 'string') this.events.touch(seat.id, message.what.slice(0, 20));
      return;
    }
    if (!this.room.isAdmin(token)) return;

    if (message.t === 'pad') {
      this.events.pad(message.key);
      return;
    }
    if (message.t === 'move') {
      const numbers = [message.x, message.y, message.by, ...(Array.isArray(message.at) ? message.at : [])];
      if (numbers.length === 5 && numbers.every(Number.isFinite)) this.events.move(message.x, message.y, message.by, message.at);
      return;
    }
    if (message.t === 'tv') {
      this.events.command(message.run);
      return;
    }
    if (message.t === 'newroom') return this.newRoom(token);
    if (message.t === 'settings' && typeof message.patch === 'object' && message.patch !== null) this.changeSettings(message.patch);
    if (message.t === 'remove') this.sendAway(this.room.remove(message.id), 'removed');
    if (message.t === 'block') this.sendAway(this.room.block(message.id), 'blocked');
    if (message.t === 'pause') this.runner?.setPaused(message.on === true);
    if (message.t === 'again') this.again();
    if (message.t === 'unblock') this.room.unblock(message.id);
    if (message.t === 'forget') this.room.forgetAdmin();
    if (message.t === 'start') this.start();
    if (message.t === 'lobby') this.lobby();
    this.publish();
  }

  private claim(token: string, from: Seat, id: string): void {
    const plays = (who: string) => this.runner?.state.players.some((player) => player.id === who && !player.out) ?? false;
    if (typeof id !== 'string' || plays(from.id) || !plays(id)) return;
    const seat = this.room.claim(token, id);
    if (!seat) return;
    this.send(this.links.get(token)!.conn, { t: 'welcome', you: seat.id });
    this.publish();
    this.events.joined(seat, true, false);
  }

  /** Keeps the host's phone in step with what the TV shows. */
  setTv(patch: Partial<TvState>): void {
    this.tv = { ...this.tv, ...patch };
    this.sendTv();
  }

  private sendTv(): void {
    const admin = this.room.seats.find((seat) => seat.id === this.room.adminId);
    const link = admin && this.links.get(admin.token);
    if (link) this.send(link.conn, { t: 'tv', tv: this.tv });
  }

  /** Shared by the admin's phone and by anyone using the screen directly. */
  changeSettings(patch: Parameters<Room['changeSettings']>[0]): void {
    this.room.changeSettings(patch);
    this.publish();
  }

  private sendAway(seat: Seat | undefined, why: Refusal): void {
    if (!seat) return;
    const link = this.links.get(seat.token);
    this.links.delete(seat.token);
    this.runner?.drop(seat.id);
    if (link) {
      this.send(link.conn, { t: 'no', why });
      setTimeout(() => link.conn.close(), 300);
    }
  }

  start(): void {
    if (!this.room.canStart()) return;
    this.begin();
  }

  /** A rematch with everyone who is still here. */
  again(): void {
    if (this.room.phase !== 'playing' || !this.runner?.state.ranking) return;
    if (this.room.seats.filter((seat) => seat.online).length < 2) this.lobby();
    else this.begin();
  }

  private begin(): void {
    this.runner?.stop();
    const { board, shape, minutes, riseAfter, trades, tradeLimit, tradeAfterBuy, buyOffers, tradeRest, startMoney } = this.room.settings;
    const city = board.startsWith('city:') ? BOARDS.filter((item) => item.city === board.slice(5)) : [];
    const fresh = (city.length ? city : BOARDS).filter((item) => item.id !== this.last?.board);
    const picked = BOARDS.find((item) => item.id === board) ?? fresh[Math.floor(Math.random() * fresh.length)];
    this.room.tidy();
    this.room.phase = 'playing';
    // Seats that left before the start stay reserved, but only people who are here play.
    const players = this.room.seats.filter((seat) => seat.online).slice(0, MAX_PLAYERS).map(({ id, name, vehicle }) => ({ id, name, vehicle }));
    this.events.started();
    this.runner = GameRunner.start({ players, rules: { minutes, trades, tradeLimit, tradeAfterBuy, buyOffers, tradeRest, startMoney, riseAfter: minutes === null ? riseAfter : null }, board: picked.id, shape, avoidPlaces: this.last?.places ?? [] }, this.hooks());
    this.last = { board: picked.id, places: this.runner.state.tiles.flatMap((tile) => (tile.kind === 'place' ? [tile.place] : [])) };
    this.publish();
  }

  private hooks(): RunnerHooks {
    return {
      show: (event) => this.events.show(event),
      tellEvent: (event) => this.broadcast({ t: 'event', event }),
      changed: (view, live) => {
        this.broadcast({ t: 'game', game: view, live });
        this.events.game(view, live);
      },
      moved: (view) => this.events.game(view, false),
      isHere: (id) => this.room.seats.some((seat) => seat.id === id && seat.online),
      hasLeft: (id) => this.room.seats.every((seat) => seat.id !== id || seat.left === true),
      anyone: () => this.room.seats.some((seat) => seat.online),
      save: () => this.save(),
    };
  }

  lobby(): void {
    this.runner?.stop();
    this.runner = null;
    this.room.phase = 'lobby';
    this.room.tidy();
    this.room.seats.forEach((seat) => (seat.ready = false));
    this.broadcast({ t: 'game', game: null, live: false });
    this.events.game(null, false);
    this.publish();
  }

  /**
   * Closes this room for everyone and opens an empty one with another code. Only the settings stay.
   * @param asked The host's phone, when it asked. It goes along and is the host again.
   */
  newRoom(asked?: string): void {
    const { code, settings } = this.room;
    let next = newCode();
    while (next === code) next = newCode();
    for (const [token, { conn }] of this.links) {
      this.send(conn, token === asked ? { t: 'no', why: 'closed', next } : { t: 'no', why: 'closed' });
      setTimeout(() => conn.close(), 300);
    }
    this.links.clear();
    this.runner?.stop();
    this.runner = null;
    this.room = new Room(next);
    this.room.settings = settings;
    this.status = 'opening';
    this.tries = 0;
    this.moving = true;
    this.events.game(null, false);
    this.publish();
    // The old ways in stay open until the last message is out.
    setTimeout(() => {
      this.moving = false;
      if (this.closed) return;
      this.peer?.destroy();
      this.openPost();
      this.connect();
    }, 600);
  }

  private pingAll(): void {
    for (const link of this.links.values()) this.ping(link);
  }

  private ping(link: Link): void {
    this.send(link.conn, { t: 'ping', n: Date.now(), rtt: link.rtt, route: link.route });
  }

  private watch(): void {
    const now = Date.now();
    for (const [token, link] of [...this.links]) {
      if (now - link.heard > SILENT_AFTER) {
        link.conn.close();
        this.lose(token);
      }
    }
    if (this.room.tick(now)) this.publish();
  }

  private lose(token: string): void {
    this.links.delete(token);
    this.room.drop(token, Date.now());
    this.publish();
  }

  private publish(): void {
    this.save();
    this.broadcast({ t: 'room', room: this.room.view() });
    this.sendTv();
    this.events.changed();
  }

  private save(): void {
    saveScreen({ room: this.room.snapshot(), game: this.runner?.state ?? null, last: this.last });
  }

  private broadcast(message: ToPhone): void {
    for (const link of this.links.values()) this.send(link.conn, message);
  }

  private send(conn: Wire, message: ToPhone): void {
    conn.send(message);
  }
}
