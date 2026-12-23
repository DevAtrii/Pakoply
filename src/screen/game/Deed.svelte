<script lang="ts">
  import { CITIES } from '../../content/cities';
  import { rupees } from '../../content/money';
  import { placeById } from '../../content/places';
  import Art from './Art.svelte';
  import CityArt from './CityArt.svelte';
  import Painting from './Painting.svelte';
  import { paintingOf, wantPainting } from './paintings.svelte';
  /** The paper that says who owns a place, with its painting when there is one. `small` is the version used on a deal, `joke` lets the painting come alive. */
  let { place, price, rent, level = 0, small = false, joke = false }: { place: string; price?: number; rent?: number; level?: number; small?: boolean; joke?: boolean } = $props();
  const spot = $derived(placeById(place));
  const src = $derived(paintingOf(place));
  /** Long amounts next to each other get smaller, so they stay on one line. */
  const fit = $derived(small || rent === undefined || price === undefined ? 1 : Math.min(1, 14.5 / (rupees(rent).length + rupees(price).length)));
  $effect(() => wantPainting(place));
</script>

<div class={['deed', { small, painted: src }]} style="--city: {CITIES[spot.city].color}">
  {#if src}<Painting {place} {src} {joke} />
  {:else}<i class="sign"><CityArt city={spot.city} /></i><b>{spot.name}</b>{/if}
  {#if level}<i class="house"><Art id="building" n={level} c={CITIES[spot.city].color} /></i>{/if}
  {#if price !== undefined || (rent !== undefined && !small)}
    <p style="--fit: {fit.toFixed(2)}">
      {#if rent !== undefined && !small}<span class="rent"><Art id="note" c="#1fa35a" />{rupees(rent)}</span>{/if}
      {#if price !== undefined}<span class="price h-money">{rupees(price)}</span>{/if}
    </p>
  {/if}
</div>

<style>
  .deed { position: relative; width: 11.5em; display: flex; flex-direction: column; align-items: center; gap: 0.35em; padding: 0 0.6em 0.7em; background: var(--cream); color: #14110f; border: 0.24em solid #14110f; border-radius: 0.8em; text-align: center; overflow: hidden; }
  p { display: contents; }
  .deed:not(.painted)::before { content: ''; width: calc(100% + 1.2em); height: 5.2em; margin: 0 -0.6em -3.7em; flex: none; background: radial-gradient(circle at 50% 0, var(--city) 0.62em, transparent 0.66em) 0 100% / 1.24em 0.62em repeat-x, linear-gradient(var(--city) 0 0) 0 0 / 100% calc(100% - 0.6em) no-repeat; }
  .sign { position: relative; width: 4.6em; height: 4.6em; }
  .deed > b { font: 400 1.35em/1.05 var(--display); text-wrap: balance; }
  .price { font: 400 1.5em/1 var(--display); color: #b3231a; }
  .rent { display: flex; align-items: center; gap: 0.35em; font-weight: 800; font-size: 1.1em; } .rent :global(svg) { width: 1.7em; height: 1.7em; margin: -0.3em 0; }
  .house { position: absolute; right: 0.3em; top: 0.3em; width: 2.6em; height: 2.6em; }
  .small { width: 7.6em; padding: 0 0.3em 0.45em; gap: 0.15em; border-width: 0.18em; border-radius: 0.6em; }
  .small:not(.painted)::before { height: 2.7em; margin-bottom: -2.4em; width: calc(100% + 0.6em); margin-inline: -0.3em; }
  .small .sign { width: 2.5em; height: 2.5em; } .small > b { font-size: 0.92em; } .small .price { font-size: 0.95em; } .small .house { width: 1.9em; height: 1.9em; right: 0.15em; top: 0.1em; }

  /* With a painting: a framed picture first, then one line with what it earns and what it costs. */
  .painted { width: var(--deed, 19em); padding: 0; gap: 0; border-width: 0.3em; border-radius: 1em; box-shadow: 0 0.45em 0 #081514; }
  .painted p { width: 100%; white-space: nowrap; display: flex; align-items: center; justify-content: space-evenly; gap: 0.6em; margin: 0; padding: 0.4em 0.5em 0.3em; border-top: 0.24em solid #14110f; } .painted .price { font-size: calc(1.75em * var(--fit)); } .painted .rent { font-size: calc(1.3em * var(--fit)); }
  .painted .house { width: 5em; height: 5em; padding: 0.35em; background: #fff3da; border: 0.2em solid #14110f; border-radius: 50%; }
  .small.painted { width: var(--deed, 8em); border-width: 0.2em; border-radius: 0.7em; box-shadow: none; } .small.painted p { padding: 0.25em 0.2em 0.12em; border-top-width: 0.16em; } .small.painted .price { font-size: 1.05em; } .small.painted .house { width: 2.5em; height: 2.5em; padding: 0.15em; border-width: 0.14em; }
</style>
