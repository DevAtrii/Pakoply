<script lang="ts">
  import type { Clarity } from '../../content/art';
  import type { BoardShape } from '../../content/boards';
  import { held } from './held.svelte';
  import RoadLine from './RoadLine.svelte';
  /** The same road on a busy, a calm and a pale ground. The picture says it all, the words are only for asking about it. */
  let { clarity, board, shape, set }: { clarity: Clarity; board: string; shape: BoardShape; set: (clarity: Clarity) => void } = $props();
  const now = held(() => clarity, (value) => set(value));
  const WAYS = [['bright', 'Bright'], ['calm', 'Calm'], ['clear', 'Clear']] as const;
  /** Rugs, stalls and trees around the road. */
  const THINGS = Array.from({ length: 28 }, (_, i) => ({ x: ((i * 37) % 48) - 24, y: ((i * 23) % 27) - 13.5, size: 2.2 + ((i * 7) % 4) * 0.7, color: ['#e5408b', '#2a5bd7', '#1fa35a', '#f7a81b', '#e4382b', '#17a3b8'][i % 6], round: i % 3 }));
</script>

<div class="set-card">
  <span class="set-name">Board colours</span>
  <div class="three" role="group" aria-label="Board colours">
    {#each WAYS as [id, name] (id)}
      <button data-nav aria-pressed={now.now === id} onclick={() => (now.now = id)}>
        <svg viewBox="-24 -13.5 48 27" aria-hidden="true">
          <rect x="-24" y="-13.5" width="48" height="27" fill={{ bright: '#ffb45c', calm: '#f3d3a8', clear: '#efe9df' }[id]} />
          <g class={id}>
            {#each THINGS as thing, i (i)}
              {#if thing.round}<circle cx={thing.x} cy={thing.y} r={thing.size} fill={thing.color} /><circle cx={thing.x} cy={thing.y} r={thing.size * 0.5} fill="#fff3da" />
              {:else}<path d="M{thing.x - thing.size} {thing.y - thing.size}h{thing.size * 2}v{thing.size * 2}h-{thing.size * 2}z" fill={thing.color} /><path d="M{thing.x - thing.size} {thing.y}h{thing.size * 2}M{thing.x} {thing.y - thing.size}v{thing.size * 2}" stroke="#fff3da" stroke-width="0.9" />{/if}
            {/each}
          </g>
          <RoadLine id={board} {shape} />
        </svg>{name}
      </button>
    {/each}
  </div>
</div>

<style>
  .three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5em; margin-top: 0.5em; }
  button { min-width: 0; min-height: 44px; padding: 0.35em 0.3em 0.2em; border-radius: 14px; background: var(--ink-3); font-weight: 800; line-height: 1.15; }
  button[aria-pressed='true'] { background: var(--marigold); color: #14110f; }
  svg { display: block; width: 100%; margin-bottom: 0.25em; border: 0.2em solid #14110f; border-radius: 0.6em; }
  .calm { opacity: 0.34; } .clear { opacity: 0.08; filter: grayscale(1); }
</style>
