<script lang="ts">
  import type { GameEvent } from '../../../engine/types';
  import { CITIES } from '../../../content/cities';
  import { placeById } from '../../../content/places';
  import VehiclePic from '../../../ui/VehiclePic.svelte';
  import Art from '../Art.svelte';
  import CityArt from '../CityArt.svelte';
  import Deed from '../Deed.svelte';
  import type { Table } from '../logic';
  import Petals from '../Petals.svelte';
  import Winner from '../Winner.svelte';

  /** The few moments that may take the whole screen. */
  let { event, table, places }: { event: Extract<GameEvent, { e: 'start' | 'cityFull' | 'bankrupt' | 'fiveLeft' }>; table: Table; places: string[] } = $props();
</script>

<div class={['big', event.e]}>
  {#if event.e === 'start'}
    <i class="h-rays" style="--size: 110em; --ray: #e4382b; --ray-2: #f7a81b"></i>
    <span class="h-word">CHALO BHAI!</span>
    <ol class="line h-bulbs">
      {#each event.order as id, i (id)}
        <li style="--c: {table.color(id)}; --i: {i}"><i><VehiclePic id={table.player(id).vehicle} /></i><b>{i + 1}</b></li>
      {/each}
    </ol>
  {:else if event.e === 'cityFull'}
    <i class="h-rays" style="--size: 120em; --ray: {CITIES[event.city].color}; --ray-2: #ffd34d"></i>
    <Petals count={56} seed={3} />
    <div class="crowd">
      <div class="fan">{#each places.filter((place) => placeById(place).city === event.city).slice(0, 4) as place, i (place)}<i style="--i: {i - 1.5}"><Deed {place} rent={table.rentOf(place)} joke /></i>{/each}</div>
      <i class="king"><Winner id={table.player(event.who).vehicle} /></i>
    </div>
    <span class="h-word h-gold">POORA {CITIES[event.city].name.toUpperCase()}!</span>
    <span class="owner" style="--c: {table.color(event.who)}"><i><CityArt city={event.city} /></i>{table.player(event.who).name}</span>
  {:else if event.e === 'bankrupt'}
    <div class="shutter"><i><Art id="flower" /></i><i><Art id="flower" /></i></div>
    <div class="dead">
      <i class="ride"><VehiclePic id={table.player(event.who).vehicle} /></i><i class="lock"><Art id="lock" /></i>
    </div>
    <span class="h-word">DIWALIYA!</span>
    <span class="owner" style="--c: {table.color(event.who)}">{table.player(event.who).name}</span>
  {:else}
    <div class="alarm h-sign"><i><Art id="alarm" /></i><span class="h-word h-gold">5 MINUTE!</span></div>
  {/if}
</div>

<style>
  .big { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1.2em; overflow: hidden; }
  .big > .h-word { position: relative; font-size: 7em; animation: h-slam 0.35s 0.15s backwards; }
  .owner { position: relative; display: flex; align-items: center; gap: 0.4em; padding: 0.34em 1em 0.26em; font: 400 2em/1.1 var(--display); color: #14110f; background: var(--c); border: 0.13em solid #14110f; border-radius: 0.5em; box-shadow: inset 0 0 0 0.1em #fff3da; animation: h-rise 0.35s 0.5s backwards; } .owner i { width: 1.8em; height: 1.8em; margin: -0.4em 0; }

  .line { list-style: none; margin: 0; width: 100%; display: flex; justify-content: center; gap: 0.6em; padding: 1.6em 1em; background: #14110f; } .line li { position: relative; flex: 0 1 9em; min-width: 0; padding: 0.4em; border-radius: 0.8em; background: var(--c); animation: arrive 0.5s cubic-bezier(0.2, 1.3, 0.4, 1) calc(0.35s + var(--i) * 0.1s) backwards; }
  .line i { display: block; aspect-ratio: 1.15; } .line b { position: absolute; left: 0.25em; top: 0.1em; font: 400 1.7em/1.2 var(--display); color: #14110f; }
  @keyframes arrive { from { transform: translateX(-60vw); } }

  .crowd { --deed: 13em; position: relative; display: flex; justify-content: center; align-items: flex-end; height: 23.5em; } .fan > i { position: absolute; left: 50%; bottom: 6.4em; margin-left: -5.75em; transform-origin: 50% 140%; transform: translateX(calc(var(--i) * 11.5em)) rotate(calc(var(--i) * 9deg)); animation: deal 0.5s cubic-bezier(0.2, 1.4, 0.4, 1) calc(0.25s + (var(--i) + 1.5) * 0.12s) backwards; }
  @keyframes deal { from { transform: translateY(24em) scale(0.4); } }
  .king { position: relative; width: 13.5em; height: 13.5em; margin-bottom: -2.6em; animation: h-slam 0.4s 0.75s backwards; }
  .cityFull > .h-word { font-size: 6.4em; }

  /* A painted shop shutter comes down. */
  .shutter { position: absolute; inset: 0; display: flex; align-items: center; justify-content: space-between; padding: 0 5%; background: repeating-linear-gradient(#14110f00 0 1.9em, #14110f 0 2.1em, #ffffff40 0 2.4em), linear-gradient(90deg, #e4382b 0 3%, #f7a81b 0 5%, #1b7f8f 0 95%, #f7a81b 0 97%, #e4382b 0); border-bottom: 1.6em solid var(--vermilion); animation: down 0.55s cubic-bezier(0.5, 0, 0.8, 1.15); } .shutter i { width: 17em; height: 17em; opacity: 0.9; }
  @keyframes down { from { transform: translateY(-105%); } }
  .bankrupt > .h-word { animation-delay: 0.6s; } .bankrupt .owner { animation-delay: 0.9s; }
  .dead { position: relative; display: flex; align-items: flex-end; } .dead .ride { width: 14em; height: 12em; animation: topple 0.6s 0.55s ease-in forwards; } .lock { width: 7em; height: 7em; margin-left: -2.5em; animation: h-slam 0.25s 1.05s backwards; }
  @keyframes topple { to { transform: rotate(170deg) translateY(-1em) scale(0.86); } }

  .fiveLeft { justify-content: flex-start; padding-top: 8.4em; } .alarm { display: flex; align-items: center; gap: 1em; padding: 0.7em 2em 0.9em 1.2em; animation: h-in 0.35s; } .alarm i { width: 9em; height: 9em; animation: h-nod 0.09s 0.35s 10 alternate; } .alarm .h-word { font-size: 5.4em; }
  @media (max-aspect-ratio: 1/1) { .shutter { align-items: flex-end; padding-block: 3em; } .big > .h-word { font-size: 4.6em; } .line { flex-wrap: wrap; } .line li { flex-basis: 21%; } .crowd { font-size: 0.8em; } .fiveLeft { padding-top: 10em; } .alarm .h-word { font-size: 4em; } }
</style>
