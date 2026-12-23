<script lang="ts">
  import type { GameView } from '../../engine/types';
  import Art from './Art.svelte';
  import { placesOf } from './logic';
  import Rider from './Rider.svelte';
  /** Everybody else, with how many places they own. Tap one to look at them. */
  let { game, you, picked = '', onpick }: { game: GameView; you: string; picked?: string; onpick: (id: string) => void } = $props();
  /** Whoever has nothing yet comes last, because eight players do not fit side by side. */
  const others = $derived(game.players.filter((player) => player.id !== you && !player.out).map((player) => ({ player, count: placesOf(game, player.id).length })).sort((a, b) => Number(!a.count) - Number(!b.count)));
</script>

<div class={['others', { few: others.length < 3 }]} role="group" aria-label="Places of the others">
  {#each others as { player, count } (player.id)}
    <button class={{ on: picked === player.id, none: !count }} aria-label="{player.name}, {count} {count === 1 ? 'place' : 'places'}" aria-pressed={picked === player.id} onclick={() => onpick(player.id)}>
      <Rider {player} size="2.75em" />{#if others.length < 3}<b>{player.name}</b>{/if}<span><i><Art id="build" /></i>{count}</span>
    </button>
  {/each}
</div>

<style>
  .others { flex: 1 1 0; min-width: 0; display: flex; gap: 0.25em; overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: none; scroll-snap-type: x proximity; }
  button { position: relative; flex: 1 0 max(44px, 3.3em); max-width: 5em; min-height: max(48px, 3.9em); display: grid; place-items: center; align-content: start; padding: 0.15em 0 0; border-radius: 0.9em; background: none; scroll-snap-align: start; }
  .few button { max-width: none; flex: 1 1 0; min-width: 0; display: flex; align-items: center; gap: 0.5em; padding: 0.15em 0.5em; background: var(--ink-3); }
  button > :global(.rider) { flex: none; } .few b { flex: 1; min-width: 0; font-weight: 800; text-align: left; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  span { position: absolute; bottom: 0.1em; display: flex; align-items: center; gap: 0.15em; padding: 0.1em 0.35em 0.02em 0.2em; border-radius: 0.5em; background: var(--marigold); color: #14110f; font: 400 0.82em/1.1 var(--display); box-shadow: 0 0 0 0.14em #14110f; } span i { width: 1.05em; }
  .few span { position: static; }
  .on { background: var(--cream); color: #14110f; } .few .on { background: var(--cream); }
  .none { opacity: 0.5; }
</style>
