<script lang="ts">
  import { PLAYER_COLORS } from '../../content/colors';
  import VehiclePic from '../../ui/VehiclePic.svelte';
  import Actor from './Actor.svelte';
  import Face from './Face.svelte';
  import Hand from './Hand.svelte';
  import { again, between, cues, finderOf, once, partnerOf } from './kit';
  import Limb from './Limb.svelte';
  import { PAINT, SKIN, toneOf } from './paint';
  import type { ShowProps } from './shows';

  /** Two players, one sweet, no mercy. The halwa wins and keeps the teeth. */
  let { game, who }: ShowProps = $props();
  const one = $derived(finderOf(game, who));
  const two = $derived(partnerOf(game, who));
  const [OPEN, BITE, SNAP] = [620, 1480, 2960];
  $effect(() =>
    cues([
      [0, 'whoosh', { pitch: 0.6 }], [240, 'thud'], [250, 'hit-wood', { pitch: 0.6 }], [OPEN, 'chappal', { pitch: 0.7 }], [OPEN + 60, 'levelup', { gain: 0.6 }], [1000, 'hop'], [1120, 'hop', { pitch: 1.2 }], [BITE, 'hit-wood', { pitch: 1.5 }], [BITE + 60, 'chappal', { gain: 0.6 }],
      [BITE + 200, 'heartbeat', { until: SNAP - 80, pitch: 1.5 }], [2300, 'note-rip', { gain: 0.3, pitch: 0.6 }], [SNAP, 'wheel-stop', { pitch: 1.5, gain: 0.7 }], [SNAP + 10, 'tamatar', { pitch: 1.4, gain: 0.6 }], [SNAP + 180, 'thud', { gain: 0.6 }],
      ...Array.from({ length: 9 }, (_, i) => [3260 + i * 130, 'hit-wood', { gain: 0.45, pitch: 1.9 + (i % 2) * 0.2 }] as const), [3700, 'wallet-sob', { gain: 0.5 }],
    ]),
  );
  const nuts = [[-120, -14, 20], [-84, 8, -40], [-52, -22, 60], [-26, 10, 10], [8, -18, -20], [34, 12, 80], [66, -14, 30], [98, 6, -60], [128, -10, 15], [-104, 26, 50], [-2, 32, 0], [62, 32, -30], [-60, 36, 20]];
</script>

{#snippet bib(player: typeof one, x: number)}
  {const tone = $derived(toneOf(PLAYER_COLORS[player.color]))}
  <path d="M{x - 62} 196q62 30 124 0l10 70q-6 50-72 52-66-2-72-52z" fill={tone[0]} /><path d="M{x + 62} 196l10 70q-6 50-72 52 46-20 46-112z" fill={tone[1]} stroke="none" /><path d="M{x - 62} 196q62 30 124 0l10 70q-6 50-72 52-66-2-72-52z" /><circle cx={x} cy="264" r="42" fill="#fff3da" stroke-width="4" />
{/snippet}

<div class="behind">
<!-- Light from the box -->
<div class="glow" {@attach once({ size: [[OPEN + 80, 0], [OPEN + 420, 1, 'out'], [4300, 1], [4600, 0, 'in']], fade: [[OPEN + 80, 0], [OPEN + 200, 0.75], [BITE + 600, 0.3], [4300, 0.3]] })}>
  <Actor w={900} h={900} at="left: -45em; top: -45em" {@attach again({ turn: [[0, 0], [14000, 360, 'line']] })}>{#each Array(14) as _, i (i)}<path d="M450 450L410 0h80z" fill={i % 2 ? PAINT.gold[0] : '#ffe9a0'} stroke="none" transform="rotate({i * 25.7} 450 450)" />{/each}</Actor>
</div>

<!-- A wrestler with a sweet tooth -->
<div class="eater" style="left: calc(50% - 51em)" {@attach once({ move: [[760, '-70em 0'], [1060, [0, 0], 'out'], [BITE - 160, [0, 0]], [BITE, [8, 0], 'in'], [BITE + 260, [5, 0]], [2500, [-1, 0]], [SNAP, [-5, 0]], [SNAP + 200, [-16, 0], 'out'], [4350, [-16, 0]], [4650, '-80em 0', 'in']], turn: [[BITE - 160, -9], [BITE, 10, 'in'], [2500, -9], [SNAP, -14], [SNAP + 160, -40, 'out'], [SNAP + 420, -6, 'back']] })}>
  <Actor w={340} h={400} at="left: 0; bottom: 0" {@attach again({ move: [[0, [0, 0]], [35, [-0.4, 0]], [70, [0.4, 0]]] }, { from: BITE + 300, until: SNAP })}>
    <path d="M28 400Q14 250 90 206h150q78 40 66 194z" fill={PAINT.cream[0]} /><path d="M240 206q78 40 66 194h-70q26-110-14-194z" fill={PAINT.cream[1]} stroke="none" /><path d="M96 208L64 400M238 208l30 192" stroke={PAINT.green[0]} stroke-width="16" /><path d="M28 400Q14 250 90 206h150q78 40 66 194" />
    {@render bib(one, 166)}
    <g transform="translate(168 120) scale(1.36)" stroke-width="3.8">
      <g {@attach once({ fade: [[BITE - 170, 1], [BITE - 169, 0, 'cut']] })}><Face skin="tan" eyes="open" mouth="grin" stache="curl" look={[6, 3]} brow={-4} /></g><g {@attach once({ fade: [[BITE - 170, 0], [BITE - 169, 1, 'cut'], [SNAP, 1], [SNAP + 1, 0, 'cut']] })}><Face skin="tan" eyes="squeeze" mouth="clench" stache="curl" brow={16} /></g>
      <g {@attach once({ fade: [[SNAP, 0], [SNAP + 1, 1, 'cut']] })}><Face skin="tan" eyes="happy" mouth="none" stache="curl" brow={-10} lift={4} /><g {@attach again({ size: [[0, [1, 1]], [130, [1.14, 0.88]], [260, [1, 1]]] }, { from: SNAP })} style="transform-origin: 0px 36px"><circle cx="-38" cy="34" r="21" fill={SKIN.tan[0]} /><circle cx="38" cy="34" r="21" fill={SKIN.tan[1]} /><path d="M-12 46q12-8 24 0" stroke-width="5" /></g></g>
      <path d="M-54-18q-14-58 46-62 68-8 62 60-52-28-108 2z" fill={PAINT.blue[0]} /><path d="M54-20q6-58-50-60 28 12 26 52 14 4 24 8z" fill={PAINT.blue[1]} stroke="none" /><path d="M-50-40q52-34 104-4M-38-64q42-20 80 8" stroke={PAINT.gold[0]} stroke-width="6" /><path d="M-54-18q-14-58 46-62 68-8 62 60-52-28-108 2z" />
    </g>
    <Limb d="M282 262L330 300 372 280" w={36} tone={PAINT.cream} /><Hand x={374} y={278} turn={56} size={1.25} skin="tan" />
  </Actor>
  <i style="left: 13.2em"><VehiclePic id={one.vehicle} /></i>
</div>

<!-- A grandfather who should know better -->
<div class="eater" style="right: calc(50% - 51em)" {@attach once({ move: [[860, '70em 0'], [1160, [0, 0], 'out'], [BITE - 160, [0, 0]], [BITE, [-8, 0], 'in'], [BITE + 260, [-5, 0]], [2500, [1, 0]], [SNAP, [5, 0]], [SNAP + 200, [16, 0], 'out'], [4350, [16, 0]], [4650, '80em 0', 'in']], turn: [[BITE - 160, 9], [BITE, -10, 'in'], [2500, 9], [SNAP, 14], [SNAP + 160, 40, 'out'], [SNAP + 420, 6, 'back']] })}>
  <Actor w={340} h={400} at="left: 0; bottom: 0" {@attach again({ move: [[0, [0, 0]], [35, [0.4, 0]], [70, [-0.4, 0]]] }, { from: BITE + 300, until: SNAP })}>
    <path d="M56 400q-10-140 52-186h126q56 46 46 186z" fill={PAINT.teal[0]} /><path d="M234 214q56 46 46 186h-60q24-110-10-186z" fill={PAINT.teal[1]} stroke="none" /><path d="M56 400q-10-140 52-186h126q56 46 46 186" />
    {@render bib(two, 172)}
    <g transform="translate(172 124) scale(1.24 1.36)" stroke-width="3.8">
      <g {@attach once({ fade: [[BITE - 170, 1], [BITE - 169, 0, 'cut']] })}><Face skin="fair" eyes="wide" mouth="grin" look={[-6, 4]} brow={-8} hair="#e8e3d6" old /></g><g {@attach once({ fade: [[BITE - 170, 0], [BITE - 169, 1, 'cut'], [SNAP, 1], [SNAP + 1, 0, 'cut']] })}><Face skin="fair" eyes="squeeze" mouth="clench" brow={16} hair="#e8e3d6" old /></g>
      <g {@attach once({ fade: [[SNAP, 0], [SNAP + 1, 1, 'cut']] })}><Face skin="fair" eyes="wide" mouth="none" brow={-24} lift={7} look={[-6, 4]} hair="#e8e3d6" old /><path d="M-22 40q22-16 44 0-8 14-22 14t-22-14z" fill="#5b1420" /><path d="M-18 40q18-10 36 0" stroke="#e8616b" stroke-width="7" /><path d="M-26 32q6 6 2 14M26 32q-6 6-2 14" stroke-width="3" /></g>
      <path d="M-50-10q-12-24 2-36M50-10q12-24-2-36" stroke-width="17" /><path d="M-50-10q-12-24 2-36M50-10q12-24-2-36" stroke="#e8e3d6" stroke-width="9" /><path d="M-14 58q14 34 28 0z" fill="#e8e3d6" /><g fill="#d5f0ff" fill-opacity="0.35" stroke={PAINT.gold[1]} stroke-width="4"><circle cx="-19" cy="-7" r="20" /><circle cx="19" cy="-7" r="20" /></g>
    </g>
    <Limb d="M58 268L10 300-30 280" w={30} tone={PAINT.teal} /><Hand x={-32} y={278} turn={-56} flip size={1.2} skin="fair" />
  </Actor>
  <i style="left: 13.8em"><VehiclePic id={two.vehicle} /></i>
</div>

</div>

<!-- The box -->
<div class="tin" {@attach once({ move: [[0, [0, -80]], [240, [0, 0], 'in'], [4350, [0, 0]], [4700, [0, 60], 'in']], size: [[240, 1], [290, [1.12, 0.8]], [420, 1, 'back']] })}>
  <!-- Back edge, sweet, then the front of the box -->
  <Actor w={500} h={300} at="left: -25em; bottom: 0">
    <ellipse cx="250" cy="290" rx="240" ry="16" fill="#14110f" opacity="0.4" stroke="none" /><ellipse cx="250" cy="120" rx="212" ry="52" fill={PAINT.gold[1]} /><ellipse cx="250" cy="126" rx="192" ry="40" fill="#5a2408" />
    <g {@attach once({ move: [[OPEN + 60, [0, 60]], [OPEN + 320, [0, -34], 'back'], [BITE, [0, -34]], [SNAP, [0, -40]], [SNAP + 90, [0, -14], 'in'], [SNAP + 260, [0, -34], 'back']], size: [[BITE + 200, 1], [2500, [1.2, 0.9]], [SNAP, [1.34, 0.8]], [SNAP + 90, [0.86, 1.2], 'in'], [SNAP + 300, 1, 'back']] })} style="transform-origin: 250px 110px">
      <path d="M72 96v32q10 54 178 56 168-2 178-56V96z" fill="#8a3c0c" /><path d="M428 96v32q-10 54-178 56 120-14 130-60 20-20 48-28z" fill="#5a2408" stroke="none" /><path d="M96 132v22M136 150v18M190 160v16M320 158v16M372 146v18" stroke="#d97a22" stroke-width="7" />
      <ellipse cx="250" cy="96" rx="178" ry="48" fill="#c4631a" /><path d="M96 88q40-34 130-36M300 128q60-6 96-26" stroke="#ffb25c" stroke-width="9" /><ellipse cx="250" cy="96" rx="178" ry="48" />
      <g transform="translate(250 92)">{#each nuts as [x, y, turn], i (i)}<g transform="translate({x} {y * 0.72}) rotate({turn})">{#if i % 2}<path d="M-13 0q13-12 26 0-13 12-26 0z" fill="#fff3da" stroke-width="3" /><path d="M-6 0h12" stroke="#d9b98a" stroke-width="2.5" />{:else}<ellipse rx="10" ry="6" fill={PAINT.green[0]} stroke-width="3" /><path d="M-5-1h7" stroke="#b7f0a0" stroke-width="2.5" />{/if}</g>{/each}</g>
      <!-- Ghee goes on for ever -->
      <g {@attach once({ fade: [[BITE + 150, 0], [BITE + 260, 1], [SNAP, 1], [SNAP + 30, 0]] })}><path d="M76 86q-60 24-110-4M78 104q-60 34-116 10M424 86q60 24 110-4M422 104q60 34 116 10" stroke-width="15" /><path d="M76 86q-60 24-110-4M78 104q-60 34-116 10M424 86q60 24 110-4M422 104q60 34 116 10" stroke="#ffb25c" stroke-width="6" /></g>
      <!-- Bites -->
      <g {@attach once({ fade: [[SNAP, 0], [SNAP + 1, 1, 'cut']] })}><path d="M70 90q30-6 34 14 24-2 20 20 16 6 4 24-46-14-58-40z" fill="#5a2408" /></g>
    </g>
  </Actor>
  <Actor w={500} h={300} at="left: -25em; bottom: 0">
    <path d="M38 124q30 50 212 52 182-2 212-52v112q-20 54-212 56-192-2-212-56z" fill={PAINT.red[0]} /><path d="M462 124v112q-20 54-212 56 130-16 146-60V154q50-12 66-30z" fill={PAINT.red[1]} stroke="none" />
    <path d="M38 150q30 50 212 52 182-2 212-52v16q-30 50-212 52-182-2-212-52zM38 226q26 46 212 50 186-4 212-50v10q-20 54-212 56-192-2-212-56z" fill={PAINT.gold[0]} stroke-width="4" />
    <g stroke-width="3">{#each [80, 130, 370, 420] as x, i (x)}<g transform="translate({x} {[222, 238, 238, 222][i]})">{#each [0, 72, 144, 216, 288] as a (a)}<circle r="8" cy="-10" fill="#fff3da" transform="rotate({a})" />{/each}<circle r="6" fill={PAINT.pink[0]} /></g>{/each}</g>
    <path d="M160 208q90 14 180 0l10 48q-100 16-200 0z" fill="#fff3da" /><text x="250" y="244" class="name">Sohan Halwa</text>
    <path d="M38 124q30 50 212 52 182-2 212-52v112q-20 54-212 56-192-2-212-56z" /><path d="M56 160v64" stroke="#ff9d8a" stroke-width="9" />
  </Actor>
  <!-- The lid goes to look for another job -->
  <Actor w={500} h={300} at="left: -25em; bottom: 0; transform-origin: 25em 11em" {@attach once({ move: [[OPEN - 200, [0, 0]], [OPEN - 130, [0, -1]], [OPEN - 60, [0, 0]], [OPEN, [0, -2]], [OPEN + 340, [14, -46], 'out'], [OPEN + 700, [34, -80], 'in']], turn: [[OPEN, 0], [OPEN + 700, 300, 'line']] })}>
    <path d="M28 104v34q30 50 222 52 192-2 222-52v-34z" fill={PAINT.gold[1]} /><ellipse cx="250" cy="104" rx="222" ry="54" fill={PAINT.gold[0]} /><ellipse cx="250" cy="102" rx="180" ry="38" stroke={PAINT.red[0]} stroke-width="6" stroke-dasharray="2 14" /><path d="M60 92q50-34 150-38" stroke="#ffe9a8" stroke-width="9" /><g transform="translate(250 102) scale(1 0.42)" stroke-width="4">{#each Array(10) as _, i (i)}<ellipse cy="-46" rx="16" ry="34" fill={i % 2 ? PAINT.red[0] : PAINT.green[0]} transform="rotate({i * 36})" />{/each}<circle r="22" fill="#fff3da" /></g>
  </Actor>
</div>

<!-- Teeth with a life of their own -->
<Actor w={150} h={130} at="left: calc(50% + 8em); bottom: calc(var(--floor) + 17em)" {@attach once({ fade: [[SNAP, 0], [SNAP + 1, 1, 'cut'], [4600, 1], [4650, 0]], move: [[SNAP, [0, 2]], [3240, [0, 1]], [3420, [-5, -7], 'out'], [3560, [-9, 1], 'in'], [3720, [-14, -6], 'out'], [3860, [-18, 1], 'in'], [4300, [-18, 1]], [4600, [-18, 60], 'in']], turn: [[SNAP, 22], [3240, 14], [3420, -10], [3560, 0]] })}>
  <g {@attach again({ turn: [[0, 0], [65, -20], [130, 0, 'in']] }, { from: 3180, until: 4300 })} style="transform-origin: 130px 74px"><path d="M10 66Q14 14 74 14t66 52q-14 10-26 4-36-8-76 0-14 8-28-4z" fill="#ff8a94" /><path d="M24 40q14-16 36-18" stroke="#ffd0d4" stroke-width="7" /><g fill="#fffdf6" stroke-width="4"><path d="M20 62h20v22q-10 6-20 0zM40 58h22v26q-11 6-22 0zM62 56h24v28q-12 6-24 0zM86 58h22v26q-11 6-22 0zM108 62h20v22q-10 6-20 0z" /></g></g>
  <path d="M12 98q30 12 62 12t62-12q4 24-14 28H28q-20-4-16-28z" fill="#ff8a94" /><g fill="#fffdf6" stroke-width="4"><path d="M24 104V86q10-5 20 0v20zM44 107V86q11-5 22 0v22zM66 108V86q11-5 22 0v22zM88 107V86q10-5 20 0v18z" /></g>
</Actor>
{#each Array(9) as _, i (i)}<Actor w={40} h={40} at="left: calc(50% - 2em); bottom: calc(var(--floor) + 20em)" {@attach once({ fade: [[SNAP, 0], [SNAP + 1, 1, 'cut'], [SNAP + 640, 1], [SNAP + 641, 0, 'cut']], move: [[SNAP, [0, 0]], [SNAP + 260, [between(i, -34, 34), between(i * 2, -26, -10)], 'out'], [SNAP + 640, [between(i, -50, 50), 40], 'in']], turn: [[SNAP, 0], [SNAP + 640, between(i * 3, -500, 500), 'line']] })}><path d="M4 20L16 6l18 6-2 18-18 6z" fill={i % 3 ? '#c4631a' : PAINT.green[0]} /></Actor>{/each}

<style>
  .glow { position: absolute; left: 50%; bottom: 18em; width: 0; height: 0; will-change: transform; }
  .tin { position: absolute; left: 50%; bottom: calc(var(--floor) - 0.6em); width: 0; height: 0; will-change: transform; }
  .eater { position: absolute; bottom: -1.5em; width: 34em; height: 40em; transform-origin: 50% 100%; will-change: transform; }
  .eater i { position: absolute; bottom: 10.2em; width: 7em; height: 6.6em; }
  .name { font: 400 23px 'Bowlby One', sans-serif; fill: #e4382b; stroke: none; text-anchor: middle; }
</style>
