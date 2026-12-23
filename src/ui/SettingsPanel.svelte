<script lang="ts">
  import type { Settings } from '../net/room';
  /** `live`: a game is running, so only comfort settings are offered. */
  let { settings, change, live = false }: { settings: Settings; change: (patch: Partial<Settings>) => void; live?: boolean } = $props();

  const LENGTHS = [20, 40, 60, 90, 120, null];
  const LIMITS = [1, 3, 5, 10, null];
  const step = <T,>(list: T[], now: T, by: number): T => list[(Math.max(0, list.indexOf(now)) + by + list.length) % list.length];
</script>

{#snippet dial(label: string, value: string, move: (by: number) => void, off = false)}
  <div class={['row', { off }]}>
    <span>{label}</span>
    <div class="dial">
      <button data-nav aria-label="{label}: less" onclick={() => move(-1)}>&minus;</button>
      <b>{value}</b>
      <button data-nav aria-label="{label}: more" onclick={() => move(1)}>+</button>
    </div>
  </div>
{/snippet}
{#snippet flip(label: string, on: boolean, set: (on: boolean) => void)}
  <button class={['row flip', { on }]} data-nav role="switch" aria-checked={on} onclick={() => set(!on)}><span>{label}</span><i></i></button>
{/snippet}

<div class="panel">
  {@render dial('Board size', `${settings.boardScale}%`, (by) => change({ boardScale: settings.boardScale + by * 10 }))}
  {@render dial('Text size', `${settings.textScale}%`, (by) => change({ textScale: settings.textScale + by * 10 }))}
  {@render flip('Funny voices', settings.voices, (voices) => change({ voices }))}
  {#if !live}
    {@render dial('Game time', settings.minutes === null ? 'Till broke' : `${settings.minutes} min`, (by) => change({ minutes: step(LENGTHS, settings.minutes, by) }))}
    {@render dial('Start cash', `Rs ${settings.startMoney.toLocaleString('en')}`, (by) => change({ startMoney: settings.startMoney + by * 5000 }))}
    {@render flip('Trades', settings.trades, (trades) => change({ trades }))}
    {@render dial('Trades each', settings.tradeLimit === null ? 'No limit' : `${settings.tradeLimit}`, (by) => change({ tradeLimit: step(LIMITS, settings.tradeLimit, by) }), !settings.trades)}
    {@render flip('Board on phones', settings.boardOnPhones, (boardOnPhones) => change({ boardOnPhones }))}
  {/if}
</div>

<style>
  .panel { display: grid; gap: 0.5em; }
  .row { display: flex; align-items: center; justify-content: space-between; gap: 0.8em; min-height: 3.4em; padding: 0.35em 0.5em 0.35em 1em; border-radius: 14px; background: var(--ink-2); text-align: left; font-weight: 800; width: 100%; }
  .off { opacity: 0.4; pointer-events: none; }
  .dial { display: flex; align-items: center; }
  .dial b { min-width: 6.2em; text-align: center; font-variant-numeric: tabular-nums; color: var(--marigold); }
  .dial button { width: 2.4em; height: 2.4em; border-radius: 12px; background: var(--ink-3); font-size: 1.1em; font-weight: 800; line-height: 1; }
  .flip i { width: 3.4em; height: 1.9em; margin-right: 0.3em; border-radius: 1em; background: #ffffff26; position: relative; transition: background 0.15s; }
  .flip i::after { content: ''; position: absolute; inset: 0.2em auto 0.2em 0.2em; width: 1.5em; border-radius: 50%; background: var(--cream); transition: translate 0.15s; }
  .flip.on i { background: var(--parrot); } .flip.on i::after { translate: 1.5em; }
</style>
