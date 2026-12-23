import Peer, { type DataConnection } from 'peerjs';
import { iceConfig } from './ice';
import { isMessage, newCode, peerIdFor, type PadKey, type Refusal, type ToHost, type ToPhone, type TvCommand, type TvState } from './protocol';
import { Room, type Route, type Seat } from './room';
import { readRoute } from './route';
import { loadScreen, saveScreen } from './storage';

const PING_EVERY = 2000;
const SILENT_AFTER = 8000;
const SEATS_KEPT_FOR = 30 * 60_000;

interface Link {
  conn: DataConnection;
  heard: number;
  rtt: number | null;
  route: Route;
}

export interface HostEvents {
  changed(): void;
  pad(key: PadKey): void;
  command(run: TvCommand): void;
  joined(seat: Seat, rejoined: boolean, first: boolean): void;
  farAway(seat: Seat): void;
  started(): void;
}

/** Runs on the big screen. It owns the room, and phones only send requests. */
export class RoomHost {
  room: Room;
  status: 'opening' | 'open' | 'offline' = 'opening';
  private tv: TvState = { full: 'off', focus: '' };
  private links = new Map<string, Link>();
  private peer: Peer | null = null;
  private tries = 0;
  private closed = false;
  private timers: ReturnType<typeof setInterval>[] = [];
  private events: HostEvents;

  constructor(events: HostEvents) {
    this.events = events;
    const saved = loadScreen();
    if (saved && Date.now() - saved.at < SEATS_KEPT_FOR) {
      this.room = Room.restore(saved.room, Date.now());
    } else {
      // A new sitting on the same screen: same code, same admin phone, same settings and blocks, empty seats.
      this.room = new Room(saved?.room.code ?? newCode());
      if (saved) {
        this.room.rememberedAdmin = saved.room.rememberedAdmin;
        this.room.settings = saved.room.settings;
        this.room.blocked = saved.room.blocked ?? [];
      }
    }
  }

  open(): void {
    this.connect();
    this.timers.push(setInterval(() => this.pingAll(), PING_EVERY), setInterval(() => this.watch(), 1000));
  }

  close(): void {
    this.closed = true;
    this.timers.forEach(clearInterval);
    this.peer?.destroy();
  }

  net(seatId: string): { rtt: number | null; route: Route } {
    const seat = this.room.seats.find((item) => item.id === seatId);
    const link = seat && this.links.get(seat.token);
    return { rtt: link?.rtt ?? null, route: link?.route ?? 'unknown' };
  }

  private connect(): void {
    if (this.closed) return;
    this.status = 'opening';
    const peer = new Peer(peerIdFor(this.room.code), { config: iceConfig(), debug: 0 });
    this.peer = peer;

    peer.on('open', () => {
      this.tries = 0;
      this.status = 'open';
      this.publish();
    });
    peer.on('connection', (conn) => this.accept(conn));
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
        this.room.code = newCode();
        this.tries = 0;
      }
      this.status = 'offline';
      this.events.changed();
      setTimeout(() => this.connect(), Math.min(1000 * this.tries, 5000));
    });
  }

  private accept(conn: DataConnection): void {
    let token: string | null = null;
    conn.on('data', (data) => {
      if (!isMessage(data)) return;
      const message = data as ToHost;
      if (message.t === 'hello') {
        if (token === null && typeof message.token === 'string' && message.token.length >= 16 && message.token.length <= 64) {
          token = this.welcome(conn, message) ? message.token : null;
        }
        return;
      }
      if (token !== null && this.links.get(token)?.conn === conn) this.handle(token, message);
    });
    const gone = () => {
      if (token !== null && this.links.get(token)?.conn === conn) this.lose(token);
    };
    conn.on('close', gone);
    conn.on('error', gone);
  }

  private welcome(conn: DataConnection, hello: Extract<ToHost, { t: 'hello' }>): boolean {
    const result = this.room.join(hello.token, hello);
    if (!result.ok) {
      this.send(conn, { t: 'no', why: result.why });
      return false;
    }
    const old = this.links.get(hello.token);
    this.links.set(hello.token, { conn, heard: Date.now(), rtt: null, route: 'unknown' });
    old?.conn.close();
    this.send(conn, { t: 'welcome', you: result.seat.id });
    this.publish();
    this.events.joined(result.seat, result.rejoined, this.room.seats.length === 1);
    this.ping(this.links.get(hello.token)!);
    void this.findRoute(hello.token, conn, result.seat);
    return true;
  }

  private async findRoute(token: string, conn: DataConnection, seat: Seat): Promise<void> {
    // Browsers try several routes and often start on a slower one, so only a direct local
    // route counts straight away. Anything else has to still be true at the last check.
    let route: Route = 'unknown';
    for (const wait of [600, 2000, 3500]) {
      await new Promise((done) => setTimeout(done, wait));
      if (this.links.get(token)?.conn !== conn || !conn.peerConnection) return;
      route = await readRoute(conn.peerConnection).catch((): Route => 'unknown');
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
      this.lose(token);
      return;
    }
    if (!this.room.isAdmin(token)) return;

    if (message.t === 'pad') {
      this.events.pad(message.key);
      return;
    }
    if (message.t === 'tv') {
      this.events.command(message.run);
      return;
    }
    if (message.t === 'settings' && typeof message.patch === 'object' && message.patch !== null) this.changeSettings(message.patch);
    if (message.t === 'remove') this.sendAway(this.room.remove(message.id), 'removed');
    if (message.t === 'block') this.sendAway(this.room.block(message.id), 'blocked');
    if (message.t === 'unblock') this.room.unblock(message.id);
    if (message.t === 'forget') this.room.forgetAdmin();
    if (message.t === 'start') this.start();
    if (message.t === 'lobby') this.lobby();
    this.publish();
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
    if (link) {
      this.send(link.conn, { t: 'no', why });
      setTimeout(() => link.conn.close(), 300);
    }
  }

  start(): void {
    if (!this.room.canStart()) return;
    this.room.phase = 'playing';
    this.publish();
    this.events.started();
  }

  lobby(): void {
    this.room.phase = 'lobby';
    this.room.seats.forEach((seat) => (seat.ready = false));
    this.publish();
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
    saveScreen(this.room.snapshot());
    const room = this.room.view();
    for (const link of this.links.values()) this.send(link.conn, { t: 'room', room });
    this.sendTv();
    this.events.changed();
  }

  private send(conn: DataConnection, message: ToPhone): void {
    if (conn.open) void conn.send(message);
  }
}
