<script lang="ts">
  import { held } from './held.svelte';
  /** Minutes on a clock that fills up, or an empty wallet for playing until everyone else is broke. */
  let { minutes, set }: { minutes: number | null; set: (minutes: number | null) => void } = $props();
  const now = held(() => minutes, (value) => set(value));
  const TIMES = [20, 40, 60, 90, 120];
  /** Once round the clock is two hours. */
  const part = $derived((now.now ?? 0) / 120);
</script>

<div class="set-card">
  <div class="set-head">
    <div class="set-pic">
      {#key now.now === null}
        <svg class="set-pop" viewBox="0 0 100 100" aria-hidden="true">
          <g stroke="#14110f" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
            {#if now.now === null}
              <path d="M10 38h72q8 0 8 8v40q0 8-8 8H18q-8 0-8-8z" fill="#b5532f" /><path d="M16 38q2-22 24-24l34 4v20z" fill="#7a3420" /><path d="M24 38l4-13 40 3v10z" fill="#1c1210" />
              <path d="M56 38l-7 12 9 9-8 12 9 9-5 14" fill="none" stroke-width="5" /><path d="M66 58h28v16H66q-8-8 0-16z" fill="#f7a81b" /><circle cx="74" cy="66" r="3" fill="#fff3da" />
              <g class="moth"><path d="M44 14q-15-15-17 0-1 9 15 7M46 14Q61-1 63 13q1 9-15 8" fill="#fff3da" stroke-width="3" /><path d="M45 10v14" stroke-width="5" /></g>
            {:else}
              <path d="M22 90l10-12M78 90L68 78" stroke-width="8" /><path d="M8 28q2-18 20-20l8 8L16 36zM92 28Q90 10 72 8l-8 8 20 20z" fill="#f7a81b" /><path d="M44 10h12" stroke-width="7" />
              <circle cx="50" cy="52" r="37" fill="#e4382b" /><circle cx="50" cy="52" r="28" fill="#fff3da" />
              <circle cx="50" cy="52" r="13" fill="none" stroke="#1fa35a" stroke-width="26" stroke-linecap="butt" pathLength="1" stroke-dasharray="{part} 1" transform="rotate(-90 50 52)" class="fill" />
              <path d="M50 27v5M50 72v5M25 52h5M70 52h5" /><path d="M50 52V31" stroke-width="5" class="hand" style="rotate: {part * 360}deg" /><circle cx="50" cy="52" r="3.4" fill="#14110f" />
            {/if}
          </g>
        </svg>
      {/key}
    </div>
    <div><span class="set-name">Game time</span><span class="set-big">{now.now === null ? 'Till broke' : `${now.now} min`}</span><span class="set-hint">{now.now === null ? 'Last one with money wins' : 'Richest one wins'}</span></div>
  </div>
  <div class="set-chips" role="group" aria-label="Game time">
    {#each TIMES as time (time)}<button class="set-chip" data-nav aria-label="{time} minutes" aria-pressed={now.now === time} onclick={() => (now.now = time)}>{time}</button>{/each}
    <button class="set-chip" data-nav aria-pressed={now.now === null} onclick={() => (now.now = null)}>Till broke</button>
  </div>
</div>

<style>
  .set-chips { grid-template-columns: repeat(5, 1fr) 1.5fr; }
  .fill { transition: stroke-dasharray 0.4s cubic-bezier(0.3, 1.2, 0.5, 1); } .hand { transform-origin: 50px 52px; transition: rotate 0.4s cubic-bezier(0.3, 1.4, 0.5, 1); }
  @media (prefers-reduced-motion: no-preference) { .moth { animation: flit 2.4s ease-in-out infinite; } }
  @keyframes flit { 0%, 100% { transform: translate(0, 4px) rotate(-8deg); } 30% { transform: translate(18px, -6px) rotate(14deg); } 65% { transform: translate(-8px, -8px) rotate(-16deg); } }
  @container card (max-width: 19em) { .set-chips { grid-template-columns: repeat(3, 1fr); } }
</style>
