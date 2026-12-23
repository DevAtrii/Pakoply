<script lang="ts">
  import type { PadKey } from '../net/protocol';
  let { press }: { press: (key: PadKey) => void } = $props();
  let timer: ReturnType<typeof setInterval> | undefined;

  function down(key: PadKey) {
    up();
    navigator.vibrate?.(12);
    press(key);
    if (key !== 'ok' && key !== 'back') timer = setInterval(() => press(key), 180);
  }
  const up = () => clearInterval(timer);
  $effect(() => up);
</script>

{#snippet key(id: PadKey, label: string, face: string)}
  <button class="k {id}" aria-label={label} onpointerdown={() => down(id)} onpointerup={up} onpointerleave={up} onpointercancel={up} oncontextmenu={(event) => event.preventDefault()}>{@html face}</button>
{/snippet}
{#snippet arrow(id: PadKey, label: string, turn: number)}
  {@render key(id, label, `<svg viewBox="0 0 24 24" width="38%" style="rotate:${turn}deg"><path d="M12 4l9 14H3z" fill="currentColor"/></svg>`)}
{/snippet}

<div class="pad">
  {@render arrow('up', 'Up', 0)}{@render arrow('left', 'Left', -90)}{@render key('ok', 'OK', 'OK')}{@render arrow('right', 'Right', 90)}{@render arrow('down', 'Down', 180)}
</div>
<div class="side">{@render key('back', 'Back', 'Back')}{@render key('out', 'Zoom out', '&minus;')}{@render key('in', 'Zoom in', '+')}</div>

<style>
  .pad { width: min(78vw, 19rem); aspect-ratio: 1; margin: 0 auto; display: grid; grid: repeat(3, 1fr) / repeat(3, 1fr); gap: 0.5rem; padding: 0.7rem; border-radius: 2.4rem; background: var(--ink-2); touch-action: none; }
  .k { display: grid; place-items: center; border-radius: 1.2rem; background: var(--ink-3); font-weight: 800; font-size: 1.3rem; touch-action: none; }
  .k:active { background: var(--marigold); color: var(--ink); }
  .up { grid-area: 1 / 2; } .left { grid-area: 2 / 1; } .right { grid-area: 2 / 3; } .down { grid-area: 3 / 2; }
  .ok { grid-area: 2 / 2; border-radius: 50%; background: var(--parrot); }
  .side { width: min(78vw, 19rem); margin: 0.8rem auto 0; display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 0.5rem; }
  .side .k { min-height: 3.6rem; }
</style>
