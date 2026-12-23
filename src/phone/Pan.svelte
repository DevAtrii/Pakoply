<script lang="ts">
  import type { BoardShape } from '../content/boards';
  import type { ToHost } from '../net/protocol';
  import { listen } from '../three/board/hands';
  import Glyph from '../ui/Glyph.svelte';
  import { boardPic } from '../ui/settings/boards';

  /** A touch pad for the board on the TV: one finger moves it, two fingers zoom it, a double tap shows all of it. */
  let { board, shape, moved, send }: { board: string; shape: BoardShape; moved: boolean; send: (message: ToHost) => void } = $props();
  let used = $state(false);
  let spot = $state<{ x: number; y: number } | null>(null);
  const EVERY = 40; // Milliseconds between two messages. The TV smooths what is in between.

  function whole() {
    navigator.vibrate?.(12);
    send({ t: 'tv', run: 'whole' });
  }
  function touch(pad: HTMLElement) {
    let [x, y, by, tapped] = [0, 0, 1, 0];
    let at: [number, number] = [0.5, 0.5];
    let timer: ReturnType<typeof setTimeout> | undefined;
    const flush = () => {
      timer = undefined;
      send({ t: 'move', x, y, by, at });
      [x, y, by] = [0, 0, 1];
    };
    const later = () => {
      used = true;
      timer ??= setTimeout(flush, EVERY);
    };
    const stop = listen(pad, {
      drag: (dx, dy) => {
        x += dx / pad.clientWidth;
        y += dy / pad.clientHeight;
        later();
      },
      zoom: (more, point) => {
        by *= more;
        at = [point.x / pad.clientWidth, point.y / pad.clientHeight];
        later();
      },
      tap: () => {
        const now = Date.now();
        if (now - tapped < 380) whole();
        tapped = now;
      },
    });
    return () => {
      clearTimeout(timer);
      stop();
    };
  }
  function follow(event: PointerEvent) {
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    spot = event.buttons ? { x: event.clientX - box.left, y: event.clientY - box.top } : null;
  }
</script>

<div class="pan">
  <!-- The arrow keys next to it do the same for people who cannot drag. -->
  <div class="glass" role="img" aria-label="Drag to move the TV board, pinch to zoom" style="--picture: url('{boardPic(board, shape)}')" {@attach touch}
    onpointerdown={follow} onpointermove={follow} onpointerup={() => (spot = null)} onpointercancel={() => (spot = null)}>
    {#if spot}<i style="left: {spot.x}px; top: {spot.y}px"></i>{/if}
    {#if !used}
      <div class="hint">
        <span><Glyph id="hand" />Drag</span><span><Glyph id="pinch" />Pinch</span>
      </div>
    {/if}
  </div>
  <button class={['whole', { on: moved }]} onclick={whole}><Glyph id="whole" />Whole board</button>
</div>

<style>
  .pan { display: grid; gap: 0.5rem; min-width: 0; }
  .glass { position: relative; aspect-ratio: 16 / 10; overflow: hidden; border-radius: 1.4rem; background: linear-gradient(#0f232273, #0f232273), var(--picture) center / cover, var(--ink-3); box-shadow: inset 0 0 0 3px var(--ink-3); touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
  .glass i { position: absolute; width: 4.4rem; height: 4.4rem; margin: -2.2rem; border-radius: 50%; background: #ffc53d66; box-shadow: inset 0 0 0 3px var(--marigold); pointer-events: none; }
  .hint { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: 1.6rem; font-weight: 800; font-size: 1.1rem; pointer-events: none; }
  .hint span { display: grid; justify-items: center; gap: 0.2rem; } .hint :global(svg) { width: 2.6rem; height: 2.6rem; }
  .hint span:first-child :global(svg) { animation: slide 1.6s ease-in-out infinite alternate; }
  .hint span:last-child :global(svg) { animation: grow 1.6s ease-in-out infinite alternate; }
  @keyframes slide { from { translate: -0.7rem; } to { translate: 0.7rem; } }
  @keyframes grow { from { scale: 0.8; } to { scale: 1.2; } }
  .whole { display: flex; align-items: center; justify-content: center; gap: 0.5rem; min-height: 2.9rem; border-radius: 1.1rem; background: var(--ink-2); font-weight: 800; }
  .whole.on { background: var(--marigold); color: var(--ink); }
  @media (prefers-reduced-motion: reduce) { .hint :global(svg) { animation: none !important; } }
</style>
