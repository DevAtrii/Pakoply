<script lang="ts">
  import { CITIES } from '../../content/cities';
  import type { GameView } from '../../engine/types';
  import Chip from './Chip.svelte';
  import { handOf } from './logic';
  /** What one player owns, city by city, and how close each city is to being full. */
  let { game, who, note, rise, onpick }: { game: GameView; who: string; note: (place: string) => string; /** Only when the note is a rent. */ rise?: number; onpick: (place: string) => void } = $props();
  /** Rent grows with 2, 3 and 4 places in one city. */
  const POWER = ['', '', 'x1.5', 'x2', 'x3'];
</script>

{#each handOf(game, who) as { city, mine, all } (city)}
  <section style="--city:{CITIES[city].color}">
    <header><b>{CITIES[city].name}</b><span class="pips" aria-label="{mine.length} of {all}">{#each Array.from({ length: all }, (_, i) => i) as n (n)}<i class={{ on: n < mine.length }}></i>{/each}</span>{#if POWER[mine.length]}<em>{POWER[mine.length]}</em>{/if}</header>
    <div class="row">{#each mine as { place, level } (place)}<Chip {place} {level} note={note(place)} {rise} onclick={() => onpick(place)} />{/each}</div>
  </section>
{/each}

<style>
  section { flex: none; padding: 0.35em 0.45em 0.45em; border-radius: 1em; background: color-mix(in oklab, var(--city) 45%, var(--ink)); box-shadow: inset 0 0 0 0.13em var(--city); color: var(--cream); text-align: left; }
  header { display: flex; align-items: center; gap: 0.6em; padding: 0 0.3em 0.25em; } header b { font: 400 1em/1.3 var(--display); letter-spacing: 0.02em; }
  .pips { display: flex; gap: 0.25em; margin-left: auto; } .pips i { width: 0.75em; height: 0.75em; border-radius: 0.2em; box-shadow: inset 0 0 0 0.13em #fff9; } .pips .on { background: var(--marigold); box-shadow: none; }
  em { font: 400 0.95em/1 var(--display); color: var(--marigold); }
  .row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.4em; }
</style>
