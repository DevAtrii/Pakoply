<script lang="ts">
  import type { BoardShape } from '../content/boards';
  import type { PadKey, ToHost, TvCommand, TvState } from '../net/protocol';
  import type { Settings } from '../net/room';
  import Glyph, { type GlyphId } from '../ui/Glyph.svelte';
  import Pan from './Pan.svelte';

  /** The host's game console. Everything on the TV can be done from here. */
  let { tv, settings, game = null, send }: { tv: TvState; settings: Settings; game?: { board: string; shape: BoardShape } | null; send: (message: ToHost) => void } = $props();
  let keys = $state(false);
  let timer: ReturnType<typeof setInterval> | undefined;
  let loud = 80;

  function down(key: PadKey) {
    up();
    navigator.vibrate?.(12);
    send({ t: 'pad', key });
    if (key !== 'ok' && key !== 'back') timer = setInterval(() => send({ t: 'pad', key }), 180);
  }
  const up = () => clearInterval(timer);
  $effect(() => up);

  function command(run: TvCommand) {
    navigator.vibrate?.(12);
    send({ t: 'tv', run });
  }
  function volume(value: number) {
    navigator.vibrate?.(12);
    send({ t: 'settings', patch: { volume: value } });
  }
  function mute() {
    if (settings.volume > 0) loud = settings.volume;
    volume(settings.volume > 0 ? 0 : loud);
  }
  const display = $derived(
    tv.full === 'touch' ? 'Now press any key on the TV' : tv.full === 'never' ? 'This TV browser has no full screen' : tv.focus || 'Press an arrow',
  );
</script>

{#snippet key(id: PadKey, label: string, face: string)}
  <button class="k {id}" aria-label={label} onpointerdown={() => down(id)} onpointerup={up} onpointerleave={up} onpointercancel={up} oncontextmenu={(event) => event.preventDefault()}>{@html face}</button>
{/snippet}
{#snippet arrow(id: PadKey, label: string, turn: number)}
  {@render key(id, label, `<svg viewBox="0 0 24 24" width="38%" style="rotate:${turn}deg"><path d="M12 4l9 14H3z" fill="currentColor"/></svg>`)}
{/snippet}
{#snippet tool(icon: GlyphId, text: string, run: () => void, on = false)}
  <button class={['tool', { on }]} aria-label="TV {text.toLowerCase()}" onclick={run}><Glyph id={icon} /><span>{text}</span></button>
{/snippet}

<div class="console">
  <div class={['display', { ask: tv.full === 'touch' }]} role="status" aria-label="On the TV">{display}</div>
  {#if tv.board && game}
    <div class="swap" role="group" aria-label="Move the board with">
      <button aria-pressed={!keys} onclick={() => (keys = false)}><Glyph id="hand" />Touch</button>
      <button aria-pressed={keys} onclick={() => (keys = true)}><Glyph id="arrows" />Arrows</button>
    </div>
  {/if}
  {#if tv.board && game && !keys}<Pan board={game.board} shape={game.shape} moved={tv.moved} {send} />{:else}
  <div class="pad">
    {@render arrow('up', 'Up', 0)}{@render arrow('left', 'Left', -90)}{@render key('ok', 'OK', 'OK')}{@render arrow('right', 'Right', 90)}{@render arrow('down', 'Down', 180)}
  </div>
  {/if}
  <div class="row">
    {@render key('back', 'Back', 'Back')}
    <div class="zoom">{@render key('out', 'Zoom out', '&minus;')}<b>Board</b>{@render key('in', 'Zoom in', '+')}</div>
  </div>
  <div class="tools">
    {#if tv.full === 'on'}{@render tool('window', 'Exit full', () => command('window'), true)}{:else}{@render tool('full', 'Full screen', () => command('full'), tv.full === 'touch')}{/if}
    {@render tool('settings', 'Settings', () => command('settings'))}
    {@render tool('reload', 'Reload', () => command('reload'))}
    {@render tool('mute', settings.volume === 0 ? 'Unmute' : 'Mute', mute, settings.volume === 0)}
    {@render tool('quieter', 'Quieter', () => volume(settings.volume - 10))}
    {@render tool('louder', 'Louder', () => volume(settings.volume + 10))}
  </div>
</div>

<style>
  .console { width: min(100%, 21rem); margin: auto; display: grid; gap: 0.6rem; }
  .display { min-height: 2.8rem; display: grid; place-items: center; text-align: center; padding: 0.4rem 0.8rem; border-radius: 12px; background: #081514; color: var(--marigold); font-weight: 800; box-shadow: inset 0 0 0 2px var(--ink-3); }
  .display.ask { background: var(--rani); color: #fff; }
  .pad { width: min(64vw, 32vh, 16rem); aspect-ratio: 1; margin: 0 auto; display: grid; grid: repeat(3, 1fr) / repeat(3, 1fr); gap: 0.45rem; padding: 0.6rem; border-radius: 2.2rem; background: var(--ink-2); touch-action: none; }
  .swap { display: grid; grid-template-columns: 1fr 1fr; gap: 0.3rem; padding: 0.3rem; border-radius: 1.1rem; background: var(--ink-2); }
  .swap button { display: flex; align-items: center; justify-content: center; gap: 0.5rem; min-height: 2.6rem; border-radius: 0.9rem; font-weight: 800; } .swap [aria-pressed='true'] { background: var(--cobalt); }
  .k { display: grid; place-items: center; border-radius: 1.1rem; background: var(--ink-3); font-weight: 800; font-size: 1.25rem; touch-action: none; }
  .k:active, .tool:active { background: var(--marigold); color: var(--ink); }
  .up { grid-area: 1 / 2; } .left { grid-area: 2 / 1; } .right { grid-area: 2 / 3; } .down { grid-area: 3 / 2; }
  .ok { grid-area: 2 / 2; border-radius: 50%; background: var(--parrot); }
  .row { display: grid; grid-template-columns: 1fr 1.7fr; gap: 0.5rem; } .row .k { min-height: 3.1rem; }
  .zoom { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 0.6rem; border-radius: 1.1rem; background: var(--ink-2); }
  .tools { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; }
  .tool { display: grid; justify-items: center; align-content: center; gap: 0.1rem; min-height: 3.7rem; border-radius: 1.1rem; background: var(--ink-2); font-weight: 800; font-size: 0.9rem; }
  .tool.on { background: var(--cobalt); }

  /* Held sideways like a game controller: arrows under one thumb, commands under the other. */
  @media (orientation: landscape) and (max-height: 520px) {
    .console { width: 100%; grid-template-columns: auto minmax(0, 1fr); gap: 0.5rem 1rem; align-items: center; }
    .pad, .console > :global(.pan) { grid-row: 1 / span 4; grid-column: 1; width: min(86vh, 17rem); }
    .console > :global(.pan) { width: min(46vw, 24rem); }
    .display, .swap, .row, .tools { grid-column: 2; }
  }
</style>
