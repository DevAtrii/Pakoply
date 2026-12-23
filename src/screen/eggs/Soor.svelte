<script lang="ts">
  import Actor from './Actor.svelte';
  import { again, between, cues, once, swing } from './kit';
  import { PAINT } from './paint';

  /** The real important people of the capital: a boar family with its own escort. The smallest one wants to know who is watching. */
  const [LOOK, NOSE, SNEEZE] = [2700, 3160, 3980];
  $effect(() =>
    cues([
      [0, 'shake', { until: 2500, gain: 0.35, pitch: 0.7 }], [240, 'whistle', { gain: 0.7 }], [760, 'whistle', { gain: 0.6, pitch: 1.15 }], ...Array.from({ length: 14 }, (_, i) => [900 + i * 120, 'hop', { gain: 0.35, pitch: 0.6 + (i % 3) * 0.15 }] as const),
      [LOOK, 'chappal', { gain: 0.4, pitch: 1.6 }], [NOSE, 'hit-glass', { gain: 0.7, pitch: 0.7 }], [NOSE + 260, 'tick', { gain: 0.5 }], [NOSE + 470, 'tick', { gain: 0.5, pitch: 1.2 }], [SNEEZE, 'tamatar', { pitch: 1.3 }], [SNEEZE + 140, 'whoosh', { pitch: 1.6 }],
    ]),
  );
  type Coat = readonly [string, string, string];
  const DAD: Coat = ['#6b5a52', '#463833', '#8f7b70'];
  const MUM: Coat = ['#8a6a55', '#5e4433', '#ab8a72'];
  const KID: Coat = ['#c98a52', '#97602f', '#e8b07a'];
</script>

{#snippet leg(x: number, y: number, tone: Coat, ms: number, shift: number, far: boolean)}
  <g transform="translate({x} {y})"><g {@attach again({ turn: [[0, -36], [ms / 2, 34], [ms, -36]] }, { shift })}>
    <path d="M-15-14q-3 34 2 52h20q7-24 6-52z" fill={tone[far ? 1 : 0]} /><g transform="translate(-1 36)"><g {@attach again({ turn: [[0, 8], [ms * 0.25, 4], [ms / 2, 14], [ms * 0.75, 62], [ms, 8]] }, { shift })}><path d="M-10-4l2 34H9l2-34z" fill={tone[1]} /><path d="M-10 28h20l5 14h-12l-2-6-2 6h-13z" fill="#2a2523" /></g></g>
  </g></g>
{/snippet}

<!-- One boar, 330 wide, running to the right -->
{#snippet boar(tone: Coat, ms: number, kind: 'dad' | 'mum' | 'kid')}
  {const kid = $derived(kind === 'kid')}
  <ellipse cx="170" cy="226" rx="120" ry="9" fill="#14110f" opacity="0.35" stroke="none" />
  <g {@attach again({ move: [[0, [0, 0]], [ms / 4, [0, -11], 'out'], [ms / 2, [0, 0], 'in']], turn: [[0, -2], [ms / 4, 2], [ms / 2, -2]] })} style="transform-origin: 170px 200px">
    {@render leg(112, 150, tone, ms, 0.5, true)}{@render leg(226, 156, tone, ms, 0.05, true)}
    <g {@attach swing('turn', ms, -24, 24)} style="transform-origin: 44px 96px"><path d="M46 98Q14 84 20 60" stroke-width="12" /><path d="M46 98Q14 84 20 60" stroke={tone[0]} stroke-width="4" /><path d="M20 66q-18-10-10-30 12 6 16 10 8-10 10 4 0 14-16 16z" fill="#2a2523" /></g>
    <!-- Body, with the back that bristles -->
    <path d="M40 130Q30 60 110 46q70-20 140 6 40 26 34 76-10 44-70 52-60 10-120-2-48-8-54-48z" fill={tone[0]} /><path d="M40 132q20 26 90 28 80 0 154-32-10 44-70 52-60 10-120-2-48-8-54-46z" fill={tone[1]} stroke="none" /><path d="M70 82q20-20 50-24" stroke={tone[2]} stroke-width="8" />
    {#if kid}<g stroke="#fff0d2" stroke-width="9"><path d="M62 96q60-30 150-24M54 120q80-26 170-18M66 144q70-10 140-8" /></g>{/if}
    <path d="M40 130Q30 60 110 46q70-20 140 6 40 26 34 76-10 44-70 52-60 10-120-2-48-8-54-48z" />
    {#if !kid}<path d="M66 70l-4-22 18 10 2-24 18 14 6-24 16 18 10-22 14 20 14-20 10 22 16-16 6 22 18-10 0 24 16-2-8 18Q160 30 66 70z" fill="#2a2523" /><path d="M96 152l-6 10M124 158l-6 10M196 158l-4 10M84 112l-8 8M150 126l-8 8" stroke={tone[2]} stroke-width="4" />{/if}
    {@render leg(92, 152, tone, ms, 0, false)}{@render leg(206, 156, tone, ms, 0.55, false)}
    <!-- Head -->
    <g {@attach swing('turn', ms, -4, 5)} style="transform-origin: 240px 100px">
      <path d="M228 62l-18-46 50 26z" fill={tone[1]} /><path d="M214 72q14-40 64-34 34 6 50 40l44 26q12 12 4 28-10 14-30 10l-52 2q-60 10-80-30-6-22 0-42z" fill={tone[0]} /><path d="M222 126q40 8 86-6l66-12q8 12 2 24-10 14-30 10l-52 2q-50 8-72-18z" fill={tone[1]} stroke="none" /><path d="M248 56q18-8 34-4" stroke={tone[2]} stroke-width="7" /><path d="M214 72q14-40 64-34 34 6 50 40l44 26q12 12 4 28-10 14-30 10l-52 2q-60 10-80-30-6-22 0-42z" />
      <path d="M362 98q22 2 24 22 0 20-18 24-16-2-18-24 0-18 12-22z" fill="#e59aa8" /><ellipse cx="366" cy="114" rx="4" ry="6" fill="#5b1420" stroke="none" /><ellipse cx="372" cy="130" rx="4" ry="5" fill="#5b1420" stroke="none" />
      <path d="M250 50L250-2l44 44z" fill={tone[0]} /><path d="M260 40l0-24 18 24z" fill="#e59aa8" stroke-width="3" />
      <path d="M296 136q20 14 44 2" stroke-width="4.5" />
      {#if kind === 'dad'}
        <path d="M316 138q-2-30 16-36 0 18 6 34zM344 138q6-22 20-24-6 14-8 24z" fill="#fff6da" stroke-width="4" /><path d="M270 66h64l2 10q0 18-16 18-14-2-16-16l-6-2q-4 18-18 18-14-2-16-18z" fill="#14110f" /><path d="M276 72l10 12M312 74l10 12" stroke="#fff" /><path d="M270 70l-30-8" stroke-width="7" />
      {:else}
        <circle cx="290" cy="76" r={kid ? 17 : 13} fill="#fff" /><circle cx="295" cy="77" r={kid ? 8 : 6} fill="#14110f" stroke="none" /><circle cx="292" cy="73" r="3" fill="#fff" stroke="none" /><path d="M272 58q16-10 32-2" stroke-width="6" />{#if !kid}<path d="M302 68l12-6M304 76l13-1M300 62l8-10" /><path d="M320 138q2-16 12-18 0 10 4 18z" fill="#fff6da" stroke-width="3.5" />{/if}
      {/if}
    </g>
    {#if kind === 'dad'}
      <!-- Garland, and the sash of an office nobody knows -->
      <g>{#each Array(10) as _, i (i)}<circle cx={232 - Math.sin((i / 9) * Math.PI) * 26 + i * 3} cy={62 + i * 13} r="12" fill={i % 3 === 1 ? PAINT.red[0] : PAINT.gold[0]} stroke-width="4" />{/each}</g><path d="M96 48q-6 70 26 132l26 0q-34-66-26-136z" fill={PAINT.green[0]} /><path d="M112 48q-6 70 26 132" stroke={PAINT.gold[0]} stroke-width="5" /><circle cx="112" cy="116" r="15" fill={PAINT.gold[0]} /><path d="M112 107l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill={PAINT.red[0]} stroke-width="2.5" />
    {:else if kind === 'mum'}
      <path d="M240 34q-40-18-84 6-60 40-96 40 40 34 104 10 50-10 84-28z" fill={PAINT.pink[0]} /><path d="M70 82q54 14 100-10M156 40q40-18 84-6" stroke={PAINT.gold[0]} stroke-width="6" />
      <g {@attach swing('turn', ms, -14, 14)} style="transform-origin: 150px 96px"><path d="M128 100q22-36 44 0" stroke-width="13" /><path d="M128 100q22-36 44 0" stroke={PAINT.gold[0]} stroke-width="5" /><path d="M112 100h76l8 58h-92z" fill={PAINT.teal[0]} /><path d="M168 100h20l8 58h-26z" fill={PAINT.teal[1]} stroke="none" /><path d="M112 100h76l8 58h-92z" /><path d="M120 98l6-26 14 24M150 98l12-30 10 30" fill={PAINT.green[0]} stroke-width="4" /><path d="M140 118h20v22h-20z" fill={PAINT.gold[0]} stroke-width="4" /></g>
    {/if}
  </g>
{/snippet}
{#snippet dust(x: number)}{#each [0, 1, 2] as i (i)}<path d="M{x} 214q-16-2-12-18 8-14 24-8 12-14 26 0 16 2 10 18-6 10-18 8z" fill="#fff3da" stroke-width="4" {@attach again({ move: [[0, [0, 0]], [380, [-70, -34]]], size: [[0, 0.4], [380, 1.3]], fade: [[0, 1], [380, 0]] }, { shift: i / 3 })} style="transform-origin: {x + 20}px 210px" />{/each}{/snippet}

<!-- The escort clears the way -->
<Actor w={390} h={230} at="left: 0; bottom: calc(var(--floor) - 0.4em); scale: 0.55; transform-origin: 0 100%" {@attach once({ move: [[0, '-30em 0'], [520, '40cqw 0', 'out'], [900, '44cqw 0', 'line'], [1700, '112cqw 0', 'in']] })}>
  {@render dust(20)}{@render boar(KID, 210, 'kid')}
  <g {@attach swing('move', 105, [0, 0], [0, -9])}><path d="M222 42h52v-12h-52z" fill="#2a2523" /><path d="M228 30q0-34 20-34t20 34z" fill="#2f7bff" /><path d="M236 20q0-12 8-14" stroke="#fff" /><path d="M248-4L176-70h144z" fill="#8fd0ff" stroke="none" {@attach again({ fade: [[0, 0.15], [320, 0.75], [640, 0.15]], turn: [[0, -36], [320, 36], [640, -36]] })} style="transform-origin: 248px 18px" /><path d="M366 142q20-4 28 8l18-4v18l-22 2q-12 6-22-4z" fill={PAINT.gold[0]} /></g>
</Actor>

<!-- Father, mother, and most of the children -->
<Actor w={390} h={230} at="left: 0; bottom: calc(var(--floor) - 0.6em); scale: 1.18; transform-origin: 0 100%" {@attach once({ move: [[820, '-50em 0'], [2420, '106cqw 0', 'line']] })}>{@render dust(-10)}{@render boar(DAD, 330, 'dad')}</Actor>
<Actor w={390} h={230} at="left: 0; bottom: calc(var(--floor) - 0.6em); scale: 0.96; transform-origin: 0 100%" {@attach once({ move: [[1200, '-42em 0'], [2760, '106cqw 0', 'line']] })}>{@render dust(-10)}{@render boar(MUM, 290, 'mum')}</Actor>
{#each [0, 1, 2] as i (i)}
  <Actor w={390} h={230} at="left: 0; bottom: calc(var(--floor) - 0.6em); scale: {0.46 - i * 0.03}; transform-origin: 0 100%" {@attach once({ move: [[1540 + i * 190, '-20em 0'], [2960 + i * 190, '106cqw 0', 'line']] })}><g {@attach swing('move', 420, [0, 0], [0, -26], { shift: i * 0.3 })}>{@render dust(20)}{@render boar(KID, 190 + i * 15, 'kid')}</g></Actor>
{/each}

<!-- The last one stops. Somebody is looking at us. -->
<Actor w={390} h={230} at="left: 0; bottom: calc(var(--floor) - 0.6em); scale: 0.5; transform-origin: 0 100%" {@attach once({ move: [[1900, '-22em 0'], [LOOK, '44cqw 0', 'out']], fade: [[LOOK + 130, 1], [LOOK + 131, 0, 'cut']] })}>{@render dust(20)}{@render boar(KID, 200, 'kid')}</Actor>
<div class="near" {@attach once({ fade: [[LOOK + 129, 0], [LOOK + 130, 1, 'cut']], size: [[LOOK + 130, 0.34], [LOOK + 230, [0.4, 0.3]], [LOOK + 330, 0.36], [NOSE, 1.12, 'in'], [NOSE + 120, 1], [SNEEZE - 330, 1], [SNEEZE - 60, 1.12], [SNEEZE, 0.9, 'in'], [SNEEZE + 200, 0.7, 'out'], [SNEEZE + 480, 0.36, 'in']], move: [[LOOK + 330, [0, 16]], [NOSE, [0, 0], 'in'], [SNEEZE - 330, [0, 0]], [SNEEZE - 60, [0, -4]], [SNEEZE, [0, 3], 'in'], [SNEEZE + 200, [2, 8], 'out'], [SNEEZE + 480, '70cqw 22em', 'in']], turn: [[SNEEZE + 60, 0], [SNEEZE + 480, 300, 'in']] })}>
  <Actor w={480} h={470} at="left: -24em; top: -23.5em">
    <path d="M110 160Q40 130 60 20q84 6 112 80zM370 160q70-30 50-140-84 6-112 80z" fill={KID[0]} /><path d="M112 130q-34-26-30-80 44 14 60 56zM368 130q34-26 30-80-44 14-60 56z" fill="#e59aa8" />
    <path d="M240 60q160 0 180 170 0 200-180 210T60 230Q80 60 240 60z" fill={KID[0]} /><path d="M420 230q0 200-180 210 110-40 122-170 0-120-54-196 98 40 112 156z" fill={KID[1]} stroke="none" /><g stroke="#fff0d2" stroke-width="17"><path d="M206 74q-10 40-4 74M274 74q10 40 4 74M150 98q-22 34-20 58M330 98q22 34 20 58" /></g><path d="M240 60q160 0 180 170 0 200-180 210T60 230Q80 60 240 60z" />
    <path d="M216 62l8-34 16 24 14-28 10 34z" fill={KID[1]} />
    <g fill="#e4382b" opacity="0.3" stroke="none"><ellipse cx="102" cy="280" rx="28" ry="18" /><ellipse cx="378" cy="280" rx="28" ry="18" /></g>
    <!-- Eyes: huge, then shut tight for the sneeze -->
    <g {@attach once({ fade: [[SNEEZE - 300, 1], [SNEEZE - 299, 0, 'cut'], [SNEEZE + 60, 0], [SNEEZE + 61, 1, 'cut']] })}><g {@attach again({ size: [[0, 1], [60, [1, 0.08]], [130, 1], [520, 1]] }, { from: NOSE + 200, until: SNEEZE - 300 })} style="transform-origin: 240px 200px"><circle cx="150" cy="204" r="50" fill="#fff" /><circle cx="330" cy="204" r="50" fill="#fff" /><g {@attach again({ move: [[0, [0, 6]], [360, [0, 6]], [400, [-12, -2], 'both'], [700, [-12, -2]], [740, [12, -2], 'both'], [1040, [12, -2]]] }, { from: NOSE })}><circle cx="158" cy="208" r="31" fill="#14110f" /><circle cx="322" cy="208" r="31" fill="#14110f" /><circle cx="148" cy="196" r="12" fill="#fff" stroke="none" /><circle cx="312" cy="196" r="12" fill="#fff" stroke="none" /><circle cx="170" cy="220" r="5" fill="#fff" stroke="none" /><circle cx="334" cy="220" r="5" fill="#fff" stroke="none" /></g></g></g>
    <g {@attach once({ fade: [[SNEEZE - 300, 0], [SNEEZE - 299, 1, 'cut'], [SNEEZE + 60, 1], [SNEEZE + 61, 0, 'cut']] })} stroke-width="11"><path d="M116 180l62 26-62 24M364 180l-62 26 62 24" /></g>
    <path d="M104 142q30-24 70-12M376 142q-30-24-70-12" stroke-width="11" />
    <path d="M196 388q44 30 88 0-8 34-44 34t-44-34z" fill="#5b1420" /><path d="M218 408q22-10 44 0-8 14-22 14t-22-14z" fill="#e8616b" stroke="none" />
    <!-- The nose, flat on the glass -->
    <g {@attach again({ size: [[0, [1, 1]], [110, [1.1, 0.93]], [220, [1, 1]], [430, [1, 1]]] }, { from: NOSE + 120, until: SNEEZE - 300 })} style="transform-origin: 240px 306px"><path d="M240 232q104-2 106 72 0 78-106 78t-106-78q2-74 106-72z" fill="#f2a9b6" /><path d="M346 304q0 78-106 78 62-20 66-80 0-34-20-60 58 12 60 62z" fill="#cf7a8c" stroke="none" /><path d="M160 284q10-28 44-32" stroke="#ffdbe2" stroke-width="12" /><path d="M240 232q104-2 106 72 0 78-106 78t-106-78q2-74 106-72z" /><ellipse cx="204" cy="308" rx="19" ry="28" fill="#5b1420" /><ellipse cx="276" cy="308" rx="19" ry="28" fill="#5b1420" /></g>
  </Actor>
</div>
<!-- Breath on the glass -->
<Actor w={420} h={240} at="left: calc(50% - 21em); top: 41%" {@attach once({ size: [[NOSE + 100, 0.2], [NOSE + 300, 0.8], [NOSE + 480, 0.7], [NOSE + 760, 1]], fade: [[NOSE + 100, 0], [NOSE + 260, 0.5], [NOSE + 480, 0.3], [SNEEZE, 0.6], [4500, 0.35], [4750, 0]] })}><defs><radialGradient id="egg-breath"><stop offset="0" stop-color="#fff" /><stop offset="0.55" stop-color="#fff" stop-opacity="0.75" /><stop offset="1" stop-color="#fff" stop-opacity="0" /></radialGradient></defs><ellipse cx="150" cy="130" rx="150" ry="100" fill="url(#egg-breath)" stroke="none" /><ellipse cx="270" cy="130" rx="150" ry="100" fill="url(#egg-breath)" stroke="none" /></Actor>
{#each Array(12) as _, i (i)}<Actor w={50} h={50} at="left: calc(50% - 2.5em); top: 50%" {@attach once({ fade: [[SNEEZE, 0], [SNEEZE + 1, 1, 'cut'], [4550, 1], [4700, 0]], size: [[SNEEZE, 0.2], [SNEEZE + 150, between(i, 0.5, 1.4), 'out']], move: [[SNEEZE, [0, 0]], [SNEEZE + 150, [between(i * 2, -44, 44), between(i * 3, -24, 16)], 'out'], [4650, [between(i * 2, -44, 44), between(i * 3, -24, 16) + 7], 'in']] })}><path d="M25 4q20 24 0 40-20-16 0-40z" fill="#c9f0d0" stroke="#3f7a52" stroke-width="4" /></Actor>{/each}

<style>
  .near { position: absolute; left: 50%; top: 47%; width: 0; height: 0; will-change: transform; }
</style>
