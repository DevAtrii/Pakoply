<script lang="ts">
  import { untrack } from 'svelte';
  import { play } from '../../audio/mixer';
  import { rupees } from '../../content/money';
  import { placeById } from '../../content/places';
  import { bidStep } from '../../engine/game';
  import type { Action, GameView, Player } from '../../engine/types';
  import Art from './Art.svelte';
  import Btn from './Btn.svelte';
  import { deepest, firstPrice } from './logic';
  import PaperSheet from './PaperSheet.svelte';
  import Price from './Price.svelte';
  /** The lowest price, and off it goes to everybody. */
  let { game, me, place, rentOf, worth, start, back }: { game: GameView; me: Player; place: string; rentOf: (place: string) => number; worth: number; start: (action: Action) => void; back: () => void } = $props();
  const step = $derived(bidStep(game));
  /** Nobody could bid above this, so the rules would refuse it. */
  const most = $derived(Math.floor(deepest(game, me.id) / step) * step);
  let floor = $state(untrack(() => firstPrice(worth, most, step)));
  $effect(() => {
    if (floor > most) floor = Math.max(step, most);
  });

  function go() {
    play('offer');
    start({ a: 'auction', place, floor });
  }
</script>

<PaperSheet {game} {place} {rentOf} label="Open {placeById(place).name} for all">
  {#if most >= step}
    <h2><i><Art id="crowd" /></i>Lowest price</h2>
    <Price bind:value={floor} {step} least={step} {most} label="Lowest price" />
  {:else}<p><i><Art id="wallet" /></i>Nobody has money</p>{/if}
  {#snippet foot()}
    <Btn tone="no" art="back" label="Back" onclick={back} />
    <Btn tone="yes" art="boli" label="Start" amount={most >= step ? rupees(floor) : undefined} big disabled={most < step} onclick={go} />
  {/snippet}
</PaperSheet>

<style>
  h2, p { display: flex; align-items: center; justify-content: center; gap: 0.4em; font: 400 1.35em/1.05 var(--display); text-shadow: 0 0.09em 0 #14110f; } i { width: 1.8em; }
  p i { width: 2.6em; }
</style>
