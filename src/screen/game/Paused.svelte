<script lang="ts">
  import Art from './Art.svelte';
</script>

<div class="paused" role="status">
  <i class="h-rays" style="--ray: #24504c; --ray-2: #1b3e3b; --size: 60em"></i>
  <div class="cup"><Art id="cup" /></div>
  <div class="h-word">WAQFA</div>
  <div class="bars" aria-label="Paused"><i></i><i></i></div>
</div>

<style>
  .paused { position: absolute; inset: 0; z-index: 8; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1.2em; background: #0b1c1bd9; overflow: hidden; animation: h-fade 0.25s; }
  .cup { position: relative; width: 15em; height: 15em; animation: h-in 0.4s; }
  .h-word { position: relative; font-size: 6.4em; }
  .bars { position: relative; display: flex; gap: 0.7em; } .bars i { width: 0.8em; height: 2.4em; border-radius: 0.2em; background: var(--marigold); }
</style>
