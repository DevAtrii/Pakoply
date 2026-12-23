<script lang="ts">
  import type { GameEvent } from '../../../engine/types';
  import Petals from '../Petals.svelte';
  /** The dice total. The real dice lie in the middle of the board, so this burst is wide and low, to fit beside them. `color`: whose throw it is. */
  let { event, color }: { event: Extract<GameEvent, { e: 'dice' }>; color: string } = $props();
  const wild = $derived(event.total >= 11);
  const STAR = `${Array.from({ length: 32 }, (_, i) => {
    const [a, r] = [((i + 0.5) / 32) * Math.PI * 2, i % 2 ? 0.8 : 1];
    return `${i ? 'L' : 'M'}${(98 * r * Math.cos(a)).toFixed(1)} ${(57 * r * Math.sin(a)).toFixed(1)}`;
  }).join('')}z`;
</script>

{#if wild}<Petals count={44} seed={event.total} />{/if}
<div class={['total', { wild }]} style="--c: {color}">
  <svg viewBox="-100 -59 200 118" aria-hidden="true"><path d={STAR} /></svg>
  <b class="h-word">{event.total}</b>
  {#if event.note === 'halfRoll'}<em>/ 2</em>{/if}
</div>

<style>
  .total { position: relative; width: 18.6em; height: 11em; display: grid; place-items: center; animation: jump 0.36s cubic-bezier(0.2, 1.4, 0.4, 1), throb 0.34s ease-in-out 0.4s 2 alternate; } @keyframes jump { from { transform: translateY(-9em) scale(0.2); opacity: 0; } }
  svg { position: absolute; inset: 0; width: 100%; height: 100%; } path { fill: var(--c); stroke: #14110f; stroke-width: 4; stroke-linejoin: round; }
  .h-word { position: relative; font-size: 9.2em; }
  em { position: absolute; right: -1.1em; top: 50%; translate: 0 -50%; padding: 0.18em 0.4em 0.06em; font: 400 2.6em/1.1 var(--display); color: #14110f; background: #ffd34d; border: 0.1em solid #14110f; border-radius: 0.3em; }
  .wild { width: 21em; height: 12.4em; animation-iteration-count: 1, 6; } .wild path { fill: var(--marigold); } .wild .h-word { font-size: 9.6em; --side: var(--rani); }
  @keyframes throb { to { scale: 1.09; } }
</style>
