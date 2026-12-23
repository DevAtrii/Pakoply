import { existsSync, readFileSync, statSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BOARDS } from '../../src/content/boards';
import { LOBBY_MUSIC, SFX } from '../../src/content/sfx';

/** Remembers what was asked of it, and lets a test move the clock. */
class FakeParam {
  value = 1;
  calls: { to: number; at: number }[] = [];
  setTargetAtTime(to: number, at: number) {
    this.calls.push({ to, at });
  }
  cancelScheduledValues(at: number) {
    this.calls = this.calls.filter((call) => call.at < at);
  }
  /** Where it is heading at that moment. */
  goal(at = Infinity) {
    return this.calls.filter((call) => call.at <= at).at(-1)?.to ?? this.value;
  }
}
class FakeNode {
  gain = new FakeParam();
  threshold = new FakeParam();
  knee = new FakeParam();
  ratio = new FakeParam();
  attack = new FakeParam();
  release = new FakeParam();
  playbackRate = new FakeParam();
  curve: Float32Array | null = null;
  to: FakeNode[] = [];
  connect(node: FakeNode) {
    this.to.push(node);
    return node;
  }
  disconnect() {
    this.to = [];
  }
}
class FakeSource extends FakeNode {
  buffer: { duration: number; url: string } | null = null;
  loop = false;
  loopStart = 0;
  loopEnd = 0;
  onended: (() => void) | null = null;
  began: number | null = null;
  offset = 0;
  ends: number | null = null;
  start(at = 0, offset = 0) {
    this.began = at || context.currentTime;
    this.offset = offset;
  }
  stop(at = 0) {
    this.ends = at;
  }
}
let context: FakeContext;
class FakeContext {
  currentTime = 10;
  state = 'suspended';
  destination = new FakeNode();
  sources: FakeSource[] = [];
  onstatechange: (() => void) | null = null;
  constructor() {
    context = this;
  }
  resume() {
    this.become('running');
    return Promise.resolve();
  }
  become(state: string) {
    this.state = state;
    this.onstatechange?.();
  }
  createGain = () => new FakeNode();
  createDynamicsCompressor = () => new FakeNode();
  createWaveShaper = () => new FakeNode();
  createBufferSource() {
    const made = new FakeSource();
    this.sources.push(made);
    return made;
  }
  createBuffer = (_channels: number, length: number, sampleRate: number) => buffer('cut', length, sampleRate);
  decodeAudioData = (data: { url: string }) => Promise.resolve(buffer(data.url));
}
const buffer = (url: string, length = 4800, sampleRate = 48000) => {
  const samples = new Float32Array(length).fill(0.5);
  return { url, length, sampleRate, duration: length / sampleRate, getChannelData: () => samples };
};

let missing: Set<string>;
let fetched: string[];
let page: EventTarget & { visibilityState: string };
const settled = () => new Promise((done) => setTimeout(done, 5));
const named = (part: string) => context.sources.filter((source) => source.buffer?.url.includes(part));
const fresh = async (unlocked = true) => {
  vi.resetModules();
  const engine = await import('../../src/audio/engine');
  const mixer = await import('../../src/audio/mixer');
  if (unlocked) engine.unlock();
  await settled();
  return { ...engine, ...mixer };
};
/** The gain a source is played through, then the bus after it. */
const busOf = (source: FakeSource) => source.to[0].to[0];

beforeEach(() => {
  missing = new Set();
  fetched = [];
  page = Object.assign(new EventTarget(), { visibilityState: 'visible' });
  vi.stubGlobal('AudioContext', FakeContext);
  vi.stubGlobal('document', page);
  vi.stubGlobal('fetch', async (url: string) => {
    fetched.push(url);
    const ok = ![...missing].some((part) => url.includes(part));
    return { ok, arrayBuffer: async () => ({ url }) };
  });
});
afterEach(() => vi.unstubAllGlobals());

describe('sound files', () => {
  const effects = Object.entries(SFX).flatMap(([group, ids]) => ids.map((id) => `${group}/${id}`));
  it.each(effects)('%s exists and is small', (name) => {
    expect(existsSync(`public/sfx/${name}.mp3`)).toBe(true);
    expect(statSync(`public/sfx/${name}.mp3`).size).toBeLessThan(60_000);
  });
  it.each([LOBBY_MUSIC, ...BOARDS.map(({ id }) => id)])('%s has music that covers its loop', async (id) => {
    const { ROUND } = await fresh(false);
    const { size } = statSync(`public/music/${id}.mp3`);
    expect(size).toBeLessThan(900_000);
    // 80 kbit/s. The file must reach past the end of the round, or the loop would play silence.
    expect(size / 10_000).toBeGreaterThan(ROUND[id] + 0.1);
    expect(size / 10_000).toBeLessThan(ROUND[id] + 0.5);
  });
  it('holds nothing about who made the files', () => {
    for (const name of effects) expect(readFileSync(`public/sfx/${name}.mp3`).toString('latin1').toLowerCase()).not.toContain('eleven');
  });
});

describe('effects', () => {
  it('stays quiet and does not throw while sound is locked', async () => {
    const { play, loop, music, speak, mute, levels, preload } = await fresh(false);
    play('tap');
    loop('shake')();
    music('lobby');
    mute({ sfx: true });
    levels({ music: 0.5, sfx: 0.5, voice: 0.5 });
    preload(['tap']);
    await expect(speak('voice/V1.mp3')).resolves.toBeUndefined();
    expect(fetched).toEqual([]);
  });

  it('skips a missing file and tries it again next time', async () => {
    const { play } = await fresh();
    missing.add('coins');
    play('coins');
    await settled();
    expect(context.sources).toHaveLength(0);
    missing.clear();
    play('coins');
    await settled();
    expect(context.sources).toHaveLength(1);
  });

  it('keeps the asked pitch, gain and delay', async () => {
    const { play } = await fresh();
    play('count', { pitch: 1.5, gain: 0.4, delay: 2 });
    await settled();
    const [source] = context.sources;
    expect(source.playbackRate.value).toBe(1.5);
    expect(source.to[0].gain.value).toBe(0.4);
    expect(source.began).toBe(12);
  });

  it('varies the pitch of real things a little, and never that of notes', async () => {
    const { play } = await fresh();
    for (let i = 0; i < 12; i += 1) {
      play('coins');
      play('turn');
      await settled();
      context.currentTime += 1;
    }
    const pitches = named('coins').map((source) => source.playbackRate.value);
    expect(new Set(pitches).size).toBeGreaterThan(6);
    for (const pitch of pitches) expect(Math.abs(pitch - 1)).toBeLessThanOrEqual(0.04);
    expect(new Set(named('turn').map((source) => source.playbackRate.value))).toEqual(new Set([1]));
  });

  it('limits copies of one sound and stops the oldest', async () => {
    const { play } = await fresh();
    for (let i = 0; i < 6; i += 1) {
      play('hop');
      await settled();
      context.currentTime += 0.05;
    }
    expect(context.sources).toHaveLength(6);
    expect(context.sources.map((source) => source.ends !== null)).toEqual([true, true, false, false, false, false]);
  });

  it('plays two at the very same moment only once', async () => {
    const { play } = await fresh();
    play('land');
    play('land');
    await settled();
    expect(context.sources).toHaveLength(1);
  });

  it('drops a sound that loaded too late', async () => {
    const { play } = await fresh();
    play('tabahi');
    context.currentTime += 2;
    await settled();
    expect(context.sources).toHaveLength(0);
  });

  it('starts a loop asked for while locked, and stops it for good', async () => {
    const { loop, unlock, ROUND } = await fresh(false);
    const stop = loop('heartbeat');
    unlock();
    await settled();
    const [source] = context.sources;
    expect(source.loop).toBe(true);
    expect(source.loopEnd - source.loopStart).toBeCloseTo(ROUND.heartbeat);
    stop();
    expect(source.ends).not.toBeNull();
    context.become('suspended');
    context.become('running');
    await settled();
    expect(context.sources).toHaveLength(1);
  });

  it('does not start a loop that was stopped before it loaded', async () => {
    const { loop } = await fresh();
    loop('shake')();
    await settled();
    expect(context.sources).toHaveLength(0);
  });
});

describe('music', () => {
  it('waits for unlock, then plays the last track asked for', async () => {
    const { music, unlock } = await fresh(false);
    music('lobby');
    music('lahore-gali');
    unlock();
    await settled();
    expect(context.sources.map((source) => source.buffer?.url)).toEqual([expect.stringContaining('music/lahore-gali.mp3')]);
  });

  it('fades to another track, and to nothing', async () => {
    const { music } = await fresh();
    music('lobby');
    await settled();
    music('lobby');
    await settled();
    expect(context.sources).toHaveLength(1);
    music('karachi-sahil');
    await settled();
    const [lobby, sahil] = context.sources;
    expect(lobby.to[0].gain.goal()).toBe(0);
    expect(lobby.ends).not.toBeNull();
    expect(sahil.to[0].gain.goal()).toBeGreaterThan(0.5);
    music(null);
    expect(sahil.ends).not.toBeNull();
  });

  it('pauses with the page hidden and goes on from the same place', async () => {
    const { music, ROUND } = await fresh();
    music('lobby');
    await settled();
    context.currentTime += ROUND.lobby + 7;
    page.visibilityState = 'hidden';
    page.dispatchEvent(new Event('visibilitychange'));
    expect(context.sources[0].ends).not.toBeNull();
    page.visibilityState = 'visible';
    page.dispatchEvent(new Event('visibilitychange'));
    await settled();
    expect(context.sources).toHaveLength(2);
    expect(context.sources[1].offset).toBeCloseTo(7);
  });

  it('goes down under a big sound and comes back after the longest one', async () => {
    const { music, play, openDesk } = await fresh();
    music('lobby');
    play('tap');
    await settled();
    const { gain } = openDesk()!.dip as unknown as FakeNode;
    expect(gain.calls).toEqual([]);
    play('tabahi');
    await settled();
    context.currentTime += 0.2;
    play('thud');
    await settled();
    expect(gain.goal(11)).toBeLessThan(0.5);
    expect(gain.goal(11.6)).toBeLessThan(0.5);
    expect(gain.goal(11.8)).toBe(1);
  });

  it('this phone can switch off music or sounds alone', async () => {
    const { mute, music, play, openDesk } = await fresh();
    mute({ music: true });
    music('lobby');
    play('tap');
    await settled();
    expect(named('music')).toHaveLength(0);
    expect(named('tap')).toHaveLength(1);
    mute({ music: false, sfx: true });
    play('tap');
    await settled();
    expect(named('music')).toHaveLength(1);
    expect(named('tap')).toHaveLength(1);
    const desk = openDesk() as unknown as Record<string, FakeNode>;
    expect([desk.sfx, desk.vehicles, desk.voice].map((bus) => bus.gain.goal())).toEqual([0, 0, 0]);
    expect(desk.music.gain.goal()).toBe(1);
  });
});

describe('levels', () => {
  it('sets each bus with an even curve, on top of the own switches', async () => {
    const { levels, mute, openDesk } = await fresh();
    levels({ music: 0.5, sfx: 0.2, voice: 0 });
    const desk = openDesk() as unknown as Record<string, FakeNode>;
    const goals = () => ['music', 'sfx', 'vehicles', 'voice'].map((bus) => Number(desk[bus].gain.goal().toFixed(4)));
    expect(goals()).toEqual([0.25, 0.04, 0.04, 0]);
    mute({ sfx: true });
    expect(goals()).toEqual([0.25, 0, 0, 0]);
    mute({ sfx: false });
    expect(goals()).toEqual([0.25, 0.04, 0.04, 0]);
  });

  it('remembers what was set before unlock, and does not pile up while a slider moves', async () => {
    const { levels, unlock, openDesk } = await fresh(false);
    for (let i = 0; i <= 100; i += 1) levels({ music: i / 200, sfx: 1, voice: 1 });
    unlock();
    const { gain } = openDesk()!.music as unknown as FakeNode;
    expect(gain.goal()).toBe(0.25);
    for (let i = 0; i <= 100; i += 1) levels({ music: i / 100, sfx: 1, voice: 1 });
    expect(gain.calls).toHaveLength(1);
    expect(gain.goal()).toBe(1);
  });

  it('survives nonsense', async () => {
    const { levels, openDesk } = await fresh();
    levels({ music: 9, sfx: Number.NaN, voice: -1 });
    const desk = openDesk() as unknown as Record<string, FakeNode>;
    expect([desk.music.gain.goal(), desk.sfx.gain.goal(), desk.voice.gain.goal()]).toEqual([1, 0, 0]);
  });
});

describe('voices', () => {
  it('says one line at a time, turns the rest down, and resolves at the end', async () => {
    const { speak, openDesk } = await fresh();
    const done: string[] = [];
    void speak('voice/A.mp3', 1.5).then(() => done.push('A'));
    void speak('voice/B.mp3').then(() => done.push('B'));
    await settled();
    expect(context.sources).toHaveLength(1);
    const [first] = context.sources;
    expect(first.playbackRate.value).toBe(1.5);
    const desk = openDesk() as unknown as Record<string, FakeNode>;
    expect(first.to[0]).toBe(desk.voice);
    expect(desk.hushMusic.gain.goal()).toBeLessThan(0.5);
    expect(desk.hushRest.gain.goal()).toBeLessThan(1);
    expect(done).toEqual([]);
    first.onended!();
    await settled();
    expect(done).toEqual(['A']);
    expect(context.sources).toHaveLength(2);
    context.sources[1].onended!();
    await settled();
    expect(done).toEqual(['A', 'B']);
    expect(desk.hushMusic.gain.goal()).toBe(1);
    expect(desk.hushRest.gain.goal()).toBe(1);
  });

  it('resolves at once when the file is missing, muted or turned to zero', async () => {
    const { speak, mute, levels } = await fresh();
    missing.add('gone');
    await speak('voice/gone.mp3');
    mute({ sfx: true });
    await speak('voice/A.mp3');
    mute({ sfx: false });
    levels({ music: 1, sfx: 1, voice: 0 });
    await speak('voice/A.mp3');
    expect(context.sources).toHaveLength(0);
  });

  it('does not hang when the browser never reports the end', async () => {
    const { speak } = await fresh();
    vi.useFakeTimers();
    let done = false;
    void speak('voice/A.mp3', 2).then(() => (done = true));
    await vi.advanceTimersByTimeAsync(500);
    expect(done).toBe(false);
    await vi.advanceTimersByTimeAsync(700);
    vi.useRealTimers();
    expect(done).toBe(true);
  });
});

describe('vehicles', () => {
  it('go through their own bus, so the sounds slider covers them', async () => {
    vi.stubGlobal('GainNode', class extends FakeNode {});
    vi.stubGlobal('AudioBufferSourceNode', class extends FakeSource {
      constructor(on: FakeContext, options: { buffer: FakeSource['buffer'] }) {
        super();
        this.buffer = options.buffer;
        on.sources.push(this);
      }
    });
    const { Engine, openDesk } = await fresh();
    const rickshaw = new Engine('rickshaw');
    rickshaw.update(0, 1);
    await settled();
    expect(busOf(context.sources[0])).toBe(openDesk()!.vehicles);
  });
});

/** Just enough of a page for the button sounds. */
class FakeElement extends EventTarget {
  type = '';
  value = '';
  min = '0';
  max = '100';
  dataset: { sfx?: string } = {};
  constructor(private is: string[], sfx?: string) {
    super();
    if (sfx) this.dataset.sfx = sfx;
  }
  closest(query: string) {
    if (query === '[data-sfx]') return this.dataset.sfx ? this : null;
    return this.is.includes('button') ? this : null;
  }
  matches(query: string) {
    return this.is.some((what) => query.includes(what));
  }
  getAttribute = (name: string) => (name === 'aria-disabled' && this.is.includes('off') ? 'true' : null);
}
describe('button sounds', () => {
  const press = (kind: string, target: FakeElement, more: object = {}) => {
    const event = Object.assign(new Event(kind), more);
    Object.defineProperty(event, 'target', { value: target });
    for (const tell of heard.get(kind) ?? []) tell(event);
    return new Promise((done) => setTimeout(done, 10));
  };
  let heard: Map<string, ((event: Event) => void)[]>;
  const setup = async () => {
    heard = new Map();
    vi.stubGlobal('Element', FakeElement);
    vi.stubGlobal('document', {
      visibilityState: 'visible',
      addEventListener: (kind: string, tell: (event: Event) => void) => heard.set(kind, [...(heard.get(kind) ?? []), tell]),
    });
    const mixer = await fresh();
    const { installUiSounds } = await import('../../src/audio/ui');
    installUiSounds();
    installUiSounds();
    await settled();
    return mixer;
  };
  const played = () => context.sources.map((source) => source.buffer!.url.match(/([\w-]+)\.mp3/)![1]);

  it('taps once, toggles switches, and follows data-sfx', async () => {
    await setup();
    await press('click', new FakeElement(['button']));
    await press('click', new FakeElement(['button', '[role="switch"]']));
    await press('click', new FakeElement(['button'], 'confirm'));
    await press('click', new FakeElement(['button'], 'none'));
    await press('click', new FakeElement(['text']));
    expect(played()).toEqual(['tap', 'toggle', 'confirm']);
  });

  it('adds nothing when the button already played its own sound', async () => {
    const { play } = await setup();
    const pressed = press('click', new FakeElement(['button']));
    play('stamp');
    await pressed;
    expect(played()).toEqual(['stamp']);
  });

  it('says no quietly on disabled buttons', async () => {
    await setup();
    await press('pointerdown', new FakeElement(['button', ':disabled']), { isPrimary: true, button: 0 });
    context.currentTime += 1;
    await press('click', new FakeElement(['button', 'off']));
    await press('pointerdown', new FakeElement(['button']), { isPrimary: true, button: 0 });
    expect(played()).toEqual(['error', 'error']);
    expect(context.sources[0].to[0].gain.value).toBeLessThan(1);
  });

  it('ticks once per step of a slider, not faster than the ear can follow', async () => {
    await setup();
    const slider = new FakeElement([]);
    slider.type = 'range';
    const step = (value: string, at: number) => {
      slider.value = value;
      context.currentTime = 20 + at / 1000;
      return press('input', slider);
    };
    await step('10', 0);
    await step('10', 100);
    await new Promise((done) => setTimeout(done, 50));
    await step('20', 200);
    expect(played()).toEqual(['tick', 'tick']);
    expect(context.sources[1].playbackRate.value).toBeGreaterThan(context.sources[0].playbackRate.value);
  });
});
