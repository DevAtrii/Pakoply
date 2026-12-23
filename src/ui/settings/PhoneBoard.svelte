<script lang="ts">
  import { held } from './held.svelte';
  import RoadLine from './RoadLine.svelte';
  /** A small phone that shows the board, or only the player's own hand. */
  let { on, flip }: { on: boolean; flip: (on: boolean) => void } = $props();
  const now = held(() => on, (value) => flip(value));
</script>

<button class="set-card card" data-nav role="switch" aria-checked={now.now} onclick={() => (now.now = !now.now)}>
  <svg viewBox="0 0 84 56" class={{ on: now.now }} aria-hidden="true">
    <defs><clipPath id="set-phone"><rect x="10" y="7" width="64" height="42" rx="3" /></clipPath></defs>
    <rect x="2" y="2" width="80" height="52" rx="9" fill="#14110f" stroke="#fff3da" stroke-width="2.4" /><rect x="10" y="7" width="64" height="42" rx="3" fill="#24504c" />
    <g clip-path="url(#set-phone)">
      <g class="hand" stroke="#14110f" stroke-width="2"><path d="M22 60l-4-26 14-3 5 27z" fill="#1fa35a" /><path d="M49 58l5-27 14 3-4 26z" fill="#e4382b" /><path d="M35 58V29h15v29z" fill="#f7a81b" /><path d="M40 37h5v8h-5z" fill="#fff3da" /></g>
      <g class="map"><rect x="8" y="5" width="68" height="46" fill="#8fd0a0" /><g transform="translate(42 28) scale(1.45)"><RoadLine id="lahore-gali" shape="rectangle" drive={now.now} /></g></g>
    </g>
  </svg>
  <span class="set-name">Board on phones</span><i class="set-pill"></i>
</button>

<style>
  .card { width: 100%; display: flex; align-items: center; gap: 0.8em; min-height: 44px; } .set-name { flex: 1; font-size: 1.1em; } svg { flex: none; width: 5.6em; }
  .map { transition: transform 0.35s cubic-bezier(0.3, 1.2, 0.5, 1); transform: translateY(-50px); } .on .map { transform: none; }
  .hand { transition: transform 0.35s 0.05s cubic-bezier(0.3, 1.4, 0.5, 1); } .on .hand { transform: translateY(34px); }
</style>
