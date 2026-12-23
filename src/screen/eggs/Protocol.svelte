<script lang="ts">
  import Actor from './Actor.svelte';
  import Face from './Face.svelte';
  import Hand from './Hand.svelte';
  import { again, cues, leaderOf, once, swing } from './kit';
  import Limb from './Limb.svelte';
  import { PAINT, type Tone } from './paint';
  import Ride from './Ride.svelte';
  import type { ShowProps } from './shows';

  /** The whole city waits while the richest player goes for samosas. Some have waited since they were young. */
  let { game }: ShowProps = $props();
  const leader = $derived(leaderOf(game));
  const [STOP, SAMOSA] = [420, 3320];
  $effect(() =>
    cues([
      [120, 'hop'], [STOP, 'whistle'], [STOP + 160, 'padlock', { gain: 0.6 }], [700, 'power-on', { gain: 0.35, pitch: 1.5 }], [800, 'whoosh', { pitch: 0.8 }], [1250, 'whoosh', { pitch: 0.9 }], [1500, 'streak1', { gain: 0.4 }], [1750, 'whoosh', { pitch: 0.7 }],
      [2300, 'whoosh', { pitch: 0.9 }], [2600, 'clock', { until: 3300, gain: 0.5 }], [SAMOSA, 'crown', { gain: 0.7 }], [SAMOSA + 120, 'taali', { gain: 0.6 }], [4180, 'whistle', { gain: 0.6, pitch: 0.8 }],
    ]),
  );
  /** Red and blue take turns, slowly enough to be easy on the eyes. */
  const beacon = (late: boolean) => again({ fade: [[0, late ? 0.2 : 1], [340, late ? 1 : 0.2], [680, late ? 0.2 : 1]] });
  /** Everything in the motorcade drives the same way. `from` is when it comes in. */
  const pass = (from: number, ms = 1700) => once({ move: [[from, '-46em 0'], [from + ms, '112cqw 0', 'line']] });
  const NAVY: Tone = ['#22304f', '#141d33', '#4a5f8f'];
</script>

{#snippet wheel(x: number, y: number, r: number)}<g transform="translate({x} {y})"><circle {r} fill="#2a2523" /><circle r={r * 0.55} fill={PAINT.steel[0]} stroke-width="4" /><g {@attach again({ turn: [[0, 0], [260, 360, 'line']] })}><path d="M0 {-r * 0.5}V{r * 0.5}M{-r * 0.5} 0H{r * 0.5}" stroke-width="4" /></g></g>{/snippet}
{#snippet lights(x: number, y: number)}
  <path d="M{x - 34} {y}h68v-8h-68z" fill="#2a2523" /><path d="M{x - 30} {y - 8}q0-20 15-20h13v20z" fill={PAINT.red[0]} /><path d="M{x + 2} {y - 8}v-20h13q15 0 15 20z" fill="#2f7bff" />
  <path d="M{x - 16} {y - 18}L{x - 110} {y - 100}Q{x - 60} {y - 130} {x} {y - 120}z" fill="#ff6b5a" stroke="none" opacity="0.6" {@attach beacon(false)} /><path d="M{x + 16} {y - 18}L{x + 110} {y - 100}Q{x + 60} {y - 130} {x} {y - 120}z" fill="#6fa8ff" stroke="none" opacity="0.6" {@attach beacon(true)} />
{/snippet}
{#snippet guard(x: number, y: number, size: number, look: number)}
  <g transform="translate({x} {y}) scale({size})" stroke-width={5 / size}><path d="M-60 92q0-40 60-40t60 40z" fill={PAINT.coal[0]} /><path d="M-14 54L0 84l14-30z" fill="#fff" /><path d="M-4 60h8l3 22-7 8-7-8z" fill={PAINT.red[0]} stroke-width="3" /><Face skin="tan" mouth="flat" stache="thick" look={[look, 0]} /><path d="M-46-18h92v12q-4 18-24 18T0-4q-2 16-22 16T-46-6z" fill="#14110f" /><path d="M-38-12l10 12M10-12l10 12" stroke="#fff" /><path d="M-50-16q-4-48 50-48t50 48q-14-20-50-20t-50 20z" fill="#1c1410" /><path d="M54 8q12 20 0 44" stroke="#fff" stroke-width="4" stroke-dasharray="5 5" /></g>
{/snippet}

{#snippet jeep(tone: Tone)}
  <ellipse cx="190" cy="222" rx="180" ry="10" fill="#14110f" opacity="0.35" stroke="none" />
  <g {@attach swing('move', 180, [0, 0], [0, -5])}>
    {@render guard(110, 62, 0.5, 5)}{@render guard(170, 58, 0.5, -5)}
    <path d="M14 196V104h226V52q0-10 12-10h44q12 0 20 14l24 44q44 6 48 40v56z" fill={tone[0]} /><path d="M14 160h374v36H14z" fill={tone[1]} stroke="none" /><path d="M254 56h38l24 46h-62z" fill="#9fe0f5" /><path d="M254 56h14l-14 34z" fill="#fff" stroke="none" opacity="0.7" /><path d="M240 104v92M24 116h200" stroke={tone[2]} stroke-width="6" /><path d="M14 196V104h226V52q0-10 12-10h44q12 0 20 14l24 44q44 6 48 40v56z" /><path d="M252 132h20" stroke-width="7" /><circle cx="374" cy="136" r="12" fill="#fff3c4" /><path d="M372 172h26v18h-26z" fill={PAINT.steel[0]} />
    <path d="M376 126V22" /><g {@attach swing('turn', 160, -4, 8)} style="transform-origin: 376px 30px"><path d="M376 22q-26-14-50 4 0 14 2 28 24-12 48 0z" fill={PAINT.gold[0]} /><path d="M364 38q-14-6-26 2" stroke={PAINT.red[0]} stroke-width="6" /></g>
    {@render lights(276, 42)}
  </g>
  {@render wheel(86, 196, 32)}{@render wheel(308, 196, 32)}
{/snippet}
{#snippet biker()}
  <ellipse cx="130" cy="212" rx="120" ry="9" fill="#14110f" opacity="0.35" stroke="none" />
  <g {@attach swing('turn', 300, -3, 3)} style="transform-origin: 130px 210px">
    {@render wheel(50, 176, 34)}{@render wheel(214, 176, 34)}
    <path d="M50 176l40-46h70l22-26M90 130l40 44 40-50 44 52" stroke-width="17" /><path d="M50 176l40-46h70l22-26M90 130l40 44 40-50 44 52" stroke={PAINT.steel[0]} stroke-width="7" /><path d="M66 128q34-20 84-8l20-20q26 2 20 26-24 24-60 20-50 2-64-18z" fill={PAINT.white[0]} /><path d="M80 136q40 8 100-6" stroke="#2f7bff" stroke-width="7" /><path d="M176 104l-4-30 24-4" stroke-width="8" /><circle cx="204" cy="104" r="14" fill="#fff3c4" />{@render lights(52, 118)}
    <Limb d="M100 116L138 138 124 172" w={22} tone={NAVY} /><path d="M108 178q0-14 22-12l22 8v10h-44z" fill="#2a2523" /><path d="M74 60q24-14 48 0 8 34 2 62-28 10-54 0-4-30 4-62z" fill={PAINT.white[0]} /><path d="M122 60q8 34 2 62-10 4-22 4 14-34 6-70z" fill={PAINT.white[1]} stroke="none" /><path d="M76 74l44 40" stroke={PAINT.gold[0]} stroke-width="8" /><Limb d="M112 72L146 96 178 76" w={16} tone={PAINT.white} /><Hand x={180} y={76} turn={80} size={0.6} />
    <g transform="translate(102 28) scale(0.6)"><Face skin="tan" eyes="angry" mouth="flat" stache="curl" brow={10} look={[6, 0]} /><path d="M-54-14q-4-58 54-58t54 58q-54-18-108 0z" fill={PAINT.white[0]} /><path d="M-50-34q50-18 100 0" stroke="#2f7bff" stroke-width="10" /><path d="M-54-14q54-18 108 0l4 10q-58-16-116 0z" fill="#14110f" /></g>
  </g>
{/snippet}

<!-- The motorcade, behind the barrier -->
<div class="road">
  <Actor w={270} h={220} at="left: 0; bottom: 0" {@attach pass(640, 1500)}>{@render biker()}</Actor>
  <Actor w={270} h={220} at="left: 0; bottom: 3em; scale: 0.92" {@attach pass(800, 1500)}>{@render biker()}</Actor>
  <Actor w={400} h={230} at="left: 0; bottom: 0" {@attach pass(1080)}>{@render jeep(NAVY)}</Actor>
  <!-- The important person -->
  <div class="boss" {@attach pass(1560)}>
    <Actor w={330} h={300} at="left: -3em; bottom: -1em">
      <path d="M-30 288h390l16 14H-46z" fill={PAINT.red[0]} /><path d="M-24 292h380" stroke={PAINT.gold[0]} stroke-width="3" stroke-dasharray="3 9" />
    </Actor>
    <div {@attach swing('move', 240, [0, 0], [0, -0.7])}><Ride player={leader} size={27} crown /></div>
    <Actor w={330} h={300} at="left: -3em; bottom: -1em">
      {#each [[-20, 0], [318, 0.5]] as [x, shift] (x)}
        <g transform="translate({x} 150) scale(0.86)"><g {@attach swing('turn', 260, 40, -40, { shift })} style="transform-origin: 0px 74px"><Limb d="M0 74L-4 122" w={18} tone={PAINT.coal} /><path d="M-14 132q-2-12 14-12h18v12z" fill="#14110f" /></g><g {@attach swing('turn', 260, -40, 40, { shift })} style="transform-origin: 0px 74px"><Limb d="M0 74L4 122" w={18} tone={PAINT.coal} /><path d="M-6 132q-2-12 14-12h18v12z" fill="#14110f" /></g><path d="M-26 6q26-12 52 0l4 76q-30 10-60 0z" fill={PAINT.coal[0]} />{@render guard(0, -28, 0.52, shift ? 6 : -6)}<Limb d="M18 16L38 34 20 -8" w={14} tone={PAINT.coal} /><Hand x={20} y={-6} size={0.5} /></g>
      {/each}
    </Actor>
  </div>
  <Actor w={400} h={230} at="left: 0; bottom: 0" {@attach pass(2080)}>{@render jeep(['#38322f', '#1f1a18', '#6f655f'])}</Actor>
  <!-- What it was all for -->
  <Actor w={420} h={330} at="left: 0; bottom: 0" {@attach once({ move: [[2700, '-46em 0'], [SAMOSA + 60, 'calc(50cqw - 21em) 0', 'out'], [4120, 'calc(50cqw - 19em) 0', 'line'], [4720, '112cqw 0', 'in']] })}>
    <ellipse cx="210" cy="322" rx="200" ry="10" fill="#14110f" opacity="0.35" stroke="none" />
    <g {@attach swing('move', 260, [0, 0], [0, -5])}>
      <!-- Chef on parade, pushing -->
      <Limb d="M52 230L30 300" w={20} tone={PAINT.coal} /><Limb d="M72 230L86 300" w={20} tone={PAINT.coal} /><path d="M12 314q0-14 24-14l10 4v10zM74 314v-12q26 0 30 12z" fill="#14110f" /><path d="M30 132q32-16 64 0l8 104q-40 14-80 0z" fill={PAINT.white[0]} /><path d="M94 132l8 104q-14 6-30 6 16-60 6-114z" fill={PAINT.white[1]} stroke="none" /><path d="M54 146v80M70 146v80" stroke-dasharray="1 15" stroke-width="7" /><Limb d="M84 146L118 180 146 184" w={18} tone={PAINT.white} /><Hand x={146} y={184} turn={80} size={0.7} />
      <g transform="translate(62 88) scale(0.74)"><Face skin="fair" eyes="half" mouth="smirk" stache="curl" look={[6, 0]} lift={5} /><path d="M-48-22q-32-30-8-58 20-20 38-6 18-22 42-2 34-8 36 22 6 28-14 44-46-16-94 0z" fill="#fff" /><path d="M-48-22q46-16 94 0v14q-46-16-94 0z" fill="#fff" /><path d="M-28-48l2 18M0-54v20M28-50l-2 18" stroke="#cfd2dc" /></g>
      <!-- The trolley, with a cushion -->
      <path d="M142 176h16l12 26" stroke-width="14" /><path d="M142 176h16l12 26" stroke={PAINT.steel[0]} stroke-width="5" /><path d="M160 202h236l-14 74H176z" fill={PAINT.pink[0]} /><path d="M396 202l-14 74h-56q30-30 30-74z" fill={PAINT.pink[1]} stroke="none" /><path d="M164 224q14 16 28 0t28 0 28 0 28 0 28 0 28 0 28 0 30 0" stroke={PAINT.gold[0]} stroke-width="8" /><path d="M160 202h236l-14 74H176z" /><path d="M172 188q104-16 214 0 14 12 0 22-108 12-214 0-14-10 0-22z" fill={PAINT.blue[0]} /><path d="M174 190l-14-8M384 190l14-8" stroke={PAINT.gold[0]} stroke-width="9" />
      <path d="M190 186q90 22 180 0l-16 14q-74 12-148 0z" fill={PAINT.steel[0]} />
      {#each [[226, 184, -6], [280, 186, 4], [334, 184, 8], [252, 142, -4], [308, 142, 6], [280, 100, 0]] as [x, y, turn], i (i)}<g transform="translate({x} {y}) rotate({turn})"><path d="M-34 4Q-12-46 0-50 12-46 34 4 0 14-34 4z" fill="#e09a3e" /><path d="M0-50Q12-46 34 4 16 10 4 10 14-20 0-50z" fill="#b06c1e" stroke="none" /><path d="M-18-6q6-16 12-26" stroke="#ffd68f" stroke-width="6" /><path d="M-34 4q34 10 68 0" stroke-width="4" /><path d="M-24 0l4 6M-8 3l2 6M10 3l-2 6M24 0l-4 6" stroke-width="3" /></g>{/each}
      {#each [0, 1, 2] as i (i)}<path d="M{246 + i * 34} 56q-10-12 0-22t0-20" stroke="#fff" stroke-width="7" {@attach again({ move: [[0, [0, 12]], [700, [0, -24]]], fade: [[0, 0], [240, 0.95], [700, 0]] }, { shift: i / 3 })} />{/each}
      {@render lights(196, 188)}
    </g>
    {@render wheel(208, 294, 27)}{@render wheel(352, 294, 27)}
  </Actor>
</div>

<!-- The barrier and the man who loves it -->
<Actor w={250} h={330} at="left: 2%; bottom: var(--floor)" {@attach once({ move: [[0, '-34em 0'], [300, [0, 0], 'back'], [4400, [0, 0]], [4720, '-36em 0', 'in']] })}>
  <ellipse cx="110" cy="326" rx="80" ry="8" fill="#14110f" opacity="0.35" stroke="none" />
  <Limb d="M88 246V308" w={28} tone={NAVY} cap="butt" /><Limb d="M130 246V308" w={28} tone={NAVY} cap="butt" /><path d="M58 324q0-18 44-18v18zM116 324v-18q42 0 44 18z" fill="#14110f" />
  <path d="M56 148q54-22 108 0 10 56 4 108-56 16-116 0-6-56 4-108z" fill="#4f86c4" /><path d="M164 148q10 56 4 108-16 5-36 7 16-60 4-122z" fill="#2f5b92" stroke="none" /><path d="M50 234q60 16 120 0v16q-60 16-120 0z" fill="#14110f" /><path d="M100 236h20v16h-20z" fill={PAINT.gold[0]} /><path d="M66 156l86 78" stroke="#fff" stroke-width="10" /><path d="M126 176h30v20h-30z" fill="#4f86c4" /><circle cx="78" cy="186" r="9" fill={PAINT.gold[0]} stroke-width="3" /><path d="M110 146v86" />
  <g transform="translate(110 88) scale(1.04)"><g {@attach once({ size: [[STOP, 1], [STOP + 80, [1.1, 0.95]], [STOP + 420, [1.1, 0.95]], [STOP + 520, 1]] })}><Face skin="tan" eyes="angry" mouth="none" stache="walrus" brow={14} look={[5, 2]} /><path d="M-12 38h30l10-6v20l-10-5h-30z" fill={PAINT.steel[0]} /></g><path d="M-56-24q-10-48 56-50 66 2 56 50-56-20-112 0z" fill="#1d3f6e" /><path d="M56-24q10-48-56-50 40 10 40 42z" fill="#132c50" stroke="none" /><path d="M-54-24q54-20 108 0l4 12q-58-18-116 0z" fill="#14110f" /><path d="M0-62l4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1z" fill={PAINT.gold[0]} stroke-width="3" /></g>
  <Limb d="M64 166L30 200 58 226" w={24} tone={['#4f86c4', '#2f5b92', '#8fb8e6']} /><Hand x={60} y={228} turn={80} skin="tan" />
  <g {@attach once({ turn: [[200, 70], [STOP, -8, 'back'], [4180, -8], [4300, 30]] })} style="transform-origin: 156px 168px"><Limb d="M156 168L194 150 208 100" w={24} tone={['#4f86c4', '#2f5b92', '#8fb8e6']} /><Hand x={209} y={102} turn={6} pose="open" skin="tan" size={1.35} /></g>
</Actor>
<Actor w={560} h={130} at="left: calc(2% + 21em); bottom: calc(var(--floor) - 0.4em)" {@attach once({ fade: [[280, 0], [281, 1, 'cut']], move: [[4400, [0, 0]], [4720, '-86em 0', 'in']] })}>
  <path d="M10 126V40h34v86z" fill={PAINT.gold[0]} /><path d="M32 40h12v86H32z" fill={PAINT.gold[1]} stroke="none" /><path d="M10 126V40h34v86z" />
  <g {@attach once({ turn: [[280, -80], [STOP + 160, 3, 'in'], [STOP + 230, -4], [STOP + 300, 0], [4160, 0], [4400, -48]] })} style="transform-origin: 26px 56px"><path d="M10 46h540v20H10z" fill="#fff" />{#each Array(7) as _, i (i)}<path d="M{40 + i * 74} 46h36l-14 20h-36z" fill={PAINT.red[0]} stroke="none" />{/each}<path d="M10 46h540v20H10z" /><circle cx="26" cy="56" r="11" fill={PAINT.steel[0]} /></g>
</Actor>

<!-- A milkman who only wanted to cross -->
<Actor w={300} h={330} at="right: 3%; bottom: var(--floor)" {@attach once({ move: [[80, '40em 0'], [520, [0, 0], 'out'], [600, [1, 0]], [660, [0, 0]], [4450, [0, 0]], [4780, '-10em 0', 'in']] })}>
  <ellipse cx="150" cy="324" rx="140" ry="8" fill="#14110f" opacity="0.35" stroke="none" />
  <g stroke-width="7"><circle cx="66" cy="272" r="46" fill="#ffffff22" /><circle cx="236" cy="272" r="46" fill="#ffffff22" /></g><g stroke="#c8d0d8" stroke-width="2.5">{#each [0, 30, 60, 90, 120, 150] as a (a)}<path d="M22 272h88" transform="rotate({a} 66 272)" /><path d="M192 272h88" transform="rotate({a} 236 272)" />{/each}</g><path d="M66 272l34-70h86l50 70h-86zM100 202l50 70M84 174l18 30M186 202l10-22h20" stroke-width="13" /><path d="M66 272l34-70h86l50 70h-86zM100 202l50 70M84 174l18 30M186 202l10-22h20" stroke={PAINT.green[0]} stroke-width="5" />
  <path d="M196 214h58v64q-28 12-58 0z" fill={PAINT.steel[0]} /><path d="M238 214h16v64q-8 4-18 5z" fill={PAINT.steel[1]} stroke="none" /><path d="M208 214v-14h34v14M196 214h58v64q-28 12-58 0z" /><path d="M196 236q28 10 58 0" />
  <Limb d="M174 214L128 232 134 296" w={24} tone={PAINT.cream} /><path d="M112 308q-2-14 18-14h18v14z" fill={PAINT.wood[0]} /><path d="M144 118q34-14 64 4 14 44 6 92-36 16-72 2-8-50 2-98z" fill={PAINT.cream[0]} /><path d="M208 122q14 44 6 92-10 5-22 6 12-50 2-102z" fill={PAINT.cream[1]} stroke="none" /><path d="M150 124q-8 50 2 90l-18-6q-10-40 0-78z" fill={PAINT.blue[0]} /><Limb d="M154 134L118 162 92 172" w={18} tone={PAINT.cream} /><Hand x={90} y={172} turn={-80} flip size={0.75} skin="deep" />
  <!-- His beard keeps the time -->
  <g transform="translate(168 72) scale(0.92)">
    <g {@attach once({ size: [[900, [0.7, 0]], [1500, [0.9, 0.25]], [3500, [1.1, 1], 'line'], [4000, [1.15, 1.12], 'line']] })} style="transform-origin: 0px 24px"><path d="M-48 14Q-66 120-40 200q10 44 30 60 0-20 10-30 8 14 14 26 26-30 30-70 20-90 4-172-48 30-96 0z" fill="#f1ece0" /><path d="M48 14q16 82-4 172-4 40-30 70l-4-14q20-100 6-216 18-4 32-12z" fill="#c9c2b2" stroke="none" /><path d="M-30 60q-8 60 4 120M-6 60q-6 70 0 130M18 60q6 60-2 120" stroke="#c9c2b2" /></g>
    <g {@attach once({ fade: [[1900, 1], [2300, 0]] })}><Face skin="deep" eyes="open" mouth="frown" stache="thick" hair="#1c1410" look={[-6, 3]} brow={6} /></g><g {@attach once({ fade: [[1900, 0], [2100, 1]] })}><Face skin="deep" eyes="half" mouth="frown" stache="thick" hair="#f1ece0" look={[-6, 3]} brow={-10} old /></g>
    <path d="M-54-18q-14-56 50-60 66-4 58 60-54-26-108 0z" fill={PAINT.red[0]} /><path d="M54-18q8-60-48-60 28 14 26 52z" fill={PAINT.red[1]} stroke="none" /><path d="M-50-38q50-30 102-2M-38-60q40-18 78 6" stroke="#fff" stroke-width="5" />
  </g>
  <!-- Cobwebs, and a new neighbour -->
  <g {@attach once({ fade: [[2200, 0], [2800, 1]] })}><path d="M214 116L276 60M214 116l70-14M214 116l40-70M240 92l-4-22M240 92l12 14M256 78l-4-24M256 78l16 26" stroke="#fff" stroke-width="3.5" /><path d="M276 60v54" stroke="#fff" stroke-width="3" /><g {@attach swing('move', 700, [0, -8], [0, 12])}><circle cx="276" cy="122" r="13" fill="#2a2523" /><path d="M264 116l-12-8M264 124h-14M288 116l12-8M288 124h14" stroke-width="4" /><circle cx="272" cy="120" r="4" fill="#fff" stroke="none" /><circle cx="281" cy="120" r="4" fill="#fff" stroke="none" /></g></g>
</Actor>

<style>
  .road { position: absolute; inset: auto 0 calc(var(--floor) + 9em); height: 0; }
  .boss { position: absolute; left: 0; bottom: 0; width: 27em; height: 27em; will-change: transform; }
</style>
