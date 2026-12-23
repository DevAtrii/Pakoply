<script lang="ts">
  import { rupees } from '../../content/money';
  import type { GameView } from '../../engine/types';
  import Building from './Building.svelte';
  import Cities from './Cities.svelte';
  import type { TradeLine } from './line.svelte';
  import { mayBuy, placesOf, type TradeRoom } from './logic';
  import Others from './Others.svelte';
  import TradeSpot from './TradeSpot.svelte';
  /** Everything a player owns, city by city, and above it what the others own. Tap a place to read its paper and to trade it. */
  let { game, you, rentOf, room, line, onplace, onother, ontrade }: { game: GameView; you: string; rentOf: (place: string) => number; room: TradeRoom; line: TradeLine; onplace: (place: string) => void; onother: (id: string) => void; ontrade: () => void } = $props();
</script>

{#if game.rules.trades}
  <div class={['market', { solo: !mayBuy(game) }]}>
    <TradeSpot {room} {line} onclick={ontrade} />
    {#if mayBuy(game)}<Others {game} {you} onpick={onother} />{/if}
  </div>
{/if}
<div class="hand" aria-label="Your places">
  <Cities {game} who={you} note={(place) => rupees(rentOf(place))} rise={game.rise} onpick={onplace} />
  {#if !placesOf(game, you).length}<div class="empty"><i><Building level={0} color="#e4382b" /></i><p>No places yet</p></div>{/if}
</div>

<style>
  .hand { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 0.5em; scrollbar-width: none; }
  .market { flex: none; display: flex; align-items: center; gap: 0.6em; padding: 0.4em 0.5em 0.6em; border-radius: 1em; background: var(--ink-2); }
  .market > :global(.slab) { flex: 0 0 auto; padding-inline: 0.6em; } .market > :global(p), .market > :global(.line) { flex: 0 1 11em; }
  .solo > :global(.slab), .solo > :global(p), .solo > :global(.line) { flex: 1; }
  .empty { flex: 1; min-height: 0; display: grid; place-content: center; justify-items: center; gap: 0.3em; font-weight: 800; font-size: 1.1em; } .empty i { width: min(6em, 20cqh); }
</style>
