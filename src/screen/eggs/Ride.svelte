<script lang="ts">
  import { PLAYER_COLORS } from '../../content/colors';
  import type { Player } from '../../engine/types';
  import VehiclePic from '../../ui/VehiclePic.svelte';
  import { toneOf } from './paint';
  /** A player: their vehicle on a plate of their colour. The plate makes it clear who it is. */
  let { player, size = 20, crown = false, plate = true, vehicle = true }: { player: Player; size?: number; crown?: boolean; plate?: boolean; vehicle?: boolean } = $props();
  const tone = $derived(toneOf(PLAYER_COLORS[player.color]));
</script>

<div class="ride" style="width: {size}em; height: {size}em">
  {#if plate}
    <svg viewBox="0 0 200 70" aria-hidden="true" stroke="#14110f" stroke-width="5" stroke-linejoin="round">
      <path d="M4 32v12q0 24 96 24t96-24V32z" fill={tone[1]} /><ellipse cx="100" cy="32" rx="96" ry="27" fill={tone[0]} /><ellipse cx="100" cy="31" rx="76" ry="18" fill="none" stroke={tone[2]} stroke-width="4" stroke-dasharray="2 13" stroke-linecap="round" />
      <g fill="#fff3da" stroke="none">{#each [24, 52, 84, 116, 148, 176] as x (x)}<circle cx={x} cy={52 + 8 * Math.sin((x / 200) * Math.PI)} r="3.4" />{/each}</g>
    </svg>
  {/if}
  {#if vehicle}<i><VehiclePic id={player.vehicle} /></i>{/if}
  {#if crown}
    <svg class="crown" viewBox="0 0 80 56" aria-hidden="true" stroke="#14110f" stroke-width="5" stroke-linejoin="round"><path d="M8 48L4 14l18 14L40 5l18 23 18-14-4 34z" fill="#f7a81b" /><path d="M72 48l4-34-12 9q0 14-8 25z" fill="#c67a08" stroke="none" /><path d="M8 48L4 14l18 14L40 5l18 23 18-14-4 34z" fill="none" /><g fill="#e4382b" stroke-width="3"><circle cx="40" cy="36" r="6" /><circle cx="21" cy="38" r="4" fill="#1fa35a" /><circle cx="59" cy="38" r="4" fill="#1fa35a" /></g></svg>
  {/if}
</div>

<style>
  .ride { position: relative; }
  .ride > svg { position: absolute; left: 0; bottom: 0; width: 100%; }
  i { position: absolute; inset: 0 7% 14%; }
  .ride > .crown { left: 32%; bottom: 82%; width: 36%; rotate: -6deg; }
</style>
