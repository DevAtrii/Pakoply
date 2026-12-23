<script lang="ts">
  import { boardById, type BoardShape } from '../../content/boards';
  import { CITIES } from '../../content/cities';
  import { held } from './held.svelte';
  import RoadLine from './RoadLine.svelte';
  import Steps from './Steps.svelte';
  /** A small TV whose board, road or text really grows and shrinks. The road grows inside a board that stays as it is. */
  let { label, what, percent, least, most, board, shape, set }: { label: string; what: 'board' | 'road' | 'text'; percent: number; least: number; most: number; board: string; shape: BoardShape; set: (percent: number) => void } = $props();
  const now = held(() => percent, (value) => set(value));
  const id = $props.id();
  /** A road simple enough to get thick without touching itself. The second line is its front side, for the name. */
  const [ring, front] = $derived(
    shape === 'rectangle'
      ? ['M-12-7H12a4 4 0 0 1 4 4V3a4 4 0 0 1-4 4H-12a4 4 0 0 1-4-4V-3a4 4 0 0 1 4-4z', 'M-12 7H12']
      : ['M-16-1C-17-9-7-8.5 0-4.5S17-9.5 16-1 9 7.5 0 7.5-15 7-16-1z', 'M-13 6.6Q0 8.5 13 6.6'],
  );
  const move = (by: number) => (now.now = Math.min(most, Math.max(least, now.now + by * 10)));
</script>

<div class={['set-card size', what]}>
  <span class="set-name">{label}</span>
  <div class="tv" aria-hidden="true">
    {#if what === 'board'}
      <svg viewBox="-24 -13.5 48 27" style="background: {CITIES[boardById(board).city].color}"><rect x="-40" y="-24" width="80" height="48" fill="#fff3da" opacity="0.7" /><g class="scaled" style="scale: {(now.now / 100) * 0.86}"><RoadLine id={board} {shape} /></g></svg>
    {:else if what === 'road'}
      <svg viewBox="-24 -13.5 48 27" style="background: {CITIES[boardById(board).city].color}; --thick: {now.now / 100}">
        <rect x="-40" y="-24" width="80" height="48" fill="#fff3da" opacity="0.7" /><rect x="-22.4" y="-12" width="44.8" height="24" rx="3" fill="none" stroke="#14110f" stroke-width="0.7" stroke-dasharray="2 1.4" />
        <g fill="none"><path d={ring} class="road" style="--wide: 6.2" stroke="#14110f" /><path d={ring} class="road" style="--wide: 5.3" stroke="#fff3da" /><path d={ring} class="road" style="--wide: 4.4" stroke="#e4382b" /><path id="{id}-front" d={front} /></g>
        <text class="name"><textPath href="#{id}-front" startOffset="50%" text-anchor="middle">LAHORE</textPath></text>
      </svg>
    {:else}
      <p style="font-size: {now.now * 0.095}cqw"><i></i>Rs 500</p>
    {/if}
  </div>
  <div class="steps"><Steps {label} {move} low={now.now <= least} high={now.now >= most}><span aria-live="polite" class="set-name">{now.now}%</span></Steps></div>
</div>

<style>
  .size { padding: 0.55em; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.45em; } .set-name { text-align: center; }
  .tv { width: 100%; max-width: 13em; margin: 0 auto; aspect-ratio: 16 / 9; overflow: hidden; border: 0.3em solid #14110f; border-radius: 0.6em; outline: 0.12em solid #fff3da59; background: var(--cobalt); display: grid; place-items: center; } .tv svg { display: block; width: 100%; height: 100%; }
  .scaled { transition: scale 0.25s cubic-bezier(0.3, 1.5, 0.5, 1); }
  .road { stroke-width: calc(var(--wide) * var(--thick) * 1px); transition: stroke-width 0.25s cubic-bezier(0.3, 1.5, 0.5, 1); } .name { font: 400 4px var(--display); font-size: calc(3.5px * var(--thick)); fill: #fff; dominant-baseline: central; transition: font-size 0.25s; }
  /* The sample text measures itself by the little TV, so it fits at every size. */
  .text .tv { container-type: inline-size; }
  p { display: flex; align-items: center; gap: 0.35em; padding: 0.3em 0.55em 0.2em; white-space: nowrap; border-radius: 0.4em; background: #14110f; color: var(--marigold); font-family: var(--display); font-weight: 400; line-height: 1.1; transition: font-size 0.25s cubic-bezier(0.3, 1.5, 0.5, 1); } p i { width: 0.95em; height: 0.95em; border-radius: 50%; background: radial-gradient(circle, var(--vermilion) 36%, var(--cream) 40% 60%, var(--parrot) 64%); }
  .steps { display: flex; align-items: center; justify-content: space-between; gap: 0.2em; } .steps .set-name { flex: 1; color: var(--marigold); font-variant-numeric: tabular-nums; font-size: 1.1em; }
  /* With a whole row to itself, the picture stands beside its number. */
  @container panel (max-width: 36em) { .text { grid-column: 1 / -1; grid-template: 'tv name' auto 'tv steps' auto / minmax(0, 9em) minmax(8.8em, 1fr); align-items: center; column-gap: 0.8em; } .text .tv { grid-area: tv; } }
  @container panel (min-width: 36em) { .tv { max-width: 10em; } }
  /* In a narrow card the number stands above its two buttons. */
  @container card (max-width: 8.8em) { .steps { flex-wrap: wrap; justify-content: space-around; } .steps .set-name { order: -1; flex: 1 0 100%; } }
</style>
