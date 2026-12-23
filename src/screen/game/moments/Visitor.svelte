<script lang="ts">
  import type { SpecialId } from '../../../content/types';
  import Art, { type ArtId } from '../Art.svelte';
  /** Someone walks in from the side: the police officer, Rishta Aunty, the chai cup or the committee pot. */
  let { special }: { special: Exclude<SpecialId, 'loadshedding'> } = $props();
  const WHO: Record<typeof special, [ArtId, string, string]> = {
    chai: ['cup', 'Garam chai!', '#1fa35a'],
    naka: ['officer', 'Ruko! Kaghaz!', '#e4382b'],
    rishta: ['aunty', 'Beta, salami do!', '#e5408b'],
    committee: ['pot', 'Committee!', '#c8622d'],
  };
</script>

<div class={['visitor', special]} style="--side: {WHO[special][2]}">
  <i><Art id={WHO[special][0]} /></i>
  <span class="h-word">{WHO[special][1]}</span>
</div>

<style>
  .visitor { display: flex; align-items: center; animation: enter 0.45s cubic-bezier(0.2, 1.4, 0.4, 1); }
  .visitor i { width: 17em; height: 17em; animation: h-nod 0.4s ease-in-out 0.4s 4 alternate; transform-origin: 50% 100%; }
  .h-word { font-size: 3.1em; margin-left: 0.1em; padding: 0.42em 0.55em 0.4em; background: var(--side); --side: #14110f; border: 0.08em solid #14110f; border-radius: 0.4em 0.4em 0.4em 0; box-shadow: 0 0.12em 0 #081514; animation: h-in 0.35s 0.25s backwards; }
  .chai .h-word { background: #1fa35a; } .naka .h-word { background: #e4382b; } .rishta .h-word { background: #e5408b; } .committee .h-word { background: #c8622d; }
  @keyframes enter { from { transform: translateX(-60%) rotate(-12deg); opacity: 0; } }
  @media (max-aspect-ratio: 1/1) { .visitor i { width: 13em; height: 13em; } .h-word { font-size: 2.6em; } }
</style>
