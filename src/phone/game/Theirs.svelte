<script lang="ts">
  import { PLAYER_COLORS } from '../../content/colors';
  import { rupees } from '../../content/money';
  import type { GameView, Player } from '../../engine/types';
  import Art from './Art.svelte';
  import Building from './Building.svelte';
  import Cities from './Cities.svelte';
  import { placesOf } from './logic';
  import Others from './Others.svelte';
  import Rider from './Rider.svelte';
  import Stage from './Stage.svelte';
  /** What another player owns, with what each place is worth. Tap one to make an offer for it. */
  let { game, you, who, valueOf, onother, onplace, close }: { game: GameView; you: string; who: Player; valueOf: (place: string) => number; onother: (id: string) => void; onplace: (place: string) => void; close: () => void } = $props();
  const color = $derived(PLAYER_COLORS[who.color]);
  const many = $derived(game.players.filter(({ id, out }) => id !== you && !out).length > 1);
</script>

<Stage face="color-mix(in oklab, {color} 48%, #0f2322)" ray="color-mix(in oklab, {color} 56%, #0f2322)" dark label="Places of {who.name}">
  <div class="top">
    <Rider player={who} size="3.4em" />
    <h2>{who.name}<small><i><Art id="notes" /></i>{rupees(who.money)}</small></h2>
    <button class="slab shut" aria-label="Close" data-sfx="close" onclick={close}><Art id="no" /></button>
  </div>
  {#if many}<div class="people"><Others {game} {you} picked={who.id} onpick={onother} /></div>{/if}
  {#key who.id}
    <div class="list"><Cities {game} who={who.id} note={(place) => rupees(valueOf(place))} onpick={onplace} />
      {#if !placesOf(game, who.id).length}<div class="empty"><i><Building level={0} color="#e4382b" /></i><p>No places yet</p></div>{/if}
    </div>
  {/key}
</Stage>

<style>
  .top { flex: none; display: flex; align-items: center; gap: 0.7em; width: 100%; text-align: left; } .top > :global(.rider) { flex: none; }
  h2 { flex: 1; min-width: 0; font: 400 1.4em/1.1 var(--display); text-shadow: 0 0.09em 0 #14110f; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  small { display: flex; align-items: center; gap: 0.35em; font-size: 0.8em; color: var(--marigold); } small i { width: 1.5em; }
  .shut { --face: var(--vermilion); flex: none; width: max(44px, 3em); height: max(44px, 3em); padding: 0.75em; border-radius: 0.95em; box-shadow: 0 0 0 0.17em #14110f, 0 0.32em 0 0.17em #14110f; }
  .people { flex: none; width: 100%; padding: 0.35em 0.45em; border-radius: 1em; background: #14110f99; display: flex; }
  .list { flex: 1; min-height: 0; width: 100%; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 0.5em; scrollbar-width: none; animation: in 0.18s ease-out; padding-bottom: 0.6em; }
  .empty { flex: 1; display: grid; place-content: center; justify-items: center; gap: 0.3em; font-weight: 800; font-size: 1.1em; } .empty i { width: min(6em, 20cqh); }
  @keyframes in { from { opacity: 0; translate: 0 0.6em; } }
</style>
