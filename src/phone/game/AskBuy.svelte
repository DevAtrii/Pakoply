<script lang="ts">
  import { play } from '../../audio/mixer';
  import { CITIES } from '../../content/cities';
  import { rupees } from '../../content/money';
  import { placeById } from '../../content/places';
  import type { Action } from '../../engine/types';
  import Art from './Art.svelte';
  import Btn from './Btn.svelte';
  import Deed from './Deed.svelte';
  import Stage from './Stage.svelte';
  let { place, price, canPay, money, rent, rise, sent, act }: { place: string; price: number; canPay: boolean; money: number; rent: number; rise?: number; sent: boolean; act: (action: Action) => void } = $props();
  let bought = $state(false);
  const city = $derived(CITIES[placeById(place).city]);

  function buy() {
    bought = true;
    play('stamp');
    act({ a: 'buy' });
  }
</script>

<Stage face="color-mix(in oklab, {city.color} 82%, #14110f)" ray="color-mix(in oklab, {city.color} 92%, #fff)" dark label="Buy {placeById(place).name}?">
  <Deed {place} {rent} {rise} {price} stamped={bought && sent} poor={!canPay} />
  {#if !canPay}<p class="short"><i><Art id="wallet" /></i><span>You have {rupees(money)}<b>{rupees(price - money)} short</b></span></p>{/if}
  {#snippet foot()}
    <Btn tone="no" art="no" label="Skip" disabled={sent} busy={sent && !bought} onclick={() => act({ a: 'skip' })} />
    {#if canPay}<Btn tone="yes" art="yes" label="Buy" amount={rupees(price)} big disabled={sent} busy={sent && bought} onclick={buy} />{/if}
  {/snippet}
</Stage>

<style>
  .short { display: flex; align-items: center; gap: 0.7em; padding: 0.4em 1em 0.4em 0.6em; border-radius: 1em; background: #14110f; color: var(--cream); text-align: left; font-weight: 800; line-height: 1.15; }
  .short i { width: 3.4em; animation: empty 0.9s ease-in-out infinite alternate; }
  .short b { display: block; font: 400 1.25em/1.15 var(--display); color: #ff8274; }
  @keyframes empty { from { rotate: -5deg; } to { rotate: 5deg; } }
</style>
