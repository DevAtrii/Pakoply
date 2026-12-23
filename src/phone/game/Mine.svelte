<script lang="ts">
  import { placeById } from '../../content/places';
  import type { GameView } from '../../engine/types';
  import Art from './Art.svelte';
  import Btn from './Btn.svelte';
  import Choice from './Choice.svelte';
  import type { TradeLine } from './line.svelte';
  import type { TradeRoom } from './logic';
  import PaperSheet from './PaperSheet.svelte';
  import TradeSpot from './TradeSpot.svelte';
  /** An own place: its paper, and the two ways to sell it. */
  let { game, place, rentOf, room, line, onall, onone, close }: { game: GameView; place: string; rentOf: (place: string) => number; room: TradeRoom; line: TradeLine; onall: (place: string) => void; onone: (place: string) => void; close: () => void } = $props();
</script>

<PaperSheet {game} {place} {rentOf} label={placeById(place).name}>
  {#snippet foot()}
    {#if room.why === 'off'}<Btn tone="no" art="no" label="Close" onclick={close} />
    {:else}
      <button class="slab shut" aria-label="Close" data-sfx="close" onclick={close}><Art id={line.now === 'waiting' ? 'back' : 'no'} /></button>
      {#if room.ok && line.now === 'none'}
        <Choice art="crowd" label="Open for all" face="var(--rani)" onclick={() => onall(place)} />
        <Choice art="shake" label="One player" face="var(--cobalt)" onclick={() => onone(place)} />
      {:else}<TradeSpot {room} {line} onclick={() => onone(place)} />{/if}
    {/if}
  {/snippet}
</PaperSheet>

<style>
  .shut { --face: var(--vermilion); flex: none; align-self: center; width: max(48px, 3.4em); height: max(48px, 3.4em); padding: 0.9em; border-radius: 1.05em; box-shadow: 0 0 0 0.17em #14110f, 0 0.42em 0 0.17em #14110f; }
</style>
