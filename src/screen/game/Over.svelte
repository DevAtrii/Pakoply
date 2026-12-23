<script lang="ts">
  import type { GameView } from '../../engine/types';
  import { worthOf } from '../../engine/game';
  import { rupees } from '../../content/money';
  import VehiclePic from '../../ui/VehiclePic.svelte';
  import Art from './Art.svelte';
  import { awardsOf } from './awards';
  import { colorOf } from './logic';
  import Petals from './Petals.svelte';
  import Winner from './Winner.svelte';

  let { game, again, lobby }: { game: GameView; again: () => void; lobby: () => void } = $props();
  const ranking = $derived(game.ranking ?? game.players.map(({ id }) => ({ id, worth: worthOf(game, id) })).sort((a, b) => b.worth - a.worth));
  const awards = $derived(new Map(awardsOf(game).map((award) => [award.who, award])));
  const rows = $derived(ranking.map((rank, index) => ({ ...rank, place: index + 1, player: game.players.find(({ id }) => id === rank.id)!, award: awards.get(rank.id)! })));
  /** Second on the left, winner in the middle, third on the right. */
  const podium = $derived([rows[1], rows[0], rows[2]].filter((row) => row !== undefined));
</script>

<div class="over">
  <i class="h-rays" style="--size: 130em; --ray: #a8261c; --ray-2: #7d1a14"></i>
  <Petals count={60} seed={8} />
  <div class="show">
    <span class="h-word h-gold">{rows[0].player.name}</span>
    <span class="h-word sub">Asli Seth!</span>
    <div class="podium">
      {#each podium as { place, player, worth } (player.id)}
        <div class="step p{place}" style="--c: {colorOf(player)}">
          <i class="ride">{#if place === 1}<Winner id={player.vehicle} />{:else}<VehiclePic id={player.vehicle} />{/if}</i>
          <div class="block"><b>{place}</b><span class="h-money">{rupees(worth)}</span></div>
        </div>
      {/each}
    </div>
  </div>
  <div class="side">
    <ol class={{ few: rows.length < 5 }}>
      {#each rows as { place, player, worth, award } (player.id)}
        <li style="--c: {colorOf(player)}; --i: {place}">
          <b class="no">{place}</b><i class="ride"><VehiclePic id={player.vehicle} /></i>
          <span class="who"><b>{player.name}</b><em class="h-money">{player.out ? 'Diwaliya' : rupees(worth)}</em></span>
          <span class="award"><i><Art id={award.icon} c="#e4382b" n={3} /></i><span><b>{award.title}</b><small>{award.why}</small></span></span>
        </li>
      {/each}
    </ol>
    <div class="actions">
      <button class="slab" data-nav onclick={again}>Play again</button>
      <button class="slab" style="--face: var(--ink-3)" data-nav onclick={lobby}>Back to lobby</button>
    </div>
  </div>
</div>

<style>
  /* Capped by the screen's height, so the buttons are always in reach, whatever the text setting. */
  .over { font-size: min(1em, 2.1vh); position: absolute; inset: 0; z-index: 7; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 2em; align-items: center; padding: 1.4em 2em; background: #8f1f16; overflow: hidden; pointer-events: auto; animation: h-fade 0.3s; }
  .over > .h-rays { left: 25%; }
  .show { position: relative; align-self: end; display: flex; flex-direction: column; align-items: center; margin-bottom: -1.4em; }
  .show .h-word { font-size: 3.7em; max-width: 100%; overflow: hidden; text-overflow: ellipsis; padding: 0.06em 0.1em 0.16em; animation: h-slam 0.35s 0.9s backwards; } .show .sub { font-size: 2.2em; margin-top: -0.1em; animation-delay: 1.1s; }
  .podium { display: flex; align-items: flex-end; justify-content: center; margin-top: 2.6em; }
  .step { display: flex; flex-direction: column; align-items: center; width: 11.4em; animation: h-rise 0.5s backwards; } .p3 { animation-delay: 0.1s; } .p2 { animation-delay: 0.35s; } .p1 { animation-delay: 0.65s; z-index: 1; width: 13.4em; }
  .step .ride { position: relative; width: 9.4em; height: 9.4em; margin-bottom: -1em; z-index: 1; } .p1 .ride { width: 13em; height: 13em; margin-bottom: -1.5em; animation: idle 0.6s ease-in-out infinite alternate; } @keyframes idle { to { transform: translateY(-0.4em) rotate(2deg); } }
  .block { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 0.5em; padding-top: 1.4em; background: radial-gradient(circle, #fff3da 0 0.2em, #14110f 0.22em 0.32em, transparent 0.34em) 0 0.2em / 1.2em 0.9em repeat-x, var(--c); color: #14110f; border: 0.26em solid #14110f; border-bottom: 0; border-radius: 0.6em 0.6em 0 0; }
  .block b { font: 400 4em/1 var(--display); color: #fff3da; text-shadow: 0 0.06em 0 #14110f, 0.04em 0 0 #14110f, -0.04em 0 0 #14110f, 0 -0.04em 0 #14110f; } .block span { font: 400 1.25em/1 var(--display); }
  .p1 .block { height: 15em; } .p2 .block { height: 11em; } .p3 .block { height: 8.4em; }
  .side { position: relative; display: flex; flex-direction: column; gap: 1.3em; min-width: 0; }
  ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.5em; }
  li { display: grid; grid-template-columns: 1.7em 4.3em minmax(0, 1fr) minmax(0, 1.25fr); align-items: center; gap: 0.6em; height: 4em; padding: 0 0.7em 0 0.4em; background: var(--ink-2); border: 0.2em solid #14110f; border-left: 0.9em solid var(--c); border-radius: 0.7em; box-shadow: 0 0.25em 0 #3d0c08; animation: come 0.35s cubic-bezier(0.2, 1.2, 0.4, 1) calc(1s + var(--i) * 0.09s) backwards; }
  @keyframes come { from { transform: translateX(110%); } }
  .no { font: 400 1.5em/1 var(--display); text-align: center; } li .ride { height: 3.6em; }
  .who, .award > span { display: flex; flex-direction: column; min-width: 0; } .who b, .award b { font-weight: 800; font-size: 1.12em; line-height: 1.1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  em { font: 400 1.12em/1.2 var(--display); color: #ffd34d; }
  .award { display: flex; align-items: center; gap: 0.5em; min-width: 0; } .award i { width: 2.7em; height: 2.7em; flex: none; } .award b { color: #ffd34d; font-size: 1em; line-height: 1.05; white-space: normal; text-wrap: balance; } small { font-size: 0.95em; font-weight: 600; line-height: 1.15; opacity: 0.85; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .few { font-size: 1.25em; }
  .actions { display: flex; gap: 0.9em; } .slab { flex: 1; font-size: 1.35em; min-height: 44px; }
  @media (max-aspect-ratio: 1/1) { .over { font-size: min(1em, 1.24vh, 2.5vw); grid-template-columns: minmax(0, 1fr); align-content: space-evenly; padding: 1.6em 1.6em 2em; } .show { margin-bottom: 0; } .over > .h-rays { left: 50%; top: 26%; } .p1 .block { height: 11.6em; } .p2 .block { height: 9.6em; } .p3 .block { height: 8em; } .step { border-bottom: 0.26em solid #14110f; } }
  /* Phones: names, money and titles only. */
  @media (max-height: 420px), (max-width: 480px) { .over { font-size: min(1em, 2.9vh); padding: 0.8em 1.2em; } .show { font-size: 0.8em; } li { height: 3em; } ol { gap: 0.25em; } li .ride { height: 2.7em; } small { display: none; } .side { gap: 0.8em; } }
  @media (max-width: 480px) and (max-aspect-ratio: 1/1) { .over { font-size: min(1em, 1.5vh, 2.9vw); } ol { gap: 0.45em; } }
</style>
