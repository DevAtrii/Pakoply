<script lang="ts">
  import type { VehicleId } from '../../content/vehicles';
  import { onHead } from './heads';
  /** Googly eyes on a vehicle's head, inside a square box that holds its picture. */
  let { id, mood = 'up' }: { id: VehicleId; mood?: 'up' | 'dizzy' | 'bored' | 'money' } = $props();
</script>

<svg class={mood} style={onHead(id)} viewBox="0 0 60 34" aria-hidden="true">
  <g stroke="#14110f" stroke-width="3.5"><circle cx="16" cy="17" r="14" fill="#fff" /><circle cx="44" cy="17" r="14" fill="#fff" /></g>
  {#if mood === 'money'}<g fill="#ffc02e" stroke="#14110f" stroke-width="2"><circle cx="16" cy="17" r="9" /><circle cx="44" cy="17" r="9" /></g><path d="M16 12v10M44 12v10" stroke="#14110f" stroke-width="3" stroke-linecap="round" />
  {:else}<g class="look"><circle cx="16" cy="17" r="5.5" /><circle cx="44" cy="17" r="5.5" /></g>{/if}
  {#if mood === 'bored'}<path d="M2 17a14 14 0 0 1 28 0zM30 17a14 14 0 0 1 28 0z" fill="#8b98a5" stroke="#14110f" stroke-width="3.5" stroke-linejoin="round" />{/if}
</svg>

<style>
  svg { position: absolute; width: 53%; height: 30%; translate: -50% -62%; }
  .look { transform: translate(4px, -6px); } .bored .look { transform: translate(-3px, 5px); }
  .dizzy .look { animation: follow 0.5s linear infinite; } @keyframes follow { 0%, 100% { transform: translate(5px, -5px); } 25% { transform: translate(-5px, -5px); } 50% { transform: translate(-5px, 5px); } 75% { transform: translate(5px, 5px); } }
</style>
