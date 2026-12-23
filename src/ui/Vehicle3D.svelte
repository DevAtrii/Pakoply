<script lang="ts">
  import type { VehicleId } from '../content/vehicles';
  import type { Showroom } from '../three/stage';
  import VehicleIcon from './VehicleIcon.svelte';
  let { id, driving = false }: { id: VehicleId; driving?: boolean } = $props();
  let canvas: HTMLCanvasElement;
  let room = $state.raw<Showroom | null>(null);
  let failed = $state(false);

  $effect(() => {
    let gone = false;
    let made: Showroom | undefined;
    import('../three/stage')
      .then(({ Showroom }) => {
        if (!gone) room = made = new Showroom(canvas);
      })
      .catch(() => (failed = true));
    return () => {
      gone = true;
      made?.stop();
    };
  });
  $effect(() => room?.show(id));
  $effect(() => {
    if (!room) return;
    room.driving = driving;
    if (driving) room.rev();
  });
</script>

<button aria-label="Rev it" onclick={() => room?.rev()}>
  {#if !room || failed}<span><VehicleIcon {id} /></span>{/if}
  <canvas bind:this={canvas} hidden={failed}></canvas>
</button>

<style>
  button { position: relative; display: block; width: 100%; height: 100%; background: none; padding: 0; }
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  span { position: absolute; inset: 18%; }
</style>
