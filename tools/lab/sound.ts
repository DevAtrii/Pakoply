import '@fontsource/baloo-2/500.css';
import '@fontsource/baloo-2/800.css';
import '@fontsource/bowlby-one/400.css';
import { revOnce, setVolume, unlock } from '../../src/audio/engine';
import { levels, loop, music, play, preload, ROUND, speak } from '../../src/audio/mixer';
import { installUiSounds } from '../../src/audio/ui';
import { BOARDS } from '../../src/content/boards';
import { LINES } from '../../src/content/lines';
import { LOBBY_MUSIC, SFX, type SfxId } from '../../src/content/sfx';
import { VEHICLES } from '../../src/content/vehicles';
import '../../src/ui/theme.css';
import made from '../audio/effects.json';

/** Every sound and track by hand: the finished one as the game plays it, then the raw takes it was chosen or built from. */
const takes = Object.keys(import.meta.glob('/tools/audition/takes/*/*.mp3'));
const usedBy = made as Record<string, string[]>;
for (const kind of ['pointerup', 'click', 'keydown']) window.addEventListener(kind, unlock, true);
installUiSounds();
preload();

const main = document.createElement('main');
document.getElementById('app')!.append(main);
const add = <K extends keyof HTMLElementTagNameMap>(to: HTMLElement, kind: K, text = '', name = ''): HTMLElementTagNameMap[K] => {
  const item = document.createElement(kind);
  item.textContent = text;
  if (name) item.className = name;
  to.append(item);
  return item;
};
const button = (to: HTMLElement, text: string, press: (self: HTMLButtonElement) => void, name = '') => {
  const item = add(to, 'button', text, name);
  item.dataset.sfx = 'none';
  item.onclick = () => press(item);
  return item;
};

add(main, 'h1', 'Pakoply sounds');
const note = add(main, 'p', 'Nobody has listened to these yet. ', 'note');
add(note, 'span', 'They were chosen and levelled by measurements only. Green plays the finished sound the way the game does. Numbers play the raw takes, and a yellow edge marks the ones used in the finished sound.');

const bench = add(main, 'div', '', 'bench');
const mix = { music: 1, sfx: 1, voice: 1 };
const slider = (name: string, value: number, change: (value: number) => void) => {
  const label = add(bench, 'label', name);
  const input = add(label, 'input');
  Object.assign(input, { type: 'range', min: '0', max: '100', step: '5', value: String(value) });
  input.oninput = () => change(Number(input.value));
};
slider('Volume', 80, setVolume);
slider('Music', 100, (value) => levels(Object.assign(mix, { music: value / 100 })));
slider('Sounds', 100, (value) => levels(Object.assign(mix, { sfx: value / 100 })));
slider('Voices', 100, (value) => levels(Object.assign(mix, { voice: value / 100 })));
let speed = 1;
const voices = [...LINES].sort(() => Math.random() - 0.5);
button(bench, 'Say a line', () => void speak(`/voice/${voices[0].id}.mp3`, speed).then(() => voices.push(voices.shift()!)));
button(bench, 'Speed 1x', (self) => {
  speed = { 1: 1.25, 1.25: 1.5, 1.5: 2, 2: 0.8, 0.8: 1 }[speed] ?? 1;
  self.textContent = `Speed ${speed}x`;
});
button(bench, 'Everything at once', () => {
  for (const [i, id] of (['bigroll', 'land', 'tabahi', 'coins', 'cityfull', 'streak3', 'cheer', 'victory'] as const).entries()) play(id, { delay: i * 0.08 });
  for (const { id } of VEHICLES.slice(0, 4)) revOnce(id);
});

/** Raw takes play as they came, straight from the file. */
const raw = new Audio();
raw.volume = 0.6;
function rawTakes(row: HTMLElement, name: string) {
  const [group, id] = name.split('/');
  const found = takes.filter((path) => path.includes(`/${group}/`) && new RegExp(`/${id}(-\\d)?\\.mp3$`).test(path));
  for (const [i, path] of found.entries()) {
    const key = path.replace('/tools/audition/takes/', '').replace('.mp3', '');
    const item = button(row, String(i + 1), () => {
      music(null);
      raw.src = path;
      void raw.play().catch(() => {});
    }, usedBy[name]?.includes(key) || group === 'music' ? 'used' : '');
    item.ariaLabel = `${name}, raw take ${i + 1}`;
  }
  const others = (usedBy[name] ?? []).filter((key) => !key.startsWith(name));
  if (others.length) add(row, 'small', `with ${others.join(', ')}`);
}

for (const [group, ids] of Object.entries(SFX)) {
  add(main, 'h2', group);
  const list = add(main, 'div', '', 'list');
  for (const id of ids as readonly SfxId[]) {
    const row = add(list, 'div', '', 'row');
    add(row, 'b', id);
    let stop: (() => void) | null = null;
    button(row, id in ROUND ? 'Play, repeats' : 'Play', (self) => {
      if (!(id in ROUND)) return play(id);
      if (stop) stop();
      stop = stop ? null : loop(id);
      self.classList.toggle('on', stop !== null);
    }, 'game');
    rawTakes(row, `${group}/${id}`);
  }
}

add(main, 'h2', 'Music');
const list = add(main, 'div', '', 'list');
let now: HTMLButtonElement | null = null;
for (const [id, name] of [[LOBBY_MUSIC, 'Lobby'], ...BOARDS.map((board) => [board.id, board.name])]) {
  const row = add(list, 'div', '', 'row');
  add(add(row, 'b', `${name} `), 'small', `${Math.round(ROUND[id])} s, repeats`);
  button(row, 'Play', (self) => {
    raw.pause();
    const again = now === self;
    now?.classList.remove('on');
    now = again ? null : self;
    now?.classList.add('on');
    music(again ? null : id);
  }, 'game');
  // The join is where a loop gives itself away: 4 s before it to 4 s after it.
  button(row, 'Hear the join', () => void join(id)).ariaLabel = `${name}, hear the join`;
  rawTakes(row, `music/${id}`);
}
let joining: AudioContext | null = null;
async function join(id: string): Promise<void> {
  music(null);
  now?.classList.remove('on');
  now = null;
  void joining?.close();
  const ctx = (joining = new AudioContext());
  const buffer = await ctx.decodeAudioData(await (await fetch(`/music/${id}.mp3`)).arrayBuffer());
  const source = new AudioBufferSourceNode(ctx, { buffer, loop: true, loopStart: 0.1, loopEnd: 0.1 + ROUND[id] });
  source.connect(ctx.destination);
  source.start(0, ROUND[id] - 3.9);
  source.stop(ctx.currentTime + 8);
}
