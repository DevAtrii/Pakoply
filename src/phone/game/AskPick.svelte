<script lang="ts">
  import { rupees } from '../../content/money';
  import type { Player } from '../../engine/types';
  import Art from './Art.svelte';
  import Rider from './Rider.svelte';
  import Stage from './Stage.svelte';
  /** Choosing one person: who pays a card, or who to trade with. */
  let { title, people, amount, sent = false, onpick, foot }: { title: string; people: Player[]; amount?: number; sent?: boolean; onpick: (id: string) => void; foot?: import('svelte').Snippet } = $props();
  let picked = $state('');
</script>

<Stage face="#1fa35a" ray="#2bb969" dark label={title} {foot}>
  <div class="head">
    <h2>{title}</h2>
    {#if amount}<p><i><Art id="notes" /></i>+{rupees(amount)}</p>{/if}
  </div>
  <div class={['people', { crowd: people.length > 4 }]} style="--n:{people.length > 4 ? 3 : 2};--w:{Math.min(4, people.length)}">
    {#each people as player (player.id)}
      <button class={{ on: picked === player.id }} disabled={sent} aria-label={player.name} onclick={() => { picked = player.id; onpick(player.id); }}>
        <Rider {player} size="var(--pic)" name />
        <small>{rupees(player.money)}</small>
      </button>
    {/each}
  </div>
</Stage>

<style>
  .head { display: grid; justify-items: center; gap: 0.5em; }
  h2 { font: 400 1.6em/1.05 var(--display); text-shadow: 0 0.1em 0 #14110f; }
  h2, p { white-space: nowrap; }
  p { display: flex; align-items: center; gap: 0.4em; font: 400 1.5em/1 var(--display); color: #14110f; background: var(--marigold); padding: 0.2em 0.6em; border-radius: 0.5em; }
  p i { width: 1.7em; }
  .people { --pic: min(5.6em, 16cqw, 21cqh); display: flex; flex-wrap: wrap; justify-content: center; gap: 0.6em; width: 100%; max-width: 30em; }
  .people button { flex: 0 1 calc((100% - 0.6em * (var(--n) - 1)) / var(--n) - 0.01em); display: grid; justify-items: center; gap: 0.1em; min-width: 0; padding: 0.5em 0.3em 0.4em; border-radius: 1em; background: var(--ink); box-shadow: 0 0.35em 0 #14110f; }
  .people button:active, .people .on { background: var(--marigold); color: #14110f; }
  .people button:disabled:not(.on) { opacity: 0.35; }
  small { white-space: nowrap; font-weight: 800; opacity: 0.85; font-variant-numeric: tabular-nums; }
  :global(:is(.wide, .short)) .people { --n: var(--w) !important; max-width: 30em; }
  /* Five or more people take two rows, so the title and the amount share one line above them. */
  :global(:is(.wide, .short)) .crowd { --pic: min(4em, 14.5cqh); gap: 0.45em; } :global(:is(.wide, .short)) .crowd button { padding-block: 0.35em 0.25em; }
  :global(:is(.wide, .short)) .head:has(+ .crowd) { display: flex; align-items: center; justify-content: center; gap: 0.7em; font-size: 0.74em; }
  /* Narrow box sideways. */
  @container (max-width: 500px) { :global(.wide) .people { --pic: min(4.4em, 21cqh); gap: 0.4em; } :global(.wide) .crowd { --pic: min(3.6em, 14cqh); } :global(.wide) .crowd small { font-size: 0.84em; } :global(.wide) .head:has(+ .crowd) { font-size: 0.62em; } }
</style>
