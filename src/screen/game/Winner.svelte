<script lang="ts">
  import type { VehicleId } from '../../content/vehicles';
  import VehiclePic from '../../ui/VehiclePic.svelte';
  import Art from './Art.svelte';
  import { onHead } from './heads';
  /** A vehicle wearing the winner's pagri. Fills a square box. */
  let { id }: { id: VehicleId } = $props();
</script>

<div class="winner"><VehiclePic {id} /><i style={onHead(id)}><Art id="pagri" /></i></div>

<style>
  .winner { position: relative; width: 100%; aspect-ratio: 1; }
  i { position: absolute; width: 40%; height: 40%; translate: -50% -72%; animation: h-nod 0.6s ease-in-out infinite alternate; transform-origin: 50% 90%; }
</style>
