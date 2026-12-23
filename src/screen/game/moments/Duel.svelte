<script lang="ts" module>
  export interface DuelState {
    who: string;
    owner: string;
    place: string;
    rolls: Record<string, number | null>;
    /** Set when both have thrown and the result is on show. */
    won: boolean | null;
  }
</script>

<script lang="ts">
  import { fly } from 'svelte/transition';
  import { loop } from '../../../audio/mixer';
  import VehiclePic from '../../../ui/VehiclePic.svelte';
  import Art from '../Art.svelte';
  import Deed from '../Deed.svelte';
  import type { Table } from '../logic';

  /** Qabza: the screen splits in two and both throw for the place. Stays until the result is in. */
  let { duel, table }: { duel: DuelState; table: Table } = $props();
  const over = $derived(duel.won !== null);
  $effect(() => {
    if (!over) return loop('heartbeat');
  });
</script>

{#snippet half(id: string, side: 'left' | 'right', lost: boolean)}
  <div class={['half', side, { lost, win: over && !lost }]} style="--c: {table.color(id)}">
    <div class="who">
      <i class="ride"><VehiclePic id={table.player(id).vehicle} /></i>
      <b>{table.player(id).name}</b>
      <span class={['roll', { in: duel.rolls[id] != null }]}>{#key duel.rolls[id]}<em>{duel.rolls[id] ?? '?'}</em>{/key}</span>
    </div>
  </div>
{/snippet}

<div class={['duel', { over, taken: duel.won }]} out:fly={{ y: -40, duration: 200 }}>
  {@render half(duel.who, 'left', duel.won === false)}
  {@render half(duel.owner, 'right', duel.won === true)}
  <i class="slash"></i>
  <div class="prize">
    <Deed place={duel.place} joke={over} />
    <i class="lock"><Art id={duel.won ? 'unlock' : 'lock'} /></i>
  </div>
  <span class="h-word title">{duel.won === null ? 'QABZA!' : duel.won ? 'LE LIYA!' : 'NIKLO!'}</span>
</div>

<style>
  .duel { position: absolute; inset: 0; z-index: 5; overflow: hidden; background: #14110f; --cut: 7%; }
  .half { position: absolute; inset: 0; display: flex; align-items: center; background: repeating-conic-gradient(from 0deg at var(--x) 50%, var(--c) 0 9deg, color-mix(in srgb, var(--c) 78%, #14110f) 0 18deg); transition: clip-path 0.4s cubic-bezier(0.5, 0, 0.3, 1.2); }
  .left { --x: 24%; clip-path: polygon(0 0, calc(50% + var(--cut)) 0, calc(50% - var(--cut)) 100%, 0 100%); animation: from-left 0.35s cubic-bezier(0.2, 1.1, 0.4, 1); }
  .right { --x: 76%; justify-content: flex-end; clip-path: polygon(calc(50% + var(--cut)) 0, 100% 0, 100% 100%, calc(50% - var(--cut)) 100%); animation: from-right 0.35s cubic-bezier(0.2, 1.1, 0.4, 1); }
  @keyframes from-left { from { transform: translateX(-60%); } } @keyframes from-right { from { transform: translateX(60%); } }
  .who { width: 43%; display: flex; flex-direction: column; align-items: center; gap: 0.6em; }
  .ride { width: 19em; height: 16em; animation: face 0.5s ease-in-out infinite alternate; } @keyframes face { from { transform: translateY(0) rotate(-2deg); } to { transform: translateY(-0.5em) rotate(2deg); } }
  .who b { max-width: 9em; font: 400 2.3em/1.05 var(--display); color: #14110f; text-align: center; overflow: hidden; text-overflow: ellipsis; }
  .roll { width: 7.4em; height: 7.4em; display: grid; place-items: center; background: #fff3da; border: 0.36em solid #14110f; border-radius: 1.5em; box-shadow: 0 0.5em 0 #14110f; animation: h-nod 0.18s infinite alternate; } .roll em { font: 400 5em/1 var(--display); color: #14110f; }
  .roll.in { animation: none; background: #ffd34d; } .roll.in em { animation: h-slam 0.28s ease-in; }
  .slash { position: absolute; inset: 0; background: #14110f; clip-path: polygon(calc(50% + var(--cut) - 0.35em) 0, calc(50% + var(--cut) + 0.35em) 0, calc(50% - var(--cut) + 0.35em) 100%, calc(50% - var(--cut) - 0.35em) 100%); transition: opacity 0.15s; }
  .prize { position: absolute; left: 50%; top: 53%; translate: -50% -50%; font-size: 1.1em; animation: h-slam 0.35s ease-in 0.55s backwards; }
  .lock { position: absolute; left: 50%; bottom: -5.6em; width: 7em; height: 7em; translate: -50%; }
  .title { position: absolute; left: 50%; top: 0.35em; translate: -50%; font-size: 7em; animation: h-slam 0.35s ease-in 0.25s backwards; }
  .prize { --deed: 20em; } .prize:has(:global(.painted)) .lock { bottom: -6.5em; }
  /* The winner's half pushes the other one out. */
  .over .slash { opacity: 0; }
  .win { z-index: 1; } .over .prize, .over .title { z-index: 2; }
  .left.win { clip-path: polygon(0 0, 114% 0, 100% 100%, 0 100%); } .right.win { clip-path: polygon(0 0, 100% 0, 100% 100%, -14% 100%); }
  /* The deed goes to the side the loser left empty, where everybody can read it. */
  .prize { transition: transform 0.4s cubic-bezier(0.2, 1.4, 0.4, 1) 0.75s; } .over .prize { transform: translate(var(--go, -13em), 2em) scale(1.55); } .taken .prize { --go: 13em; }
  .over .prize:has(:global(.painted)) { transform: translate(var(--go, -13em), 1em) scale(1.3); }
  .over .half { transition-delay: 0.55s; } .win .ride { animation: boast 0.4s ease-out 0.6s infinite alternate; } @keyframes boast { to { transform: scale(1.22) translateY(-0.6em); } }
  .left.lost .ride { animation: kick-left 0.6s ease-in 0.45s forwards; } .right.lost .ride { animation: kick-right 0.6s ease-in 0.45s forwards; }
  @keyframes kick-left { to { transform: translateX(-34em) rotate(-300deg); } } @keyframes kick-right { to { transform: translateX(34em) rotate(300deg); } }
  .over .lock { animation: h-shake 0.35s; } .over .title { animation: h-slam 0.3s ease-in 0.7s backwards; }
  @media (max-aspect-ratio: 1/1) {
    .left { --x: 50%; align-items: flex-start; justify-content: center; clip-path: polygon(0 0, 100% 0, 100% calc(50% - var(--cut)), 0 calc(50% + var(--cut))); padding-top: 8em; }
    .right { --x: 50%; align-items: flex-end; justify-content: center; clip-path: polygon(0 calc(50% + var(--cut)), 100% calc(50% - var(--cut)), 100% 100%, 0 100%); padding-bottom: 2em; }
    .left.win { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 114%); } .right.win { clip-path: polygon(0 -14%, 100% 0, 100% 100%, 0 100%); }
    .slash { clip-path: polygon(0 calc(50% + var(--cut) - 0.35em), 100% calc(50% - var(--cut) - 0.35em), 100% calc(50% - var(--cut) + 0.35em), 0 calc(50% + var(--cut) + 0.35em)); }
    .who { width: auto; } .ride { width: 15em; height: 12.5em; } .title { font-size: 5em; } .roll { font-size: 0.85em; }
    .left .who { translate: -9em; } .right .who { translate: 9em; }
    .over .prize { --go: 0; }
  }
</style>
