<script lang="ts">
  import type { GameEvent } from '../../../engine/types';
  import { CITIES } from '../../../content/cities';
  import { rupees } from '../../../content/money';
  import { placeById } from '../../../content/places';
  import VehiclePic from '../../../ui/VehiclePic.svelte';
  import Art, { type ArtId } from '../Art.svelte';
  import CityArt from '../CityArt.svelte';
  import Deed from '../Deed.svelte';
  import Painting from '../Painting.svelte';
  import { paintingOf, wantPainting } from '../paintings.svelte';
  import type { Table } from '../logic';

  /** Small moments that grow out of one player's strip, so the board stays free. */
  export type PopEvent = Extract<GameEvent, { e: 'bought' | 'skipped' | 'upgrade' | 'sold' | 'gate' | 'missed' | 'noRent' | 'broke' | 'bankrupt' }>;
  let { event, table, kept = false }: {
    event: PopEvent;
    table: Table;
    /** The deed is already on show, so it must not come in again. */
    kept?: boolean;
  } = $props();
  const city = $derived('place' in event ? placeById(event.place).city : 'lahore');
  /** The place that grew. The house lands in front of its painting. */
  const src = $derived(event.e === 'upgrade' ? paintingOf(event.place) : null);
  $effect(() => {
    if (event.e === 'upgrade') wantPainting(event.place);
  });
  const NO_RENT: Record<Extract<GameEvent, { e: 'noRent' }>['why'], [ArtId, string]> = {
    dark: ['lantern', 'Batti nahi!'],
    bijli: ['bulbOff', 'Bijli gayi!'],
    free: ['gift', 'Muft hai!'],
    visitor: ['guest', 'Mehmaan hai!'],
  };
</script>

{#if event.e === 'bought'}
  <div class={['deal', kept ? 'kept' : 'rise']}>
    <Deed place={event.place} price={event.price} rent={table.rentOf(event.place)} joke />
    <span class="stamp">PAKKI!</span>
  </div>
{:else if event.e === 'skipped'}
  <div class={['deal', 'pass', { kept }]}><Deed place={event.place} price={table.priceOf(event.place)} rent={table.rentOf(event.place, event.who)} /></div>
{:else if event.e === 'sold'}
  {#if event.level > 0}<div class="art big gone"><Art id="building" n={event.level} c={CITIES[city].color} /></div>
  {:else}<div class="deal rise gone"><Deed place={event.place} /><span class="stamp blue">BIK GAYI</span></div>{/if}
  <span class="h-word cash plus late">+{rupees(event.amount)}</span>
{:else if event.e === 'upgrade'}
  <div class={['h-sign build', { painted: src }]} style="--city: {CITIES[city].color}">
    {#if src}<div class="scene"><Painting place={event.place} {src} joke /></div>{/if}
    <i class="house"><Art id="building" n={event.level} c={CITIES[city].color} /></i>
    <b>{CITIES[city].buildings[event.level - 1]}</b>
    <span class="floors">{#each [1, 2, 3] as floor (floor)}<i class={{ on: floor <= event.level, fresh: floor === event.level }}></i>{/each}</span>
    <span class="rent"><Art id="note" c="#1fa35a" /><em class="h-money">{rupees(table.rentOf(event.place))}</em></span>
  </div>
  <i class="dust"></i>
{:else if event.e === 'gate'}
  <div class="arch"><Art id="gate" c={CITIES[event.city].color} /><i class="ride"><VehiclePic id={table.player(event.who).vehicle} /></i><i class="sign"><CityArt city={event.city} /></i></div>
  <span class="h-word label" style="--side: {CITIES[event.city].color}">{CITIES[event.city].name}!</span>
{:else if event.e === 'missed'}
  <div class="art big"><Art id="zzz" /></div>
  <span class="h-word label">Baari gayi!</span>
{:else if event.e === 'noRent'}
  <div class="art big"><Art id={NO_RENT[event.why][0]} /></div>
  <span class="h-word label" style="--side: #11713c">{NO_RENT[event.why][1]}</span>
  <span class="h-word h-gold zero">Rs 0</span>
{:else if event.e === 'broke'}
  <div class="art big shaky"><Art id="wallet" /></div>
  <span class="h-word label">Jeb khaali!</span>
  <span class="h-word cash minus">{rupees(event.owed)}</span>
{:else}
  <div class="art big"><Art id="suitcase" /></div>
  <span class="h-word label">Khuda hafiz!</span>
{/if}

<style>
  .deal { position: relative; } .rise { animation: h-rise 0.4s cubic-bezier(0.2, 1.3, 0.4, 1); }
  .stamp { position: absolute; left: 50%; top: 24%; translate: -50% -50%; rotate: -14deg; padding: 0.22em 0.4em 0.14em; border: 0.13em solid #c3241a; border-radius: 0.25em; outline: 0.06em solid #c3241a; outline-offset: 0.09em; background: #fff3daee; color: #c3241a; font: 400 2.5em/1 var(--display); white-space: nowrap; animation: h-slam 0.24s ease-in 0.21s backwards; }
  .rise:has(.stamp) { animation: h-rise 0.4s cubic-bezier(0.2, 1.3, 0.4, 1), h-shake 0.35s 0.4s; }
  .kept:has(.stamp) { animation: h-shake 0.35s 0.4s; }
  /* The painting plays now, so it gets bigger, and the stamp lands below it. */
  .deal:has(:global(.painted)):has(.stamp:not(.blue)) { --deed: 26em; } .kept:has(:global(.painted)):has(.stamp) { transform-origin: 50% 100%; animation: swell 0.35s cubic-bezier(0.2, 1.5, 0.4, 1), h-shake 0.35s 0.4s; } @keyframes swell { from { scale: 0.73; } }
  .deal:has(:global(.painted)) .stamp { top: 95%; rotate: -4deg; font-size: 2.4em; } .deal:has(:global(.painted)) .blue { top: 32%; rotate: -14deg; font-size: 2.8em; }
  .blue { color: #1b4bc4; border-color: #1b4bc4; outline-color: #1b4bc4; font-size: 1.9em; } .gone { animation: h-rise 0.35s, away 0.5s ease-in 0.8s forwards !important; }
  @keyframes away { to { transform: translateY(-40%) rotate(16deg) scale(0.5); opacity: 0; } }
  .pass { animation: h-rise 0.25s, away 0.45s ease-in 0.35s forwards; } .pass.kept { animation: away 0.5s ease-in 0.15s forwards; }

  .cash { font-size: 3.2em; } .plus { color: #ffe36b; --side: #11713c; animation: up 0.5s cubic-bezier(0.2, 1.6, 0.4, 1); } .minus { color: #fff; animation: down 0.5s ease-out; }
  .late { animation: up 0.45s 0.5s backwards; }
  @keyframes up { from { transform: translateY(1.6em) scale(0.4); opacity: 0; } } @keyframes down { from { transform: translateY(-1em) scale(1.7); opacity: 0; } }

  .build { position: relative; display: flex; flex-direction: column; align-items: center; gap: 0.2em; padding: 1em 1.8em 0.9em; color: #14110f; background: repeating-conic-gradient(from 5deg at 50% 44%, #ffe99a 0 10deg, #ffd34d 0 20deg); box-shadow: inset 0 0 0 0.3em var(--city), 0 0.4em 0 #081514; animation: h-rise 0.3s; } .build b { font: 400 1.9em/1.1 var(--display); }
  .house { width: 13em; height: 12.2em; animation: fall 0.45s cubic-bezier(0.5, 0, 0.7, 1.3) 0.12s backwards; transform-origin: 50% 100%; }
  @keyframes fall { from { transform: translateY(-14em); opacity: 0; } 70% { transform: scale(1.18, 0.75); opacity: 1; } 85% { transform: scale(0.94, 1.08); } }
  .floors { display: flex; gap: 0.4em; } .floors i { width: 2.3em; height: 0.7em; border: 0.14em solid #14110f; background: #fff3da; } .floors .on { background: var(--city); } .floors .fresh { animation: h-slam 0.3s 0.55s backwards; }
  .rent { display: flex; align-items: center; gap: 0.4em; } .rent :global(svg) { width: 2.6em; height: 2.6em; margin: -0.5em 0; } em { font: 400 1.6em/1.2 var(--display); color: #0f6b36; animation: h-in 0.4s 0.7s backwards; }
  .painted { width: 27em; padding: 0 0 0.8em; overflow: visible; } .scene { width: 100%; border-radius: inherit; overflow: hidden; border-bottom: 0.24em solid #14110f; }
  .painted .house { position: absolute; right: -2.6em; top: 6.4em; width: 11em; height: 10.3em; } .painted b { font-size: 1.6em; }
  .dust { position: absolute; bottom: 1em; width: 20em; height: 4em; border-radius: 50%; background: radial-gradient(closest-side, #fff3dacc, transparent); opacity: 0; animation: dust 0.6s ease-out 0.42s; } @keyframes dust { from { transform: scale(0.3); opacity: 1; } to { transform: scale(1.5); opacity: 0; } }

  .arch { position: relative; width: 11em; height: 10em; animation: h-rise 0.35s; } .arch .ride { position: absolute; left: 28%; bottom: -0.4em; width: 5em; height: 4.4em; animation: drive 0.8s cubic-bezier(0.3, 0.8, 0.4, 1) 0.1s backwards; } .arch .sign { position: absolute; left: 50%; top: -1.8em; width: 3.6em; height: 3.6em; translate: -50%; }
  @keyframes drive { from { transform: translateX(-9em); opacity: 0; } }
  .art { width: 9em; height: 9em; animation: h-rise 0.4s; } .big { width: 11em; height: 11em; } .shaky { animation: h-rise 0.3s, h-shake 0.5s 0.35s; }
  .label { font-size: 2.6em; margin-top: 0.1em; animation: h-in 0.35s 0.15s backwards; } .zero { font-size: 2.6em; animation: h-in 0.35s 0.35s backwards; }
</style>
