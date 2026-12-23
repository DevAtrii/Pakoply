/** A very small MQTT 3.1.1 client: connect, listen to one topic, publish without receipts. Nothing else is needed here. */
export interface MqttEvents {
  open(): void;
  message(body: Uint8Array): void;
  /** Called once, also when it never opened. */
  close(): void;
}

const CONNECT = 0x10;
const CONNACK = 2;
const PUBLISH = 3;
const SUBSCRIBE = 0x82;
const SUBACK = 9;
const PING = 0xc0;
/** Seconds. */
const KEEP_ALIVE = 40;
const OPEN_WITHIN = 8000;

const text = (value: string): number[] => {
  const bytes = new TextEncoder().encode(value);
  return [bytes.length >> 8, bytes.length & 255, ...bytes];
};

export function packet(head: number, ...parts: ArrayLike<number>[]): Uint8Array<ArrayBuffer> {
  const size = parts.reduce((sum, part) => sum + part.length, 0);
  const length: number[] = [];
  let rest = size;
  do {
    const seven = rest % 128;
    rest = Math.floor(rest / 128);
    length.push(rest > 0 ? seven | 128 : seven);
  } while (rest > 0);
  const out = new Uint8Array(1 + length.length + size);
  out.set([head, ...length]);
  let at = 1 + length.length;
  for (const part of parts) {
    out.set(part, at);
    at += part.length;
  }
  return out;
}

/** Cuts whole packets off the front of what has arrived. The rest waits for more. */
export function takePackets(bytes: Uint8Array): { packets: { type: number; flags: number; body: Uint8Array }[]; rest: Uint8Array } {
  const packets = [];
  let at = 0;
  for (;;) {
    let size = 0;
    let used = 1;
    for (let more = true; more; used += 1) {
      if (at + used >= bytes.length) return { packets, rest: bytes.slice(at) };
      const byte = bytes[at + used];
      size += (byte & 127) * 128 ** (used - 1);
      more = byte > 127 && used < 4;
    }
    if (at + used + size > bytes.length) return { packets, rest: bytes.slice(at) };
    packets.push({ type: bytes[at] >> 4, flags: bytes[at] & 15, body: bytes.slice(at + used, at + used + size) });
    at += used + size;
  }
}

export class Mqtt {
  ready = false;
  private socket: WebSocket;
  private rest = new Uint8Array();
  private beat: ReturnType<typeof setInterval> | undefined;
  private late: ReturnType<typeof setTimeout>;
  private done = false;
  private events: MqttEvents;

  constructor(url: string, topic: string, events: MqttEvents) {
    this.events = events;
    this.socket = new WebSocket(url, ['mqtt']);
    this.socket.binaryType = 'arraybuffer';
    this.late = setTimeout(() => this.close(), OPEN_WITHIN);
    const name = `pk${[...crypto.getRandomValues(new Uint8Array(8))].map((byte) => byte.toString(16).padStart(2, '0')).join('')}`;
    this.socket.onopen = () => this.write(packet(CONNECT, text('MQTT'), [4, 2, 0, KEEP_ALIVE], text(name)));
    this.socket.onclose = this.socket.onerror = () => this.end();
    this.socket.onmessage = ({ data }) => {
      const all = new Uint8Array(this.rest.length + (data as ArrayBuffer).byteLength);
      all.set(this.rest);
      all.set(new Uint8Array(data as ArrayBuffer), this.rest.length);
      const { packets, rest } = takePackets(all);
      this.rest = new Uint8Array(rest);
      for (const { type, flags, body } of packets) {
        if (type === CONNACK) {
          if (body[1] !== 0) return this.close();
          this.write(packet(SUBSCRIBE, [0, 1], text(topic), [0]));
          this.beat = setInterval(() => this.write(packet(PING)), KEEP_ALIVE * 500);
        } else if (type === SUBACK) {
          if (body[2] === 128) return this.close();
          clearTimeout(this.late);
          this.ready = true;
          events.open();
        } else if (type === PUBLISH) {
          const name = (body[0] << 8) | body[1];
          events.message(body.subarray(2 + name + (flags & 6 ? 2 : 0)));
        }
      }
    };
  }

  publish(topic: string, body: Uint8Array): void {
    if (this.ready) this.write(packet(PUBLISH << 4, text(topic), body));
  }

  close(): void {
    this.socket.close();
    this.end();
  }

  private write(bytes: Uint8Array<ArrayBuffer>): void {
    if (this.socket.readyState === WebSocket.OPEN) this.socket.send(bytes);
  }

  private end(): void {
    if (this.done) return;
    this.done = true;
    this.ready = false;
    clearInterval(this.beat);
    clearTimeout(this.late);
    this.socket.onmessage = null;
    this.events.close();
  }
}
