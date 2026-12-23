<script lang="ts">
  import Art from './Art.svelte';
  import { whyNot, type TradeRoom } from './logic';
  /** Stands where the trade buttons would be and says why they are not there. */
  let { room }: { room: TradeRoom } = $props();
  const says = $derived(whyNot(room));
</script>

{#if says}
  <p class={{ rest: room.why === 'soon' }}>
    <i>{#if room.why === 'soon'}<Art id="wait" />{:else}<Art id="trade" /><u><Art id="no" /></u>{/if}</i>{says}
  </p>
{/if}

<style>
  p { flex: 1 1 0; min-width: 0; display: flex; align-items: center; justify-content: center; gap: 0.55em; min-height: 3em; padding: 0.3em 0.7em; border-radius: 1.05em; background: #14110fcc; color: var(--cream); font-weight: 800; line-height: 1.1; text-align: left; }
  i { position: relative; flex: none; width: 1.9em; } u { position: absolute; right: -0.25em; bottom: -0.35em; width: 55%; padding: 0.12em; border-radius: 50%; background: var(--vermilion); }
  .rest { font: 400 1.05em/1.1 var(--display); }
</style>
