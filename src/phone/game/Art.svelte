<script lang="ts">
  import type { ArtId } from './art';
  /** Flat painted pictures, in the same style as VehicleIcon. They replace words wherever possible. */
  let { id }: { id: ArtId } = $props();
  const K = '#14110f';
  const C = '#fff3da';
  const M = '#f7a81b';
  const V = '#e4382b';
  const P = '#1fa35a';
  const B = '#2a5bd7';
  const R = '#e5408b';
  const petals = (count: number) => Array.from({ length: count }, (_, i) => (i * 360) / count);
</script>

{#snippet note(x: number, y: number, turn: number, face: string)}
  <g transform="translate({x} {y}) rotate({turn})"><rect x="-22" y="-12" width="44" height="24" rx="3" fill={face} /><rect x="-18.5" y="-8.5" width="37" height="17" rx="2" fill="none" stroke={C} stroke-width="1.6" /><circle r="6" fill={C} /><path d="M-2.5 -3h5M-2.5 0h5M-1 -3q3 0 2 3-1 1-3 1l3.5 3" stroke={face} stroke-width="1.3" fill="none" /></g>
{/snippet}

<svg viewBox="0 0 64 64" aria-hidden="true">
  {#if id === 'yes'}
    <path d="M9 34l15 15 31-34" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
  {:else if id === 'no'}
    <path d="M14 14l36 36M50 14L14 50" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" />
  {:else if id === 'back'}
    <path d="M26 12L8 30l18 18M10 30h28q17 0 17 20" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
  {:else if id === 'up'}
    <path d="M32 6l24 26H42v26H22V32H8z" fill="currentColor" />
  {:else if id === 'notes'}
    {@render note(30, 42, 10, '#178147')}{@render note(33, 32, -6, B)}{@render note(32, 22, -18, V)}
  {:else if id === 'wallet'}
    <path d="M6 22q0-6 6-6h38q6 0 6 6v28q0 6-6 6H12q-6 0-6-6z" fill="#8a4a1f" /><path d="M6 28h52v6H6z" fill="#5a2f17" /><path d="M42 32h18v14H42q-6 0-6-7t6-7z" fill="#c98148" /><circle cx="45" cy="39" r="3" fill={M} />
    <path d="M14 47q8-7 16 0" fill="none" stroke={C} stroke-width="3" stroke-linecap="round" /><circle cx="15" cy="40" r="2.2" fill={C} /><circle cx="28" cy="40" r="2.2" fill={C} />
    <path d="M34 9q5-8 8 0 6-6 7 2-5 6-8 1-5 4-7-3z" fill={C} /><path d="M42 12q0 5-5 6" stroke={C} stroke-width="1.5" fill="none" stroke-dasharray="2 2" />
  {:else if id === 'dice'}
    <g transform="rotate(-12 22 36)"><rect x="6" y="20" width="32" height="32" rx="7" fill={C} /><g fill={V}><circle cx="14" cy="28" r="3.4" /><circle cx="30" cy="28" r="3.4" /><circle cx="22" cy="36" r="3.4" /><circle cx="14" cy="44" r="3.4" /><circle cx="30" cy="44" r="3.4" /></g></g>
    <g transform="rotate(14 46 22)"><rect x="34" y="8" width="26" height="26" rx="6" fill={M} /><g fill={K}><circle cx="41" cy="15" r="3" /><circle cx="53" cy="27" r="3" /><circle cx="47" cy="21" r="3" /></g></g>
  {:else if id === 'phone'}
    <g transform="rotate(16 32 32)"><rect x="19" y="7" width="26" height="50" rx="6" fill={C} /><rect x="22.5" y="13" width="19" height="36" rx="2" fill={B} /><rect x="27" y="24" width="10" height="10" rx="2.5" fill={M} /></g>
    <path d="M9 20q-5 9 0 18M55 26q5 9 0 18" fill="none" stroke={M} stroke-width="4" stroke-linecap="round" />
  {:else if id === 'road'}
    <path d="M8 58q0-16 18-18t14-12-10-10 8-12h12q-8 5 2 12t2 18-20 12-10 10z" fill="#4b5563" /><path d="M16 56q2-10 14-12t16-10-6-14 2-12" fill="none" stroke={M} stroke-width="2.6" stroke-dasharray="5 4" />
  {:else if id === 'swap'}
    <path d="M8 22h34V11l16 16-16 16V32H8z" fill={R} /><path d="M56 60V50H22V40L8 51l14 12V60z" fill={M} transform="translate(0 -1)" />
  {:else if id === 'gate'}
    <path d="M6 58V22h12v36zM46 58V22h12v36z" fill={V} /><path d="M4 24q28-26 56 0v8H46q-14-12-28 0H4z" fill={M} /><path d="M9 28h6v24H9zM49 28h6v24h-6z" fill={C} opacity=".35" /><g fill={C}><circle cx="32" cy="17" r="4" /><circle cx="18" cy="22" r="2.6" /><circle cx="46" cy="22" r="2.6" /></g><path d="M8 22l4-9 4 9zM48 22l4-9 4 9z" fill={P} />
  {:else if id === 'card'}
    <g transform="rotate(-10 32 32)"><rect x="12" y="8" width="34" height="48" rx="5" fill={R} /><rect x="16" y="12" width="26" height="40" rx="3" fill="none" stroke={C} stroke-width="2" /></g><g transform="rotate(8 36 34)"><rect x="19" y="10" width="34" height="48" rx="5" fill={C} />{#each petals(8) as turn (turn)}<ellipse cx="36" cy="25" rx="4" ry="7" fill={V} transform="rotate({turn} 36 34)" />{/each}<circle cx="36" cy="34" r="5" fill={M} /></g>
  {:else if id === 'paper'}
    <path d="M12 8h30l10 10v38H12z" fill={C} /><path d="M42 8l10 10H42z" fill="#d9c49a" /><path d="M12 32h40" stroke="#d9c49a" stroke-width="2" /><path d="M25 25q0-7 7-7t7 6q0 4-5 6-2 1-2 5" fill="none" stroke={V} stroke-width="4.5" stroke-linecap="round" /><circle cx="32" cy="43" r="3" fill={V} />
  {:else if id === 'wait'}
    <path d="M12 6h40v7H12zM12 51h40v7H12z" fill={M} /><path d="M17 13h30q0 13-11 19 11 6 11 19H17q0-13 11-19-11-6-11-19z" fill={C} /><path d="M22 20h20q-3 6-10 9-7-3-10-9zM21 51q2-9 11-11 9 2 11 11z" fill={R} />
  {:else if id === 'free'}
    <circle cx="32" cy="32" r="26" fill={P} /><path d="M18 33l10 10 18-21" fill="none" stroke={C} stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
  {:else if id === 'fine'}
    <path d="M12 6h32l8 8v44l-5-4-5 4-5-4-5 4-5-4-5 4-5-4-5 4z" fill={C} /><path d="M20 18h16M20 26h22" stroke="#b99f6c" stroke-width="3" stroke-linecap="round" /><path d="M18 36h28v11H18z" fill={V} /><path d="M24 41.500h16" stroke={C} stroke-width="3.5" stroke-linecap="round" />
  {:else if id === 'chai'}
    <path d="M10 26h36l-4 26q-1 6-7 6H21q-6 0-7-6z" fill={C} /><path d="M12 33h32l-2 16q-1 5-6 5H20q-5 0-6-5z" fill="#c07a3c" /><path d="M45 31q12-2 11 8t-13 9" fill="none" stroke={C} stroke-width="5" /><path d="M20 20q-5-6 0-11M29 20q-5-6 0-13M38 20q-5-6 0-11" fill="none" stroke={M} stroke-width="3.5" stroke-linecap="round" />
  {:else if id === 'naka'}
    <path d="M10 26h6v32h-6zM48 26h6v32h-6z" fill={M} /><path d="M3 26h58v14H3z" fill={C} /><path d="M6 40l8-14h9l-8 14zM24 40l8-14h9l-8 14zM42 40l8-14h9l-8 14z" fill={V} /><path d="M24 22q0-12 8-12t8 12z" fill={B} /><path d="M21 21h22v5H21z" fill={K} /><path d="M32 3v4M19 7l3 3M45 7l-3 3" stroke={M} stroke-width="3" stroke-linecap="round" />
  {:else if id === 'loadshedding'}
    <path d="M32 4q18 0 18 18 0 9-7 15-2 2-2 6H23q0-4-2-6-7-6-7-15Q14 4 32 4z" fill="#5d7a77" /><path d="M23 45h18v5H23zM25 52h14v5H25z" fill="#a9b7b5" /><path d="M25 26l5 6 4-8 5 7" fill="none" stroke="#2c4644" stroke-width="2.6" /><path d="M8 8l48 48" stroke={V} stroke-width="6" stroke-linecap="round" />
  {:else if id === 'rishta'}
    <circle cx="32" cy="24" r="16" fill="#e0a070" /><path d="M10 58q0-24 8-38Q22 4 32 4t14 16q8 14 8 38z" fill={R} /><path d="M20 26q0-13 12-13t12 13q0 13-12 13T20 26z" fill="#e0a070" /><path d="M20 24q5-10 12-10t12 10q-6-5-12-5t-12 5z" fill="#c8c8cc" /><g fill="none" stroke={K} stroke-width="1.8"><circle cx="27" cy="27" r="4" /><circle cx="37" cy="27" r="4" /><path d="M31 27h2" /></g><path d="M27 34q5 4 10 0" stroke={V} stroke-width="2.5" fill="none" stroke-linecap="round" /><path d="M14 50h36" stroke={M} stroke-width="3" stroke-dasharray="3 3" />
  {:else if id === 'committee'}
    <circle cx="32" cy="34" r="25" fill={C} />{#each petals(8) as turn, i (turn)}<path d="M32 34L23.2 12.700A23 23 0 0 1 40.8 12.700z" fill={[V, M, P, B][i % 4]} transform="rotate({turn} 32 34)" />{/each}<circle cx="32" cy="34" r="6" fill={C} /><path d="M26 2h12l-6 13z" fill={K} /><path d="M28 3h8l-4 8z" fill={C} />
  {:else if id === 'stamp'}
    <path d="M24 6h16q4 0 4 6 0 5-4 9v12H24V21q-4-4-4-9 0-6 4-6z" fill="#c98148" /><path d="M12 33h40v12H12z" fill="#8a4a1f" /><path d="M10 45h44v5H10z" fill={P} /><path d="M8 57h48" stroke={P} stroke-width="4" stroke-linecap="round" stroke-dasharray="9 5" />
  {:else if id === 'build'}
    <path d="M8 58V34h16v24zM40 58V14h16v44z" fill={B} /><path d="M22 58V24h20v34z" fill={M} /><path d="M20 24h24v-5H20zM6 34h16v-4H6zM42 14h16v-5H42z" fill={V} /><g fill={C}><path d="M26 30h5v6h-5zM34 30h5v6h-5zM26 40h5v6h-5zM34 40h5v6h-5zM12 40h7v6h-7zM46 20h6v6h-6zM46 31h6v6h-6zM46 42h6v6h-6zM29 50h7v8h-7z" /></g>
  {:else if id === 'sell'}
    <path d="M30 6h24v24L30 56 6 32z" fill={M} /><circle cx="45" cy="16" r="4.5" fill={K} /><path d="M21 30l13 13M27 25l13 13" stroke={K} stroke-width="3.5" stroke-linecap="round" />
  {:else if id === 'qabza'}
    <path d="M19 30V20q0-14 13-14t13 14v10" fill="none" stroke="#c8d0d8" stroke-width="7" /><rect x="10" y="28" width="44" height="31" rx="6" fill={V} /><path d="M10 34h44v4H10zM10 50h44v4H10z" fill={M} /><circle cx="32" cy="42" r="5.5" fill={K} /><path d="M29.5 43h5l1.5 9h-8z" fill={K} />
  {:else if id === 'trade'}
    <path d="M6 20h36V9l17 17-17 17V32H6z" fill={C} /><path d="M58 47H26v-8L10 50l16 12v-7h32z" fill={M} />
  {:else if id === 'shake'}
    <path d="M2 22l14-7 8 26-13 7z" fill={B} /><path d="M62 22l-14-7-8 26 13 7z" fill={V} /><path d="M16 20l12-3 8 3 12-1 3 18-8 6-10 9q-3 2-6-1L13 38z" fill="#e0a070" /><path d="M28 17l-7 12q4 5 9 0l3-4 13 14 4-3-2-16-12 1z" fill="#c98148" /><path d="M24 50l5-5M30 53l5-5M36 50l4-4" stroke="#8a4a1f" stroke-width="2" stroke-linecap="round" />
  {:else if id === 'boli'}
    <path d="M14 38h11l4 18q-6 5-11 0z" fill="#8a4a1f" /><path d="M9 24h14L49 9v46L23 40H9q-5 0-5-5v-6q0-5 5-5z" fill={V} /><path d="M9 24h7v16H9q-5 0-5-5v-6q0-5 5-5z" fill={B} /><path d="M47 7h7v50h-7z" fill={M} /><g transform="translate(35 32)">{#each petals(6) as turn (turn)}<circle cx="0" cy="-5.500" r="3" fill={C} transform="rotate({turn})" />{/each}<circle r="3" fill={M} /></g><path d="M58 20q6 12 0 24" fill="none" stroke={C} stroke-width="4" stroke-linecap="round" />
  {:else if id === 'crowd'}
    <path d="M1 56q0-19 13-19t13 19z" fill={B} /><circle cx="14" cy="28" r="8.500" fill="#c98148" /><path d="M37 56q0-19 13-19t13 19z" fill={R} /><circle cx="50" cy="28" r="8.500" fill="#e0a070" /><path d="M44 46L51 17" stroke="#8a5533" stroke-width="7" stroke-linecap="round" /><path d="M14 62q0-23 18-23t18 23z" fill={P} /><circle cx="32" cy="28" r="11" fill="#8a5533" /><path d="M21 27q0-12 11-12t11 12q-11-6-22 0z" fill={K} /><g transform="translate(51 11) rotate(-14) scale(.52)">{@render note(0, 0, 0, V)}</g>
  {:else if id === 'clock'}
    <circle cx="32" cy="35" r="24" fill={C} /><circle cx="32" cy="35" r="24" fill="none" stroke={V} stroke-width="6" /><path d="M32 21v14l9 7" fill="none" stroke={K} stroke-width="5" stroke-linecap="round" stroke-linejoin="round" /><path d="M8 14l9-9M56 14l-9-9" stroke={M} stroke-width="7" stroke-linecap="round" />
  {:else if id === 'crown'}
    <path d="M6 18l14 12L32 8l12 22 14-12-5 32H11z" fill={M} /><path d="M11 50h42v7H11z" fill={V} /><g fill={R}><circle cx="6" cy="16" r="4.5" /><circle cx="32" cy="7" r="4.5" /><circle cx="58" cy="16" r="4.5" /></g><circle cx="32" cy="40" r="5" fill={C} />
  {:else if id === 'broke'}
    <path d="M8 40q0 18 24 18t24-18z" fill="#8b929c" /><path d="M4 36h56v6H4z" fill="#c8d0d8" /><ellipse cx="32" cy="34" rx="22" ry="7" fill={C} /><ellipse cx="32" cy="27" rx="19" ry="6" fill={M} /><ellipse cx="32" cy="21" rx="16" ry="5" fill={C} /><circle cx="14" cy="26" r="6" fill="#d5f0ff" /><circle cx="50" cy="22" r="7" fill="#d5f0ff" /><circle cx="44" cy="12" r="4" fill="#d5f0ff" /><path d="M20 50h24" stroke="#5a6470" stroke-width="3" stroke-linecap="round" />
  {:else if id === 'think'}
    <path d="M12 8h40q8 0 8 8v18q0 8-8 8H34L20 55V42h-8q-8 0-8-8V16q0-8 8-8z" fill={C} /><g fill={B}><circle cx="19" cy="25" r="4.5" /><circle cx="32" cy="25" r="4.5" /><circle cx="45" cy="25" r="4.5" /></g>
  {:else if id === 'eye'}
    <path d="M2 32Q32-2 62 32 32 66 2 32z" fill={C} /><circle cx="32" cy="32" r="13" fill={B} /><circle cx="32" cy="32" r="6" fill={K} /><circle cx="37" cy="27" r="3" fill={C} />
  {:else if id === 'hand'}
    <g transform="rotate(-18 32 60)"><rect x="18" y="12" width="26" height="38" rx="4" fill={V} /></g><rect x="19" y="10" width="26" height="38" rx="4" fill={M} /><g transform="rotate(18 32 60)"><rect x="20" y="12" width="26" height="38" rx="4" fill={P} /><path d="M25 18h16v5H25z" fill={C} /></g><path d="M10 48q22-9 44 0l-4 14H14z" fill="#e0a070" />
  {:else if id === 'board'}
    <path d="M6 12l52-4v44L6 56z" fill={P} /><path d="M14 44q-3-16 10-15t11-6 14-5 1 20-14 6-10 2-12-2z" fill="none" stroke={K} stroke-width="8.5" stroke-linejoin="round" /><path d="M14 44q-3-16 10-15t11-6 14-5 1 20-14 6-10 2-12-2z" fill="none" stroke={C} stroke-width="5" stroke-dasharray="5 2.2" /><circle cx="42" cy="17" r="5" fill={V} />
  {:else if id === 'pause'}
    <circle cx="32" cy="32" r="28" fill={C} /><path d="M20 18h9v28h-9zM35 18h9v28h-9z" fill={V} />
  {:else if id === 'tamatar'}
    <path d="M32 16Q56 8 58 32 58 58 32 58T6 32Q8 8 32 16z" fill={V} /><path d="M14 30q1-8 8-9" fill="none" stroke="#ff9a8a" stroke-width="5" stroke-linecap="round" /><path d="M32 19l-15 4 6-9-8-5 12 1 5-7 4 7 13-1-9 6 7 8z" fill={P} />
  {:else if id === 'phool'}
    <path d="M32 40q-2 12 2 22" stroke={P} stroke-width="5" fill="none" stroke-linecap="round" /><path d="M34 56q10-12 18-8-4 10-18 8z" fill={P} />{#each petals(10) as turn (turn)}<ellipse cx="32" cy="12" rx="7" ry="10" fill={turn % 72 ? R : '#ff7fb4'} transform="rotate({turn} 32 26)" />{/each}<circle cx="32" cy="26" r="9" fill={M} /><circle cx="32" cy="26" r="4" fill="#d98d0b" />
  {:else if id === 'taali'}
    <g transform="rotate(-24 24 44)"><path d="M14 60V30q0-4 4-4V16q0-4 3.5-4t3.5 4v-4q0-4 3.5-4t3.5 4v5q0-4 3.5-4t3.5 4v16l5-5q4-3 6 0t-2 7L38 52v8z" fill="#c98148" /></g>
    <g transform="rotate(8 40 44)"><path d="M22 62V32q0-4 3.5-4V18q0-4 3.5-4t3.5 4v-3q0-4 3.5-4t3.5 4v4q0-4 3.5-4t3.5 4v17l4-4q4-3 6 0t-2 7L46 54v8z" fill="#f0b884" /><path d="M32.5 20v14M39.5 19v15" stroke="#c98148" stroke-width="1.8" /></g>
    <path d="M10 14L5 8M22 7V1M54 12l5-6" stroke={M} stroke-width="4.5" stroke-linecap="round" />
  {:else if id === 'chappal'}
    <g transform="rotate(28 32 32)"><path d="M22 6q12-6 20 2 6 8 1 22-2 7 0 14 2 14-11 16-14 0-13-16 1-7-1-14-4-16 4-24z" fill="#5a2f17" /><path d="M24 9q9-5 16 1 5 7 1 19-2 8 0 15 1 11-9 13-10-1-10-13 1-8-1-15-3-14 3-20z" fill={B} /><path d="M32 14q-14 6-13 24M32 14q14 6 12 24" fill="none" stroke={M} stroke-width="6.5" stroke-linecap="round" /><circle cx="32" cy="15" r="4.5" fill={V} /></g>
  {:else if id === 'lahore'}
    <path d="M34 4l20 20-24 22L10 22z" fill="currentColor" /><path d="M34 4l-4 42M10 22l44 2" stroke="#fff" stroke-width="2.5" opacity=".7" /><path d="M30 46q-10 4-4 9t-8 7" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" />
  {:else if id === 'karachi'}
    <path d="M30 4v34H8q4-22 22-34zM35 12q14 10 18 26H35z" fill="currentColor" /><path d="M4 42h56q-4 10-12 10H16Q8 52 4 42z" fill="currentColor" /><path d="M4 58q7-5 14 0t14 0 14 0 14 0" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
  {:else if id === 'faisalabad'}
    <path d="M32 2l10 12H22zM20 16h24v24H20zM16 42h32v5H16zM20 49h24v13h-8v-5q0-4-4-4t-4 4v5h-8z" fill="currentColor" /><circle cx="32" cy="28" r="8.5" fill="#fff" /><path d="M32 23v5l4 3" fill="none" stroke={K} stroke-width="2.6" stroke-linecap="round" />
  {:else if id === 'multan'}
    <path d="M30 14Q52 10 56 32q2 24-20 28Q12 62 8 42q-2-22 22-28z" fill="currentColor" /><path d="M32 14q2-10 20-10-2 14-20 10z" fill="currentColor" /><path d="M17 40q2-12 12-15" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7" /><path d="M30 15q0-5-4-9" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
  {:else}
    <path d="M2 54L22 18l10 17 8-12 22 31z" fill="currentColor" /><path d="M22 18l-6 11 6-3 5 4 1-3z" fill="#fff" opacity=".8" /><path d="M50 32l8 14h-5l7 12H40l7-12h-5z" fill="currentColor" stroke="#fff" stroke-width="1.5" />
  {/if}
</svg>

<style>
  svg { display: block; width: 100%; height: 100%; overflow: visible; }
</style>
