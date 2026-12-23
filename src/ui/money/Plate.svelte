<script lang="ts">
  import type { Snippet } from 'svelte';
  /** Number plate as painted on a truck, bolts and all. */
  let { children, mood = 'gold' }: { children: Snippet; mood?: 'gold' | 'dead' } = $props();
</script>

<div class={['plate', mood]}><i></i><i></i><i></i><i></i>{@render children()}</div>

<style>
  .plate {
    --rim: var(--marigold); --edge: var(--vermilion);
    position: relative; display: inline-grid; place-items: center; max-width: 100%;
    padding: 0.55em 1.5em 0.5em; border-radius: 0.9em; background: #081514; color: var(--cream);
    box-shadow: inset 0 0 0 0.16em #081514, inset 0 0 0 0.38em var(--rim), 0 0 0 0.24em var(--edge), 0 0.55em 0 0.24em #06110f;
  }
  .dead { --rim: #7b878a; --edge: #59666a; color: #ff6a58; }
  i { position: absolute; width: 0.42em; height: 0.42em; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #fff, var(--rim) 45%, #5a3a06); }
  i:nth-of-type(1) { left: 0.68em; top: 0.66em; } i:nth-of-type(2) { right: 0.68em; top: 0.66em; }
  i:nth-of-type(3) { left: 0.68em; bottom: 0.66em; } i:nth-of-type(4) { right: 0.68em; bottom: 0.66em; }
</style>
