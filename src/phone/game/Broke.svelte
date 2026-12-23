<script lang="ts">
  import { play } from '../../audio/mixer';
  import type { Player } from '../../engine/types';
  import Rider from './Rider.svelte';
  /** Diwaliya: no money, so you wash the dishes. Each plate takes three rubs, and a new one is always waiting. */
  // The second row only shows on tall phones.
  let { me }: { me: Player } = $props();
  const RUBS = 3;
  let washed = $state(0);
  let plates = $state([0, 0, 0, 0, 0, 0]);

  function rub(i: number) {
    plates[i] += 1;
    navigator.vibrate?.(8);
    if (plates[i] < RUBS) return;
    washed += 1;
    play('coins', { gain: 0.35, pitch: 1.5 });
    setTimeout(() => (plates[i] = 0), 350);
  }
  const SPOTS = [[24, 30, 13], [58, 24, 10], [66, 58, 14], [36, 66, 11], [46, 44, 9]];
</script>

<section class="broke" aria-label="You are out of the game">
  <h1>DIWALIYA!</h1>
  <p>Bartan dho lo. Wash the plates!</p>
  <div class="sink">
    <span class="boss"><Rider player={{ ...me, out: false }} size="4.4em" /></span>
    <div class="plates">
      {#each plates as rubs, i (i)}
        <button aria-label="Wash plate {i + 1}" class={{ clean: rubs >= RUBS }} disabled={rubs >= RUBS} onclick={() => rub(i)}>
          <svg viewBox="0 0 96 96" aria-hidden="true">
            <circle cx="48" cy="48" r="45" fill="#fff3da" stroke="#14110f" stroke-width="3" /><circle cx="48" cy="48" r="35" fill="none" stroke="#2a5bd7" stroke-width="5" stroke-dasharray="7 4" /><circle cx="48" cy="48" r="26" fill="#fff" />
            {#each SPOTS as [x, y, r], n (n)}{#if n >= rubs * 2}<circle cx={x} cy={y} {r} fill={n % 2 ? '#8a4a1f' : '#c07a3c'} />{/if}{/each}
            {#if rubs > 0}<g fill="#d5f0ff" stroke="#7cc4e8" stroke-width="2"><circle cx="22" cy="72" r="10" /><circle cx="74" cy="28" r="8" /><circle cx="38" cy="82" r="7" /></g>{/if}
            {#if rubs >= RUBS}<path d="M48 22l6 18 18 6-18 6-6 18-6-18-18-6 18-6z" fill="#f7a81b" stroke="#14110f" stroke-width="2.5" />{/if}
          </svg>
        </button>
      {/each}
    </div>
    <i class="foam"></i>
  </div>
  <p class="count" aria-live="polite"><b>{washed}</b> clean</p>
</section>

<style>
  .broke { flex: 1; min-height: 0; min-width: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.5em; padding: 1em 0.8em; border-radius: 1.5em; text-align: center; background: #17a3b8; background-image: linear-gradient(#ffffff2e 0.14em, transparent 0), linear-gradient(90deg, #ffffff2e 0.14em, transparent 0); background-size: 2.8em 2.8em; box-shadow: inset 0 0 0 0.22em var(--cream), inset 0 0 0 0.42em #14110f; overflow: hidden; }
  h1 { padding: 0.12em 0.4em 0.08em; border: 0.1em solid var(--vermilion); border-radius: 0.2em; background: var(--cream); color: var(--vermilion); font: 400 2.5em/1.05 var(--display); rotate: -4deg; box-shadow: 0 0.12em 0 #14110f; }
  p { font-weight: 800; font-size: 1.15em; color: #14110f; }
  .sink { position: relative; width: min(100%, 24em); margin-top: 4em; padding: 1.9em 1em 1.6em; border-radius: 1em 1em 3em 3em; background: #aeb9c6; box-shadow: inset 0 0.5em 0 #e8eef5, inset 0 0 0 0.2em #14110f; }
  .boss { position: absolute; left: 50%; top: -3.4em; translate: -50%; animation: scrub 0.5s ease-in-out infinite alternate; }
  .plates { position: relative; z-index: 1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5em; } .plates button { min-width: 0; padding: 0; background: none; transition: scale 90ms; } .plates button:active { scale: 0.92; rotate: 14deg; } .plates button:disabled { opacity: 1; }
  .plates button:nth-child(n + 4) { display: none; } @container (min-height: 600px) and (max-aspect-ratio: 1 / 1) { .plates button:nth-child(n + 4) { display: block; } }
  .clean { animation: shine 0.35s ease-out; } svg { display: block; width: 100%; }
  .foam { position: absolute; inset: auto 1.6em 0.45em; height: 1.4em; background: radial-gradient(circle at 50% 100%, #fff 0.95em, transparent 1em) 0 0 / 1.5em 100% repeat-x; }
  .count { padding: 0.15em 0.9em; border-radius: 1em; background: #14110f; color: var(--cream); } .count b { font: 400 1.3em/1.3 var(--display); color: var(--marigold); }
  @keyframes scrub { from { rotate: -7deg; } to { rotate: 7deg; } }
  @keyframes shine { 50% { scale: 1.16; } }
  :global(:is(.wide, .short)) .broke { padding-block: 0.8em; gap: 0.3em; } :global(:is(.wide, .short)) h1 { font-size: 1.7em; } :global(.short) .broke { padding-top: 1.2em; } :global(:is(.wide, .short)) .sink { width: min(100%, 19em, 74cqh); margin-top: 3.4em; }
</style>
