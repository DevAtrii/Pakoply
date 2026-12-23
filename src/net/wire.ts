import type { DataConnection } from 'peerjs';
import { iceConfig } from './ice';
import { type Note, type Post, TV } from './post';
import { readRoute } from './route';
import type { Route } from './room';

/** One phone's connection to the TV, however it was made. */
export interface Wire {
  readonly open: boolean;
  send(message: object): void;
  close(): void;
  route(): Promise<Route>;
  /** Set these before the wire opens. */
  onopen: () => void;
  ondata: (data: unknown) => void;
  /** Called at most once, and never after `close`. */
  onclose: () => void;
}
const nothing = () => {};

abstract class Base implements Wire {
  open = false;
  onopen = nothing;
  ondata: (data: unknown) => void = nothing;
  onclose = nothing;
  protected over = false;

  abstract send(message: object): void;
  abstract route(): Promise<Route>;
  protected abstract hang(): void;

  close(): void {
    if (this.over) return;
    this.over = true;
    this.open = false;
    this.hang();
  }
  protected opened(): void {
    if (this.over || this.open) return;
    this.open = true;
    this.onopen();
  }
  protected lost(): void {
    if (this.over) return;
    this.close();
    this.onclose();
  }
}

export class PeerWire extends Base {
  private conn: DataConnection;

  constructor(conn: DataConnection) {
    super();
    this.conn = conn;
    this.open = conn.open;
    conn.on('open', () => this.opened());
    conn.on('data', (data) => !this.over && this.ondata(data));
    conn.on('close', () => this.lost());
    conn.on('error', () => this.lost());
  }
  send(message: object): void {
    if (this.open && this.conn.open) void this.conn.send(message);
  }
  async route(): Promise<Route> {
    return this.conn.peerConnection ? readRoute(this.conn.peerConnection) : 'unknown';
  }
  protected hang(): void {
    this.conn.close();
  }
}

/** A direct connection whose two ends met through the post. The phone calls, the TV answers. */
export class DirectWire extends Base {
  private pc = new RTCPeerConnection(iceConfig());
  private channel: RTCDataChannel | null = null;
  private waiting: RTCIceCandidateInit[] = [];
  private found: RTCIceCandidateInit[] = [];
  private timer: ReturnType<typeof setTimeout> | undefined;
  private tell: (note: Note) => void;
  private s: string;

  constructor(s: string, tell: (note: Note) => void) {
    super();
    this.s = s;
    this.tell = tell;
    this.pc.onicecandidate = ({ candidate }) => {
      if (!candidate) return;
      this.found.push(candidate.toJSON());
      // A few at a time: they arrive in bursts, and every note costs a trip.
      this.timer ??= setTimeout(() => {
        this.timer = undefined;
        if (!this.over) this.tell({ k: 'ice', s, list: this.found.splice(0) });
      }, 60);
    };
    this.pc.onconnectionstatechange = () => {
      if (this.pc.connectionState === 'failed' || this.pc.connectionState === 'closed') this.lost();
    };
    this.pc.ondatachannel = ({ channel }) => this.use(channel);
  }

  async call(): Promise<void> {
    this.use(this.pc.createDataChannel('game'));
    await this.pc.setLocalDescription();
    this.tell({ k: 'offer', s: this.s, sdp: this.pc.localDescription!.sdp });
  }

  async hear(note: Note): Promise<void> {
    if (this.over) return;
    if (note.k === 'offer' && !this.pc.remoteDescription) {
      await this.pc.setRemoteDescription({ type: 'offer', sdp: note.sdp });
      await this.pc.setLocalDescription();
      this.tell({ k: 'answer', s: this.s, sdp: this.pc.localDescription!.sdp });
    } else if (note.k === 'answer' && this.pc.signalingState === 'have-local-offer') {
      await this.pc.setRemoteDescription({ type: 'answer', sdp: note.sdp });
    } else if (note.k === 'ice' && Array.isArray(note.list)) {
      this.waiting.push(...note.list.slice(0, 40));
    }
    if (!this.pc.remoteDescription) return;
    for (const candidate of this.waiting.splice(0)) await this.pc.addIceCandidate(candidate).catch(nothing);
  }

  send(message: object): void {
    if (this.open && this.channel?.readyState === 'open') this.channel.send(JSON.stringify(message));
  }
  route(): Promise<Route> {
    return readRoute(this.pc);
  }
  protected hang(): void {
    clearTimeout(this.timer);
    this.pc.onconnectionstatechange = null;
    // Closing at once would drop a last message that is still on its way.
    setTimeout(() => this.pc.close(), 250);
  }
  private use(channel: RTCDataChannel): void {
    this.channel = channel;
    channel.onopen = () => this.opened();
    channel.onclose = () => this.lost();
    channel.onmessage = ({ data }) => {
      if (this.over || typeof data !== 'string') return;
      try {
        this.ondata(JSON.parse(data));
      } catch {
        // Broken text from outside. The game goes on without it.
      }
    };
    if (channel.readyState === 'open') this.opened();
  }
}

/** The last resort: the messages themselves go through the post. Slower, but it works on every network. */
export class PostWire extends Base {
  private out = 0;
  private next = 0;
  private early = new Map<number, unknown>();
  private post: Post;
  private to: string;
  private s: string;
  private via: number;

  constructor(post: Post, to: string, s: string, via: number) {
    super();
    this.post = post;
    this.to = to;
    this.s = s;
    this.via = via;
  }
  start(): void {
    this.opened();
  }
  hear(note: Note): void {
    if (this.over) return;
    if (note.k === 'bye') return this.lost();
    if (note.k !== 'data' || typeof note.n !== 'number' || note.n < this.next) return;
    this.early.set(note.n, note.body);
    // Something got lost. A fresh connection starts with the whole game again.
    if (this.early.size > 12) return this.lost();
    while (this.early.has(this.next)) {
      const body = this.early.get(this.next);
      this.early.delete(this.next);
      this.next += 1;
      this.ondata(body);
    }
  }
  send(message: object): void {
    if (!this.open) return;
    if (!this.post.works(this.via)) return this.lost();
    this.post.send(this.to, { k: 'data', s: this.s, n: this.out, body: message }, this.via);
    this.out += 1;
  }
  async route(): Promise<Route> {
    return 'relay';
  }
  protected hang(): void {
    this.post.send(this.to, { k: 'bye', s: this.s }, this.via);
  }
}

const DIRECT_WITHIN = 4500;

/**
 * The TV's side of the post. Gives a wire for every phone that gets through.
 * @param mine Whether this TV holds the room for good, so a second one must pick another code.
 */
export function answerPost(post: () => Post, me: string, mine: () => boolean, got: (wire: Wire) => void, taken: () => void): (from: string, note: Note, via: number) => void {
  const calls = new Map<string, { direct: DirectWire | null; relay: PostWire | null; at: number }>();
  return (from, note, via) => {
    if (note.k === 'claim') {
      if (note.s !== me && mine()) post().send(TV, { k: 'taken', s: note.s });
      return;
    }
    if (note.k === 'taken') return note.s === me ? taken() : undefined;
    if (note.k === 'knock') return post().send(from, { k: 'here', s: note.s });
    const id = `${from} ${note.s}`;
    let call = calls.get(id);
    if (note.k === 'offer' && !call) {
      for (const [key, old] of calls) if (Date.now() - old.at > 60_000 && !old.direct?.open && !old.relay?.open) calls.delete(key);
      if (calls.size > 40) return;
      const direct = new DirectWire(note.s, (answer) => post().send(from, answer));
      calls.set(id, (call = { direct, relay: null, at: Date.now() }));
      got(direct);
    }
    if (note.k === 'relay') {
      if (!call) calls.set(id, (call = { direct: null, relay: null, at: Date.now() }));
      if (call.direct?.open) return;
      if (!call.relay) {
        call.direct?.close();
        call.relay = new PostWire(post(), from, note.s, via);
        got(call.relay);
        call.relay.start();
      }
      return post().send(from, { k: 'relay', s: note.s }, via);
    }
    if (note.k === 'data' || note.k === 'bye') call?.relay?.hear(note);
    else void call?.direct?.hear(note).catch(nothing);
  };
}

export interface PostCall {
  hear(note: Note, via: number): void;
  /** Asks the TV to answer. Call again when the post opens. */
  knock(): void;
  stop(): void;
  /** The TV has answered, so the room exists. */
  readonly answered: boolean;
}
/** The phone's side: knock, call directly, and fall back to the post itself when no direct way exists. */
export function callByPost(post: () => Post, s: string, got: (wire: Wire) => void): PostCall {
  let direct: DirectWire | null = null;
  let relay: PostWire | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let answered = false;
  let stopped = false;
  const tell = (note: Note) => post().send(TV, note);
  const askRelay = () => {
    if (stopped || relay || direct?.open) return;
    clearTimeout(timer);
    tell({ k: 'relay', s });
    timer = setTimeout(askRelay, 2500);
  };
  return {
    get answered() {
      return answered;
    },
    knock: () => !answered && tell({ k: 'knock', s }),
    stop: () => {
      stopped = true;
      clearTimeout(timer);
      if (!direct?.open) direct?.close();
    },
    hear: (note, via) => {
      if (note.s !== s) return;
      if (relay) return relay.hear(note);
      if (stopped) return;
      if (note.k === 'here' && !answered) {
        answered = true;
        if (typeof RTCPeerConnection === 'undefined') return askRelay();
        direct = new DirectWire(s, (offer) => tell(offer));
        const wire = direct;
        wire.onclose = askRelay;
        wire.onopen = () => {
          clearTimeout(timer);
          wire.onclose = nothing;
          got(wire);
        };
        timer = setTimeout(askRelay, DIRECT_WITHIN);
        void wire.call().catch(askRelay);
      } else if (note.k === 'relay' && !direct?.open) {
        clearTimeout(timer);
        direct?.close();
        relay = new PostWire(post(), TV, s, via);
        got(relay);
        relay.start();
      } else void direct?.hear(note).catch(nothing);
    },
  };
}
