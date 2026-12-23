import { HITS, RUNS } from '../content/motion';
import type { VehicleId } from '../content/vehicles';

/** Browsers keep a page silent until someone touches it, so everything waits for `unlock`. */
let ctx: AudioContext | null = null;
let out: GainNode | null = null;
let level = 0.8;
let heard: (playing: boolean) => void = () => {};
const files = new Map<string, Promise<AudioBuffer | null>>();

export const canPlay = (): boolean => ctx?.state === 'running';

export function unlock(): void {
  if (!ctx) {
    ctx = new AudioContext({ latencyHint: 'interactive' });
    out = ctx.createGain();
    out.gain.value = level;
    // Several vehicles at once must not clip.
    const squash = ctx.createDynamicsCompressor();
    out.connect(squash).connect(ctx.destination);
    ctx.onstatechange = () => heard(canPlay());
  }
  if (ctx.state !== 'running') void ctx.resume().catch(() => {});
}

export function onSound(tell: (playing: boolean) => void): void {
  heard = tell;
  tell(canPlay());
}

export function setVolume(percent: number): void {
  level = (percent / 100) ** 1.5;
  if (ctx && out) out.gain.setTargetAtTime(level, ctx.currentTime, 0.05);
}

function load(name: string, loop: boolean): Promise<AudioBuffer | null> {
  let file = files.get(name);
  if (!file) {
    file = fetch(`${import.meta.env.BASE_URL}sfx/vehicles/${name}.mp3`)
      .then((reply) => (reply.ok ? reply.arrayBuffer() : Promise.reject(new Error(name))))
      .then((data) => ctx!.decodeAudioData(data))
      .then((sound) => (loop ? seamless(sound) : sound))
      .catch(() => {
        files.delete(name); // Try again next time.
        return null;
      });
    files.set(name, file);
  }
  return file;
}

/** MP3 adds a little silence at both ends, which clicks in a loop. Trim it and blend the end into the start. */
function seamless(raw: AudioBuffer): AudioBuffer {
  const from = raw.getChannelData(0);
  const skip = Math.floor(raw.sampleRate * 0.04);
  const blend = Math.floor(raw.sampleRate * 0.12);
  const length = from.length - 2 * skip - blend;
  if (length < blend) return raw;
  const made = ctx!.createBuffer(1, length, raw.sampleRate);
  const to = made.getChannelData(0);
  to.set(from.subarray(skip, skip + length));
  for (let i = 0; i < blend; i += 1) {
    const k = i / blend;
    to[i] = to[i] * Math.sqrt(k) + from[skip + length + i] * Math.sqrt(1 - k);
  }
  return made;
}

/** The sound of one moving vehicle. Call `update` every frame with the same time its model gets. */
export class Engine {
  private id: VehicleId;
  private count = Infinity;
  private running: { source: AudioBufferSourceNode; gain: GainNode } | null = null;
  private starting = false;
  private go = 0;

  constructor(id: VehicleId) {
    this.id = id;
  }

  update(t: number, go: number): void {
    this.go = go;
    const count = HITS[this.id]?.(t) ?? 0;
    const landed = count > this.count;
    this.count = count;
    if (!ctx || !canPlay()) return;
    if (landed && go > 0.4) void this.hit();
    if (go <= 0.01) return this.stop();
    if (RUNS.has(this.id) && !this.running && !this.starting) void this.run();
    if (!this.running) return;
    this.running.gain.gain.setTargetAtTime(go, ctx.currentTime, 0.04);
    // Pitch climbs with speed, like a real engine.
    this.running.source.playbackRate.setTargetAtTime(0.8 + 0.26 * go, ctx.currentTime, 0.08);
  }

  stop(): void {
    this.go = 0;
    if (!this.running || !ctx) return;
    this.running.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
    this.running.source.stop(ctx.currentTime + 0.2);
    this.running = null;
  }

  private async run(): Promise<void> {
    this.starting = true;
    const buffer = await load(`${this.id}-loop`, true);
    this.starting = false;
    if (!buffer || !ctx || !out || this.go <= 0.01) return;
    const source = new AudioBufferSourceNode(ctx, { buffer, loop: true, playbackRate: 0.8 });
    const gain = new GainNode(ctx, { gain: 0 });
    source.connect(gain).connect(out);
    source.start();
    this.running = { source, gain };
  }

  private async hit(): Promise<void> {
    const buffer = await load(`${this.id}-hit`, false);
    if (!buffer || !ctx || !out) return;
    // A slightly different pitch each time, so repeats do not sound copied.
    const source = new AudioBufferSourceNode(ctx, { buffer, playbackRate: 0.94 + Math.random() * 0.12 });
    source.connect(out);
    source.start();
  }
}

/** A quick rev with no model on screen, for example when someone joins on the TV. */
export function revOnce(id: VehicleId, seconds = 1.7): void {
  if (!canPlay()) return;
  const engine = new Engine(id);
  const began = performance.now();
  const frame = () => {
    const t = (performance.now() - began) / 1000;
    if (t >= seconds) return engine.stop();
    engine.update(t, Math.min(1, t / 0.2, (seconds - t) / 0.4));
    requestAnimationFrame(frame);
  };
  frame();
}
