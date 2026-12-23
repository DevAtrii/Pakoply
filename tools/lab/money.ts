import '@fontsource/baloo-2/500.css';
import '@fontsource/baloo-2/800.css';
import '@fontsource/bowlby-one/400.css';
import { mount, unmount } from 'svelte';
import { NOTES } from '../../src/content/money';
import type { Size } from '../../src/engine/types';
import Counter from '../../src/ui/money/Counter.svelte';
import GetEffect from '../../src/ui/money/GetEffect.svelte';
import Note from '../../src/ui/money/Note.svelte';
import NoteFan from '../../src/ui/money/NoteFan.svelte';
import PayEffect from '../../src/ui/money/PayEffect.svelte';
import Purse from '../../src/ui/money/Purse.svelte';
import '../../src/ui/theme.css';

/**
 * ?show=notes | big | many | parts | pay | get
 * Effects take &size=small|big|tabahi &amount= &before= &streak= &who= , and &at=700 freezes the picture 700 ms in.
 */
const ask = new URLSearchParams(location.search);
const show = ask.get('show') ?? 'notes';
const app = document.getElementById('app')!;
const lab = window as unknown as { doneCount: number };
lab.doneCount = 0;

function box(style: string): HTMLElement {
  const made = document.createElement('div');
  made.style.cssText = style;
  app.append(made);
  return made;
}

/** Holds everything still at this moment, for a picture. */
function freeze(): void {
  window.requestAnimationFrame = () => 0;
  for (let id = Number(setTimeout(() => {})); id > 0; id--) clearTimeout(id);
  document.getAnimations().forEach((animation) => animation.pause());
}

if (show === 'pay' || show === 'get') {
  const size = (ask.get('size') ?? 'small') as Size;
  const amount = Number(ask.get('amount') ?? { small: 800, big: 2700, tabahi: 8400 }[size]);
  const before = Number(ask.get('before') ?? 25000);
  const who = ask.get('who') ?? 'Chacha Turbo';
  const at = Number(ask.get('at') ?? 0);
  // The fonts first, so a picture never shows the wrong letters.
  await Promise.all([document.fonts.load('400 20px "Bowlby One"'), document.fonts.load('800 20px "Baloo 2"')]);
  box('position:fixed;inset:0;display:grid;place-items:center').textContent = 'The game is under here. Tap to play again.';
  const run = () => {
    const done = () => {
      lab.doneCount++;
      void unmount(effect);
    };
    const effect = show === 'pay' ? mount(PayEffect, { target: app, props: { amount, size, to: who, before, done } }) : mount(GetEffect, { target: app, props: { amount, size, from: who, before, streak: Number(ask.get('streak') ?? 1), done } });
    if (at) setTimeout(freeze, at);
  };
  run();
  app.firstElementChild!.addEventListener('click', run);
} else if (show === 'many') {
  const grid = box('display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px;padding:10px');
  for (let i = 0; i < 30; i++) mount(Note, { target: grid, props: { value: NOTES[i % 7]! } });
} else if (show === 'big') {
  const grid = box('display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr));gap:14px;padding:14px');
  for (const value of NOTES.filter((note) => !ask.get('only') || String(note) === ask.get('only'))) mount(Note, { target: grid, props: { value } });
} else if (show === 'parts') {
  app.style.cssText = 'display:grid;gap:18px;padding:16px;justify-items:center;height:auto';
  for (const money of [25000, 7430, 640, 0]) mount(Purse, { target: box('width:min(100%,360px)'), props: { money } });
  for (const amount of [8400, 500]) mount(NoteFan, { target: box('width:min(100%,300px)'), props: { amount } });
  mount(Counter, { target: app, props: { value: 12345, size: 'big' } });
} else {
  const grid = box('display:grid;grid-template-columns:minmax(0,1fr) minmax(0,84px);gap:10px;padding:12px;align-items:center');
  for (const value of NOTES) {
    mount(Note, { target: grid, props: { value } });
    mount(Note, { target: grid, props: { value } });
  }
}
