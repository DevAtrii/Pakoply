<script lang="ts">
  import { rupees } from '../../content/money';
  import Note from './Note.svelte';
  import { spread } from './plan';
  /** As wide as its box, and a little less than half as high. */
  let { amount, max = 7 }: { amount: number; max?: number } = $props();

  const notes = $derived(spread(amount, Math.ceil(max * 0.7), max));
  /** From -1 on the left to 1 on the right. */
  const side = (i: number) => (notes.length < 2 ? 0 : (i / (notes.length - 1)) * 2 - 1);
  const reach = $derived(Math.min(1, (notes.length - 1) / 6));
</script>

<div class="fan" role="img" aria-label={rupees(amount)}>
  {#each notes as note, i (i)}
    <div class="card" style:transform="translateX({side(i) * reach * 34}%) rotate({side(i) * reach * 24}deg)"><Note value={note} silent /></div>
  {/each}
</div>

<style>
  .fan { position: relative; width: 100%; aspect-ratio: 2.5 / 1; }
  .card { position: absolute; left: 29%; top: 10%; width: 42%; transform-origin: 50% 210%; transition: transform 300ms cubic-bezier(0.2, 1.4, 0.4, 1); border-radius: 4%; box-shadow: -2px 2px 0 rgb(6 18 17 / 0.45); }
</style>
