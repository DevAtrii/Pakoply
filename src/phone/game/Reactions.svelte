<script lang="ts">
  import { play } from '../../audio/mixer';
  import type { Reaction } from '../../engine/types';
  import Art from './Art.svelte';
  /** Throw something at the TV. The host drops anything faster than this. */
  let { react, square = false }: { react: (what: Reaction) => void; /** Two by two, to stand beside something. */ square?: boolean } = $props();
  const REACTIONS: { what: Reaction; label: string }[] = [{ what: 'tamatar', label: 'Tomato' }, { what: 'phool', label: 'Flower' }, { what: 'taali', label: 'Clap' }, { what: 'chappal', label: 'Chappal' }];
  const PAUSE = 400;
  let last = 0;
  let flying = $state<{ id: number; what: Reaction; lean: number }[]>([]);

  function toss(what: Reaction) {
    const now = performance.now();
    if (now - last < PAUSE) return;
    last = now;
    play(what);
    navigator.vibrate?.(15);
    flying = [...flying.slice(-5), { id: now, what, lean: Math.random() * 60 - 30 }];
    react(what);
  }
</script>

<div class={['reactions', { square }]} role="group" aria-label="Reactions">
  {#each REACTIONS as { what, label } (what)}
    <button aria-label={label} onclick={() => toss(what)}>
      <i><Art id={what} /></i>
      {#each flying.filter((one) => one.what === what) as one (one.id)}<i class="fly" style="--lean:{one.lean}deg" onanimationend={() => (flying = flying.filter(({ id }) => id !== one.id))}><Art id={what} /></i>{/each}
    </button>
  {/each}
</div>

<style>
  .reactions { flex: none; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5em; }
  .square { flex: 1; min-height: 0; grid-template-columns: repeat(2, 1fr); max-width: 11em; } :global(.idle) .square { max-width: none; } :global(.idle) .square button > i:first-child { width: min(4.4em, 18cqh); height: min(4.4em, 18cqh); }
  button { position: relative; display: grid; place-items: center; min-height: max(48px, 3.6em); padding: 0; border-radius: 1em; background: var(--ink-3); box-shadow: 0 0.25em 0 #0a1918; transition: translate 80ms; }
  button:active { translate: 0 0.2em; background: var(--marigold); }
  i { width: 2.6em; height: 2.6em; }
  .fly { position: absolute; z-index: 9; pointer-events: none; animation: fly 0.75s cubic-bezier(0.2, 0.7, 0.5, 1) forwards; }
  @keyframes fly { 40% { opacity: 1; } to { translate: 0 -16em; rotate: var(--lean); scale: 2.2; opacity: 0; } }
</style>
