<script lang="ts">
  import { CITIES } from '../../content/cities';
  import { placeById } from '../../content/places';
  import Moving from '../../ui/Moving.svelte';
  import CityArt from './CityArt.svelte';
  import { dropPainting } from './paintings.svelte';
  /** A place's painting with its name on a ribbon. As wide as its parent; everything in it follows that width. `joke` lets it come alive. */
  let { place, src, joke = false }: { place: string; src: string; joke?: boolean } = $props();
  const spot = $derived(placeById(place));
</script>

<div class="painting" style="--city: {CITIES[spot.city].color}; --fit: {Math.max(0.72, Math.min(1, 14 / spot.name.length)).toFixed(2)}">
  <img {src} alt="" draggable="false" onerror={() => dropPainting(place)} />
  {#if joke}<Moving {place} />{/if}
  <i class="badge"><CityArt city={spot.city} /></i>
  <b>{spot.name}</b>
</div>

<style>
  .painting { position: relative; width: 100%; aspect-ratio: 4 / 3; flex: none; overflow: hidden; container-type: inline-size; background: var(--city); }
  img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .badge { position: absolute; left: 2.5cqw; top: 2.5cqw; width: 17cqw; height: 17cqw; padding: 2cqw; background: #fff3da; border: 1.2cqw solid #14110f; border-radius: 50%; }
  b { position: absolute; inset: auto 0 0; min-height: 16.5cqw; display: flex; align-items: center; justify-content: center; padding: 1.2cqw 2cqw 0; background: var(--city); border-top: 1.4cqw solid #14110f; box-shadow: inset 0 1.1cqw 0 #ffd34d; }
  b { font: 400 calc(9.6cqw * var(--fit)) / 1.05 var(--display); color: #fff3da; text-align: center; white-space: nowrap; text-shadow: 0.05em 0 #14110f, -0.05em 0 #14110f, 0 0.05em #14110f, 0 -0.05em #14110f, 0.04em 0.04em #14110f, -0.04em 0.04em #14110f, 0.04em -0.04em #14110f, -0.04em -0.04em #14110f, 0 0.12em #14110f; }
</style>
