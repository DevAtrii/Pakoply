<script lang="ts">
  import type { GameEvent } from '../../../engine/types';
  import { rupees } from '../../../content/money';
  import { placeById } from '../../../content/places';
  import Kamai from '../../../ui/money/Kamai.svelte';
  import Note from '../../../ui/money/Note.svelte';
  import { spread } from '../../../ui/money/plan';
  import VehiclePic from '../../../ui/VehiclePic.svelte';
  import { scatter, type Table } from '../logic';
  import Painting from '../Painting.svelte';
  import { paintingOf, wantPainting } from '../paintings.svelte';

  /** Rent on its way: the payer shrinks, notes fly over the amount, the owner grows. */
  let { event, table }: { event: Extract<GameEvent, { e: 'rent' }>; table: Table } = $props();
  const src = $derived(paintingOf(event.place));
  $effect(() => wantPainting(event.place));
  const FLOCK = { small: [5, 7, 0.45], big: [11, 15, 0.8], tabahi: [20, 26, 1.15] } as const;
  const notes = $derived(spread(event.amount, FLOCK[event.size][0], FLOCK[event.size][1]));
  const delay = (i: number) => `animation-delay: ${(0.25 + (i / notes.length) * FLOCK[event.size][2]).toFixed(2)}s`;
</script>

<div class={['rent', event.size]} style="--from: {table.color(event.from)}; --to: {table.color(event.to)}">
  {#if event.size === 'tabahi'}<i class="h-rays" style="--size: 90em"></i>{/if}
  <div class={['band', { 'h-bulbs': event.size !== 'small' }]}>
    <i class="ride payer"><VehiclePic id={table.player(event.from).vehicle} /></i>
    {#if src}<div class="place"><Painting place={event.place} {src} joke={event.size === 'tabahi'} /></div>{/if}
    <div class="mid">
      {#if event.size === 'tabahi' || !src}<small>{event.size === 'tabahi' ? 'TABAHI!' : placeById(event.place).name}</small>{/if}
      <span class="h-word h-gold h-money">{rupees(event.amount)}</span>
    </div>
    <i class="ride owner"><VehiclePic id={table.player(event.to).vehicle} /></i>
    <div class="air" aria-hidden="true">
      {#each notes as value, i (i)}
        <i class="far" style={delay(i)}><i class="up" style="--h: {(-5 - scatter(i) * 6).toFixed(1)}em; --r: {Math.round(scatter(i + 40) * 700 - 350)}deg; {delay(i)}"><Note {value} silent /></i></i>
      {/each}
    </div>
  </div>
  {#if event.streak > 1}<div class="streak"><Kamai streak={event.streak} /></div>{/if}
  {#if event.size === 'tabahi'}
    <svg class="crack" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><path d="M200 100L150 60 158 30 110 0M200 100l66-34 6-34 50-32M200 100l-86 14-30-20L0 110M200 100l90 20 20-14 90 26M200 100l-36 50 8 50M200 100l50 48-6 52" fill="none" stroke="#fff" stroke-width="1.6" vector-effect="non-scaling-stroke" /></svg>
  {/if}
</div>

<style>
  .rent { position: relative; display: flex; flex-direction: column; align-items: center; animation: h-rise 0.3s; }
  .band { position: relative; display: flex; align-items: center; gap: 1.4em; padding: 1.1em 1.6em; border: 0.26em solid #14110f; border-radius: 1.1em; background: linear-gradient(100deg, var(--from) 0 var(--end), #14110f var(--end) calc(var(--end) + 0.26em), var(--ink-2) 0 calc(99.4% - var(--end)), #14110f 0 calc(100% - var(--end)), var(--to) 0); --end: 11em; box-shadow: 0 0.45em 0 #081514; }
  .ride { width: 7.4em; height: 6.4em; margin: -1em 0.4em; flex: none; }
  .payer { animation: weep 1.2s 0.15s ease-in-out forwards; } .owner { animation: grow 0.9s 0.55s cubic-bezier(0.2, 1.7, 0.4, 1) forwards; }
  @keyframes weep { 15%, 45% { transform: translateX(-0.3em) rotate(-7deg) scale(0.9); } 30%, 60% { transform: translateX(0.3em) rotate(6deg) scale(0.78); } to { transform: scale(0.64); } }
  @keyframes grow { to { transform: scale(1.32) translateY(-0.35em); } }
  .mid { display: flex; flex-direction: column; align-items: center; gap: 0.35em; min-width: 14em; padding: 0 1em; } small { font-weight: 800; font-size: 1.35em; line-height: 1; white-space: nowrap; }
  .h-word { font-size: 3.2em; animation: h-in 0.4s 0.2s backwards; }
  .place { width: 13em; flex: none; margin: -3.4em 0 -0.5em; rotate: -3deg; border: 0.26em solid #14110f; outline: 0.2em solid #fff3da; outline-offset: -0.4em; border-radius: 0.8em; overflow: hidden; box-shadow: 0 0.35em 0 #081514; animation: h-in 0.35s backwards; } .place + .mid { min-width: 12em; padding: 0 0.8em 0 0; }
  .air { position: absolute; left: 4.5em; right: 6em; top: 38%; height: 0; pointer-events: none; }
  .far { position: absolute; inset: 0; animation: far 0.62s linear backwards; opacity: 0; } .up { position: absolute; left: 0; top: -1em; width: 4.4em; animation: arc 0.62s backwards; }
  @keyframes far { from { transform: translateX(0); opacity: 1; } 92% { opacity: 1; } to { transform: translateX(100%); opacity: 0; } }
  @keyframes arc { 0% { transform: translateY(0) scale(0.7); animation-timing-function: cubic-bezier(0.2, 0.7, 0.5, 1); } 50% { transform: translateY(var(--h)) rotate(calc(var(--r) / 2)); animation-timing-function: cubic-bezier(0.5, 0, 0.8, 0.4); } 100% { transform: translateY(0) rotate(var(--r)) scale(0.8); } }
  .big .h-word { font-size: 4.8em; } .big .band { padding-block: 1.8em; --end: 12.6em; } .big .ride { width: 9em; height: 7.8em; } .big .place { width: 16em; margin-top: -5em; }
  .streak { position: absolute; right: 3em; top: -5.4em; width: 7.5em; animation: h-in 0.4s 0.9s backwards; }

  .tabahi { width: 100vw; animation: h-shake 0.5s 0.55s 2; }
  .tabahi .band { width: 100%; justify-content: center; gap: 2.4em; padding-block: 3.4em; border-inline: 0; border-radius: 0; background: linear-gradient(100deg, var(--from) 0 22%, #14110f 22% 22.5%, #8f1a12 22.5% 77.5%, #14110f 77.5% 78%, var(--to) 78%); animation: slam 0.3s ease-in; }
  .tabahi .ride { width: 13em; height: 11.5em; } .tabahi small { font: 400 2.6em/1 var(--display); color: #fff; } .tabahi .mid { min-width: 26em; } .tabahi .place { width: 15.5em; margin: -2.5em 0; } .tabahi .place + .mid .h-word { font-size: 6em; } .tabahi .mid .h-word { font-size: 7.2em; animation: h-slam 0.35s 0.3s backwards; }
  .tabahi .air { left: 14%; right: 16%; } .tabahi .up { width: 6.4em; } .tabahi .streak { right: 10%; top: -5em; width: 11em; }
  @keyframes slam { from { transform: scaleY(0); } }
  .crack { position: absolute; left: 0; top: -40%; width: 100%; height: 180%; animation: h-fade 0.08s 0.6s backwards; opacity: 0.85; pointer-events: none; }
  @media (max-aspect-ratio: 1/1) { .rent { font-size: min(0.92em, 1.6vw); } .tabahi { font-size: min(0.72em, 1.28vw); } .tabahi .mid { min-width: 20em; } .tabahi .mid .h-word, .tabahi .place + .mid .h-word { font-size: 5.4em; } .tabahi .band { gap: 1em; } }
</style>
