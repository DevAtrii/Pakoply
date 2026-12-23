<script lang="ts">
  /** Shows how loud something is: jumping bars, a horn with more or fewer waves, or a mouth that opens wider. `level` is 0 to 100. */
  let { kind, level }: { kind: 'music' | 'sounds' | 'voices'; level: number } = $props();
  const part = $derived(level / 100);
  const BARS = ['#e4382b', '#f7a81b', '#1fa35a', '#5b8cff', '#e5408b'];
</script>

<svg class="set-draw" viewBox="0 0 60 60" aria-hidden="true" style="--part: {part}">
  <g stroke="#14110f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    {#if kind === 'music'}
      {#each BARS as color, i (color)}<g class="bar" style="--i: {i}; --tall: {[0.62, 0.9, 1, 0.78, 0.5][i]}"><rect x={3 + i * 11} y="6" width="10" height="48" rx="3" fill={color} /></g>{/each}
      <path d="M2 56h56" stroke="#fff3da" />
    {:else if kind === 'sounds'}
      <path d="M4 22h10l16-13v42L14 38H4z" fill="#f7a81b" />
      {#if level === 0}<path d="M40 22l14 16M54 22L40 38" stroke="#e4382b" stroke-width="5" />{/if}
      <g fill="none" stroke="#fff3da" stroke-width="4.4">
        {#each ['M37 23q5 7 0 14', 'M43 17q10 13 0 26', 'M49 11q15 19 0 38'] as d, i (d)}<path {d} class={['wave', { on: level > i * 36 }]} style="--i: {i}" />{/each}
      </g>
    {:else}
      <g class={{ talk: level > 0 }}>
        <ellipse cx="30" cy="38" rx="17" ry={2 + part * 15} fill="#8a1420" />
        {#if level > 25}<path d="M{20 - part * 2} {37 - part * 9}h{20 + part * 4}l-2 5h-{16 + part * 4}z" fill="#fff3da" stroke-width="2" />{/if}
      </g>
      <path d="M30 20q-6-8-14-3-7 4-13-2 1 14 13 14 10 0 14-6 4 6 14 6 12 0 13-14-6 6-13 2-8-5-14 3z" fill="#14110f" stroke="#fff3da" stroke-width="2.4" />
    {/if}
  </g>
</svg>

<style>
  .bar { transform: scaleY(calc(0.08 + 0.92 * var(--part) * var(--tall))); transform-origin: 50% 54px; transition: transform 0.12s; }
  .wave { opacity: 0.16; transition: opacity 0.12s; } .wave.on { opacity: 1; }
  .talk { transform-origin: 30px 34px; }
  @media (prefers-reduced-motion: no-preference) {
    .bar rect { animation: jump 0.42s calc(var(--i) * -0.13s) ease-in-out infinite alternate; transform-origin: 50% 54px; }
    .talk { animation: talk 0.19s ease-in-out infinite alternate; }
    .wave.on { animation: wave 0.9s calc(var(--i) * 0.14s) ease-out infinite; }
  }
  @keyframes jump { from { transform: scaleY(0.5); } } @keyframes talk { from { transform: scaleY(0.72); } } @keyframes wave { 30% { opacity: 0.55; } }
</style>
