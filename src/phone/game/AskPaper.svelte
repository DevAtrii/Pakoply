<script lang="ts">
  import { play } from '../../audio/mixer';
  import { rupees } from '../../content/money';
  import type { Action } from '../../engine/types';
  import Art from './Art.svelte';
  import Stage from './Stage.svelte';
  let { fine, sent, act }: { /** What the worst paper costs. */ fine: number; sent: boolean; act: (action: Action) => void } = $props();
  let picked = $state(-1);
</script>

<Stage face="#2a5bd7" ray="#3a6cec" dark label="Police Naka. Pick a paper">
  <h2><i><Art id="naka" /></i>Pick a paper</h2>
  <div class="papers">
    {#each [0, 1, 2] as n (n)}
      <button class={{ picked: picked === n }} style="--turn:{(n - 1) * 5}deg;--late:{n * -0.5}s" aria-label="Paper {n + 1}" disabled={sent} onclick={() => { picked = n; play('paper'); act({ a: 'paper', n }); }}>
        <svg viewBox="0 0 80 112" aria-hidden="true">
          <path d="M4 8L76 2v104L4 110z" fill="#fff3da" /><path d="M4 42l72-5v35L4 76z" fill="#f0dcb0" /><path d="M4 42l72-5M4 76l72-4" stroke="#c9ad72" stroke-width="1.6" />
          <path d="M28 46q1-15 14-15t12 12q0 9-9 12-4 2-4 10" fill="none" stroke="#e4382b" stroke-width="7.5" stroke-linecap="round" /><circle cx="41" cy="79" r="5" fill="#e4382b" />
          <g fill="none" stroke="#2a5bd7" stroke-width="2" opacity=".55"><circle cx="60" cy="94" r="9" /><circle cx="60" cy="94" r="5.5" /></g>
        </svg>
      </button>
    {/each}
  </div>
  <ul aria-label="Inside: go free, pay {rupees(fine)}, or wait a turn"><li><Art id="free" /></li><li><Art id="fine" /></li><li><Art id="wait" /></li></ul>
</Stage>

<style>
  h2 { display: grid; justify-items: center; gap: 0.1em; font: 400 1.9em/1.05 var(--display); text-shadow: 0 0.1em 0 #14110f; }
  h2 i { width: 3.6em; }
  :global(:is(.wide, .short)) h2 { display: flex; align-items: center; gap: 0.4em; } :global(:is(.wide, .short)) h2 i { width: 2em; }
  .papers { display: flex; justify-content: center; gap: 0.7em; width: 100%; }
  .papers button { flex: 0 1 min(7em, 34cqh); min-width: 0; padding: 0; background: none; rotate: var(--turn); filter: drop-shadow(0.15em 0.4em 0 #14110f88); animation: float 1.3s ease-in-out var(--late) infinite alternate; transition: opacity 0.2s, scale 0.2s; }
  svg { display: block; width: 100%; }
  .papers button:disabled { opacity: 0.25; animation: none; }
  .papers .picked:disabled { opacity: 1; scale: 1.14; }
  ul { display: flex; gap: 1.1em; margin: 0; padding: 0.45em 1.2em; list-style: none; border-radius: 1em; background: #14110f66; }
  li { width: 2.6em; }
  @keyframes float { to { translate: 0 -0.6em; } }
</style>
