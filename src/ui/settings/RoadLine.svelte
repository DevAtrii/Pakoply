<script lang="ts">
  import type { BoardShape } from '../../content/boards';
  import { CITIES, CITY_IDS } from '../../content/cities';
  import { outline } from './boards';
  import { calm } from './held.svelte';
  /** The road from above in its five city colours. With `drive`, a dot goes round it. */
  let { id, shape, drive = false }: { id: string; shape: BoardShape; drive?: boolean } = $props();
  const d = $derived(outline(id, shape));
</script>

<g fill="none" stroke-linejoin="round">
  <path {d} stroke="#14110f" stroke-width="4.4" /><path {d} stroke="#fff3da" stroke-width="3.4" />
  {#each CITY_IDS as city, i (city)}<path {d} pathLength="30" stroke={CITIES[city].color} stroke-width="2.5" stroke-dasharray="6 24" stroke-dashoffset={-6 * i} />{/each}
  <path {d} pathLength="30" stroke="#14110f" stroke-width="2.5" stroke-dasharray="0.14 0.86" />
</g>
{#if drive && !calm()}
  {#key d}<g stroke="#14110f" stroke-width="0.8"><circle r="1.9" fill="#fff3da" /><circle r="0.8" fill="#e4382b" stroke="none" /><animateMotion dur="9s" repeatCount="indefinite" path={d} /></g>{/key}
{/if}
