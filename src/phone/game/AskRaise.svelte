<script lang="ts">
  import { play } from '../../audio/mixer';
  import { rupees } from '../../content/money';
  import type { Action, Player } from '../../engine/types';
  import Art from './Art.svelte';
  import Btn from './Btn.svelte';
  import Chip from './Chip.svelte';
  import { owing, type TradeRoom } from './logic';
  import Rider from './Rider.svelte';
  import Stage from './Stage.svelte';
  import TradeSpot from './TradeSpot.svelte';
  import type { TradeLine } from './line.svelte';
  let { owed, to, money, mine, valueOf, sent, act, room, line, onplayers }: { owed: number; to: Player | undefined; money: number; mine: { place: string; level: number }[]; valueOf: (place: string) => number; sent: boolean; act: (action: Action) => void; room: TradeRoom; line: TradeLine; /** Sell it to somebody here, not to the bank. */ onplayers: (place: string) => void } = $props();
  let picked = $state('');
  const debt = $derived(owing(money, owed));
  /** A place that was just sold is gone, so nothing stays picked. */
  const chosen = $derived(mine.find(({ place }) => place === picked));
  const more = $derived(chosen ? valueOf(chosen.place) : 0);
  const after = $derived(owing(money + more, owed));

  function sell() {
    if (!chosen) return;
    play('sold');
    act({ a: 'sell', place: chosen.place });
  }
</script>

<Stage face="#b3261b" ray="#c42f23" dark label="You owe {rupees(owed)}. Sell something">
  <div class="top">
    {#if to}<Rider player={to} size="3.6em" />{:else}<i class="bill"><Art id="fine" /></i>{/if}
    <div><small>You owe</small><b>{rupees(owed)}</b></div>
    <p class="miss">{after.missing > 0 ? `${rupees(after.missing)} more` : 'Enough!'}</p>
  </div>
  <div class="bar" role="img" aria-label="You have {rupees(money)} of {rupees(owed)}"><i style="scale:{after.share} 1"></i><u style="scale:{debt.share} 1"></u><span>{rupees(money)} / {rupees(owed)}</span></div>
  <div class="list">
    {#each mine as { place, level } (place)}
      <Chip {place} {level} note="+{rupees(valueOf(place))}" picked={picked === place} disabled={sent} onclick={() => (picked = picked === place ? '' : place)} />
    {/each}
  </div>
  {#snippet foot()}
    {#if line.now !== 'none'}<TradeSpot {room} {line} onclick={() => {}} />
    {:else}
      {#if room.ok}<Btn art="crowd" label="Players" disabled={sent || !chosen} onclick={() => chosen && onplayers(chosen.place)} />{/if}
      <Btn tone="yes" art="sell" label={chosen ? (chosen.level > 0 ? 'Sell 1 floor' : 'Bank') : room.ok ? 'Bank' : 'Pick what to sell'} amount={chosen ? `+${rupees(more)}` : undefined} disabled={sent || !chosen} busy={sent} onclick={sell} />
    {/if}
  {/snippet}
</Stage>

<style>
  .top { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 0.35em 0.8em; text-align: left; }
  .top small { display: block; font-weight: 800; font-size: 1.05em; line-height: 1; } .top b { font: 400 2em/1.1 var(--display); }
  .bill { width: 3.4em; }
  .bar { position: relative; width: 100%; height: 1.9em; flex: none; border-radius: 0.7em; background: #14110f; overflow: hidden; box-shadow: 0 0 0 0.16em #14110f; }
  .bar i, .bar u { position: absolute; inset: 0; transform-origin: 0 50%; transition: scale 0.35s ease-out; }
  .bar i { background: repeating-linear-gradient(-45deg, var(--parrot) 0 0.5em, #178147 0 1em); } .bar u { background: var(--parrot); }
  .bar span { position: absolute; inset: 0; display: grid; place-items: center; font-weight: 800; }
    .miss { flex: 1 0 100%; text-align: center; } :global(.wide) .miss { flex: none; margin-left: 0.6em; }
  .miss { font: 400 1.35em/1 var(--display); color: var(--marigold); }
  .list { flex: 0 1 auto; min-height: 0; width: 100%; overflow-y: auto; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.45em; padding: 0.3em 0.15em; align-content: start; overscroll-behavior: contain; }
</style>
