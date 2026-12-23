<script lang="ts">
  import Art from '../Art.svelte';
  let { on }: { on: boolean } = $props();
</script>

<div class={['dark', { on }]}>
  {#if !on}<i class="h-rays" style="--size: 80em; --ray: #ffd34d; --ray-2: #ffe99a"></i>{/if}
  <i class="art"><Art id={on ? 'lantern' : 'bulb'} /></i>
  <span class={['h-word', { 'h-gold': !on }]}>{on ? 'BATTI GAYI!' : 'BATTI AA GAYI!'}</span>
</div>

<style>
  .dark { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1em; overflow: hidden; animation: leave 0.4s ease-in 1s forwards; }
  /* One fall into darkness, no flicker: safe for sensitive eyes. */
  .on { background: radial-gradient(circle at 50% 44%, #7a3f1d99 0 6em, #060b0ef2 24em); animation: fall 0.22s ease-in, leave 0.45s ease-in 1.55s forwards; }
  .art { position: relative; width: 14em; height: 14em; animation: h-in 0.4s 0.35s backwards; } .dark:not(.on) .art { animation: h-in 0.35s; }
  .h-word { position: relative; font-size: 5em; animation: h-rise 0.35s 0.55s backwards; } .dark:not(.on) .h-word { animation: h-in 0.4s 0.1s backwards; }
  @keyframes fall { from { opacity: 0; } } @keyframes leave { to { opacity: 0; } }
  @media (max-aspect-ratio: 1/1) { .h-word { font-size: 3.8em; } }
</style>
