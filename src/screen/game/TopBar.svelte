<script lang="ts">
  import type { Ask, Player } from '../../engine/types';
  import { rupees } from '../../content/money';
  import VehiclePic from '../../ui/VehiclePic.svelte';
  import Art from './Art.svelte';
  import PriceTag from './PriceTag.svelte';
  import { clock, colorOf, isLast, taskOf } from './logic';

  let { player, fresh, rolling, hurry, ask, round, rise, left, code, dark, offline }: {
    player?: Player; fresh: boolean;
    /** Their dice are in the air. */
    rolling: boolean;
    /** How much is left, 1 to 0, before the game goes on without an answer. Null when it waits. */
    hurry: number | null;
    ask: Ask | null; round: number;
    /** How many percent higher all rents are, 0 at first. */
    rise: number;
    left: number | null; code: string;
    /** Rounds left without light, or null. */
    dark: number | null;
    offline: boolean;
  } = $props();
  const task = $derived(ask && taskOf(ask));
  const last = $derived(isLast(left));
</script>

<header class={{ risen: rise > 0 }}>
  <div class="side">
    <span class="code" aria-label="Room code {code}">{code}</span>
    {#if dark !== null}<span class="dark"><Art id="bulbOff" /></span>{/if}
  </div>
  {#if player}
    {#key player.id}
      <div class={['banner', { fresh, rolling }]} style="--c: {colorOf(player)}">
        <div class="board">
          <i class="ride"><VehiclePic id={player.vehicle} /></i>
          <div class="who">
            <b>{player.name}</b>
            {#if offline || task || fresh || rolling}<span class="task">
              {#if rolling}<i class="spin"><Art id="dice" /></i>Kya aayega?{:else if offline}<i><Art id="plug" /></i>Kahan gaye?{:else if task}<i><Art id={task.icon} /></i>{task.text}{#if task.amount}<em class="h-money">{rupees(task.amount)}</em>{/if}{:else}<i><Art id="dice" /></i>Baari aa gayi!{/if}
            </span>{/if}
          </div>
          {#if hurry !== null}<i class={['hurry', { hot: hurry < 0.35 }]} style="--left: {(hurry * 100).toFixed(1)}%"></i>{/if}
        </div>
      </div>
    {/key}
  {/if}
  <div class="side right">
    {#if rise > 0}{#key rise}<span class="rise h-money" aria-label="Rents are {rise}% higher"><i><PriceTag puff={2} /></i>+{rise}%</span>{/key}{/if}
    <span class="round"><small>Round</small>{round}</span>
    {#if left !== null}<span class={['clock', { last, soon: left < 300_000 }]} role="timer"><i><Art id="alarm" /></i>{clock(left)}</span>{/if}
  </div>
</header>

<style>
  header { display: grid; grid-template-columns: 1fr minmax(0, auto) 1fr; align-items: start; gap: 0.8em; padding: 0.6em 0.9em 0; }
  .side { display: flex; align-items: center; gap: 0.6em; } .right { justify-content: flex-end; }
  .code { padding: 0.32em 0.5em 0.22em 0.6em; font: 400 1.05em/1 var(--display); letter-spacing: 0.12em; background: var(--marigold); color: #14110f; border: 0.14em solid #14110f; border-radius: 0.35em; }
  .dark { width: 2.5em; height: 2.5em; animation: h-in 0.4s; }
  .round, .clock { display: inline-flex; align-items: center; font: 400 1.6em/1 var(--display); background: var(--ink-2); border: 0.12em solid #14110f; border-radius: 0.5em; box-shadow: inset 0 0 0 0.09em var(--marigold), 0 0.16em 0 #081514; }
  .round { gap: 0.4em; padding: 0.42em 0.55em 0.34em; } .round small { font: 800 0.6em/1 var(--body); }
  .clock { position: relative; padding: 0.42em 0.6em 0.34em 2em; font-variant-numeric: tabular-nums; min-width: 5.2em; } .clock i { position: absolute; left: 0.1em; top: -0.12em; width: 1.8em; height: 1.8em; }
  .rise { position: relative; padding: 0.42em 0.6em 0.34em 2.35em; font: 400 1.6em/1 var(--display); color: #14110f; background: #ffd34d; border: 0.12em solid #14110f; border-radius: 0.5em; box-shadow: inset 0 0 0 0.09em #fff3da, 0 0.16em 0 #081514; animation: swell 0.7s ease-out; } .rise i { position: absolute; left: -0.12em; top: -0.42em; width: 2.2em; height: 2.4em; }
  @keyframes swell { 0% { transform: scale(0.5); } 22% { transform: scale(1.5, 1.2) rotate(-5deg); } 42% { transform: scale(1, 1.25) rotate(4deg); } 62% { transform: scale(1.14, 0.94) rotate(-3deg); } 82% { transform: scale(0.97, 1.05) rotate(1deg); } }
  .soon { color: #ffd34d; }
  .last { font-size: 2.7em; background: var(--vermilion); color: #fff; min-width: 4.1em; animation: beat 1s ease-in-out infinite; transform-origin: 100% 0; }
  @keyframes beat { 0%, 60%, 100% { scale: 1; } 12% { scale: 1.12; } }

  .banner { position: relative; transform-origin: 50% 0; transition: transform 0.3s; margin-top: -0.6em; padding-top: 1em; animation: h-rise 0.35s; }
  .banner::before, .banner::after { content: ''; position: absolute; top: 0; width: 0.34em; height: 1.2em; background: repeating-linear-gradient(#c8d0d8 0 0.26em, #14110f 0 0.36em); } .banner::before { left: 2.6em; } .banner::after { right: 2.6em; }
  .board { position: relative; display: flex; align-items: center; gap: 0.7em; padding: 0.42em 2em 0.36em 1.1em; color: #14110f; background: var(--c); border: 0.24em solid #14110f; border-radius: 0.8em; box-shadow: inset 0 0 0 0.2em #fff3da, inset 0 0 0 0.4em #14110f, 0 0.36em 0 #081514; }
  .ride { flex: none; width: 5em; height: 4.1em; margin: -0.55em 0 -0.45em; }
  .who { min-height: 3.6em; display: flex; flex-direction: column; justify-content: center; min-width: 8em; max-width: 24em; }
  .who b { display: block; font: 400 1.65em/1.08 var(--display); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .task { display: flex; align-items: center; gap: 0.35em; font-weight: 800; font-size: 1.22em; line-height: 1.2; white-space: nowrap; } .task i { width: 1.6em; height: 1.6em; margin: -0.25em 0; flex: none; } .task em { font: 400 0.95em/1 var(--display); margin-left: 0.2em; }
  .hurry { position: absolute; left: 1.4em; right: 1.4em; bottom: -0.72em; height: 1em; border: 0.18em solid #14110f; border-radius: 0.5em; background: linear-gradient(#ffd34d 0 0) 0 0 / var(--left) 100% no-repeat #14110f; } .hot { background-image: linear-gradient(#ff5a3c 0 0); }
  /* The throw: the biggest thing at the top, so nobody asks whose dice these are. */
  .rolling { z-index: 3; transform: scale(1.45); transition: transform 0.3s cubic-bezier(0.2, 1.5, 0.4, 1); } .spin { animation: h-turn 0.7s linear infinite; }
  /* A new turn: the sign swings down huge, then goes to its place. */
  .fresh { animation: drop 0.95s cubic-bezier(0.3, 1.2, 0.5, 1); z-index: 3; }
  @keyframes drop { 0% { transform: translateY(-120%) scale(1.5); } 30%, 62% { transform: translateY(0.6em) scale(2); } }
  @media (max-aspect-ratio: 1/1) { .round small { display: none; } .who { max-width: 15em; min-width: 5em; } @keyframes drop { 0% { transform: translateY(-120%) scale(1.1); } 30%, 62% { transform: translateY(0.6em) scale(1.45); } } }
  /* Too little room for its text: the sign gets a row of its own. */
  @container (max-width: 46em) { header { grid-template-columns: 1fr auto; } .right { grid-row: 1; grid-column: 2; } .banner { grid-row: 2; grid-column: 1 / -1; justify-self: center; max-width: 100%; margin-top: -0.4em; } .banner::before, .banner::after { display: none; } }
  @container (max-width: 66em) { .risen { grid-template-columns: 1fr auto; } .risen .right { grid-row: 1; grid-column: 2; } .risen .banner { grid-row: 2; grid-column: 1 / -1; justify-self: center; max-width: 100%; margin-top: -0.4em; } .risen .banner::before, .risen .banner::after { display: none; } }
</style>
