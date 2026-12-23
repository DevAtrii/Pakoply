import { HITS, RUNS } from '../content/motion';
import type { VehicleId } from '../content/vehicles';

/** Where every sound goes through, on its way to the speaker. mixer.ts uses it too. */
export interface Desk {
  ctx: AudioContext;
  sfx: GainNode;
  music: GainNode;
  vehicles: GainNode;
  voice: GainNode;
  /** Turned down under big effects. */
  dip: GainNode;
  /** Turned down while the announcer talks: music, and everything else. */
  hushMusic: GainNode;
  hushRest: GainNode;
}

/** Browsers keep a page silent until someone touches it, so everything waits for `unlock`. */
let desk: Desk | null = null;
let out: GainNode | null = null;
let level = 0.8;
let heard: (playing: boolean) => void = () => {};
const watchers = new Set<() => void>();
const files = new Map<string, Promise<AudioBuffer | null>>();

export const canPlay = (): boolean => desk?.ctx.state === 'running';
/** The desk, but only while sound can really be heard. */
export const openDesk = (): Desk | null => (canPlay() ? desk : null);

/** Runs `tell` when sound is unlocked, interrupted or resumed, and once now if it was unlocked before. */
export function watchSound(tell: () => void): () => void {
  watchers.add(tell);
  if (desk) tell();
  return () => watchers.delete(tell);
}

function build(): Desk {
  const ctx = new AudioContext({ latencyHint: 'interactive' });
  const gain = (value: number, to: AudioNode) => {
    const made = ctx.createGain();
    made.gain.value = value;
    made.connect(to);
    return made;
  };
  // Many sounds at once must not clip: first a fast limiter, then a curve that rounds off whatever still gets past it.
  const round = ctx.createWaveShaper();
  round.curve = Float32Array.from({ length: 2049 }, (_, i) => {
    const x = i / 1024 - 1;
    const over = Math.abs(x) - 0.8;
    return over <= 0 ? x : Math.sign(x) * (0.8 + 0.18 * Math.tanh(over / 0.18));
  });
  round.connect(ctx.destination);
  const limit = ctx.createDynamicsCompressor();
  limit.threshold.value = -8;
  limit.knee.value = 6;
  limit.ratio.value = 20;
  limit.attack.value = 0.002;
  limit.release.value = 0.16;
  limit.connect(round);
  out = gain(level, limit);
  const hushMusic = gain(1, out);
  const hushRest = gain(1, out);
  const dip = gain(1, hushMusic);
  // Several vehicles at once get squashed on their own, so they do not push the other sounds down.
  const squash = ctx.createDynamicsCompressor();
  squash.connect(hushRest);
  return { ctx, sfx: gain(1, hushRest), music: gain(1, dip), vehicles: gain(1, squash), voice: gain(1, out), dip, hushMusic, hushRest };
}

export function unlock(): void {
  if (!desk) {
    desk = build();
    desk.ctx.onstatechange = () => {
      heard(canPlay());
      for (const tell of watchers) tell();
    };
    for (const tell of watchers) tell();
  }
  if (desk.ctx.state !== 'running') void desk.ctx.resume().catch(() => {});
}

export function onSound(tell: (playing: boolean) => void): void {
  heard = tell;
  tell(canPlay());
}

export function setVolume(percent: number): void {
  level = (percent / 100) ** 1.5;
  if (desk && out) out.gain.setTargetAtTime(level, desk.ctx.currentTime, 0.05);
}

/** The address of something in the public folder. */
export const asset = (path: string): string => `${import.meta.env.BASE_URL}${path}`;

/** Gets and decodes a sound file. Null if it is missing. Works only after `unlock`. */
export function load(url: string, change: (sound: AudioBuffer) => AudioBuffer = (sound) => sound): Promise<AudioBuffer | null> {
  let file = files.get(url);
  if (!file) {
    file = fetch(url)
      .then((reply) => (reply.ok ? reply.arrayBuffer() : Promise.reject(new Error(url))))
      .then((data) => desk!.ctx.decodeAudioData(data))
      .then(change)
      .catch(() => {
        files.delete(url); // Try again next time.
        return null;
      });
    files.set(url, file);
  }
  return file;
}
/** Long files take a lot of memory once decoded. */
export const unload = (url: string): boolean => files.delete(url);

/** MP3 adds a little silence at both ends, which clicks in a loop. Trim it and blend the end into the start. */
function seamless(raw: AudioBuffer): AudioBuffer {
  const from = raw.getChannelData(0);
  const skip = Math.floor(raw.sampleRate * 0.04);
  const blend = Math.floor(raw.sampleRate * 0.12);
  const length = from.length - 2 * skip - blend;
  if (length < blend) return raw;
  const made = desk!.ctx.createBuffer(1, length, raw.sampleRate);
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
    const ctx = openDesk()?.ctx;
    if (!ctx) return;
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
    if (!this.running || !desk) return;
    const { ctx } = desk;
    this.running.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
    this.running.source.stop(ctx.currentTime + 0.2);
    this.running = null;
  }

  private async run(): Promise<void> {
    this.starting = true;
    const buffer = await load(asset(`sfx/vehicles/${this.id}-loop.mp3`), seamless);
    this.starting = false;
    if (!buffer || !desk || this.go <= 0.01) return;
    const { ctx, vehicles } = desk;
    const source = new AudioBufferSourceNode(ctx, { buffer, loop: true, playbackRate: 0.8 });
    const gain = new GainNode(ctx, { gain: 0 });
    source.connect(gain).connect(vehicles);
    source.start();
    this.running = { source, gain };
  }

  private async hit(): Promise<void> {
    const buffer = await load(asset(`sfx/vehicles/${this.id}-hit.mp3`));
    if (!buffer || !desk) return;
    // A slightly different pitch each time, so repeats do not sound copied.
    const source = new AudioBufferSourceNode(desk.ctx, { buffer, playbackRate: 0.94 + Math.random() * 0.12 });
    source.connect(desk.vehicles);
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
