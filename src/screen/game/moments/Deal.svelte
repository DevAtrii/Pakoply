<script lang="ts">
  import type { Basket, GameEvent, TradeOffer } from '../../../engine/types';
  import { rupees } from '../../../content/money';
  import Note from '../../../ui/money/Note.svelte';
  import { spread } from '../../../ui/money/plan';
  import VehiclePic from '../../../ui/VehiclePic.svelte';
  import Art from '../Art.svelte';
  import Deed from '../Deed.svelte';
  import { clock, DEAL_HOLDS, placesIn, type Table } from '../logic';

  /** A deal between two players. Everything behind it freezes until it is answered. */
  let { trade, left, end, table, levels }: {
    trade: TradeOffer;
    /** Milliseconds left to answer. */
    left: number;
    end: Extract<GameEvent, { e: 'offerEnd' }>['how'] | null;
    table: Table;
    levels: Record<string, number>;
  } = $props();
  const seconds = $derived(Math.ceil(left / 1000));
  /** Only money on one side and only places on the other: then it is a plain question. */
  const plain = $derived(
    trade.give.money && !trade.give.places.length && trade.get.places.length && !trade.get.money ? 'BECHOGE?'
    : trade.get.money && !trade.get.places.length && trade.give.places.length && !trade.give.money ? 'KHAREEDOGE?'
    : null,
  );
</script>

{#snippet side(id: string, basket: Basket, which: 'from' | 'to')}
  <section class={which} style="--c: {table.color(id)}">
    <header><i><VehiclePic id={table.player(id).vehicle} /></i><b>{table.player(id).name}</b>{#if which === 'to' && !end}<span class="asked"><Art id="think" /></span>{/if}</header>
    <div class={['goods', { many: basket.places.length > 4, few: basket.places.length < 3, lone: basket.places.length === 1 && !basket.money, purse: basket.money > 0 && !basket.places.length }]}>
      {#if basket.money > 0}
        <div class="cash"><div class="pile">{#each spread(basket.money, 2, 4) as value, i (i)}<i style="--i: {i}"><Note {value} silent /></i>{/each}</div><b class="h-money" style="--fit: {Math.min(1, 8 / rupees(basket.money).length).toFixed(2)}">{rupees(basket.money)}</b></div>
      {/if}
      {#each basket.places as place (place)}<Deed {place} small price={table.priceOf(place)} level={levels[place] ?? 0} joke={end === 'done'} />{/each}
      {#if !basket.money && !basket.places.length}<div class="none"><Art id="no" /><b>Kuch nahi</b></div>{/if}
    </div>
  </section>
{/snippet}

<div class={['deal', end]} style="--hold: {placesIn(trade) ? DEAL_HOLDS : 350}ms">
  <!-- The same corner of ice four times, turned to fit. -->
  {#each ['tl', 'tr', 'bl', 'br'] as corner (corner)}
    <svg class="ice {corner}" viewBox="0 0 100 100" aria-hidden="true">
      <g stroke="#0d3f66" stroke-width="1.4" stroke-linejoin="round"><path d="M0 0h96L74 9 60 5 46 22 32 13 24 38 11 31 9 62 0 92z" fill="#8fdcff" /><path d="M0 0h70L52 6 40 3 30 14 20 10 14 25 7 22 5 44 0 64z" fill="#c9f0ff" /><path d="M0 0h40L26 5 16 6 8 16 4 28 0 38z" fill="#fff" /></g>
      <path d="M46 22L40 3M24 38L20 10M9 62L7 22M74 9L52 6" stroke="#0d3f66" stroke-width="1" fill="none" />
    </svg>
  {/each}
  <div class="table">
    {@render side(trade.from, trade.give, 'from')}
    <div class="middle">
      {#if end === 'done'}<i class="hands"><Art id="handshake" /></i>
      {:else if end === 'refused'}<i class="hands"><Art id="stop" /></i>
      {:else if end}<i class="hands"><Art id="hourglass" /></i>
      {:else}
        <svg class="arrows" viewBox="0 0 100 80" aria-hidden="true"><g stroke="#14110f" stroke-width="4" stroke-linejoin="round"><path d="M4 14h58V2l34 22-34 22V34H4z" fill={table.color(trade.from)} /><path d="M96 52H38V40L4 60l34 20V70h58z" fill={table.color(trade.to)} /></g></svg>
        <span class={['time', { hot: seconds <= 10 }]} role="timer">{clock(left)}</span>
      {/if}
    </div>
    {@render side(trade.to, trade.get, 'to')}
  </div>
  <span class="h-word title">{end === 'done' ? 'DONE!' : end === 'refused' ? 'NA JI NA!' : end === 'timeout' ? 'TIME KHATAM!' : end ? 'CHALO CHHORO!' : (plain ?? 'SAUDA!')}</span>
</div>

<style>
  .deal { position: absolute; inset: 0; z-index: 4; display: flex; flex-direction: column-reverse; align-items: center; justify-content: center; gap: 1em; background: #0d4a78b8; animation: h-fade 0.18s; }
  .ice { position: absolute; width: 19em; height: 19em; animation: freeze 0.3s ease-out; } .tl { left: 0; top: 0; } .tr { right: 0; top: 0; transform: scaleX(-1); } .bl { left: 0; bottom: 0; transform: scaleY(-1); } .br { right: 0; bottom: 0; transform: scale(-1); } @keyframes freeze { from { opacity: 0; scale: 1.7; } }
  .title { font-size: 5em; animation: h-slam 0.3s ease-in 0.3s backwards; --side: #1b4bc4; }
  .table { position: relative; display: grid; grid-template-columns: minmax(0, 24em) 11em minmax(0, 24em); align-items: stretch; width: min(96%, 62em); }
  section { display: flex; flex-direction: column; min-height: 20em; background: var(--ink-2); border: 0.26em solid #14110f; border-radius: 1.1em; box-shadow: 0 0.5em 0 #081514; overflow: hidden; }
  .from { animation: from 0.4s cubic-bezier(0.2, 1.2, 0.4, 1) 0.4s backwards; } .to { animation: to 0.4s cubic-bezier(0.2, 1.2, 0.4, 1) 0.4s backwards; } @keyframes from { from { transform: translateX(-130%); } } @keyframes to { from { transform: translateX(130%); } }
  header { display: flex; align-items: center; gap: 0.7em; padding: 0.5em 1em 0.4em 0.6em; background: var(--c); color: #14110f; border-bottom: 0.26em solid #14110f; } header i { width: 6em; height: 5em; margin: -0.3em 0; flex: none; } header b { font: 400 1.55em/1.05 var(--display); overflow: hidden; text-overflow: ellipsis; }
  /* The one everybody is waiting for. */
  .asked { flex: none; width: 3.2em; height: 3.2em; margin: 0 -0.5em 0 auto; animation: h-nod 0.6s ease-in-out infinite alternate; }
  .goods { flex: 1; display: flex; flex-wrap: wrap; align-items: center; align-content: center; justify-content: center; gap: 0.6em; padding: 1em 0.7em; } .many { font-size: 0.8em; } .few { font-size: 1.28em; } .lone { font-size: 1.9em; } .purse { font-size: 1.75em; }
  .cash { display: flex; flex-direction: column; align-items: center; gap: 0.3em; padding: 0 0.6em; } .cash b { font: 400 calc(2.1em * var(--fit))/1 var(--display); color: #ffd34d; white-space: nowrap; }
  .pile { position: relative; width: 10em; height: 6.4em; } .pile i { position: absolute; left: 0.9em; top: 1.2em; width: 8em; transform: rotate(calc(var(--i) * 9deg - 14deg)) translateY(calc(var(--i) * -0.35em)); }
  .none { width: 6em; text-align: center; opacity: 0.75; } .none :global(svg) { height: 4.6em; } .none b { font-size: 1.2em; }
  .middle { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.6em; z-index: 1; animation: h-in 0.35s 0.75s backwards; } .arrows { width: 9.4em; }
  .time { padding: 0.24em 0.5em 0.14em; min-width: 2.6em; text-align: center; font: 400 2.9em/1 var(--display); font-variant-numeric: tabular-nums; background: #fff3da; color: #14110f; border: 0.09em solid #14110f; border-radius: 0.3em; box-shadow: 0 0.12em 0 #081514; } .hot { background: var(--vermilion); color: #fff; animation: h-nod 0.5s infinite alternate; }
  .hands { width: 17em; height: 17em; margin: 0 -3em; animation: h-slam 0.28s ease-in; }

  .done .middle, .refused .middle, .timeout .middle, .withdrawn .middle { animation: none; } .done .title, .refused .title, .timeout .title, .withdrawn .title { animation: h-in 0.3s 0.2s backwards; }
  .done .title { --side: #11713c; color: #ffd34d; } .refused .title { --side: var(--vermilion); }
  .deal.done .goods { animation: swap 0.5s ease-in-out var(--hold) forwards; } .done .from { --go: 1; } .done .to { --go: -1; } @keyframes swap { to { transform: translateX(calc(var(--go) * 34em)); opacity: 0; } }
  .done section { overflow: visible; }
  .refused .from, .timeout .from, .withdrawn .from { animation: drop 0.55s ease-in 0.7s forwards; --tilt: -16deg; } .refused .to, .timeout .to, .withdrawn .to { animation: drop 0.55s ease-in 0.8s forwards; --tilt: 16deg; } @keyframes drop { to { transform: translateY(70vh) rotate(var(--tilt)); } }
  .withdrawn .from, .withdrawn .to { animation-delay: 0.2s; }
  @media (max-aspect-ratio: 1/1) {
    .table { grid-template-columns: minmax(0, 34em); justify-content: center; gap: 0.6em; } section { min-height: 13em; } .middle { flex-direction: row; } .arrows { width: 7em; rotate: 90deg; }
    .done .goods { --go: 0 !important; } .title { font-size: 4.4em; }
  }
</style>
