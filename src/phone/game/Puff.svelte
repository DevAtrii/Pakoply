<script lang="ts">
  /** Mehngai: a price tag that holds its breath until a button flies off. `slow` is the first time, when it takes its time. */
  let { percent, slow = false }: { percent: number; slow?: boolean } = $props();
</script>

<svg class={['puff', { slow }]} viewBox="0 0 200 180" aria-hidden="true">
  <g class="body" stroke="#14110f" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M100 34C92 18 104 10 116 4" fill="none" stroke="#fff3da" />
    <path d="M76 24H124L154 46C178 62 184 84 182 106 178 146 150 166 100 166S22 146 18 106C16 84 22 62 46 46z" fill="#f7a81b" />
    <path d="M36 76C42 60 56 52 74 38" fill="none" stroke="#ffe49a" stroke-width="8" />
    <circle cx="100" cy="42" r="7" fill="#10211f" />
    <!-- Seams under strain. -->
    <path d="M60 152l6-9M78 159l3-10M122 159l-3-10M140 152l-6-9" stroke="#b86a00" stroke-width="4" />
    <g class="cheeks" fill="#ff6f8f" stroke-width="4"><circle cx="46" cy="96" r="21" /><circle cx="154" cy="96" r="21" /></g>
    <g fill="#fff" stroke-width="4"><circle cx="80" cy="76" r="12" /><circle cx="120" cy="76" r="12" /></g>
    <g fill="#14110f" stroke="none"><circle cx="84" cy="78" r="5" /><circle cx="116" cy="78" r="5" /></g>
    <path d="M66 58l20 5M134 58l-20 5" />
    <path d="M91 98q9-8 18 0q-9 8-18 0z" fill="#5a0f1d" stroke-width="4" />
  </g>
  <text x="100" y="142" text-anchor="middle">+{percent}%</text>
  <g class="button"><circle cx="100" cy="160" r="9" fill="#2a5bd7" stroke="#14110f" stroke-width="4" /><path d="M97 158h.1M103 158h.1M97 163h.1M103 163h.1" stroke="#fff3da" stroke-width="3.4" stroke-linecap="round" /></g>
</svg>

<style>
  .puff { --t: 0.45s; display: block; width: 100%; height: 100%; overflow: visible; } .slow { --t: 0.95s; }
  text { font: 400 34px/1 var(--display); fill: #14110f; stroke: #fff3da; stroke-width: 7px; paint-order: stroke; transform-origin: 100px 130px; animation: grow var(--t) both; }
  .body { transform-origin: 100px 160px; animation: swell var(--t) cubic-bezier(0.4, 0, 0.4, 1) both, jolt 0.3s var(--t); }
  .cheeks circle { transform-box: fill-box; transform-origin: center; animation: grow var(--t) ease-in both; }
  .button { transform-box: fill-box; transform-origin: center; animation: pop 0.45s var(--t) cubic-bezier(0.2, 0.6, 0.6, 1) both; }
  @keyframes swell { 0% { transform: scale(0.5, 0.62); } 30% { transform: scale(0.72, 0.68); } 40% { transform: scale(0.66, 0.72); } 70% { transform: scale(0.92, 0.86); } 80% { transform: scale(0.88, 0.93); } }
  @keyframes jolt { 35% { transform: scale(1.12, 0.92); } 70% { transform: scale(0.96, 1.05); } }
  @keyframes grow { from { transform: scale(0.35); } }
  @keyframes pop { 70% { opacity: 1; } to { opacity: 0; transform: translate(105px, -120px) rotate(560deg) scale(1.7); } }
</style>
