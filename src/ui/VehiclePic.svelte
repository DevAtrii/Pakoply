<script lang="ts">
  import type { VehicleId } from '../content/vehicles';
  import { loadThumbs, thumbs } from './thumbs.svelte';
  import VehicleIcon from './VehicleIcon.svelte';
  let { id }: { id: VehicleId } = $props();
  $effect(() => void loadThumbs());
</script>

{#if thumbs.all[id]}<img src={thumbs.all[id]} alt="" draggable="false" />{:else}<VehicleIcon {id} />{/if}

<style>
  img { display: block; width: 100%; height: 100%; object-fit: contain; scale: 1.22; }
</style>
