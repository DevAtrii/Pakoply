<script lang="ts">
  import { scatter } from './logic';
  /** Marigold and rose petals thrown over the screen. They fall once and are gone within 2.5 s. */
  let { count = 40, seed = 1 }: { count?: number; seed?: number } = $props();
  const PAINT = ['#f7a81b', '#e5408b', '#ff7a5c', '#ffd34d', '#1fa35a', '#17c3d6'];
  const petals = $derived(Array.from({ length: count }, (_, i) => {
    const r = (n: number) => scatter(seed * 50 + i * 7 + n);
    return `left:${(r(1) * 100).toFixed(1)}%;--c:${PAINT[i % PAINT.length]};--s:${(0.7 + r(2) * 0.9).toFixed(2)};--x:${(r(3) * 14 - 7).toFixed(1)}em;--r:${Math.round(r(4) * 900 - 450)}deg;animation-delay:${(r(5) * 0.7).toFixed(2)}s;animation-duration:${(1.2 + r(6) * 0.6).toFixed(2)}s`;
  }));
</script>

<div class="petals" aria-hidden="true">{#each petals as style, i (i)}<i {style}></i>{/each}</div>

<style>
  .petals { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
  i { position: absolute; top: -2em; width: calc(1.3em * var(--s)); height: calc(0.8em * var(--s)); border-radius: 80% 20% 80% 20%; background: var(--c); opacity: 0; animation: fall linear; }
  @keyframes fall { from { opacity: 1; } 85% { opacity: 1; } to { opacity: 0; transform: translate(var(--x), 105vh) rotate(var(--r)); } }
</style>
