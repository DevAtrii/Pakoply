<script lang="ts">
  import { untrack } from 'svelte';
  import { play } from '../../audio/mixer';
  import { rupees } from '../../content/money';
  import { placeById } from '../../content/places';
  import { bidStep } from '../../engine/game';
  import type { Action, GameView, Player } from '../../engine/types';
  import Btn from './Btn.svelte';
  import type { TradeLine } from './line.svelte';
  import { emptyBasket, fairness, nudge, partnersOf, playerOf, type TradeRoom } from './logic';
  import PaperSheet from './PaperSheet.svelte';
  import Price from './Price.svelte';
  import Scales from './Scales.svelte';
  import TradeSpot from './TradeSpot.svelte';
  /** Money for a place that somebody else owns. It starts at what the place is worth. */
  let { game, me, place, rentOf, worth, room, line, start, back }: { game: GameView; me: Player; place: string; rentOf: (place: string) => number; worth: number; room: TradeRoom; line: TradeLine; start: (action: Action) => void; back: () => void } = $props();
  const step = $derived(bidStep(game));
  const owner = $derived(playerOf(game, game.deeds[place]?.owner ?? null));
  /** The other one may have no trades left, although I do. */
  const theirs = $derived<TradeRoom>(partnersOf(game, me.id).some(({ id }) => id === owner?.id) ? room : { ok: false, why: 'limit', left: 0, rounds: 0 });
  const open = $derived(theirs.ok && line.now === 'none');
  let money = $state(untrack(() => nudge(worth + 1, -step, Math.min(step, me.money), me.money)));
  $effect(() => {
    if (money > me.money) money = me.money;
  });

  function send() {
    if (!owner) return;
    play('offer');
    start({ a: 'offer', to: owner.id, give: { money, places: [] }, get: { ...emptyBasket(), places: [place] } });
  }
</script>

<PaperSheet {game} {place} {rentOf} {owner} label="{placeById(place).name}, owned by {owner?.name}">
  {#if open}
    <Price bind:value={money} {step} least={Math.min(step, me.money)} most={me.money} label="Your money for it" purse={me.money} />
    <Scales fair={fairness(money, worth)} />
  {/if}
  {#snippet foot()}
    <Btn tone="no" art="back" label="Back" onclick={back} />
    {#if open}<Btn tone="yes" art="trade" label="Offer" amount={rupees(money)} big disabled={money <= 0} onclick={send} />
    {:else}<TradeSpot room={theirs} {line} onclick={send} />{/if}
  {/snippet}
</PaperSheet>
