<script lang="ts">
  import { CITIES } from '../../content/cities';
  import { rupees } from '../../content/money';
  import { placeById } from '../../content/places';
  import type { Player } from '../../engine/types';
  import Art from './Art.svelte';
  import Building from './Building.svelte';
  import Painting from './Painting.svelte';
  import Rider from './Rider.svelte';
  import Rise from './Rise.svelte';
  /** A registry paper: the painting with the city's tag on it, the name on a ribbon, then what it costs and what it earns. Without a painting the city band and the building stand on top. */
  let { place, level = 0, rent, rise, price, after, owner, stamped = false, poor = false }: { place: string; level?: number; rent: number; rise?: number; price?: number; after?: number; owner?: Player; stamped?: boolean; poor?: boolean } = $props();
  const spot = $derived(placeById(place));
  const city = $derived(CITIES[spot.city]);
  let painted = $state(false);
</script>

<article class={['deed', { painted }]} style="--city:{city.color}">
  <div class="scene"><Painting {place} bind:ready={painted} joke /></div>
  <header><i><Art id={spot.city} /></i><span>{city.name}</span>{#if owner}<Rider player={owner} size="2em" />{/if}</header>
  <i class="plot"><Building {level} color={city.color} /></i>
  <h2>{spot.name}</h2>
  {#if level > 0}<p class="built">{#each Array.from({ length: level }, (_, i) => i) as step (step)}<i><Art id="build" /></i>{/each}<span>{city.buildings[level - 1]}</span></p>{/if}
  <dl>
    {#if price !== undefined}<div class={{ poor }}><dt>Price</dt><dd>{rupees(price)}</dd></div>{/if}
    <div><dt>Rent <Rise percent={rise} /></dt><dd>{#if after}<s>{rupees(rent)}</s> <em>{rupees(after)}</em>{:else}<em>{rupees(rent)}</em>{/if}</dd></div>
  </dl>
  {#if stamped}<b class="stamp">PAKKI<br />REGISTRY</b>{/if}
</article>

<style>
  .deed { position: relative; font-size: max(1em, min(1.22em, 2.6cqh)); width: min(100%, 17.5em); padding-bottom: 0.75em; border-radius: 0.9em; background: var(--cream); color: #14110f; text-align: center; box-shadow: 0 0 0 0.2em #14110f, 0.35em 0.5em 0 0.2em #14110f55;
    background-image: radial-gradient(circle at 0 100%, transparent 62%, #e9d3a3 63% 66%, transparent 67%), radial-gradient(circle at 100% 100%, transparent 62%, #e9d3a3 63% 66%, transparent 67%); background-size: 1.5em 1.5em; }
  header { display: flex; align-items: center; justify-content: center; gap: 0.45em; min-height: 2.7em; padding: 0.3em 0.8em; border-radius: 0.75em 0.75em 0 0; background: var(--city); color: #fff; font: 400 1.1em/1 var(--display); letter-spacing: 0.03em; }
  header > i { width: 1.6em; }
  .scene { display: contents; }
  /* The painting gives way first when the space is low. Its lowest quarter is only ground, so the ribbon with the name lies on it. */
  .painted { display: flex; flex-direction: column; flex: 0 1 auto; min-height: 0; max-height: 100%; }
  .painted > :global(*) { flex: none; }
  .painted .scene { display: block; flex: 0 1 13.1em; min-height: 5.5em; overflow: hidden; border-radius: 0.8em 0.8em 0 0; background: var(--city); }
  .painted header { position: absolute; left: 0.5em; top: 0.5em; min-height: 0; padding: 0.3em 0.6em 0.3em 0.4em; border-radius: 0.5em; font-size: 0.8em; box-shadow: 0 0 0 0.15em #14110f; }
  .painted h2 { position: relative; align-self: center; max-width: 94%; margin: -1.15em 0 0.35em; padding: 0.22em 0.6em 0.16em; border-radius: 0.3em; background: var(--city); color: #fff; font-size: 1.5em; box-shadow: 0 0 0 0.12em #14110f, 0 0.22em 0 0.12em #14110f; text-shadow: 0 0.08em 0 #14110f; }
  .painted .plot { display: none !important; }
  .painted .built { margin: 0.35em 0 0.2em; } .painted .stamp { top: 1.6em; }
  /* Who cannot buy does not need the rent, and the painting needs the room. */
  @container (max-height: 450px) { .painted .poor + div { display: none; } }
  .plot { display: none; width: 7em; margin: 0.6em auto -0.2em; } @container (min-height: 600px) { .plot { display: block; } }
  h2 { font: 400 1.7em/1.02 var(--display); margin: 0.5em 0.5em 0.35em; text-wrap: balance; }
  .built { display: flex; justify-content: center; align-items: center; gap: 0.25em; font-weight: 800; margin-top: -0.2em; }
  .built i { width: 1.4em; }
  dl { margin: 0 0.8em; display: grid; gap: 0.3em; }
  dl div { display: flex; justify-content: space-between; align-items: baseline; padding: 0.15em 0.7em 0.1em; border-radius: 0.5em; background: #fff; box-shadow: inset 0 0 0 0.12em #e9d3a3; }
  dt { font-weight: 800; } dd { margin: 0; font: 400 1.25em/1.3 var(--display); }
  em { font-style: normal; color: #107a40; } s { opacity: 0.5; font-size: 0.75em; }
  .poor dd { color: var(--vermilion); }
  .stamp { position: absolute; right: 0.3em; top: 2.7em; padding: 0.35em 0.6em; border: 0.18em solid var(--parrot); border-radius: 0.4em; color: #107a40; background: #fff3dacc; font: 400 1.15em/1 var(--display); rotate: -14deg; animation: slam 0.28s cubic-bezier(0.3, 1.6, 0.6, 1) both; }
  @keyframes slam { from { scale: 2.6; opacity: 0; } }
</style>
