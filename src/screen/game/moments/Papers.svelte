<script lang="ts">
  import type { GameEvent } from '../../../engine/types';
  import Art, { type ArtId } from '../Art.svelte';
  import type { Table } from '../logic';
  let { event, table }: { event: Extract<GameEvent, { e: 'paper' }>; table: Table } = $props();
  const FACE: Record<typeof event.result, [ArtId, string, string]> = $derived({
    free: ['yes', 'Jao!', '#1fa35a'],
    fine: ['note', table.fair('Rs 500'), '#e4382b'],
    wait: ['hourglass', 'Ruko!', '#f7a81b'],
  });
</script>

<div class="desk">
  <i class="officer"><Art id="officer" /></i>
  {#each event.papers as result, i (i)}
    <div class={['paper', { picked: i === event.picked }]} style="--i: {i}; --c: {FACE[result][2]}">
      <div class="flip">
        <div class="side shut"><Art id="deed" c="#2a5bd7" /><b>?</b></div>
        <div class="side open"><i><Art id={FACE[result][0]} c={FACE[result][2]} /></i><b>{FACE[result][1]}</b></div>
      </div>
    </div>
  {/each}
</div>

<style>
  .desk { display: flex; align-items: flex-end; gap: 1.1em; }
  .officer { width: 15em; height: 15em; margin-right: -0.6em; animation: h-rise 0.35s; }
  .paper { width: 9.4em; height: 11.6em; perspective: 40em; animation: h-rise 0.35s calc(0.12s * var(--i) + 0.1s) backwards; }
  .flip { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transform: rotateY(180deg); animation: open 0.4s ease-in-out 1.75s backwards; scale: 0.9; }
  .picked .flip { scale: 1; transform: translateY(-2.6em) scale(1.28) rotateY(180deg); animation: pick 0.4s cubic-bezier(0.2, 1.4, 0.4, 1) 0.65s backwards, open 0.45s ease-in-out 1.1s backwards; }
  @keyframes pick { from { translate: 0 2.6em; scale: 0.78; } }
  @keyframes open { from { transform: translateY(var(--up, 0)) rotateY(0); } }
  .picked { --up: -2.6em; z-index: 1; }
  .side { position: absolute; inset: 0; backface-visibility: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.4em; background: var(--cream); color: #14110f; border: 0.24em solid #14110f; border-radius: 0.6em; box-shadow: 0 0.4em 0 #081514; }
  /* On the faces and not on the flipping box, because a filter there would flatten the flip. */
  .paper:not(.picked) .side { filter: brightness(0.75); }
  .side b { font: 400 1.75em/1 var(--display); white-space: nowrap; }
  .shut { background: repeating-linear-gradient(45deg, #2a5bd7 0 0.7em, #3f78ff 0 1.4em); } .shut :global(svg) { display: none; } .shut b { font-size: 5em; color: #fff3da; }
  .open { transform: rotateY(180deg); border-color: #14110f; box-shadow: inset 0 0 0 0.4em var(--c), 0 0.4em 0 #081514; } .open i { width: 5.4em; height: 5.4em; }
</style>
