<script lang="ts">
  import type { GameEvent } from '../../../engine/types';
  import { loop } from '../../../audio/mixer';
  import { rupees } from '../../../content/money';
  import VehiclePic from '../../../ui/VehiclePic.svelte';
  import Art from '../Art.svelte';
  import { WHEEL_SPIN, scatter, wheelTurn, type Table } from '../logic';

  /** The committee wheel: far too fast at first, then it stops exactly on the winner. `players`: everyone still in, in seat order. */
  let { event, players, table }: { event: Extract<GameEvent, { e: 'committee' }>; players: string[]; table: Table } = $props();
  const slice = $derived(360 / players.length);
  const paint = $derived(players.map((id, i) => `${table.color(id)} ${i * slice}deg ${(i + 1) * slice}deg`).join(', '));
  /** All slices blended into rings, the way a fast wheel looks. It also keeps the slices from flickering. */
  const smear = $derived(players.map((id) => table.color(id)).reduce((mix, color, i) => `color-mix(in srgb, ${mix} ${Math.round((i / (i + 1)) * 100)}%, ${color})`));
  const turn = $derived(wheelTurn(players.length, Math.max(0, players.indexOf(event.winner)), 6, scatter(event.pot + players.length) * 2 - 1));

  $effect(() => {
    const quiet = loop('wheel', { pitch: 1.15 });
    const timer = setTimeout(quiet, WHEEL_SPIN - 150);
    return () => {
      clearTimeout(timer);
      quiet();
    };
  });
</script>

<div class="fair" style="--turn: {turn}deg; --spin: {WHEEL_SPIN}ms">
  <div class="stand">
    <div class="wheel" style="background: conic-gradient({paint})">
      {#each players as id, i (id)}
        <i class="spoke" style="rotate: {i * slice}deg"></i>
        <i class={['seat', { won: id === event.winner }]} style="rotate: {(i + 0.5) * slice}deg"><VehiclePic id={table.player(id).vehicle} /></i>
      {/each}
    </div>
    <i class="smear" style="--smear: {smear}"></i>
    <i class="hub"><Art id="pot" /></i>
    <i class="pin"></i>
  </div>
  <div class="side">
    <span class="scream one">Bhai rok de!</span>
    <span class="scream two">Ulti aa rahi hai!</span>
    <div class="prize" style="--c: {table.color(event.winner)}">
      <i><VehiclePic id={table.player(event.winner).vehicle} /></i>
      <b>{table.player(event.winner).name}</b>
      <span class="h-word h-gold h-money">+{rupees(event.pot)}</span>
    </div>
  </div>
</div>

<style>
  .fair { position: relative; display: flex; align-items: center; animation: h-in 0.3s; }
  .stand { position: relative; flex: none; width: 30em; height: 30em; border-radius: 50%; border: 0.5em solid #14110f; background: var(--vermilion); padding: 1.15em; box-shadow: 0 0.7em 0 #081514; animation: wobble 2.1s linear; }
  /* About to come off its nail, then calmer and calmer. */
  @keyframes wobble { 0%, 100% { transform: none; } 7% { transform: translate(-1.1em, 0.5em) rotate(-5deg); } 16% { transform: translate(1.2em, -0.6em) rotate(5.5deg); } 25% { transform: translate(-1.1em, -0.4em) rotate(-5deg); } 35% { transform: translate(0.9em, 0.5em) rotate(4.2deg); } 46% { transform: translate(-0.7em, 0.2em) rotate(-3.2deg); } 58% { transform: translate(0.5em, -0.2em) rotate(2.2deg); } 71% { transform: translate(-0.3em, 0) rotate(-1.3deg); } 85% { transform: translate(0.1em, 0) rotate(0.6deg); } }
  .stand::before { content: ''; position: absolute; inset: 0.1em; border-radius: 50%; border: 0.75em dotted #ffe99a; animation: h-glow 0.6s infinite alternate; }
  .wheel { position: relative; width: 100%; height: 100%; border-radius: 50%; border: 0.3em solid #14110f; rotate: var(--turn); animation: spin var(--spin) cubic-bezier(0.3, 0.5, 0.36, 1); }
  @keyframes spin { from { rotate: 0deg; } }
  .smear { position: absolute; inset: 1.45em; border-radius: 50%; opacity: 0; background: radial-gradient(circle, var(--smear) 34%, color-mix(in srgb, var(--smear) 72%, #fff3da) 36% 41%, var(--smear) 43% 47%, color-mix(in srgb, var(--smear) 74%, #14110f) 49% 54%, color-mix(in srgb, var(--smear) 80%, #fff3da) 56% 59%, var(--smear) 62%); animation: smear calc(var(--spin) * 0.62) ease-in; }
  @keyframes smear { 0% { opacity: 0; } 8%, 45% { opacity: 0.7; } 100% { opacity: 0; } }
  .spoke { position: absolute; left: calc(50% - 0.14em); top: 0; width: 0.28em; height: 50%; background: #14110f; transform-origin: 50% 100%; }
  .seat { position: absolute; left: calc(50% - 3.4em); top: 0.5em; width: 6.8em; height: 12.6em; transform-origin: 50% 100%; } .seat > :global(*) { height: 6.2em; }
  .won > :global(*) { animation: cheer 0.35s ease-out var(--spin) 3 alternate; } @keyframes cheer { to { transform: scale(1.3); } }
  .hub { position: absolute; left: 50%; top: 50%; width: 7.4em; height: 7.4em; translate: -50% -52%; }
  .pin { position: absolute; left: 50%; top: -1.6em; translate: -50%; width: 3.2em; height: 4em; background: #14110f; clip-path: polygon(0 0, 100% 0, 50% 100%); transform-origin: 50% 0; animation: flick 0.16s ease-in-out 17 alternate; } .pin::after { content: ''; position: absolute; inset: 0.3em 0.62em 0.95em; background: #ffd34d; clip-path: inherit; }
  @keyframes flick { from { transform: rotate(6deg); } to { transform: rotate(24deg); } }

  .side { position: relative; display: grid; place-items: center start; margin-left: -2.2em; } .side > * { grid-area: 1 / 1; }
  .scream { position: relative; margin-left: 3.4em; padding: 0.42em 0.7em 0.3em; font: 400 2.7em/1.05 var(--display); white-space: nowrap; color: #14110f; background: #fff3da; border: 0.12em solid #14110f; border-radius: 0.7em; box-shadow: 0 0.16em 0 #081514; opacity: 0; }
  .scream::before { content: ''; position: absolute; left: -0.62em; top: calc(50% - 0.36em); width: 0.66em; height: 0.72em; background: linear-gradient(#14110f 0 0); clip-path: polygon(100% 0, 0 50%, 100% 100%); } .scream::after { content: ''; position: absolute; left: -0.36em; top: calc(50% - 0.24em); width: 0.48em; height: 0.48em; background: #fff3da; clip-path: polygon(100% 0, 0 50%, 100% 100%); }
  .one { animation: scream 1.35s 0.15s, tremble 0.13s 0.15s 10 alternate; } .two { animation: scream 1.6s 1.55s, tremble 0.13s 1.55s 12 alternate; background: #c9ef8e; } .two::after { background: #c9ef8e; }
  @keyframes scream { 0% { opacity: 0; scale: 0.3; } 14% { opacity: 1; scale: 1.14; } 24%, 88% { opacity: 1; scale: 1; } 100% { opacity: 0; scale: 0.7; } }
  @keyframes tremble { from { transform: translate(-0.05em, 0.03em) rotate(-1.6deg); } to { transform: translate(0.05em, -0.03em) rotate(1.6deg); } }

  .prize { position: relative; padding: 1.2em 2em 1em 2.4em; display: flex; flex-direction: column; align-items: center; gap: 0.3em; color: #14110f; background: var(--c); border: 0.26em solid #14110f; border-radius: 1em; box-shadow: inset 0 0 0 0.22em #fff3da, 0 0.45em 0 #081514; animation: won 0.4s cubic-bezier(0.2, 1.5, 0.4, 1) calc(var(--spin) + 60ms) backwards; }
  @keyframes won { from { transform: translateX(-40%) scale(0.2); opacity: 0; } }
  .prize i { width: 10em; height: 8.4em; } .prize b { font: 400 1.7em/1.1 var(--display); max-width: 9em; text-align: center; } .prize .h-word { font-size: 2.7em; }
  @media (max-aspect-ratio: 1/1) {
    .fair { flex-direction: column; font-size: 0.86em; } .side { margin: -2.2em 0 0; place-items: start center; } .scream { margin: 1.4em 0 0; }
    .scream::before { left: calc(50% - 0.36em); top: -0.62em; width: 0.72em; height: 0.66em; clip-path: polygon(0 100%, 50% 0, 100% 100%); } .scream::after { left: calc(50% - 0.24em); top: -0.36em; clip-path: polygon(0 100%, 50% 0, 100% 100%); }
  }
</style>
