<script lang="ts">
  import { held } from './held.svelte';
  /** Mehngai: a price tag that is fuller of air the sooner rents start to rise. */
  let { after, set }: { after: number | null; set: (after: number | null) => void } = $props();
  const now = held(() => after, (value) => set(value));
  const TIMES = [null, 15, 30, 45, 60, 90, 120];
  const air = $derived(now.now === null ? 0 : Math.max(0.12, 1 - (now.now - 15) / 120));

  const CORNERS = [[50, 14], [80, 38], [80, 86], [20, 86], [20, 38]];
  /** The tag's straight sides bulge outwards with air. */
  const tag = $derived(
    `M${CORNERS[0].join(' ')}${CORNERS.map(([x, y], i) => {
      const [toX, toY] = CORNERS[(i + 1) % 5];
      const [midX, midY] = [(x + toX) / 2, (y + toY) / 2];
      const out = 1 + (air * 16) / Math.hypot(midX - 50, midY - 56);
      return `Q${(50 + (midX - 50) * out).toFixed(1)} ${(56 + (midY - 56) * out).toFixed(1)} ${toX} ${toY}`;
    }).join('')}z`,
  );
</script>

<div class="set-card">
  <div class="set-head">
    <div class="set-pic">
      {#key now.now}
        <svg class="set-pop" viewBox="0 0 100 100" aria-hidden="true">
          <g class={['tag', { float: air > 0 }]} style="--size: {0.76 + air * 0.3}" stroke="#14110f" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
            <path d={tag} fill={air ? '#e4382b' : '#f7d08a'} />
            <circle cx="50" cy="29" r="5" fill="#0f2322" /><path d="M50 29Q34 14 48 4T72 6" fill="none" stroke-width="7" /><path d="M50 29Q34 14 48 4T72 6" fill="none" stroke="#fff3da" stroke-width="3" />
            {#if air}<path d="M{27 - air * 8} 62q-1-12 5-20" fill="none" stroke="#fff" stroke-width={3 + air * 3} opacity="0.75" />{/if}
            <text x="50" y="70" text-anchor="middle" stroke="none" fill={air ? '#fff3da' : '#14110f'}>Rs</text>
            {#if !air}<path d="M84 26h11L84 39h11M97 6h8l-8 9h8" stroke="#fff3da" fill="none" stroke-width="4" />{/if}
          </g>
        </svg>
      {/key}
    </div>
    <div><span class="set-name">Rents rise after</span><span class="set-big">{now.now === null ? 'Never' : `${now.now} min`}</span><span class="set-hint">{now.now === null ? 'The game may go on all night' : 'Then rents keep going up'}</span></div>
  </div>
  <div class="set-chips" role="group" aria-label="Rents rise after">
    {#each TIMES as time (time)}<button class="set-chip" data-nav aria-label={time === null ? 'Rents never rise' : `Rents rise after ${time} minutes`} aria-pressed={now.now === time} onclick={() => (now.now = time)}>{time ?? 'Never'}</button>{/each}
  </div>
</div>

<style>
  .set-chips { grid-template-columns: 1.5fr repeat(6, 1fr); }
  text { font: 400 27px var(--display); }
  .tag { transform-origin: 50px 56px; transform: scale(var(--size)); }
  @media (prefers-reduced-motion: no-preference) { .float { animation: float 2.2s ease-in-out infinite alternate; } }
  @keyframes float { from { transform: scale(var(--size)) translateY(2px) rotate(-4deg); } to { transform: scale(calc(var(--size) * 1.05)) translateY(-3px) rotate(4deg); } }
  /* Fingers need more room than a remote: two full rows of four. */
  @media (pointer: coarse) { @container card (max-width: 26em) { .set-chips { grid-template-columns: repeat(4, 1fr); } .set-chip:first-child { grid-column: span 2; } } }
</style>
