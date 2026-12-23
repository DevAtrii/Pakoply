import { SFX, type SfxGroup, type SfxId } from '../content/sfx';
import { asset, load, openDesk, unload, watchSound, type Desk } from './engine';

export interface PlayOptions {
  /** 1 is normal. Used for rising steps, hops and counters. */
  pitch?: number;
  /** 0 to 1. */
  gain?: number;
  /** Seconds from now. */
  delay?: number;
}

/**
 * Seconds in one round of each repeating sound, printed by tools/audio/build_effects.py and build_music.py.
 * The files are a little longer than one round, so the loop never touches the silence MP3 adds at both ends.
 */
export const ROUND: Record<string, number> = {
  shake: 1.6,
  heartbeat: 0.85,
  clock: 1,
  wheel: 1.6,
  lobby: 61.1,
  'lahore-gali': 73.835,
  'lahore-nehar': 62.632,
  'lahore-foodstreet': 59.962,
  'karachi-sahil': 62.243,
  'karachi-adda': 56.528,
  'karachi-barish': 59.939,
  'faisalabad-ghanta': 60.07,
  'faisalabad-mill': 70.931,
  'faisalabad-kapra': 58.934,
  'multan-mitti': 60.063,
  'multan-bagh': 61.367,
  'multan-qila': 69.314,
  'islamabad-margalla': 57.558,
  'islamabad-sector': 68.64,
  'islamabad-dam': 79.945,
};
const LOOP_FROM = 0.1;

/** Seconds the music stays down under a big sound. */
const BIG: Partial<Record<SfxId, number>> = {
  start: 1.4, land: 0.3, bigroll: 1.6, 'cash-slam': 0.4, thud: 0.6, hammer: 0.4, tabahi: 1.7, streak2: 0.6, streak3: 1.4, build: 1, levelup: 1, cityfull: 2,
  qabza: 1.9, doorslam: 0.6, whistle: 0.6, 'power-off': 1.6, 'wheel-stop': 1.5, victory: 3, cheer: 2.8, sad: 1.9,
};
/** Sounds with notes in them keep their exact pitch. The rest change a little every time, like real things do. */
const TUNED = new Set<SfxId>([
  'confirm', 'error', 'join', 'leave', 'turn', 'crown', 'start', 'streak1', 'streak2', 'streak3', 'levelup', 'cityfull', 'qabza', 'offer', 'victory', 'cheer', 'sad', 'power-off', 'power-on',
]);
/** The same sound at most this many times at once. The oldest makes room. */
const COPIES = 4;
/** A sound that took longer than this to load would come too late, so it is skipped. */
const TOO_LATE = 0.5;
const MUSIC_LEVEL = 0.8;

/** This device's own switches, and the balance the host picked. */
const off = { music: false, sfx: false };
const mix = { music: 1, sfx: 1, voice: 1 };
const noEffects = (): boolean => off.sfx || mix.sfx === 0;
const noVoice = (): boolean => off.sfx || mix.voice === 0;

const groupOf = new Map(Object.entries(SFX).flatMap(([group, ids]) => ids.map((id) => [id, group as SfxGroup] as const)));
const effect = (id: SfxId): Promise<AudioBuffer | null> => load(asset(`sfx/${groupOf.get(id)}/${id}.mp3`), id in ROUND ? undefined : prompt);

/** Some browsers leave the silence that MP3 adds at the start. Cut it, so a hit lands exactly when asked. */
function prompt(raw: AudioBuffer): AudioBuffer {
  const from = raw.getChannelData(0);
  let top = 0;
  for (const v of from) top = Math.max(top, Math.abs(v));
  const first = from.findIndex((v) => Math.abs(v) > top * 0.005);
  const skip = Math.min(first - Math.floor(raw.sampleRate * 0.002), Math.floor(raw.sampleRate * 0.06));
  if (skip <= 0) return raw;
  const made = openDesk()?.ctx.createBuffer(1, from.length - skip, raw.sampleRate);
  made?.getChannelData(0).set(from.subarray(skip));
  return made ?? raw;
}

/** Loads sounds before they are needed, all effects if no ids are given. Waits for sound to be unlocked. */
export function preload(ids: readonly SfxId[] = [...groupOf.keys()] as SfxId[]): void {
  let done = false;
  watchSound(() => {
    if (done || !openDesk()) return;
    done = true;
    for (const id of ids) void effect(id);
  });
}

let asked = 0;
/** How many sounds were asked for so far. ui.ts uses it to stay quiet when a button already made its own sound. */
export const soundsAsked = (): number => asked;

const playing = new Map<SfxId, { source: AudioBufferSourceNode; gain: GainNode; at: number }[]>();

export function play(id: SfxId, options: PlayOptions = {}): void {
  asked += 1;
  const desk = openDesk();
  if (!desk || noEffects()) return;
  const at = desk.ctx.currentTime + Math.max(0, options.delay ?? 0);
  void effect(id).then((buffer) => buffer && begin(desk, id, buffer, at, options));
}

function begin(desk: Desk, id: SfxId, buffer: AudioBuffer, wanted: number, { pitch, gain: loud = 1 }: PlayOptions): void {
  const { ctx } = desk;
  const now = ctx.currentTime;
  if (now - wanted > TOO_LATE || !openDesk() || noEffects()) return;
  const at = Math.max(now, wanted);
  const copies = playing.get(id) ?? [];
  playing.set(id, copies);
  // Two at the very same moment would only be one sound, twice as loud.
  if (copies.some((copy) => Math.abs(copy.at - at) < 0.012)) return;
  if (copies.length >= COPIES) {
    const oldest = copies.shift()!;
    oldest.gain.gain.setTargetAtTime(0, now, 0.01);
    oldest.source.stop(now + 0.06);
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.playbackRate.value = pitch ?? (TUNED.has(id) ? 1 : 0.96 + Math.random() * 0.08);
  const gain = ctx.createGain();
  gain.gain.value = Math.min(1, Math.max(0, loud));
  source.connect(gain).connect(desk.sfx);
  const copy = { source, gain, at };
  copies.push(copy);
  source.onended = () => {
    const index = copies.indexOf(copy);
    if (index >= 0) copies.splice(index, 1);
    gain.disconnect();
  };
  source.start(at);
  if (BIG[id]) dip(desk, at, BIG[id]);
}

let dipEnds = 0;
/** Turns the music down for a moment. Cancelling only what comes later keeps the level from jumping. */
function dip({ dip: { gain } }: Desk, at: number, seconds: number): void {
  dipEnds = Math.max(dipEnds, at + seconds);
  gain.cancelScheduledValues(at);
  gain.setTargetAtTime(0.3, at, 0.03);
  gain.setTargetAtTime(1, dipEnds, 0.35);
}

/** Starts a repeating sound and returns the function that stops it. */
export function loop(id: SfxId, { pitch = 1, gain: loud = 1, delay = 0 }: PlayOptions = {}): () => void {
  asked += 1;
  let stopped = false;
  let started = false;
  let hush = () => {};
  // If sound is still locked, it starts as soon as it is unlocked.
  const forget = watchSound(() => void start());
  async function start() {
    const desk = openDesk();
    if (!desk || stopped || started) return;
    started = true;
    const { ctx } = desk;
    const at = ctx.currentTime + delay;
    const buffer = await effect(id);
    if (stopped) return;
    if (!buffer) return void (started = false);
    const made = repeat(desk, buffer, id, desk.sfx);
    made.source.playbackRate.value = pitch;
    made.source.start(Math.max(ctx.currentTime, at));
    made.gain.gain.setTargetAtTime(Math.min(1, loud), ctx.currentTime, 0.01);
    hush = () => fade(ctx, made, 0.04);
  }
  return () => {
    stopped = true;
    forget();
    hush();
    hush = () => {};
  };
}

interface Running {
  source: AudioBufferSourceNode;
  gain: GainNode;
}
/** A silent looping source, ready to start and to be turned up. */
function repeat({ ctx }: Desk, buffer: AudioBuffer, name: string, to: AudioNode): Running {
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  if (ROUND[name]) {
    source.loopStart = LOOP_FROM;
    source.loopEnd = LOOP_FROM + ROUND[name];
  }
  const gain = ctx.createGain();
  gain.gain.value = 0;
  source.connect(gain).connect(to);
  return { source, gain };
}
function fade(ctx: AudioContext, { source, gain }: Running, slow: number): void {
  gain.gain.cancelScheduledValues(ctx.currentTime);
  gain.gain.setTargetAtTime(0, ctx.currentTime, slow);
  source.onended = () => gain.disconnect();
  source.stop(ctx.currentTime + slow * 6);
}

let wanted: string | null = null;
let song: (Running & { track: string; began: number }) | null = null;
let fetching: string | null = null;
/** Where the music was when the page was hidden. */
let left = { track: '', at: 0 };
const hidden = (): boolean => globalThis.document?.visibilityState === 'hidden';
/** What should be playing right now. */
const due = (): string | null => (off.music || hidden() ? null : wanted);

/** Background music: a board id, 'lobby', or null to fade out. Remembered until sound is unlocked. */
export function music(track: string | null): void {
  wanted = track;
  void settle();
}

/** Makes what is playing match what is due. Called after anything that can change either. */
async function settle(): Promise<void> {
  const desk = openDesk();
  if (!desk) return;
  const { ctx } = desk;
  const track = due();
  if (song && song.track !== track) {
    const pause = hidden() && song.track === wanted;
    left = pause ? { track: song.track, at: (ctx.currentTime - song.began) % (ROUND[song.track] ?? Infinity) } : { track: '', at: 0 };
    fade(ctx, song, pause ? 0.05 : 0.25);
    if (!pause) unload(asset(`music/${song.track}.mp3`));
    song = null;
  }
  if (!track || song || fetching === track) return;
  fetching = track;
  const buffer = await load(asset(`music/${track}.mp3`));
  if (fetching === track) fetching = null;
  if (track !== wanted) unload(asset(`music/${track}.mp3`));
  if (!buffer || song || due() !== track || !openDesk()) return;
  const from = left.track === track ? left.at : 0;
  const made = repeat(desk, buffer, track, desk.music);
  made.source.start(0, from);
  made.gain.gain.setTargetAtTime(MUSIC_LEVEL, ctx.currentTime, 0.4);
  song = { ...made, track, began: ctx.currentTime - from };
}
globalThis.document?.addEventListener('visibilitychange', () => void settle());

/** This device's own switches. The game's volume and balance are separate. */
export function mute(switches: { music?: boolean; sfx?: boolean }): void {
  Object.assign(off, switches);
  balance();
  void settle();
}

/** The balance the host picked, each 0 to 1. Works on top of `mute` and `setVolume`, and can follow a slider. */
export function levels(next: { music: number; sfx: number; voice: number }): void {
  for (const key of ['music', 'sfx', 'voice'] as const) mix[key] = Math.min(1, Math.max(0, Number(next[key]) || 0));
  balance();
}
function balance(): void {
  const desk = openDesk();
  if (!desk) return;
  const now = desk.ctx.currentTime;
  const turn = ({ gain }: GainNode, to: number) => {
    gain.cancelScheduledValues(now);
    gain.setTargetAtTime(to ** 2, now, 0.016); // The square sounds even. It gets there in 50 ms.
  };
  const effects = off.sfx ? 0 : mix.sfx;
  turn(desk.sfx, effects);
  turn(desk.vehicles, effects);
  turn(desk.voice, off.sfx ? 0 : mix.voice);
  turn(desk.music, mix.music);
}
watchSound(() => {
  balance();
  void settle();
});

let line: Promise<void> = Promise.resolve();
/**
 * Plays one voice file at a time, with everything else turned down. A higher `rate` is faster and higher, like a chipmunk.
 * Resolves when the line has ended, or at once if it cannot be heard. Never rejects.
 */
export function speak(url: string, rate = 1): Promise<void> {
  line = line.then(() => say(url, rate)).catch(() => {});
  return line;
}
async function say(url: string, rate: number): Promise<void> {
  if (!openDesk() || noVoice()) return;
  const buffer = await load(url);
  unload(url); // The browser keeps the file itself.
  const desk = openDesk();
  if (!buffer || !desk || noVoice()) return;
  const { ctx } = desk;
  const speed = Math.min(4, Math.max(0.25, rate || 1));
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.playbackRate.value = speed;
  source.connect(desk.voice);
  const hush = (musicTo: number, restTo: number, slow: number) => {
    desk.hushMusic.gain.setTargetAtTime(musicTo, ctx.currentTime, slow);
    desk.hushRest.gain.setTargetAtTime(restTo, ctx.currentTime, slow);
  };
  hush(0.3, 0.5, 0.04);
  await new Promise<void>((done) => {
    source.onended = () => done();
    source.start();
    // If the browser stops sound in the middle, the end never comes. The next line must not wait for it.
    setTimeout(done, (buffer.duration / speed + 1) * 1000);
  });
  source.disconnect();
  hush(1, 1, 0.2);
}
