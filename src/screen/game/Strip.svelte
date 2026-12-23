<script lang="ts">
  import { CITIES } from '../../content/cities';
  import type { Deed, Player } from '../../engine/types';
  import type { Route } from '../../net/room';
  import Counter from '../../ui/money/Counter.svelte';
  import Ping from '../../ui/Ping.svelte';
  import VehiclePic from '../../ui/VehiclePic.svelte';
  import Art from './Art.svelte';
  import { colorOf, marksOf } from './logic';

  type Mood = 'hurt' | 'happy' | 'jump' | null;
  let { player, now, deeds, online, net, lined, mood }: {
    player: Player; now: boolean; deeds: Record<string, Deed>; online: boolean; net?: { rtt: number | null; route: Route }; mood: Mood;
    /** Their trade waits for a quiet moment. */
    lined: boolean;
  } = $props();
  const { out } = $derived(player);
  const marks = $derived(marksOf(deeds, player.id));
</script>

<div role="listitem" class={['strip', mood, { now, out, gone: !online && !out }]} style="--c: {colorOf(player)}">
  <div class="top">
    <i class="ride"><VehiclePic id={player.vehicle} />
      {#if out}<i class="badge"><Art id="shutter" /></i>{:else if !online}<i class="badge"><Art id="plug" /></i>{:else if player.wait > 0}<i class="badge"><Art id="hourglass" /></i>{:else if lined}<i class="badge lined"><Art id="handshake" /></i>{/if}
    </i>
    {#if !out}<span class="net"><Ping rtt={net?.rtt ?? null} route={net?.route} {online} /></span>{/if}
  </div>
  <div class="plate">
    <b class="name" style="--fit: {Math.max(0.76, Math.min(1, 11.5 / player.name.length)).toFixed(2)}">{player.name}</b>
    <span class={['cash', { long: player.money >= 100_000 }]}>{#if out}DIWALIYA{:else}<Counter value={player.money} size="big" quiet={mood !== 'happy'} />{/if}</span>
    {#if player.streak > 1 && !out}<span class="streak"><Art id="flame" /><b>{player.streak}</b></span>{/if}
    <span class={['marks', { hot: player.streak > 1 }]}>
      {#each marks as { city, levels, full } (city)}
        <span class={['city', { full }]} style="--city: {CITIES[city].color}">{#each levels as level, i (i)}<i class="l{level}"></i>{/each}</span>
      {/each}
    </span>
  </div>
</div>

<style>
  .strip { font-size: min(1.32em, calc(var(--w) / 9.7)); display: flex; flex-direction: column; justify-content: flex-end; transition: transform 0.35s cubic-bezier(0.2, 1.5, 0.4, 1); transform-origin: 50% 100%; }
  .top { position: relative; z-index: 1; display: flex; align-items: flex-end; height: 2.9em; margin-bottom: -0.55em; padding: 0 0.35em; }
  .ride { position: relative; width: 4.3em; height: 3.7em; flex: none; margin-top: -0.8em; }
  .badge { position: absolute; right: -0.75em; top: -0.1em; width: 1.9em; height: 1.9em; }
  .lined { right: -1.3em; width: 2.3em; height: 2.3em; animation: h-nod 0.7s ease-in-out infinite alternate; }
  .net { margin-left: auto; margin-bottom: 0.55em; padding: 0.28em 0.5em 0.2em; font-size: 0.78em; background: #14110f; border-radius: 0.6em 0.6em 0 0; }
  .streak { position: absolute; right: 0.25em; bottom: 0.25em; width: 2.2em; height: 2.2em; } .marks.hot { margin-right: 1.9em; } .streak b { position: absolute; inset: 0.95em 0 0; text-align: center; font: 400 0.95em/1 var(--display); color: #14110f; }
  .plate { position: relative; display: flex; flex-direction: column; padding: 0.62em 0.7em 0.5em; background: var(--ink-2); border: 0.2em solid #14110f; border-radius: 0.75em; box-shadow: inset 0 0.34em 0 var(--c), 0 0.26em 0 #081514; }
  .name { font-weight: 800; font-size: calc(1.12em * var(--fit)); line-height: calc(1.15em / var(--fit)); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .cash { --counter: 1em; font: 400 1.4em/1.12 var(--display); color: #ffd34d; white-space: nowrap; } .long { font-size: 1.15em; line-height: 1.32; }
  .marks { display: flex; gap: 0.32em; height: 1.2em; align-items: flex-end; margin-top: 0.14em; }
  /* A flat plot, then a taller house for every level. A whole city gets a gold floor. */
  .city { display: flex; align-items: flex-end; gap: 0.1em; padding-bottom: 0.14em; } .city { min-width: 0; } .city i { flex: 0 1 0.52em; width: 0.52em; min-width: 0.16em; height: 0.42em; background: var(--city); outline: 0.06em solid #14110f; }
  .city .l1 { height: 0.62em; } .city .l2 { height: 0.82em; } .city .l3 { height: 1.02em; } .city.full { box-shadow: 0 0.14em 0 #ffd34d; }

  /* The player whose turn it is: painted in full colour, bigger, lit by bulbs. */
  .now { transform: translateY(-0.5em) scale(1.13); z-index: 2; }
  .now .plate { background: var(--c); color: #14110f; border-color: #14110f; box-shadow: 0 0 0 0.2em #fff3da, 0 0.5em 0 0.2em #14110f; }
  /* Money keeps one colour everywhere. Chrome sometimes missed the repaint when it changed in the middle of a roll. */
  .now .cash { align-self: flex-start; margin: 0.06em -0.18em 0; padding: 0 0.3em 0 0.2em; background: #14110f; border-radius: 0.28em; } .now .marks:not(:empty) { align-self: flex-start; max-width: 100%; margin: 0 -0.2em; padding: 0 0.3em; background: var(--cream); border-radius: 0.3em; }
  .now .ride { scale: 1.25; transform-origin: 40% 100%; animation: idle 0.7s ease-in-out infinite alternate; }
  .now .plate::before { content: ''; position: absolute; inset: -0.02em 0.4em auto; height: 0.6em; background: radial-gradient(circle, #fff8dc 0 0.13em, #14110f 0.15em 0.22em, transparent 0.24em) 0 0 / 0.95em 0.6em round; animation: h-glow 0.7s infinite alternate; }
  @keyframes idle { from { transform: translateY(0); } to { transform: translateY(-0.18em) rotate(-2deg); } }

  :global(.bidding) .ride { visibility: hidden; }
  .gone .plate { background: #2b3a3c; } .gone .cash, .gone .name, .gone .ride > :global(:first-child) { opacity: 0.5; }
  .out .plate { background: #23282b; box-shadow: inset 0 0.34em 0 #59646a; } .out .name { opacity: 0.6; } .out .cash { color: #ff8a78; font-size: 1.05em; line-height: 1.493; } .out .ride > :global(:first-child) { filter: grayscale(1) brightness(0.7); rotate: 180deg; }

  .hurt { animation: h-shake 0.55s; } .hurt .ride { animation: shrink 1.1s; } .hurt .plate { background: #7d1a14; color: var(--cream); }
  .happy .ride { animation: hop 0.42s ease-out 2 alternate; } .happy .plate { box-shadow: inset 0 0.34em 0 var(--c), 0 0 0 0.22em #ffd34d, 0 0.5em 0 0.2em #14110f; }
  .jump .ride { animation: hop 0.3s ease-out 2 alternate; }
  @keyframes shrink { 30%, 70% { transform: scale(0.62) rotate(-8deg); } }
  @keyframes hop { to { transform: translateY(-0.9em) scale(1.12); } }
</style>
