<script lang="ts" module>
  export type Mood = 'calm' | 'worry' | 'cry' | 'wail' | 'happy' | 'rich';
</script>

<script lang="ts">
  import type { Snippet } from 'svelte';
  import { walletArt } from './art';
  import { INK } from './heroes';
  /** Batwa, the wallet with feelings. `children` sit inside it, behind its front. `drained` takes its colour away. */
  let { mood, drained = false, children }: { mood: Mood; drained?: boolean; children?: Snippet } = $props();
  const ears = [-1, 1] as const;
</script>

<div class={['wallet', mood, { drained }]} aria-hidden="true">
  <img src={walletArt('back')} alt="" decoding="sync" />
  <img class="gray" src={walletArt('grayBack')} alt="" decoding="sync" />
  <div class="inside">{@render children?.()}</div>
  <img src={walletArt('front')} alt="" decoding="sync" />
  <img class="gray" src={walletArt('grayFront')} alt="" decoding="sync" />
  <svg viewBox="0 0 300 210" fill="none" stroke={INK} stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    {#if mood === 'calm'}
      {#each ears as side (side)}
        <g transform="translate({150 + side * 34} 112)"><ellipse rx="15" ry="16" fill="#fff" /><g stroke="none"><circle cy="2" r="8" fill={INK} /><circle cx="-3" cy="-1" r="2.6" fill="#fff" /></g><path d="M-15 -5Q0 -16 15 -5" /></g>
        <ellipse cx={150 + side * 60} cy="134" rx="9" ry="6" fill="#ff8fb0" stroke="none" />
      {/each}
      <path d="M132 136Q150 154 168 136" />
    {:else if mood === 'worry'}
      {#each ears as side (side)}
        <g transform="translate({150 + side * 37} 118)"><ellipse rx="19" ry="22" fill="#fff" /><g class="dart" stroke="none"><circle cy="-9" r="8" fill={INK} /><circle cx="-3" cy="-12" r="2.6" fill="#fff" /></g></g>
        <path d="M{150 + side * 52} 92L{150 + side * 24} 80" stroke-width="7" />
      {/each}
      <path d="M126 158Q134 148 142 157T158 157T174 157" />
      <path class="sweat" d="M228 78Q217 96 228 99Q239 96 228 78z" fill="#7fd4ff" stroke-width="3" />
    {:else if mood === 'cry' || mood === 'wail'}
      {#if mood === 'wail'}
        {#each ears as side (side)}
          <g transform="translate({150 + side * 56} 116) scale({side} 1)"><g class="pour"><path class="river" d="M-6 2Q40 -52 84 -14Q104 6 108 210H82Q80 26 66 8Q42 -10 6 14z" fill="#62c7ff" stroke-width="4" /></g></g>
        {/each}
      {:else}
        {#each ears as side (side)}
          {#each [0, 1] as n (n)}<path class="tear" style:animation-delay="{n * 260 + (side > 0 ? 130 : 0)}ms" d="M{150 + side * 52} 118Q{150 + side * 52 - 13} 138 {150 + side * 52} 142Q{150 + side * 52 + 13} 138 {150 + side * 52} 118z" fill="#62c7ff" stroke-width="3" />{/each}
        {/each}
      {/if}
      {#each ears as side (side)}
        <path d="M{150 + side * 60} 104L{150 + side * 26} 116L{150 + side * 60} 128" stroke-width="7" />
        <path d="M{150 + side * 62} 92L{150 + side * 28} 86" stroke-width="7" />
      {/each}
      <g class="sob">
        {#if mood === 'wail'}
          <path d="M114 192Q110 128 150 128Q190 128 186 192Q150 178 114 192z" fill="#5a0f1d" /><path d="M126 184Q150 158 174 184Q150 176 126 184z" fill="#ff6f8f" stroke="none" /><path d="M129 136Q150 128 171 136L168 145Q150 139 132 145z" fill="#fff" stroke="none" />
        {:else}
          <path d="M126 170Q128 140 150 140Q172 140 174 170Q150 160 126 170z" fill="#5a0f1d" /><path d="M135 166Q150 152 165 166Q150 160 135 166z" fill="#ff6f8f" stroke="none" />
        {/if}
      </g>
    {:else}
      {#each ears as side (side)}
        <ellipse cx={150 + side * 68} cy="136" rx="12" ry="8" fill="#ff6f9f" stroke="none" />
        {#if mood === 'rich'}
          <g transform="translate({150 + side * 38} 114)"><path class="star" d="M0 -24L7 -8L24 -7L11 4L15 21L0 12L-15 21L-11 4L-24 -7L-7 -8z" fill="#ffd05a" stroke-width="4" /></g>
        {:else}
          <path d="M{150 + side * 38 - 17} 122Q{150 + side * 38} 92 {150 + side * 38 + 17} 122" stroke-width="8" />
        {/if}
      {/each}
      <path d="M112 134Q150 146 188 134Q186 172 150 172Q114 172 112 134z" fill="#5a0f1d" /><path d="M124 159Q150 144 176 159Q168 170 150 170Q132 170 124 159z" fill="#ff6f8f" stroke="none" /><path d="M118 138Q150 148 182 138L180 147Q150 155 120 147z" fill="#fff" stroke="none" />
      {#if mood === 'rich'}<path d="M152 143.5L165 142L163.5 151L153 152z" fill="#f7a81b" stroke="none" />{/if}
    {/if}
  </svg>
</div>

<style>
  .wallet { position: relative; width: 100%; aspect-ratio: 300 / 210; }
  .wallet > img, .wallet > svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
  .inside { position: absolute; inset: 0; }
  .gray { opacity: 0; transition: opacity 500ms; }
  .drained .gray { opacity: 1; }
  svg * { transform-box: fill-box; }
  .dart { animation: dart 340ms steps(2, jump-none) infinite alternate; }
  .sweat { animation: drip 700ms ease-in infinite; }
  .tear { animation: drip 520ms ease-in infinite; }
  .river { transform-origin: 0% 40%; animation: gush 200ms ease-in-out infinite alternate; }
  .pour { transform-origin: 0 0; animation: pour 420ms ease-in; }
  .sob { animation: sob 150ms ease-in-out infinite alternate; }
  .sob > path { transform-origin: 50% 100%; }
  .star { transform-origin: 50% 50%; animation: twinkle 420ms ease-in-out infinite alternate; }
  @keyframes dart { from { transform: translateX(-4px); } to { transform: translateX(4px); } }
  @keyframes drip { 0% { opacity: 0; transform: translateY(-10%) scale(0.4); } 25% { opacity: 1; transform: none; } 80% { opacity: 1; } 100% { opacity: 0; transform: translateY(260%); } }
  @keyframes pour { from { transform: scale(0.5, 0.05); } }
  @keyframes gush { from { transform: scale(0.95, 0.92); } to { transform: scale(1.03, 1.06); } }
  @keyframes sob { from { transform: translateY(-1px) scaleY(0.94); } to { transform: translateY(2px) scaleY(1.05); } }
  @keyframes twinkle { from { transform: scale(0.88) rotate(-10deg); } to { transform: scale(1.12) rotate(10deg); } }
  @media (prefers-reduced-motion: reduce) {
    .wallet svg :global(*) { animation: none !important; }
  }
</style>
