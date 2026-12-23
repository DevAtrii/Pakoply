<script lang="ts">
  let canvas: HTMLCanvasElement;
  $effect(() => {
    let stop: (() => void) | undefined;
    let gone = false;
    void import('../three/stage').then(({ runGarage }) => {
      if (!gone) stop = runGarage(canvas);
    });
    return () => {
      gone = true;
      stop?.();
    };
  });
</script>

<canvas bind:this={canvas}></canvas>

<style>
  canvas { display: block; width: 100vw; height: 100vh; }
</style>
