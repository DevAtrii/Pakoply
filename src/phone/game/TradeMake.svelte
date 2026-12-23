<script lang="ts">
  import { untrack } from 'svelte';
  import { play } from '../../audio/mixer';
  import { rupees } from '../../content/money';
  import { bidStep } from '../../engine/game';
  import type { Action, Basket, GameView, Player } from '../../engine/types';
  import AskPick from './AskPick.svelte';
  import Btn from './Btn.svelte';
  import Chip from './Chip.svelte';
  import { basketValue, emptyBasket, fairness, inDebt, isEmpty, mayBuy, nudge, partnersOf, placesOf, tradeRoom } from './logic';
  import Rider from './Rider.svelte';
  import Scales from './Scales.svelte';
  /** Two baskets with one player. With `place`, that one already lies in the first, and a fair price in the second. */
  let { game, me, place, valueOf, start, close }: { game: GameView; me: Player; place?: string; valueOf: (place: string) => number; start: (action: Action) => void; close: () => void } = $props();

  const step = $derived(bidStep(game));
  const partners = $derived(partnersOf(game, me.id));
  const left = $derived(tradeRoom(game, me.id).left);
  let withId = $state('');
  const other = $derived(partners.find(({ id }) => id === withId) ?? (partners.length === 1 ? partners[0] : undefined));
  let given = $state<Basket>(emptyBasket());
  let wanted = $state<Basket>(emptyBasket());
  /** The game goes on meanwhile, so places and money may be gone before the offer is sent. */
  const still = (basket: Basket, owner: Player | undefined): Basket => ({ money: Math.min(basket.money, owner?.money ?? 0), places: basket.places.filter((id) => game.deeds[id]?.owner === owner?.id) });
  const give = $derived(still(given, me));
  const get = $derived(still(wanted, other));
  const fair = $derived(fairness(basketValue(give, valueOf), basketValue(get, valueOf)));
  /** In debt a player may only sell. And the host may not want offers that are nothing but money. */
  const debt = $derived(inDebt(game, me.id));
  const ready = $derived(debt ? get.money > 0 : !(isEmpty(give) && isEmpty(get)) && (mayBuy(game) || give.places.length > 0));

  function fill() {
    given = { money: 0, places: place ? [place] : [] };
    wanted = { money: place && other ? nudge(valueOf(place) + 1, -step, 0, other.money) : 0, places: [] };
  }
  // Only when somebody else is picked. The player itself is a new object with every message.
  const otherId = $derived(other?.id);
  $effect(() => {
    if (otherId) untrack(fill);
  });
  const flip = (basket: Basket, place: string) => (basket.places = basket.places.includes(place) ? basket.places.filter((one) => one !== place) : [...basket.places, place]);
  /** The last stop of the slider is everything, even when that is not a round number. */
  const slide = (basket: Basket, raw: number, most: number) => (basket.money = raw + step > most ? most : raw);
  function send() {
    if (!other) return;
    play('offer');
    start({ a: 'offer', to: other.id, give: $state.snapshot(give), get: $state.snapshot(get) });
  }
</script>

{#snippet side(owner: Player, basket: Basket, now: Basket, title: string, kind: 'give' | 'get')}
  <section class={kind}>
    <header><Rider player={owner} size="2.5em" /><h3>{title}</h3>{#if !(debt && kind === 'give')}<b>{rupees(now.money)}</b>{/if}</header>
    {#if !(debt && kind === 'give')}
      <div class="slide">
        <button aria-label="{title}: less money" disabled={now.money <= 0} onclick={() => (basket.money = nudge(now.money, -step, 0, owner.money))}>&minus;</button>
        <input type="range" aria-label="{title}: money" min="0" max={owner.money} {step} value={now.money} style="--at:{owner.money ? (now.money / owner.money) * 100 : 0}%" oninput={(event) => slide(basket, Number(event.currentTarget.value), owner.money)} />
        <button aria-label="{title}: more money" disabled={now.money >= owner.money} onclick={() => (basket.money = nudge(now.money, step, 0, owner.money))}>+</button>
      </div>
    {/if}
    <div class="places">
      {#each placesOf(game, owner.id) as place (place)}<Chip {place} level={game.deeds[place].level} note={rupees(valueOf(place))} picked={now.places.includes(place)} onclick={() => flip(basket, place)} />{:else}<p>No places</p>{/each}
    </div>
  </section>
{/snippet}

{#if !other}
  <AskPick title="Trade with?" people={partners} onpick={(id) => (withId = id)}>
    {#snippet foot()}<Btn tone="no" art="back" label="Back" onclick={close} />{/snippet}
  </AskPick>
{:else}
  <div class="maker">
    {@render side(me, given, give, 'You give', 'give')}
    {@render side(other, wanted, get, 'You get', 'get')}
    <div class="end">
      <Scales {fair} />
      <div class="foot">
        <Btn tone="no" art="back" label="Back" onclick={() => (partners.length > 1 && withId ? (withId = '') : close())} />
        <Btn tone="yes" art="trade" label="Offer" amount={left === null ? undefined : `${left} left`} disabled={!ready} onclick={send} />
      </div>
    </div>
  </div>
{/if}

<style>
  .maker { flex: 1; min-height: 0; min-width: 0; display: grid; grid-template-rows: minmax(0, 1fr) minmax(0, 1fr) auto; gap: 0.5em; }
  section { min-height: 0; min-width: 0; display: flex; flex-direction: column; gap: 0.35em; padding: 0.55em 0.6em; border-radius: 1.3em; box-shadow: inset 0 0 0 0.2em var(--cream), inset 0 0 0 0.36em #14110f; }
  .give { background: #b3261b; } .get { background: #178147; }
  header { display: flex; align-items: center; gap: 0.5em; padding: 0 0.3em; } h3 { margin: 0; flex: 1; font: 400 1.15em/1 var(--display); } header b { font: 400 1.2em/1 var(--display); color: var(--marigold); background: #14110f; padding: 0.25em 0.45em; border-radius: 0.4em; }
  .slide { display: flex; align-items: center; gap: 0.35em; padding: 0 0.2em; }
  .slide button { flex: none; width: 44px; height: 44px; border-radius: 0.8em; background: #14110f; font: 400 1.4em/1 var(--display); }
  input { flex: 1; min-width: 0; height: 44px; margin: 0; background: none; appearance: none; -webkit-appearance: none; touch-action: pan-y; }
  input::-webkit-slider-runnable-track { height: 1em; border-radius: 1em; background: linear-gradient(90deg, var(--marigold) var(--at), #14110f var(--at)); box-shadow: 0 0 0 0.13em #14110f; }
  input::-moz-range-track { height: 1em; border-radius: 1em; background: linear-gradient(90deg, var(--marigold) var(--at), #14110f var(--at)); }
  input::-webkit-slider-thumb { -webkit-appearance: none; width: 2.3em; height: 2.3em; margin-top: -0.65em; border: 0.2em solid #14110f; border-radius: 50%; background: radial-gradient(circle, var(--vermilion) 32%, var(--cream) 34% 60%, var(--marigold) 62%); }
  input::-moz-range-thumb { width: 2em; height: 2em; border: 0.2em solid #14110f; border-radius: 50%; background: radial-gradient(circle, var(--vermilion) 32%, var(--cream) 34% 60%, var(--marigold) 62%); }
  .places { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-content: start; gap: 0.4em; padding: 0.2em; }
  .places p { grid-column: 1 / -1; align-self: center; text-align: center; font-weight: 800; opacity: 0.8; }
  .end { display: grid; gap: 0.45em; } .foot { display: flex; gap: 0.6em; padding-bottom: 0.45em; }
  :global(.wide) .maker { grid-template: minmax(0, 1fr) auto / minmax(0, 1fr) minmax(0, 1fr); } :global(.wide) .end { grid-column: 1 / -1; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 1em; }
</style>
