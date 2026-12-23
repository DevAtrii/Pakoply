<script lang="ts">
  import type { Snippet } from 'svelte';
  import { play } from '../../audio/mixer';
  /** Less and more, with whatever they change between them. Holding a button keeps going. */
  let { label, move, low = false, high = false, children }: { label: string; move: (by: number) => void; low?: boolean; high?: boolean; children?: Snippet } = $props();

  let timer: ReturnType<typeof setTimeout> | undefined;
  let ran = false;
  const stop = () => clearTimeout(timer);
  function hold(by: number) {
    stop();
    ran = false;
    const again = () => {
      if (by < 0 ? low : high) return;
      ran = true;
      move(by);
      play('tick', { pitch: by > 0 ? 1.15 : 0.9 });
      timer = setTimeout(again, 120);
    };
    timer = setTimeout(again, 420);
  }
  /** The click that ends a long press is not one more step. */
  function tap(by: number) {
    stop();
    if (!ran) move(by);
    ran = false;
  }
  $effect(() => stop);
</script>

{#snippet button(by: number, name: string, end: boolean)}
  <button
    class="set-step" data-nav aria-label="{label}: {name}" aria-disabled={end}
    onpointerdown={(event) => event.button === 0 && hold(by)} onpointerup={stop} onpointerleave={stop} onpointercancel={stop} oncontextmenu={(event) => event.preventDefault()}
    onclick={() => tap(by)}
  ><svg viewBox="0 0 24 24" aria-hidden="true"><path d={by < 0 ? 'M4 12h16' : 'M4 12h16M12 4v16'} /></svg></button>
{/snippet}

{@render button(-1, 'less', low)}
{@render children?.()}
{@render button(1, 'more', high)}

<style>
  svg { width: 1.3em; fill: none; stroke: currentColor; stroke-width: 5; stroke-linecap: round; }
  button[aria-disabled='true'] { opacity: 0.35; }
</style>
