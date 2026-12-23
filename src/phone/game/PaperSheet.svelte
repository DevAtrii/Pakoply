<script lang="ts">
  import type { Snippet } from 'svelte';
  import { CITIES } from '../../content/cities';
  import { placeById } from '../../content/places';
  import type { GameView, Player } from '../../engine/types';
  import Deed from './Deed.svelte';
  import Stage from './Stage.svelte';
  /** The paper of a place that somebody owns, large, with whatever can be done about it below or beside it. */
  let { game, place, rentOf, owner, label, children, foot }: { game: GameView; place: string; rentOf: (place: string) => number; owner?: Player; label: string; children?: Snippet; foot: Snippet } = $props();
  const city = $derived(CITIES[placeById(place).city]);
</script>

<Stage face="color-mix(in oklab, {city.color} 82%, #14110f)" ray="color-mix(in oklab, {city.color} 92%, #fff)" dark {label} {foot}>
  <div class="pair">
    <Deed {place} level={game.deeds[place]?.level} rent={rentOf(place)} rise={game.rise} {owner} />
    {#if children}<div class="side">{@render children()}</div>{/if}
  </div>
</Stage>

<style>
  .pair { flex: 0 1 auto; min-height: 0; width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.8em; }
  .side { flex: none; width: 100%; display: grid; justify-items: center; gap: 0.55em; }
  :global(.wide) .pair { flex-direction: row; height: 100%; gap: 1.2em; } :global(.wide) .side { flex: 1 1 0; min-width: 0; } :global(.wide) .pair > :global(.deed) { flex: 0 1 17.5em; }
</style>
