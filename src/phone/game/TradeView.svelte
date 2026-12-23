<script lang="ts">
  import { CITIES } from '../../content/cities';
  import { rupees } from '../../content/money';
  import { placeById } from '../../content/places';
  import { TRADE_MS } from '../../engine/game';
  import type { Action, Basket, GameView, Player, TradeOffer } from '../../engine/types';
  import NoteFan from '../../ui/money/NoteFan.svelte';
  import Art from './Art.svelte';
  import Btn from './Btn.svelte';
  import Chip from './Chip.svelte';
  import { basketValue, fairness, playerOf, saleOf } from './logic';
  import Painting from './Painting.svelte';
  import Rider from './Rider.svelte';
  import Scales from './Scales.svelte';
  /** An open offer: to answer, to wait for, or only to watch. Always told from the side of whoever holds this phone. */
  let { game, trade, you, live, valueOf, sent, act }: { game: GameView; trade: TradeOffer; you: string; live: boolean; valueOf: (place: string) => number; sent: boolean; act: (action: Action) => void } = $props();

  const role = $derived(trade.to === you ? 'answer' : trade.from === you ? 'wait' : 'watch');
  const from = $derived(playerOf(game, trade.from)!);
  const to = $derived(playerOf(game, trade.to)!);
  /** The first basket is what this player hands over. */
  const sides = $derived(role === 'answer' ? { me: to, them: from, out: trade.get, in: trade.give } : { me: from, them: to, out: trade.give, in: trade.get });
  const fair = $derived(fairness(basketValue(sides.out, valueOf), basketValue(sides.in, valueOf)));

  /** One place for money: told as buying or selling, with one big picture on each side. */
  const sale = $derived(saleOf(trade));
  const buying = $derived(sale?.buyer === (role === 'watch' ? from.id : you));
  const wish = $derived(!sale ? 'wants to trade' : sale.buyer === from.id ? 'wants to buy' : 'wants to sell');

  // The host counts too. This only fills the time between its messages.
  let left = $state(0);
  let no = $state(false);
  $effect(() => {
    const until = performance.now() + trade.left;
    left = trade.left;
    if (!live) return;
    const timer = setInterval(() => (left = Math.max(0, until - performance.now())), 250);
    return () => clearInterval(timer);
  });
  const seconds = $derived(Math.ceil(left / 1000));
</script>

{#snippet basket(owner: Player, items: Basket, title: string, kind: string)}
  <section class={kind}>
    <h3>{title}</h3>
    {#if sale}
      <div class="one">
        {#if items.money}<span class="fan"><NoteFan amount={items.money} max={8} /></span><strong style="--n:{rupees(items.money).length}">{rupees(items.money)}</strong>
        {:else}<span class="frame"><span class="painting" style="--city:{CITIES[placeById(sale.place).city].color}"><Painting place={sale.place} joke /></span></span><b>{placeById(sale.place).name}</b>{/if}
      </div>
    {:else}
    <div class="things">
      {#if items.money}<p class="cash" style="--n:{rupees(items.money).length}"><i><Art id="notes" /></i>{rupees(items.money)}</p>{/if}
      {#each items.places as place (place)}<Chip {place} level={game.deeds[place]?.level} note={rupees(valueOf(place))} />{/each}
      {#if !items.money && !items.places.length}<p class="none"><i><Art id="no" /></i>Nothing</p>{/if}
    </div>
    {/if}
    {#if role === 'watch'}<i class="by"><Rider player={owner} size="2.6em" /></i>{/if}
  </section>
{/snippet}

<div class={['offer', role]} role={role === 'answer' ? 'alertdialog' : 'status'} aria-label={role === 'answer' ? `${from.name} offers a trade` : 'Trade. The game is paused'}>
  <header>
    <Rider player={role === 'wait' ? to : from} size="3.4em" />
    {#if role === 'watch'}<i class="arrows"><Art id="trade" /></i><Rider player={to} size="3.4em" />{/if}
    <h2>{role === 'answer' ? from.name : role === 'wait' ? `${to.name} decides` : 'Game paused'}{#if role !== 'watch'}<small>{role === 'answer' ? wish : 'Game paused'}</small>{:else}<small>They trade</small>{/if}</h2>
    <span class={['ring', { hurry: seconds <= 10 }]} style="--t:{Math.min(1, left / TRADE_MS)}" aria-label="{seconds} seconds left"><b>{seconds}</b></span>
  </header>
  <div class="two">
    {@render basket(sides.me, sides.out, role === 'watch' ? `${sides.me.name} gives` : 'You give', 'give')}
    {@render basket(sides.them, sides.in, role === 'watch' ? `${sides.them.name} gives` : 'You get', role === 'watch' ? 'give other' : 'get')}
  </div>
  {#if role !== 'watch'}
    <Scales {fair} />
    {#if live}
      <div class="foot">
        {#if role === 'answer'}
          <Btn tone="no" art="no" label="Refuse" big disabled={sent} busy={sent && no} onclick={() => { no = true; act({ a: 'answer', yes: false }); }} />
          <Btn tone="yes" art="shake" label={!sale ? 'Accept' : buying ? 'Buy' : 'Sell'} amount={sale ? `${buying ? '' : '+'}${rupees(sale.money)}` : undefined} big disabled={sent} busy={sent && !no} onclick={() => { no = false; act({ a: 'answer', yes: true }); }} />
        {:else}<Btn tone="no" art="back" label="Take it back" disabled={sent} busy={sent} onclick={() => act({ a: 'withdraw' })} />{/if}
      </div>
    {/if}
  {/if}
</div>

<style>
  .offer { flex: 1; min-height: 0; min-width: 0; display: flex; flex-direction: column; gap: 0.6em; padding: 0.9em 0.8em 0.6em; border-radius: 1.5em; background: var(--rani); box-shadow: inset 0 0 0 0.22em var(--cream), inset 0 0 0 0.42em #14110f; }
  .wait { background: var(--cobalt); } .watch { background: #7a1fa2; }
  header { display: flex; align-items: center; gap: 0.7em; padding: 0 0.3em; } .arrows { width: 2em; }
  h2 { flex: 1; min-width: 0; font: 400 1.3em/1.05 var(--display); text-shadow: 0 0.09em 0 #14110f; overflow: hidden; } small { display: block; font: 800 0.72em/1.3 var(--body); text-shadow: none; }
  .ring { flex: none; display: grid; place-items: center; width: 3.3em; height: 3.3em; border-radius: 50%; background: radial-gradient(closest-side, #14110f 74%, transparent 76%), conic-gradient(var(--marigold) calc(var(--t) * 360deg), #14110f66 0); } .ring b { font: 400 1.35em/1 var(--display); }
  .hurry { color: #ff8274; background: radial-gradient(closest-side, #14110f 74%, transparent 76%), conic-gradient(var(--vermilion) calc(var(--t) * 360deg), #14110f66 0); }
  .two { flex: 1; min-height: 0; display: grid; grid-template-rows: minmax(0, 1fr) minmax(0, 1fr); gap: 0.5em; }
  section { position: relative; min-height: 0; min-width: 0; display: flex; flex-direction: column; gap: 0.4em; padding: 0.6em 0.7em; border-radius: 1.1em; }
  .give { background: #a32219; } .get, .other { background: #14703d; }
  h3 { margin: 0; font: 400 1.15em/1.1 var(--display); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .things { container-type: inline-size; flex: 1; min-height: 0; overflow-y: auto; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.4em; align-content: safe center; }
  .one { container-type: inline-size; flex: 1; min-height: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.5em; text-align: center; }
  .frame { flex: 0 1 13em; min-height: 0; width: 100%; container-type: size; display: grid; place-items: center; }
  .painting { width: min(94cqw, 128cqh); aspect-ratio: 4 / 3; border-radius: 0.8em; overflow: hidden; background: var(--city); box-shadow: 0 0 0 0.18em var(--cream), 0 0 0 0.34em #14110f; } .one b { font: 400 1.45em/1.05 var(--display); text-shadow: 0 0.09em 0 #14110f; }
  .fan { width: min(17em, 80%); } .one strong { position: relative; margin-top: -0.7em; padding: 0.1em 0.45em 0.04em; border-radius: 0.35em; background: #14110f; color: var(--marigold); font: 400 1em/1.15 var(--display); font-size: min(var(--size, 2.5em), calc(100cqw / (var(--n) * 0.67 + 0.9))); white-space: nowrap; }
  :global(.wide) .fan { width: min(13em, 88%); } :global(.wide) .one strong { --size: 1.9em; }
  .cash { grid-column: 1 / -1; justify-self: center; display: flex; align-items: center; gap: 0.4em; font: 400 1em/1 var(--display); font-size: min(1.35em, calc(100cqw / (var(--n) * 0.67 + 2.3))); white-space: nowrap; } .cash i { width: 1.7em; }
  .none { grid-column: 1 / -1; justify-self: center; display: flex; align-items: center; gap: 0.5em; font-weight: 800; opacity: 0.8; } .none i { width: 1.3em; }
  .by { position: absolute; right: 0.5em; top: 0.3em; } .watch h3 { margin-right: 2.6em; }
  .foot { display: flex; gap: 0.6em; padding-bottom: 0.5em; }
  .answer { animation: pop 0.3s cubic-bezier(0.3, 1.5, 0.6, 1); }
  :global(.wide) .two { grid-template: minmax(0, 1fr) / 1fr 1fr; } :global(.wide) .things { grid-template-columns: minmax(0, 1fr); }
  :global(.wide) .offer { display: grid; grid-template: auto minmax(0, 1fr) / minmax(0, 1.75fr) minmax(0, 1fr); grid-template-areas: 'head scale' 'two foot'; column-gap: 0.9em; } :global(.wide) .watch { grid-template: auto minmax(0, 1fr) / minmax(0, 1fr); grid-template-areas: 'head' 'two'; }
  :global(.wide) header { grid-area: head; } :global(.wide) .two { grid-area: two; } :global(.wide) .foot { grid-area: foot; flex-direction: column-reverse; justify-content: center; } :global(.wide) .offer > :global(.scales) { grid-area: scale; }
  :global(.wide) .foot > :global(button) { flex: 0 1 5em; }
  :global(.wide) .offer > :global(.scales) { gap: 0.4em; } :global(.wide) .offer :global(.scales svg) { width: 6em; }
  @keyframes pop { from { scale: 0.85; opacity: 0; } }
</style>
