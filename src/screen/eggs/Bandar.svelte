<script lang="ts">
  import Actor from './Actor.svelte';
  import { again, between, cues, once, swing } from './kit';
  import { PAINT, type Tone } from './paint';

  /** A monkey from the hills inspects the dice, finds them tasteless, and returns them at speed. */
  const [LAND, EAR, BITE, SPY, BORED, THROW, HIT, SALUTE, GO] = [700, 1060, 1560, 2060, 2620, 2900, 3080, 3560, 3980];
  $effect(() =>
    cues([
      [0, 'whoosh', { pitch: 0.7 }], [140, 'shake', { gain: 0.5 }], [300, 'hit-wood'], [360, 'land', { gain: 0.6 }], [LAND, 'hop', { pitch: 0.7 }], [LAND + 200, 'qabza', { gain: 0.35 }], [EAR, 'shake', { until: BITE - 100, pitch: 1.2 }],
      [BITE + 90, 'hit-stone', { pitch: 1.6 }], [BITE + 260, 'hit-stone', { pitch: 1.8 }], [SPY, 'tick'], [SPY + 260, 'tick', { pitch: 1.3 }], [THROW, 'whoosh', { pitch: 1.4 }], [HIT, 'hit-glass'], [HIT + 90, 'hit-glass', { pitch: 0.8 }], [HIT + 110, 'throw', { gain: 0.6 }],
      [HIT + 330, 'drain', { gain: 0.4, pitch: 1.8 }], [SALUTE, 'taali', { gain: 0.35 }], [GO, 'whoosh', { pitch: 1.1 }],
    ]),
  );
  const FUR: Tone = ['#b98a5a', '#87602f', '#dcb384'];
  const SKIN_PINK: Tone = ['#f0a58f', '#cc7a68', '#ffd0bf'];
  type Pose = 'grab' | 'ear' | 'bite' | 'spy' | 'bored' | 'throw' | 'shrug' | 'salute';
  type Look = 'sly' | 'listen' | 'bite' | 'spy' | 'bored' | 'grr' | 'proud' | 'yell';
  const poses: [Pose, Look, number, number][] = [
    ['grab', 'sly', LAND, EAR], ['ear', 'listen', EAR, BITE], ['bite', 'bite', BITE, SPY], ['spy', 'spy', SPY, BORED], ['bored', 'bored', BORED, THROW - 60], ['throw', 'grr', THROW - 60, THROW + 330], ['shrug', 'bored', THROW + 330, SALUTE], ['salute', 'proud', SALUTE, GO],
  ];
  const during = (from: number, until: number) => once({ fade: [[Math.max(0, from - 1), 0], [from, 1, 'cut'], [until - 1, 1], [until, 0, 'cut']] });
  const PIPS: Record<number, [number, number][]> = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
</script>

<!-- A die about 70 wide, seen a little from above. One of them will not come back whole. -->
{#snippet die(x: number, y: number, turn: number, size: number, count: number, bitten = false)}
  <g transform="translate({x} {y}) rotate({turn}) scale({size})" stroke-width={5 / size}>
    <path d="M-34-22L-14-44h58q6 0 6 6v52L34 36z" fill="#d9c9a4" /><path d="M-34-22L-14-44h58q4 0 5 3L34-22z" fill="#fffdf4" /><path d="M44-34v46" stroke="#b7a57c" stroke-width="3" />
    <path d="M-38-16q0-10 10-10h54q10 0 10 10v46q0 10-10 10h-54q-10 0-10-10z" fill="#fff3da" /><path d="M36-16v46q0 10-10 10h-54q-7 0-9-5 62 0 60-59 10 2 13 8z" fill="#ecdcb4" stroke="none" />
    {#each PIPS[count] as [px, py] (`${px}${py}`)}<circle cx={-1 + px * 20} cy={7 + py * 19} r="7.5" fill={count === 1 ? PAINT.red[0] : '#14110f'} stroke="none" /><path d="M{-5 + px * 20} {4 + py * 19}q2-3 5-3" stroke="#fff" stroke-width="2" opacity="0.6" />{/each}
    {#if bitten}<path d="M10-28q2 12 12 10 2 12 14 12l6-24z" fill="#a98f5e" /><path d="M16-26q4 8 10 6 4 8 10 8" stroke="#fff3da" stroke-width="3" />{/if}
  </g>
{/snippet}

{#snippet arm(d: string, hx: number, hy: number, turn: number, flip = false)}
  <path {d} stroke-width="38" /><path {d} stroke={FUR[0]} stroke-width="28" /><path {d} stroke={FUR[1]} stroke-width="7" transform="translate(8 5)" />
  <g transform="translate({hx} {hy}) rotate({turn}) scale({flip ? -1 : 1} 1)"><path d="M-15 8q-8-16-4-26 6-10 20-10 14 0 18 12 2 14-6 24-14 8-28 0z" fill={SKIN_PINK[0]} /><path d="M-8-27v13M2-28v14M11-24v12" stroke-width="3.5" /><path d="M-16-6q-12-2-12 8 4 8 16 4z" fill={SKIN_PINK[0]} /></g>
{/snippet}

<!-- Macaque head, about 170 wide, centred on 0 0 -->
{#snippet head(look: Look)}
  {#each [-1, 1] as side (side)}<g transform="scale({side} 1)"><path d="M66-6q30-26 36 4 0 28-32 22z" fill={SKIN_PINK[0]} /><path d="M76-2q14-8 14 6-2 10-14 8z" fill={SKIN_PINK[1]} stroke="none" /></g>{/each}
  <path d="M-78 10l-12-4 10-12-8-12 14-6-4-14 16-2 0-14 16 2 6-14 14 8 10-14 16 12 18-10 8 12 16-6 4 14 14 0 0 14 14 4-6 14 10 10-10 10 8 12-14 6q-14 40-68 42-54-2-68-42z" fill={FUR[0]} /><path d="M72 20l8 12-14 6q-14 40-68 42-20-1-34-7 74 4 84-66 2-40-18-66l16-4 4 14 14 0 0 14 14 4-6 14 10 10z" fill={FUR[1]} stroke="none" /><path d="M-34-50q10-10 24-10M-52-34l-8 10" stroke={FUR[2]} stroke-width="6" />
  <!-- The face is a pink heart -->
  <path d="M0-22q-20-24-44-10-20 16-8 42 0 44 52 50 52-6 52-50 12-26-8-42Q20-46 0-22z" fill={SKIN_PINK[0]} /><path d="M52 10q0 44-52 50 32-16 34-52-2-24 4-42 24 6 14 44z" fill={SKIN_PINK[1]} stroke="none" /><path d="M-46-18q4-10 16-12" stroke={SKIN_PINK[2]} stroke-width="6" />
  <path d="M-30 32q0-22 30-22t30 22q-2 26-30 28-28-2-30-28z" fill={SKIN_PINK[2]} /><path d="M-6 14q2 6 0 8M6 14q-2 6 0 8" stroke-width="5" />
  {#if look === 'sly'}<path d="M-46-10h32q0 16-16 18-14-2-16-18zM14-10h32q0 16-16 18-14-2-16-18z" fill="#fff" /><circle cx="-24" cy="-4" r="6" fill="#14110f" stroke="none" /><circle cx="36" cy="-4" r="6" fill="#14110f" stroke="none" /><path d="M-52-14l40 6M52-14l-40 6" stroke-width="7" /><path d="M-18 38q20 14 38-4" />
  {:else if look === 'listen'}<path d="M-44-6q14-14 28 0" stroke-width="6" /><circle cx="30" cy="-4" r="17" fill="#fff" /><circle cx="38" cy="-6" r="7" fill="#14110f" stroke="none" /><path d="M12-32q18-14 36 0M-46-24q14-6 28 0" stroke-width="6" /><circle cx="2" cy="40" r="7" fill="#5b1420" />
  {:else if look === 'bite'}<path d="M-44-14l24 12-24 10M44-14L20-2l24 10" stroke-width="6" /><path d="M-24 30q24-10 48 0-2 28-24 28t-24-28z" fill="#5b1420" />
  {:else if look === 'spy'}<path d="M-14 40q14 10 28 0" />
  {:else if look === 'bored'}<circle cx="-30" cy="-2" r="16" fill="#fff" /><circle cx="30" cy="-2" r="16" fill="#fff" /><path d="M-48-4q0-16 18-16t18 16zM12-4q0-16 18-16t18 16z" fill={SKIN_PINK[1]} /><circle cx="-30" cy="4" r="6" fill="#14110f" stroke="none" /><circle cx="30" cy="4" r="6" fill="#14110f" stroke="none" /><path d="M-18 42q18-8 36 0" />
  {:else if look === 'grr'}<circle cx="-28" cy="-2" r="16" fill="#fff" /><circle cx="28" cy="-2" r="16" fill="#fff" /><circle cx="-24" cy="0" r="6" fill="#14110f" stroke="none" /><circle cx="24" cy="0" r="6" fill="#14110f" stroke="none" /><path d="M-52-28l40 16M52-28l-40 16" stroke-width="8" /><path d="M-24 28q24-10 48 0l-4 24q-20 8-40 0z" fill="#fffdf6" /><path d="M-23 40h46M-10 25v30M8 25v30" stroke-width="3" /><path d="M-22 27l4 14 6-15zM22 27l-4 14-6-15z" fill="#fffdf6" stroke-width="3" />
  {:else if look === 'proud'}<path d="M-46 0q16-18 32 0M14 0q16-18 32 0" stroke-width="7" /><path d="M-24 32q24 12 48 0-2 22-24 22t-24-22z" fill="#5b1420" /><path d="M-21 34q21 9 42 0l-3 8q-18 6-36 0z" fill="#fff" stroke-width="3" />
  {:else}<circle cx="-28" cy="-4" r="18" fill="#fff" /><circle cx="28" cy="-4" r="18" fill="#fff" /><circle cx="-24" cy="-2" r="6" fill="#14110f" stroke="none" /><circle cx="32" cy="-2" r="6" fill="#14110f" stroke="none" /><path d="M-24 28q24-12 48 0 4 34-24 34t-24-34z" fill="#5b1420" /><path d="M-14 52q14-10 28 0-4 9-14 9t-14-9z" fill="#e8616b" stroke="none" />{/if}
{/snippet}
{#snippet tail()}<path d="M262 356q90 10 84-70-4-50 34-46" stroke-width="28" /><path d="M262 356q90 10 84-70-4-50 34-46" stroke={FUR[0]} stroke-width="18" /><path d="M300 352q44-10 42-60" stroke={FUR[2]} stroke-width="5" />{/snippet}
<!-- Body with the waistcoat it took from somebody -->
{#snippet body()}
  <path d="M140 220q-26 60-14 128 70 34 148 0 12-68-14-128-60-26-120 0z" fill={FUR[0]} /><path d="M260 220q26 60 14 128-30 13-60 16 36-60 22-150 14 2 24 6z" fill={FUR[1]} stroke="none" /><path d="M164 236q36-14 72 0 10 60-4 112-32 10-64 0-14-52-4-112z" fill={FUR[2]} stroke="none" /><path d="M186 290l8 8 8-8M178 320l8 8 8-8M206 324l8 8 8-8" stroke={FUR[1]} stroke-width="4" /><path d="M140 220q-26 60-14 128 70 34 148 0 12-68-14-128" />
  <path d="M150 214q-34 54-24 118l44 14q8-66-2-134zM250 214q34 54 24 118l-44 14q-8-66 2-134z" fill={PAINT.red[0]} /><path d="M264 240q18 46 10 92l-24 8q14-50 14-100z" fill={PAINT.red[1]} stroke="none" /><path d="M170 344q8-66-2-132M230 344q-8-66 2-132M130 316l40 13M270 316l-40 13" stroke={PAINT.gold[0]} stroke-width="6" /><g fill={PAINT.gold[0]} stroke-width="3"><circle cx="160" cy="262" r="6" /><circle cx="162" cy="290" r="6" /></g><g fill="#fff" stroke-width="3"><path d="M250 268l8 10-8 10-8-10z" /></g>
{/snippet}
{#snippet feet()}{#each [-1, 1] as side (side)}<g transform="translate(200 0) scale({side} 1)"><path d="M40 330q50-40 66 6 6 34-26 44H30z" fill={FUR[0]} /><path d="M94 318q22 20 6 48-8 12-20 14 14-30 14-62z" fill={FUR[1]} stroke="none" /><path d="M20 396q-8-22 22-26h42q34 2 32 26z" fill={SKIN_PINK[0]} /><path d="M58 396v-10M76 396v-12M94 396v-10" stroke-width="4" /></g>{/each}{/snippet}

{#snippet arms(pose: Pose)}
  {#if pose === 'grab'}{@render die(86, 340, -12, 1.12, 5)}{@render die(314, 340, 10, 1.12, 3)}{@render arm('M146 236Q84 256 86 296', 84, 312, 170)}{@render arm('M254 236Q316 256 314 296', 316, 312, 190, true)}
  {:else if pose === 'ear'}{@render die(314, 340, 10, 1.12, 3)}{@render arm('M254 236Q316 256 314 296', 316, 312, 190, true)}<g {@attach swing('move', 90, [-4, 5], [4, -6])}>{@render die(62, 130, -16, 1.12, 5)}{@render arm('M146 236Q60 250 54 184', 54, 172, 10)}</g>
  {:else if pose === 'bite'}<g {@attach again({ move: [[0, [0, 0]], [80, [0, -9], 'out'], [170, [0, 0], 'in']] })}>{@render die(200, 210, 22, 1.2, 5)}{@render arm('M146 240Q84 300 148 232', 154, 226, 60)}{@render arm('M254 240Q316 300 252 232', 246, 226, -60, true)}</g>
  {:else if pose === 'spy'}<g {@attach again({ size: [[0, 1], [240, 1.16, 'back'], [480, 1]] })} style="transform-origin: 200px 130px">{@render die(158, 124, -5, 0.86, 1)}{@render die(242, 124, 5, 0.86, 1)}</g>{@render arm('M146 236Q66 220 112 150', 116, 142, 40)}{@render arm('M254 236Q334 220 288 150', 284, 142, -40, true)}
  {:else if pose === 'bored'}{@render die(68, 256, -18, 1.12, 5, true)}{@render die(332, 256, 14, 1.12, 3)}{@render arm('M146 240Q88 330 72 296', 68, 296, -4)}{@render arm('M254 240Q312 330 328 296', 332, 296, 4, true)}
  {:else if pose === 'throw'}{@render arm('M146 240Q70 210 60 300', 62, 318, 190)}{@render arm('M254 240Q330 210 340 300', 338, 318, 170, true)}
  {:else if pose === 'shrug'}<g {@attach swing('move', 240, [0, 0], [0, -7])}>{@render arm('M146 240Q80 300 44 236', 36, 224, -50)}{@render arm('M254 240Q320 300 356 236', 364, 224, 50, true)}</g>
  {:else}{@render arm('M254 236Q360 220 276 122', 270, 118, -70, true)}{@render folder(86, 292, -14)}{@render arm('M146 238Q66 270 104 306', 116, 310, 80)}{/if}
{/snippet}
<!-- Not the monkey's file either -->
{#snippet folder(x: number, y: number, turn: number)}<g transform="translate({x} {y}) rotate({turn})"><path d="M-40-46h70l14 8v88h-84z" fill="#fff" /><path d="M-46-40h34l8-10h42v92h-84z" fill={PAINT.green[0]} /><path d="M22-50h16v92H10q16-40 12-92z" fill={PAINT.green[1]} stroke="none" /><path d="M-46-40h34l8-10h42v92h-84zM-46 4h84" /><path d="M-4-50v92M-46 4h84" stroke={PAINT.red[0]} stroke-width="6" /></g>{/snippet}

<!-- The baby copies everything, late -->
{#snippet baby(saluting: boolean)}
  <g transform="translate(294 96) scale(0.5)"><path d="M-40 60q-20 60 6 110h70q26-50 4-110z" fill={FUR[0]} />{@render head(saluting ? 'proud' : 'yell')}{#if saluting}{@render arm('M40 100Q130 80 74 -14', 68, -18, -70, true)}{/if}</g>
{/snippet}

<!-- In on a vine, and out on it. The vine turns around a branch above the picture. -->
{#each [{ from: 0, until: LAND, turns: [[0, 62], [LAND - 80, -4, 'in'], [LAND + 500, -58, 'out']] as const, leave: false }, { from: GO, until: 9999, turns: [[GO - 330, 60], [GO, 2, 'in'], [GO + 620, -76, 'out']] as const, leave: true }] as { from, until, turns, leave } (from)}
  <div class="vine" {@attach once({ turn: turns, fade: leave ? [[GO - 331, 0], [GO - 330, 1, 'cut']] : [[LAND + 499, 1], [LAND + 500, 0, 'cut']] })}>
    <Actor w={60} h={760} at="left: -3em; top: 0"><path d="M30 0Q16 190 32 380T30 750" stroke-width="20" /><path d="M30 0Q16 190 32 380T30 750" stroke={PAINT.green[1]} stroke-width="10" />{#each Array(9) as _, i (i)}<g transform="translate({28 + (i % 2) * 4} {60 + i * 78}) scale({i % 2 ? 1 : -1} 1)"><path d="M0 0q16-24 46-10-12 26-46 10z" fill={i % 3 ? PAINT.green[0] : '#8fce4a'} /><path d="M8 0q14-6 26-6" stroke={PAINT.green[1]} stroke-width="3" /></g>{/each}</Actor>
    <Actor w={400} h={420} at="left: -20em; top: 36em" {@attach during(from, until)}>
      <g {@attach swing('turn', 420, -7, 7)} style="transform-origin: 200px 20px">{@render tail()}{#if leave}<g transform="translate(-10 40)">{@render baby(false)}</g>{/if}
        {#each [-1, 1] as side (side)}<g transform="translate(200 0) scale({side} 1)"><path d="M44 338Q96 350 60 392" stroke-width="42" /><path d="M44 338Q96 350 60 392" stroke={FUR[0]} stroke-width="32" /><path d="M40 408q-6-20 18-24 26 2 30 20-22 12-48 4z" fill={SKIN_PINK[0]} /></g>{/each}
        {@render body()}{#if leave}{@render folder(110, 290, -14)}{@render arm('M146 238Q80 270 116 304', 128, 308, 80)}{:else}{@render arm('M146 236Q60 170 40 120', 36, 108, -20)}{/if}{@render arm('M254 236Q300 120 212 40', 206, 34, -30, true)}<g transform="translate(196 146)">{@render head('yell')}</g>
      </g>
    </Actor>
  </div>
{/each}

<!-- The dice, waiting to be rolled by somebody honest -->
{#each [-1, 1] as side (side)}<Actor w={90} h={90} at="left: calc(50% + {side * 11.4 - 4.5}em); bottom: calc(var(--floor) + 0.4em)" {@attach once({ move: [[0, [side * 60, -50]], [300, [side * 3, 0], 'in'], [420, [side, -7], 'out'], [540, [0, 0], 'in']], turn: [[0, side * 500], [540, 0, 'out']], fade: [[LAND - 1, 1], [LAND, 0, 'cut']] })}>{@render die(45, 48, side * 10, 1.12, side < 0 ? 5 : 3)}</Actor>{/each}

<!-- The inspection -->
<Actor w={400} h={420} at="left: calc(50% - 20em); bottom: calc(var(--floor) - 1.8em)" {@attach once({ fade: [[LAND - 1, 0], [LAND, 1, 'cut'], [GO - 1, 1], [GO, 0, 'cut']], size: [[LAND, [1.2, 0.72]], [LAND + 160, [0.95, 1.06], 'out'], [LAND + 280, 1], [THROW - 230, 1], [THROW - 70, [1.12, 0.84], 'out'], [THROW, [0.92, 1.12], 'in'], [THROW + 200, 1, 'back']] })}>
  <ellipse cx="200" cy="398" rx="170" ry="10" fill="#14110f" opacity="0.35" stroke="none" />
  <g {@attach swing('turn', 700, -5, 6)} style="transform-origin: 262px 356px">{@render tail()}</g>
  <g {@attach once({ move: [[SPY - 60, [-60, 60]], [SPY + 200, [0, 0], 'back']], fade: [[SPY - 61, 0], [SPY - 60, 1, 'cut'], [SALUTE + 159, 1], [SALUTE + 160, 0, 'cut']] })}>{@render baby(false)}</g><g {@attach once({ fade: [[SALUTE + 159, 0], [SALUTE + 160, 1, 'cut']] })}>{@render baby(true)}</g>
  {@render body()}{@render feet()}
  {#each poses as [pose, look, from, until] (pose)}
    <g {@attach during(from, until)}><g transform="translate(200 142)"><g {@attach once({ turn: [[from, pose === 'ear' ? -4 : 0], [from + 140, { ear: -14, bored: 7, shrug: -9, salute: 5, throw: 0, bite: 0, grab: 0, spy: 0 }[pose], 'back']] })}>{@render head(look)}</g></g>{@render arms(pose)}</g>
  {/each}
  <!-- Its tooth did not enjoy that -->
  {#each [0, 1, 2, 3, 4] as i (i)}<path d="M200 200l8-12 6 12-6 8z" fill={i % 2 ? '#fff3da' : PAINT.gold[0]} stroke-width="3" {@attach once({ fade: [[BITE + 80, 0], [BITE + 81, 1, 'cut'], [BITE + 480, 1], [BITE + 500, 0]], move: [[BITE + 80, [0, 0]], [BITE + 280, [between(i, -150, 150), between(i * 3, -110, -30)], 'out'], [BITE + 500, [between(i, -190, 190), 60], 'in']] })} />{/each}
  <g {@attach during(BITE + 90, SPY)}><path d="M112 76l-22-18M100 108l-30-6M288 76l22-18M300 108l30-6" stroke="#fff" stroke-width="9" /></g>
</Actor>

<!-- Returned to sender -->
{#each [{ x: -27, y: -6, at: HIT, turn: -16, bitten: true }, { x: 27, y: -14, at: HIT + 90, turn: 12, bitten: false }] as { x, y, at, turn, bitten } (x)}
  <Actor w={340} h={340} at="left: calc(50% + {x - 17}em); top: calc(40% + {y - 13}em)" {@attach once({ fade: [[at - 1, 0], [at, 1, 'cut'], [4350, 1], [4600, 0]], size: [[at, 0.3], [at + 90, 1, 'out']] })}>
    <g stroke="#fff" stroke-width="7"><path d="M170 170L40 60 10 80M170 170L120 10M170 170l90-140 30-8M170 170l150-30M170 170l130 96 20 40M170 170l20 150M170 170L60 290M170 170L6 190" /><path d="M96 108q30-40 64-38t54 26 24 52-10 62-54 34-66-18-28-58 16-60zM56 74Q100 24 158 28t100 40 40 80" stroke-width="4" /></g>
  </Actor>
  <Actor w={90} h={90} at="left: calc(50% + {x - 4.5}em); top: calc(40% + {y}em)" {@attach once({ fade: [[THROW - 1, 0], [THROW, 1, 'cut'], [4560, 1], [4680, 0]], move: [[THROW, [-x * 0.75, 12 - y]], [at, [0, 0], 'in'], [at + 260, [0, 0]], [4620, [0, 40], 'in']], size: [[THROW, 1], [at, [2.7, 2.7], 'in'], [at + 50, [3, 2.4]], [at + 170, 2.6, 'back']], turn: [[THROW, turn - 340], [at, turn], [4400, turn - Math.sign(x) * 14]] })}>{@render die(45, 44, 0, 1, bitten ? 5 : 3, bitten)}</Actor>
{/each}

<style>
  .vine { position: absolute; left: 50%; top: -14em; width: 0; height: 0; transform-origin: 0 0; will-change: transform; }
</style>
