<script lang="ts">
  import { PLAYER_COLORS } from '../../content/colors';
  import type { Player } from '../../engine/types';
  import VehiclePic from '../../ui/VehiclePic.svelte';
  /** A player: the vehicle on a painted hubcap in the player's own colour. */
  let { player, size = '4em', name = false, you = false }: { player: Player; size?: string; name?: boolean; you?: boolean } = $props();
</script>

<span class="rider" style="--c:{PLAYER_COLORS[player.color]};--s:{size}">
  <i class={{ out: player.out }}><VehiclePic id={player.vehicle} /></i>
  {#if name}<b>{you ? 'You' : player.name}</b>{/if}
</span>

<style>
  .rider { display: inline-grid; justify-items: center; gap: 0.15em; min-width: 0; max-width: 100%; }
  i { width: var(--s); height: var(--s); display: grid; place-items: center; padding: calc(var(--s) * 0.15); border-radius: 50%; background: var(--ink-2); box-shadow: inset 0 0 0 calc(var(--s) * 0.07) var(--c), 0 0 0 calc(var(--s) * 0.035) #14110f; }
  .out { filter: grayscale(1); }
  b { font-weight: 800; line-height: 1.1; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
</style>
