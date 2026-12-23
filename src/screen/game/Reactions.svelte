<script lang="ts">
  import type { Reaction } from '../../engine/types';
  import { play } from '../../audio/mixer';
  import Art, { type ArtId } from './Art.svelte';
  import { scatter, type Spot } from './logic';

  /** Things the players throw at each other. They fly on their own and never hold up the game. */
  const MOST = 12;
  const FLIGHT = 700;
  const ART: Record<Reaction, ArtId> = { tamatar: 'tomato', phool: 'flower', taali: 'clap', chappal: 'chappal' };
  interface Throw { id: number; what: Reaction; from: Spot; to: Spot; high: number; spin: number }
  let flying = $state.raw<Throw[]>([]);
  let count = 0;

  export function send(what: Reaction, from: Spot, to: Spot, height: number): void {
    if (flying.length >= MOST || document.hidden) return;
    const id = (count += 1);
    const wide = height * 0.09;
    const aim = { x: to.x + (scatter(id) - 0.5) * wide * 1.5, y: to.y + (scatter(id + 9) - 0.75) * wide * 0.8 };
    flying = [...flying, { id, what, from, to: aim, high: height * (0.26 + scatter(id + 5) * 0.16), spin: Math.round(360 + scatter(id + 3) * 500) * (id % 2 ? 1 : -1) }];
    play(what, { delay: FLIGHT / 1000, pitch: 0.92 + scatter(id + 7) * 0.16 });
    setTimeout(() => (flying = flying.filter((item) => item.id !== id)), what === 'tamatar' ? 2200 : 1700);
  }
</script>

<div class="air" aria-hidden="true">
  {#each flying as item (item.id)}
    <i class="far" style="--x0: {item.from.x}px; --x1: {item.to.x}px">
      <i class="up" style="--y0: {item.from.y}px; --y1: {item.to.y}px; --top: {Math.min(item.from.y, item.to.y) - item.high}px">
        <i class={['thing', item.what]} style="--spin: {item.spin}deg"><Art id={ART[item.what]} /></i>
        <i class={['hit', item.what]}>
          {#if item.what === 'tamatar'}<Art id="splat" />
          {:else if item.what === 'phool'}{#each [0, 1, 2, 3, 4, 5, 6] as n (n)}<b style="--a: {n * 51}deg"></b>{/each}
          {:else if item.what === 'taali'}<Art id="clap" />
          {:else}<svg viewBox="-50 -50 100 100"><path d="M0-48L11-15 44-26 20 0 46 24 12 16 2 48-10 16-44 26-20 2-46-22-12-14z" fill="#ffd34d" stroke="#14110f" stroke-width="4" stroke-linejoin="round" /></svg>{/if}
        </i>
      </i>
    </i>
  {/each}
</div>

<style>
  .air { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 6; }
  .far, .up { position: absolute; left: 0; top: 0; width: 0; height: 0; }
  .far { transform: translateX(var(--x1)); animation: far 0.7s linear; } @keyframes far { from { transform: translateX(var(--x0)); } }
  .up { transform: translateY(var(--y1)); animation: up 0.7s; }
  @keyframes up { 0% { transform: translateY(var(--y0)); animation-timing-function: cubic-bezier(0.2, 0.7, 0.5, 1); } 55% { transform: translateY(var(--top)); animation-timing-function: cubic-bezier(0.5, 0, 0.9, 0.5); } }
  .thing, .hit { position: absolute; left: -2.6em; top: -2.6em; width: 5.2em; height: 5.2em; }
  .thing { opacity: 0; animation: thing 0.7s linear; } @keyframes thing { from { opacity: 1; transform: scale(0.7); } 99% { opacity: 1; } to { opacity: 1; transform: rotate(var(--spin)) scale(1.25); } }
  .hit { animation: hit 0.18s ease-out 0.7s backwards, gone 0.4s ease-in 1.2s forwards; } @keyframes hit { from { transform: scale(0); } } @keyframes gone { to { opacity: 0; } }
  .hit.tamatar { width: 7em; height: 7em; left: -3.5em; top: -3em; animation: hit 0.16s ease-out 0.7s backwards, slide 1s ease-in 1.1s forwards; } @keyframes slide { to { transform: translateY(2.4em) scaleY(1.25); opacity: 0; } }
  .hit.taali { animation: hit 0.12s 0.7s backwards, clap 0.12s 0.8s 6 alternate, gone 0.3s 1.35s forwards; } @keyframes clap { to { transform: scale(1.22) rotate(8deg); } }
  .hit b { position: absolute; left: 50%; top: 50%; width: 1.4em; height: 0.95em; margin: -0.47em; border-radius: 80% 20%; background: #e5408b; border: 0.1em solid #14110f; opacity: 0; animation: petal 0.8s ease-out 0.7s; } .hit b:nth-child(odd) { background: #f7a81b; }
  @keyframes petal { from { opacity: 1; transform: rotate(var(--a)) translateX(0); } to { opacity: 0; transform: rotate(var(--a)) translateX(4.6em) rotate(200deg); } }
</style>
