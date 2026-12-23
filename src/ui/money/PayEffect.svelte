<script lang="ts">
  import { untrack } from 'svelte';
  import { play } from '../../audio/mixer';
  import { rupees } from '../../content/money';
  import type { Size } from '../../engine/types';
  import Counter from './Counter.svelte';
  import Note from './Note.svelte';
  import Plate from './Plate.svelte';
  import Wallet, { type Mood } from './Wallet.svelte';
  import { crackArt, fringeArt, seeded, starArt, sunArt, wavy } from './art';
  import { buzz, calm, ems, payPlan, runCues } from './plan';

  /** Full screen, on the phone of whoever pays. It must hurt. A tap skips it, and `done` runs once unless this is taken off the page first. */
  let { amount, size, to, before, done }: { amount: number; size: Size; to: string; before: number; done: () => void } = $props();

  const plan = untrack(() => payPlan(amount, size));
  const still = calm();
  const last = plan.notes.length - 1;
  const random = seeded(untrack(() => Math.round(amount)) + 7);
  /** The front note goes first and the biggest one last. */
  const notes = plan.notes.map((value, i) => ({
    value,
    rip: plan.rips[last - i]!,
    side: last ? (i / last) * 2 - 1 : 0,
    spin: Math.round((random() - 0.5) * 260),
    drift: Math.round((random() - 0.5) * 50),
    fall: (i % 2 ? 1 : -1) * Math.round(60 + random() * 60),
  }));
  const beat = last ? (plan.rips[last]! - plan.rips[0]!) / last : 300;
  const shards = Array.from({ length: 8 }, (_, i) => ({ x: Math.round(Math.cos(i * 0.8 + 0.3) * (18 + random() * 40)), y: Math.round(-14 - random() * 34), turn: Math.round(random() * 500 - 250), size: Math.round(7 + random() * 11) }));

  let mood = $state<Mood>('worry');
  let balance = $state(untrack(() => before));
  let hit = $state(false);
  let root: HTMLElement;
  let runner: ReturnType<typeof runCues> | undefined;

  $effect(() =>
    untrack(() => {
      const heavy = size === 'small' ? 90 : size === 'big' ? 220 : 480;
      if (!still) navigator.vibrate?.(buzz([...plan.rips.map((at): [number, number] => [at, 28]), [plan.thud, heavy]]));
      runner = runCues(
        [
          ...(still ? plan.rips.slice(0, 1) : plan.rips).map((at, i): [number, () => void] => [at, () => play('note-rip', { pitch: 1.12 - i * 0.045, gain: 0.7 + i * 0.03 })]),
          [plan.sob, () => { mood = size === 'tabahi' ? 'wail' : 'cry'; play('wallet-sob', { pitch: size === 'small' ? 1.2 : 1, gain: size === 'small' ? 0.6 : 1 }); }],
          [plan.drain, () => play('drain', { gain: size === 'small' ? 0.5 : 0.9 })],
          [plan.fall, () => (balance = before - amount)],
          [plan.thud, () => { hit = true; play('thud', { pitch: size === 'small' ? 1.25 : size === 'big' ? 1 : 0.85, gain: size === 'small' ? 0.7 : 1 }); if (size === 'tabahi') play('tabahi'); }],
        ],
        plan.end,
        () => { navigator.vibrate?.(0); done(); },
        root,
      );
      return () => { runner?.stop(); navigator.vibrate?.(0); };
    }),
  );
</script>

<div
  bind:this={root}
  class={['pay', size, { still, hit }]}
  style:--beat="{beat}ms" style:--first="{plan.rips[0]}ms" style:--times={plan.notes.length}
  style:--drain="{plan.drain}ms" style:--fall="{plan.fall}ms" style:--thud="{plan.thud}ms" style:--ems={ems(before)} style:--sum={ems(amount) + 2.3}
>
  <img class="sun dead" src={sunArt(3)} alt="" />
  <div class="fringe gray" style:background-image="url({fringeArt(true)})"></div>
  <div class="colour"><div class="paint" style:clip-path={wavy(9)}><img class="sun" src={sunArt(1)} alt="" /></div></div>
  <div class="fringe painted" style:background-image="url({fringeArt(false)})"></div>

  <div class="scene">
    <div class="owed">
      <div class="to"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l9 10h-5v10H8V12H3z" fill="currentColor" /></svg><b>{to}</b></div>
      <div class="amount">&minus;{rupees(amount)}</div>
    </div>
    <div class="victim">
      <div class="yank">
        <Wallet {mood} drained={hit && size !== 'small'}>
          {#each notes as { value, rip, side, spin, drift, fall }, i (i)}
            <div class="note" style:--rip="{rip}ms" style:--spin="{spin}deg" style:--drift="{drift}%" style:--fall="{fall}%" style:transform="translate({side * 15}%, {Math.abs(side) * 9 + (i % 2) * 5}%) rotate({side * 13}deg)">
              <div class="scrap"><div><Note {value} silent /></div></div>
              <div class="flyer"><div><Note {value} silent /></div></div>
            </div>
          {/each}
        </Wallet>
      </div>
    </div>
    {#if size === 'tabahi'}<div class="flood" style:clip-path={wavy(14)}></div>{/if}
    <div class="left">
      {#if size !== 'small'}<img class="star" src={starArt('hit')} alt="" />{/if}
      <div class="slam"><Plate mood={hit ? 'dead' : 'gold'}><Counter value={balance} size="big" quiet time={plan.thud - plan.fall} /></Plate></div>
    </div>
  </div>

  {#if size === 'tabahi'}
    <div class="glass">
      <img src={crackArt('glass')} alt="" />
      {#each shards as { x, y, turn, size: big }, i (i)}<i class="shard" style:--x="{x}cqmin" style:--y="{y}cqmin" style:--turn="{turn}deg" style:width="{big}cqmin"></i>{/each}
    </div>
    <div class="flash"></div>
  {/if}
  <button type="button" aria-label="{rupees(amount)} paid to {to}. Skip" onclick={() => runner?.skip()}></button>
</div>

<style>
  .pay { position: fixed; inset: 0; z-index: 60; overflow: hidden; container-type: size; background: #262f31; color: var(--cream); animation: arrive 120ms ease-out; --jolt: 0.7cqmin; --sink: 62%; --lost: 0.9; }
  .big { --jolt: 2cqmin; --sink: 118%; }
  .tabahi { --jolt: 3.8cqmin; --sink: 118%; }
  button { position: absolute; inset: 0; z-index: 2; width: 100%; height: 100%; background: none; outline-offset: -8px; }

  .sun { position: absolute; left: 50%; top: 50%; width: 150cqmax; height: 150cqmax; max-width: none; margin: -75cqmax 0 0 -75cqmax; }
  .fringe { position: absolute; inset: 0 0 auto; height: clamp(30px, 7cqmin, 80px); background-repeat: repeat-x; background-size: auto 100%; background-position: 50% 0; }
  /* The colour is a sheet of paint that runs down off the screen. */
  .colour { position: absolute; inset: 0; will-change: transform; animation: sink calc(var(--thud) - var(--drain) + 120ms) cubic-bezier(0.55, 0, 0.7, 0.6) var(--drain) both; }
  .paint { position: absolute; inset: -14cqh 0 0; background: var(--marigold); }
  .paint .sun { top: 57%; }
  .painted { animation: fade 300ms linear var(--drain) both; }

  .scene { isolation: isolate; position: absolute; inset: max(clamp(34px, 8cqmin, 90px), env(safe-area-inset-top)) env(safe-area-inset-right) max(3cqh, env(safe-area-inset-bottom)) env(safe-area-inset-left); display: grid; grid-template-rows: auto 1fr auto; justify-items: center; align-items: center; gap: 1cqh; --fly-x: 0cqw; --fly-y: -62cqh; --wide: min(72cqw, 40cqh); --counter: min(80cqw / var(--ems), 12.5cqw, 14cqh, 8rem); animation: shake 460ms linear var(--thud) both; }
  .owed { display: grid; justify-items: center; gap: 0.8cqmin; padding-top: 1cqh; font-size: clamp(1rem, 4.6cqmin, 3.2rem); max-width: 92cqw; }
  .to { display: flex; align-items: center; gap: 0.4em; max-width: 100%; padding: 0.25em 0.9em 0.2em 0.6em; border-radius: 0.6em; background: var(--cream); color: var(--ink); box-shadow: 0 0 0 0.14em #10211f; }
  .to b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 800; }
  .to svg { width: 1.1em; height: 1.1em; flex: none; color: var(--vermilion); }
  .amount { font: 400 min(2em, 90cqw / var(--sum))/1 var(--display); padding: 0.28em 0.6em 0.24em; border-radius: 0.35em; background: var(--vermilion); color: #fff; rotate: -2deg; box-shadow: 0 0 0 0.09em #10211f, 0 0.16em 0 0.09em #10211f; white-space: nowrap; animation: throb var(--beat) ease-out var(--first) var(--times); }
  .victim { width: var(--wide); padding-top: calc(var(--wide) * 0.12); }
  .yank { transform-origin: 50% 100%; animation: yank var(--beat) ease-out calc(var(--first) - 60ms) var(--times); }

  .note { position: absolute; left: 14%; top: 3%; width: 72%; transform-origin: 50% 150%; }
  .flyer, .scrap { position: absolute; inset: 0; will-change: transform; }
  .flyer > div { clip-path: polygon(0 0, 100% 0, 100% 58%, 94% 66%, 87% 57%, 79% 67%, 71% 59%, 62% 69%, 54% 60%, 45% 68%, 37% 58%, 28% 67%, 20% 59%, 11% 68%, 5% 60%, 0 65%); }
  .scrap > div { clip-path: polygon(0 64%, 5% 59%, 11% 67%, 20% 58%, 28% 66%, 37% 57%, 45% 67%, 54% 59%, 62% 68%, 71% 58%, 79% 66%, 87% 56%, 94% 65%, 100% 57%, 100% 100%, 0 100%); }
  .flyer { animation: fly 560ms linear calc(var(--rip) - 110ms) both; }
  .scrap { animation: scrap 760ms linear var(--rip) both; }

  .left { position: relative; display: grid; place-items: center; font-size: clamp(0.8rem, 3.4cqmin, 2.4rem); max-width: 96cqw; }
  .slam { animation: slam 480ms linear var(--fall) both; }
  .star { position: absolute; width: 74cqmin; height: 74cqmin; left: 50%; top: 50%; margin: -37cqmin; opacity: 0; animation: burst 420ms ease-out var(--thud); }
  .tabahi .star { width: 110cqmin; height: 110cqmin; margin: -55cqmin; }

  .flood { position: absolute; inset: auto -12cqw -8cqh; height: 38cqh; background: linear-gradient(#8fdcff 0 5%, #3aa5e8 5%, #1d6fbd); opacity: 0.85; animation: flood calc(var(--thud) - 460ms) cubic-bezier(0.3, 0.6, 0.6, 1) 460ms both; }
  .glass { position: absolute; left: 84%; top: 57%; }
  .glass img { position: absolute; width: 190cqmax; height: 190cqmax; max-width: none; left: -95cqmax; top: -95cqmax; opacity: 0; animation: crack 90ms ease-out var(--thud) both; }
  .shard { position: absolute; aspect-ratio: 1; clip-path: polygon(20% 0, 100% 34%, 46% 100%); background: linear-gradient(120deg, #fff, #b8e4f7 40%, #eafaff 60%, #7fb7cf); opacity: 0; animation: shard 900ms linear var(--thud); }
  .flash { position: absolute; inset: 0; background: #fff; opacity: 0; animation: flash 260ms ease-out var(--thud); }

  @keyframes arrive { from { opacity: 0; } }
  @keyframes fade { to { opacity: 0; } }
  @keyframes sink { to { transform: translateY(var(--sink)); } }
  @keyframes flood { from { transform: translateY(100%); } }
  @keyframes throb { 0% { transform: scale(1.14); } 60%, 100% { transform: none; } }
  @keyframes yank { 0%, 100% { transform: none; } 30% { transform: translateY(-6%) scale(0.95, 1.09); } 62% { transform: translateY(2%) scale(1.04, 0.95); } }
  @keyframes fly { 0% { transform: none; animation-timing-function: ease-in; } 20% { transform: translateY(-20%) scale(0.98, 1.08); animation-timing-function: cubic-bezier(0.2, 0.7, 0.5, 1); } 78% { opacity: 1; } 100% { opacity: 0; transform: translate(calc(var(--fly-x) + var(--drift)), var(--fly-y)) rotate(var(--spin)) scale(0.42); } }
  @keyframes scrap { 0% { transform: none; animation-timing-function: cubic-bezier(0.1, 0.7, 0.6, 1); } 35% { opacity: 1; transform: translate(calc(var(--fall) * 0.55), -62%) rotate(calc(var(--spin) * -0.4)); animation-timing-function: cubic-bezier(0.5, 0, 0.9, 0.6); } 85% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--fall), 230%) rotate(calc(var(--spin) * -1)); } }
  @keyframes slam { 0% { transform: none; animation-timing-function: ease-out; } 34% { transform: translateY(-46%) scale(1.14); animation-timing-function: ease-in; } 50% { transform: translateY(9%) scale(1.08, 0.82); animation-timing-function: ease-out; } 68% { transform: translateY(-6%) scale(0.98, 1.05); } 84% { transform: scale(1.02, 0.97); } 100% { transform: none; } }
  @keyframes burst { 0% { opacity: 1; transform: scale(0.35); } 45% { opacity: 1; } 100% { opacity: 0; transform: scale(1.12) rotate(9deg); } }
  @keyframes shake { 0%, 100% { transform: none; } 12% { transform: translate(calc(var(--jolt) * -0.5), var(--jolt)); } 28% { transform: translate(calc(var(--jolt) * 0.8), calc(var(--jolt) * -0.7)); } 46% { transform: translate(calc(var(--jolt) * -0.6), calc(var(--jolt) * 0.45)); } 66% { transform: translate(calc(var(--jolt) * 0.35), calc(var(--jolt) * -0.25)); } 84% { transform: translate(calc(var(--jolt) * -0.15), 0); } }
  @keyframes crack { from { opacity: 0; transform: scale(0.7); } to { opacity: 1; transform: none; } }
  @keyframes shard { 0% { opacity: 1; transform: none; animation-timing-function: ease-out; } 35% { opacity: 1; transform: translate(calc(var(--x) * 0.6), var(--y)) rotate(calc(var(--turn) * 0.5)); animation-timing-function: ease-in; } 100% { opacity: 0.9; transform: translate(var(--x), 60cqh) rotate(var(--turn)); } }
  @keyframes flash { from { opacity: 0.75; } to { opacity: 0; } }

  /* Held sideways, or on a TV: the wallet on the left and the numbers on the right. */
  @container (min-aspect-ratio: 1 / 1) {
    .scene { grid: 1fr 1fr / minmax(0, 1fr) minmax(0, 1fr); column-gap: 2cqw; padding: 0 3cqw; --fly-x: 48cqw; --fly-y: -34cqh; --wide: min(42cqw, 88cqh); --counter: min(37cqw / var(--ems), 6.6cqw, 17cqh, 8rem); }
    .victim { grid-area: 1 / 1 / 3 / 2; }
    .owed { align-self: end; font-size: clamp(1rem, 5.4cqmin, 4rem); max-width: 44cqw; padding-bottom: 2cqh; }
    .amount { font-size: min(2em, 43cqw / var(--sum)); }
    .left { grid-area: 2 / 2; align-self: start; margin-top: 3cqh; max-width: 47cqw; }
    .glass { left: 47%; top: 27%; }
    .flood { height: 30cqh; }
  }

  .still, .still :global(*) { animation: none !important; }
  .still .flash, .still .shard, .still .star, .still:not(.hit) .glass img { display: none; }
  .still .glass img { opacity: 1; }
  .still.hit .note, .still.hit .colour, .still.hit .painted { opacity: 0; }
  .still:not(.hit) .flood { display: none; }
</style>
