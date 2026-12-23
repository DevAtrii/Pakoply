<script lang="ts" module>
  export type Eyes = 'open' | 'wide' | 'angry' | 'half' | 'shut' | 'happy' | 'squeeze' | 'dizzy';
  export type Mouth = 'yell' | 'grin' | 'smirk' | 'clench' | 'oh' | 'sick' | 'flat' | 'gap' | 'frown' | 'none';
  export type Stache = 'thick' | 'curl' | 'thin' | 'walrus' | 'none';
</script>

<script lang="ts">
  import { INK, SKIN } from './paint';
  /** A head without hair, about 100 wide and 124 high, with its middle at 0 0. `brow` turns the brows: above 0 is angry, below 0 is worried. */
  let { skin = 'tan', eyes = 'open', mouth = 'grin', stache = 'none', brow = 0, lift = 0, hair = '#2b1d16', look = [0, 0], stubble = false, old = false, bare = false }: {
    skin?: keyof typeof SKIN; eyes?: Eyes; mouth?: Mouth; stache?: Stache; brow?: number; lift?: number; hair?: string; look?: [number, number]; stubble?: boolean; old?: boolean; bare?: boolean;
  } = $props();
  const [base, dark, light] = $derived(SKIN[skin]);
  const round = $derived(eyes === 'wide' ? 17 : 13.5);
</script>

{#if !bare}
  <!-- Ears, skull, shadow side, shine -->
  {#each [-1, 1] as side (side)}
    <g transform="scale({side} 1)"><path d="M44-10q20-10 21 8 0 17-19 20z" fill={side > 0 ? dark : base} /><path d="M50 0q8-4 8 4-1 5-7 7" stroke-width="3" /></g>
  {/each}
  <path d="M-48-14Q-52-62 0-62T48-14L47 18Q42 62 0 62T-47 18Z" fill={base} />
  <path d="M46-20q3 20 1 38-5 44-47 44 30-12 33-48 1-22-6-44z" fill={dark} stroke="none" />
  <ellipse cx="-26" cy="-38" rx="12" ry="7" fill={light} stroke="none" transform="rotate(-32 -26 -38)" />
  {#if stubble}<path d="M-46 16q4 45 46 45t46-45q-14 6-18 22-28-14-56 0-6-16-18-22z" fill={INK} opacity="0.26" stroke="none" />{/if}
  <path d="M-48-14Q-52-62 0-62T48-14L47 18Q42 62 0 62T-47 18Z" />
  <g fill="#e4382b" opacity="0.28" stroke="none"><ellipse cx="-32" cy="16" rx="11" ry="7" /><ellipse cx="32" cy="16" rx="11" ry="7" /></g>
{/if}
{#if old}<g stroke-width="2.5" stroke={dark}><path d="M-22-48q22-7 44 0M-18-40q18-5 36 0" /><path d="M-44-4l-8-4M-43 2l-9 1M44-4l8-4M43 2l9 1" /></g>{/if}

<!-- Eyes -->
{#each [-1, 1] as side (side)}
  <g transform="translate({side * 19} -8)">
    {#if eyes === 'shut'}<path d="M-12 0q12 9 24 0" stroke-width="4.5" />
    {:else if eyes === 'happy'}<path d="M-12 4q12-17 24 0" stroke-width="5" />
    {:else if eyes === 'squeeze'}<path d="M{side * 10}-10L{side * -8} 0 {side * 10} 9" stroke-width="5" />
    {:else}
      <path d="M-15 10q15 12 30 0" stroke={dark} stroke-width="3.5" />
      <ellipse rx={round} ry={round * 1.08} fill="#fffdf6" stroke-width="3.5" />
      {#if eyes === 'dizzy'}<path d="M0 0q3-4 5 0t-5 6-9-5 7-11 12 7" stroke-width="3" />
      {:else}
        <circle cx={look[0]} cy={look[1]} r={eyes === 'wide' ? 4 : 6.4} fill={INK} stroke="none" /><circle cx={look[0] - 2} cy={look[1] - 2.6} r={eyes === 'wide' ? 1.4 : 2.3} fill="#fff" stroke="none" />
      {/if}
      {#if eyes === 'angry'}<path d="M{side * -17}-1L{side * 17}-13V-19H{side * -17}z" fill={dark} stroke-width="3" />
      {:else if eyes === 'half'}<path d="M-15-2q15-3 30 0-1-15-15-15T-15-2z" fill={dark} stroke-width="3" />{/if}
    {/if}
    <path d="M-15-2q15-9 30 0" transform="translate(0 {-19 - lift}) rotate({side * -brow})" stroke={hair} stroke-width="8" />
  </g>
{/each}

<!-- Mouth -->
{#if mouth === 'yell'}
  <path d="M-25 31q25-10 50 0 5 30-25 31T-25 31z" fill="#5b1420" /><path d="M-20 32q20-7 40 0l-2 7q-18-5-36 0z" fill="#fffdf6" stroke-width="2.5" /><path d="M-15 54q4-10 15-6 12-4 15 6-15 9-30 0z" fill="#e8616b" stroke="none" />
{:else if mouth === 'grin' || mouth === 'gap'}
  <path d="M-28 28q28 10 56 0-4 27-28 27T-28 28z" fill="#5b1420" /><path d="M-26 30q26 9 52 0-1 8-5 12-21 6-42 0-4-5-5-12z" fill="#fffdf6" stroke-width="2.5" /><path d="M-13 34v9M0 35v9M13 34v9" stroke-width="2" />{#if mouth === 'gap'}<path d="M1 35h11v10H1z" fill="#5b1420" stroke="none" />{/if}
{:else if mouth === 'smirk'}<path d="M-16 38q18 9 34-6M20 28q4 4 1 9" stroke-width="4.5" />
{:else if mouth === 'clench'}<path d="M-26 32q7-6 13 0t13 0 13 0 13 0v15q-7 6-13 0t-13 0-13 0-13 0z" fill="#fffdf6" /><path d="M-26 40q7-4 13 0t13 0 13 0 13 0M-13 31v16M0 31v16M13 31v16" stroke-width="2.5" />
{:else if mouth === 'oh'}<ellipse cy="40" rx="11" ry="14" fill="#5b1420" /><path d="M-7 47q7-6 14 0" stroke="#e8616b" stroke-width="5" />
{:else if mouth === 'sick'}<path d="M-24 38q6-8 12 0t12 0 12 0 12 0" stroke-width="5" /><path d="M-40 26q-10 14 4 22M40 26q10 14-4 22" stroke-width="3.5" />
{:else if mouth === 'flat'}<path d="M-17 38h34" stroke-width="5" />
{:else if mouth === 'frown'}<path d="M-20 44q20-15 40 0" stroke-width="5" />{/if}

<!-- Nose, then the moustache over the lip -->
<path d="M-7-2q-1 7-7 11-7 8 1 14 13 6 27-1 8-6 1-14-6-4-6-10z" fill={base} stroke="none" /><path d="M9-2q0 6 6 10 7 8-1 14-6 3-11 3 9-6 5-15-2-6 1-12z" fill={dark} stroke="none" /><ellipse cx="-5" cy="12" rx="4.5" ry="3.4" fill={light} stroke="none" />
<path d="M-14 9q-7 8 1 14 13 6 27-1 8-6 1-14" stroke-width="4" />
{#if stache === 'thick'}<path d="M0 26q-9-8-20-3-10 7-20 1 0 18 21 18 14 0 19-8 5 8 19 8 21 0 21-18-10 6-20-1-11-5-20 3z" fill={hair} /><path d="M-26 30q-5 3-9 2M-12 29q-5 5-11 6M26 30q5 3 9 2M12 29q5 5 11 6" stroke="#ffffff50" stroke-width="2.5" />
{:else if stache === 'curl'}<path d="M0 26q-10-7-22 0-10 6-18 0-9-8-15 1-4 9 4 11-2-6 4-5 7 9 25 8 17-2 22-9 5 7 22 9 18 1 25-8 6-1 4 5 8-2 4-11-6-9-15-1-8 6-18 0-12-7-22 0z" fill={hair} /><path d="M-13 30q-7 5-15 5M13 30q7 5 15 5" stroke="#ffffff50" stroke-width="2.5" />
{:else if stache === 'thin'}<path d="M-1 26q-10 1-25 7M1 26q10 1 25 7" stroke={hair} stroke-width="5" />
{:else if stache === 'walrus'}<path d="M0 23q-14-7-27 3-10 9-12 23 8-4 12-1 4-6 9-1 5-6 9 0 5-6 9 0 4-6 9 0 5-5 9 1 5-3 12 1-2-14-12-23-9-10-18-3z" fill={hair} /><path d="M-20 31q-4 5-6 10M-8 30l-3 11M20 31q4 5 6 10M8 30l3 11" stroke={INK} opacity="0.35" stroke-width="2.5" />{/if}
