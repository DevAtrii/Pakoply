<script lang="ts">
  import { rupees } from '../../content/money';
  import type { GameView } from '../../engine/types';
  import Art from './Art.svelte';
  import { playerOf } from './logic';
  import Rider from './Rider.svelte';
  let { game, you }: { game: GameView; you: string } = $props();
  const rows = $derived((game.ranking ?? []).flatMap((rank, i) => {
    const player = playerOf(game, rank.id);
    return player ? [{ ...rank, player, spot: i + 1 }] : [];
  }));
  const mine = $derived(rows.find(({ id }) => id === you));
  const winner = $derived(rows[0]);
  const TITLES = ['', 'Asli Seth!', 'Chhota Seth', 'Teesra number'];
  const title = $derived(!mine ? 'Game over' : mine.worth === 0 ? 'Diwaliya' : (TITLES[mine.spot] ?? (mine.spot === rows.length ? 'Chai bana ke lao' : 'Agli baar!')));
</script>

<section class={['over', { won: mine?.spot === 1 }]} aria-label="Final places">
  <div class="me">
    {#if mine}
      <span class="pic"><Rider player={mine.player} size="min(9em, 24cqh)" />{#if mine.spot === 1}<i class="crown"><Art id="crown" /></i>{:else}<b class="spot">{mine.spot}</b>{/if}</span>
    {:else if winner}<Rider player={winner.player} size="8em" />{/if}
    <h1>{title}</h1>
    {#if mine}<strong>{rupees(mine.worth)}</strong>{/if}
  </div>
  <ol>
    {#each rows as { id, worth, player, spot } (id)}
      <li class={{ you: id === you }}><b>{spot}</b><Rider {player} size="2.4em" /><span><u>{id === you ? 'You' : player.name}</u><em>{rupees(worth)}</em></span></li>
    {/each}
  </ol>
</section>

<style>
  .over { flex: 1; min-height: 0; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 0.8em; padding: 1.1em 0.9em; border-radius: 1.5em; background: var(--cobalt); background-image: repeating-conic-gradient(from 6deg at 50% 24%, #ffffff1c 0 12deg, transparent 0 24deg); box-shadow: inset 0 0 0 0.22em var(--cream), inset 0 0 0 0.42em #14110f; }
  .won { background-color: var(--rani); }
  .me { flex: none; display: grid; justify-items: center; gap: 0.35em; text-align: center; }
  .pic { position: relative; margin-top: 2.1em; } .crown { position: absolute; width: 5em; left: 50%; top: -2.9em; translate: -50%; animation: bob 0.7s ease-in-out infinite alternate; }
  .spot { position: absolute; right: -0.35em; bottom: -0.15em; display: grid; place-items: center; width: 1.7em; height: 1.7em; border-radius: 50%; background: var(--marigold); color: #14110f; font: 400 1.9em/1 var(--display); box-shadow: 0 0 0 0.12em #14110f; }
  h1 { font: 400 2.1em/1.05 var(--display); text-shadow: 0 0.09em 0 #14110f; } strong { white-space: nowrap; padding: 0.15em 0.6em; border-radius: 0.45em; background: #14110f; color: var(--marigold); font: 400 1.5em/1.2 var(--display); }
  ol { flex: 1; min-height: 0; width: 100%; max-width: 28em; overflow-y: auto; margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 0.35em; }
  li { flex: none; display: flex; align-items: center; gap: 0.6em; padding: 0.3em 0.8em; border-radius: 0.9em; background: #14110fb3; font-weight: 800; }
  li b { width: 1.2em; font: 400 1.2em/1 var(--display); } li > span { flex: 1; min-width: 0; display: flex; align-items: center; gap: 0.6em; } u { flex: 1; min-width: 0; text-decoration: none; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } li > :global(.rider) { flex: none; overflow: visible; } em { font: 400 1.05em/1 var(--display); color: var(--marigold); white-space: nowrap; }
  .you { background: var(--cream); color: #14110f; } .you em { color: #107a40; }
  :global(:is(.wide, .short)) .over { display: grid; grid-template: minmax(0, 1fr) / minmax(0, 0.66fr) minmax(0, 1fr); align-items: center; } :global(:is(.wide, .short)) ol { max-height: 100%; } :global(:is(.wide, .short)) h1 { font-size: 1.7em; } :global(:is(.wide, .short)) strong { font-size: 1.25em; } :global(:is(.wide, .short)) li { gap: 0.4em; padding-inline: 0.6em; }
  /* Sideways the list is narrow, so the amount goes under the name. */
  :global(.wide) li > span { flex-direction: column; align-items: flex-start; gap: 0.1em; line-height: 1.1; } :global(.wide) u { flex: none; max-width: 100%; }
  /* Very low upright box: the place on one line, the whole width for the names. */
  :global(.short) .over { display: flex; padding: 0.8em 0.7em; gap: 0.5em; } :global(.short) .me { display: flex; align-items: center; gap: 0.7em; } :global(.short) .me h1 { font-size: 1.3em; } :global(.short) .me strong { font-size: 1.05em; } :global(.short) .pic { margin-top: 0; font-size: 0.55em; } :global(.short) .won .pic { margin-top: 1.6em; }
  @keyframes bob { to { translate: -50% -0.4em; rotate: 5deg; } }
</style>
