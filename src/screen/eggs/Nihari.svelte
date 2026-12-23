<script lang="ts">
  import Actor from './Actor.svelte';
  import Face from './Face.svelte';
  import Hand from './Hand.svelte';
  import { again, cues, once, swing } from './kit';
  import Limb from './Limb.svelte';
  import { PAINT, SKIN } from './paint';

  /** The cook climbs out of his own pot, runs all the way round the board and serves the television. */
  const [gravy, deep, oil] = ['#9c4314', '#6b2a0b', '#f08a2c'];
  $effect(() =>
    cues([
      [60, 'thud', { gain: 0.5 }], [180, 'shake', { until: 640, gain: 0.5 }], [660, 'doorslam', { gain: 0.8 }], [700, 'whoosh', { pitch: 1.2 }],
      ...Array.from({ length: 13 }, (_, i) => [900 + i * 165, 'hop', { gain: 0.35 + Math.abs(i - 5) * 0.06, pitch: 0.8 + (i % 2) * 0.12 }] as const),
      [2950, 'whoosh', { pitch: 0.7 }], [3320, 'tamatar'], [3330, 'thud'], [3900, 'drain', { gain: 0.5, pitch: 1.4 }],
    ]),
  );
  /** Gravy lost on the way: per cent across, per cent down, size. */
  const drops = [[13, 62, 1], [9, 47, 0.8], [17, 33, 0.6], [32, 26, 0.5], [47, 27, 0.5], [62, 25, 0.5], [77, 30, 0.6], [87, 43, 0.8], [88, 60, 1], [78, 73, 1.1]];
</script>

{#snippet ladle()}
  <path d="M-6 30L-7-108q-1-20 13-22 12-1 12 10" stroke-width="15" /><path d="M-6 30L-7-108q-1-20 13-22 12-1 12 10" stroke={PAINT.steel[0]} stroke-width="7" /><path d="M-4 20L-5-100" stroke={PAINT.steel[2]} stroke-width="2.5" />
  <path d="M-42-140q-2 44 38 45t44-41z" fill={PAINT.steel[0]} /><path d="M40-136q-4 40-44 41 26-10 30-42z" fill={PAINT.steel[1]} stroke="none" />
  <ellipse cx="-1" cy="-139" rx="42" ry="13" fill={gravy} /><path d="M-30-141q12-8 30-6" stroke={oil} stroke-width="5" /><path d="M6-134h16" stroke="#ffd34d" stroke-width="4" />
{/snippet}
{#snippet wrap()}
  <!-- Red checked cloth round the forehead -->
  <path d="M-45-46q-12-34 14-40 4-14 20-8 12-12 26-1 16-6 20 9 20 6 8 40z" fill="#2b1d16" />
  <path d="M-52-28q52-22 104 0l-3-20q-49-20-98 0z" fill="#fff3da" /><g stroke="#e4382b" stroke-width="4"><path d="M-49-38q49-20 98 0" /><path d="M-36-54l-3 20M-20-59l-2 20M-3-61v20M14-60l2 20M31-56l3 20" stroke-width="3.5" /></g><path d="M-52-28q52-22 104 0l-3-20q-49-20-98 0z" />
{/snippet}
{#snippet sweat()}<path d="M0-10q9 12 0 18-9-6 0-18z" fill="#bfeaff" stroke-width="3" />{/snippet}

{#snippet leg(shift: number, dark: boolean)}
  {const lungi = $derived(dark ? PAINT.teal[1] : PAINT.teal[0])}
  <g transform="translate(118 214)"><g {@attach again({ turn: [[0, -52], [150, 48], [300, -52]] }, { shift })}>
    <g transform="translate(0 42)"><g {@attach again({ turn: [[0, 14], [80, 6], [150, 30], [230, 96], [300, 14]] }, { shift })}>
      <Limb d="M0 0L-2 42" w={17} tone={dark ? [SKIN.tan[1], SKIN.deep[1], SKIN.tan[0]] : SKIN.tan} />
      <path d="M-8 24l5 3M-10 32l5 3M6 26l-4 4" stroke="#2b1d16" stroke-width="2.5" />
      <path d="M-14 42q-2 14 4 15h34q9 0 8-7-1-8-16-8-8 0-13-8z" fill={SKIN.tan[dark ? 1 : 0]} /><path d="M-15 57h48v8h-48z" fill={PAINT.wood[0]} /><path d="M4 40q12 4 14 16" stroke={PAINT.blue[0]} stroke-width="8" />
    </g></g>
    <path d="M-27-22Q-34 26-22 48q22 9 42-1 10-34 7-70z" fill={lungi} /><g stroke={PAINT.cream[0]} stroke-width="2.5" opacity="0.75"><path d="M-28 4q26 8 54 0M-27 24q24 8 51 0M-10-18q-4 34 0 66M10-18q3 34-1 66" /></g><path d="M-27-22Q-34 26-22 48q22 9 42-1 10-34 7-70z" />
  </g></g>
{/snippet}

<!-- What he spills -->
{#each drops as [x, y, size], i (i)}
  <Actor w={90} h={44} at="left: {x}%; top: {y}%" {@attach once({ size: [[880 + i * 205, 0], [960 + i * 205, size * 1.2, 'out'], [1040 + i * 205, size]], fade: [[3900, 1], [4500, 0]] })}>
    <path d="M6 24q-4-14 16-14 6-10 22-6 14-6 22 4 18 0 16 14 4 14-18 13-10 8-24 2-20 6-24-4-12 0-10-9z" fill={gravy} /><path d="M20 18q12-7 28-4" stroke={oil} stroke-width="5" /><circle cx="60" cy="26" r="4" fill={oil} stroke="none" />
  </Actor>
{/each}

<!-- His pot -->
<Actor w={250} h={250} at="left: 5%; bottom: var(--floor)" {@attach once({ move: [[0, [0, 45]], [180, [0, 0], 'back'], [2300, [0, 0]], [2700, [0, 48], 'in']] })}>
  <ellipse cx="125" cy="244" rx="122" ry="13" fill="#14110f" opacity="0.35" stroke="none" />
  <g {@attach swing('size', 210, [1, 0.94], [0.95, 1.08])} style="transform-origin: 125px 240px"><path d="M62 240q-22-30 2-52 2 16 12 18-4-30 24-44-2 22 14 30 0-16 12-22 0 18 14 26 10-8 8-20 26 18 18 42 10-4 10-14 18 24-4 36z" fill="#e4382b" /><path d="M86 240q-10-18 6-30 4 14 14 16-2-18 12-24 2 16 16 22 6-6 6-12 14 14 6 28z" fill="#ffd34d" stroke="none" /></g>
  <g fill="#c8622d"><path d="M22 206h52v36H22zM176 206h52v36h-52z" /><path d="M22 224h52M176 224h52M48 206v18M202 206v18" stroke-width="3" /></g>
  <g {@attach once({ turn: [[180, 0], [240, -4], [320, 4], [400, -5], [480, 5], [560, -6], [640, 6], [700, 0]], size: [[600, 1], [660, [1.08, 0.88]], [740, [0.95, 1.08]], [840, 1]] })} style="transform-origin: 125px 214px">
    <path d="M44 100Q6 116 12 158q8 54 113 56 105-2 113-56 6-42-32-58z" fill="#d9772e" /><path d="M206 100q38 16 32 58-8 54-113 56 74-12 84-60 6-30-3-54z" fill="#9a4714" stroke="none" /><path d="M30 134q-8 26 8 44" stroke="#ffc078" stroke-width="10" /><path d="M44 100Q6 116 12 158q8 54 113 56 105-2 113-56 6-42-32-58z" />
    <path d="M14 144q111 28 222 0v16q-111 28-222 0z" fill={PAINT.gold[0]} /><g fill={PAINT.red[0]} stroke-width="3">{#each [44, 84, 125, 166, 206] as x, i (x)}<path d="M{x} {155 + [0, 6, 8, 6, 0][i]}l9 8-9 8-9-8z" />{/each}</g>
    <ellipse cx="125" cy="98" rx="86" ry="20" fill="#e88b3e" /><ellipse cx="125" cy="97" rx="70" ry="13" fill={gravy} /><path d="M80 96q20-7 44-5" stroke={oil} stroke-width="5" />
    <!-- Two eyes in the gravy, before anyone expects them -->
    <g {@attach once({ move: [[260, [0, 26]], [380, [0, 0], 'back'], [600, [0, 0]], [650, [0, 30]]], fade: [[250, 0], [260, 1], [650, 1], [655, 0, 'cut']] })}>
      <path d="M92 96q0-38 33-38t33 38q-33 12-66 0z" fill={SKIN.tan[0]} /><path d="M92 84q33-16 66 0V72Q125 54 92 72z" fill="#fff3da" /><path d="M96 78q29-14 58 0M108 70v14M125 66v14M142 70v14" stroke="#e4382b" stroke-width="3" />
      <ellipse cx="112" cy="92" rx="9" ry="8" fill="#fff" stroke-width="3" /><ellipse cx="138" cy="92" rx="9" ry="8" fill="#fff" stroke-width="3" /><g {@attach again({ move: [[0, [-3, 0]], [90, [3, 0]], [180, [-3, 0]]] })}><circle cx="112" cy="92" r="4" fill="#14110f" stroke="none" /><circle cx="138" cy="92" r="4" fill="#14110f" stroke="none" /></g><path d="M100 82l20 6M150 82l-20 6" stroke-width="6" />
    </g>
    <path d="M55 106q70 24 140 0" stroke="#ffc078" stroke-width="5" />
    <path d="M20 118q-20 0-18 18t24 16M230 118q20 0 18 18t-24 16" stroke-width="14" /><path d="M20 118q-20 0-18 18t24 16M230 118q20 0 18 18t-24 16" stroke="#f7a81b" stroke-width="5" />
  </g>
  <g {@attach once({ move: [[180, [0, 0]], [240, [0, -8]], [300, [0, 0]], [360, [0, -14]], [420, [0, 0]], [480, [0, -10]], [560, [0, -26]], [650, [0, -30]], [1100, [120, -330], 'out'], [1700, [260, 300], 'in']], turn: [[180, 0], [240, -8], [300, 6], [420, -10], [560, 12], [650, 10], [1700, 760, 'line']] })} style="transform-origin: 125px 80px">
    <path d="M36 92q8-40 89-42 81 2 89 42-89 24-178 0z" fill="#e88b3e" /><path d="M214 92q-8-40-89-42 60 10 62 48 14-2 27-6z" fill="#9a4714" stroke="none" /><path d="M62 78q14-14 40-16" stroke="#ffd9a8" stroke-width="7" /><path d="M36 92q8-40 89-42 81 2 89 42-89 24-178 0z" /><path d="M110 50q0-20 15-20t15 20z" fill={PAINT.gold[0]} />
  </g>
</Actor>

<!-- The run: along the left side, behind the board, down the right side and across the front -->
<div class="run" {@attach once({
  move: [[660, '13cqw 0'], [860, '15cqw -30cqh', 'out'], [1080, '9cqw 0', 'in'], [1330, '5cqw -24cqh', 'line'], [1560, '14cqw -42cqh', 'line'], [2330, '76cqw -42cqh', 'line'], [2600, '86cqw -22cqh', 'line'], [2840, '80cqw 0', 'line'], [3060, '56cqw 26cqh', 'in']],
  size: [[660, 0.5], [860, 1], [1080, 0.95], [1330, 0.72], [1560, 0.58], [2330, 0.58], [2600, 0.74], [2840, 1], [3060, 1.5]],
  fade: [[640, 0], [660, 1, 'cut'], [3030, 1], [3060, 0]],
})}>
  <Actor w={260} h={330} at="left: -13em; bottom: 0" {@attach once({ size: [[2560, 1], [2600, [-1, 1]]] })}>
    <ellipse cx="124" cy="326" rx="70" ry="9" fill="#14110f" opacity="0.3" stroke="none" />
    <g {@attach again({ move: [[0, [0, 0]], [75, [0, -13]], [150, [0, 0]]] })}><g transform="rotate(7 118 214)">
      {@render leg(0.5, true)}
      <!-- Far arm, pumping -->
      <g {@attach swing('turn', 300, 30, -40)} style="transform-origin: 160px 138px"><Limb d="M160 138L196 168 224 142" w={19} tone={[SKIN.tan[1], SKIN.deep[1], SKIN.tan[0]]} /><Hand x={224} y={142} turn={35} /></g>
      <!-- Vest over a proud belly -->
      <path d="M66 140q8-26 40-30l26 2q34 4 42 40 14 34 0 62-26 26-84 18-34-14-34-52-2-24 10-40z" fill={PAINT.white[0]} /><path d="M174 152q14 34 0 62-26 26-84 18 60-6 72-40 6-24-10-66 18 6 22 26z" fill={PAINT.white[1]} stroke="none" />
      <path d="M96 108q8 26 36 4" fill={SKIN.tan[0]} /><path d="M110 118l3 8M118 119v8" stroke="#2b1d16" stroke-width="3" />
      <path d="M118 158q14-6 22 4 8 14-6 18-6 10-14 2-14 0-10-12 0-8 8-12z" fill={gravy} stroke="none" /><circle cx="92" cy="190" r="6" fill={oil} stroke="none" /><circle cx="104" cy="202" r="3.5" fill={gravy} stroke="none" /><path d="M150 190q8 2 8 8" stroke-width="3" />
      <path d="M66 140q8-26 40-30l26 2q34 4 42 40 14 34 0 62-26 26-84 18-34-14-34-52-2-24 10-40z" />
      <path d="M60 206q56 34 116 4l4 14q-62 32-124-4z" fill={PAINT.red[0]} /><path d="M76 220q-14 12-6 34M84 224q-4 14 2 26" stroke-width="10" /><path d="M76 220q-14 12-6 34M84 224q-4 14 2 26" stroke={PAINT.red[2]} stroke-width="4" />
      {@render leg(0, false)}
      <g transform="translate(136 72)" ><g {@attach swing('turn', 300, -5, 6)}><Face skin="tan" eyes="angry" mouth="yell" stache="walrus" brow={24} look={[3, 1]} stubble />{@render wrap()}<path d="M-50-38q-22 2-34-8 4 16 32 20zM-50-36q-16 14-32 12 12 12 34 0z" fill="#fff3da" stroke-width="4" /></g></g>
      <g {@attach again({ move: [[0, [0, 0]], [300, [-40, -22]]], fade: [[0, 1], [300, 0]] })}><g transform="translate(74 56) rotate(-60)">{@render sweat()}</g></g><g {@attach again({ move: [[0, [0, 0]], [300, [-46, 4]]], fade: [[0, 1], [300, 0]] }, { shift: 0.5 })}><g transform="translate(70 90) rotate(-90)">{@render sweat()}</g></g>
      <!-- Ladle arm -->
      <g {@attach again({ turn: [[0, -26], [140, 30, 'in'], [300, -26, 'out']] })} style="transform-origin: 78px 138px"><Limb d="M78 138L36 108 44 60" w={21} tone={SKIN.tan} /><g transform="translate(46 44) rotate(16)">{@render ladle()}</g><Hand x={44} y={62} turn={6} flip /></g>
    </g></g>
  </Actor>
</div>

<!-- Then he sees you, from behind the player cards so they stay readable -->
<div class="behind"><div class="close" {@attach once({ move: [[2960, [0, 62]], [3180, [0, 0], 'back'], [3960, [0, 0]], [4260, [0, 64], 'in']] })}>
  <Actor w={560} h={520} at="left: -28em; bottom: 0">
    <path d="M40 520q-4-120 110-146l260 0q114 26 110 146z" fill={PAINT.white[0]} /><path d="M410 374q114 26 110 146H420q6-90-40-146z" fill={PAINT.white[1]} stroke="none" />
    <path d="M150 374q-30 60-20 146M410 374q30 60 20 146" stroke-width="5" /><path d="M176 372q104 130 208 0z" fill={SKIN.tan[0]} /><path d="M262 420l4 14M280 424v14M298 420l-4 14" stroke="#2b1d16" stroke-width="5" /><path d="M320 470q26-14 44 8 6 22-14 28-10 14-28 2-24-2-16-22 2-12 14-16z" fill={gravy} stroke="none" />
    <path d="M70 392q50-26 92-20l-24 148H56q-10-80 14-128z" fill="#fff3da" /><g stroke="#e4382b" stroke-width="7"><path d="M66 420l90-8M62 452l88-6M60 486l84-6M90 384l-10 136M122 374l-14 146" /></g><path d="M70 392q50-26 92-20l-24 148H56q-10-80 14-128z" />
    <g transform="translate(280 236) scale(2.75)" stroke-width="2.4"><g {@attach once({ turn: [[3180, -4], [3280, 7, 'in'], [3420, 0, 'back']], size: [[3280, 1], [3340, [1.08, 0.94]], [3460, 1]] })}>
      <Face skin="tan" eyes="angry" mouth="yell" stache="walrus" brow={26} stubble />{@render wrap()}<path d="M48-40q20-8 30-2-10 12-29 12zM50-34q18 4 22 16-16 0-24-10z" fill="#fff3da" />
      <path d="M-30-18l10 4M-32-8l9 1" stroke="#a8211a" stroke-width="2" />
    </g></g>
    <g {@attach once({ turn: [[3080, 62], [3200, 74, 'out'], [3300, -16, 'in'], [3420, -12], [3900, -12], [4100, 20]] })} style="transform-origin: 470px 440px">
      <Limb d="M470 440L486 330 452 250" w={58} tone={SKIN.tan} ink={6} />
      <g transform="translate(448 226) rotate(-14) scale(2.1)" stroke-width="3">{@render ladle()}</g><Hand x={452} y={262} turn={-8} size={2.7} />
    </g>
  </Actor>
</div></div>

<!-- Served -->
<Actor w={420} h={300} at="left: calc(50% - 10em); top: 12%" {@attach once({ size: [[3290, 0.1], [3300, 0.2], [3370, 1.12, 'out'], [3450, 1]], fade: [[3290, 0], [3300, 1, 'cut'], [4380, 1], [4680, 0]] })}>
  {#each [[70, 150, 26, 250], [128, 190, 20, 330], [210, 200, 30, 210], [282, 186, 18, 360], [344, 150, 24, 200]] as [x, y, wide, far], i (x)}
    <g {@attach once({ size: [[3400, [1, 0.1]], [4600, [1, 1], 'out']] })} style="transform-origin: {x}px {y}px"><path d="M{x - wide / 2} {y}v{far - 60}q{-wide * 0.2} {wide * 1.3} {wide / 2} {wide * 1.3}t{wide / 2} {-wide * 1.3}V{y}z" fill={i % 2 ? gravy : deep} /><path d="M{x - wide / 5} {y + 20}v{far - 90}" stroke={oil} stroke-width="4" /></g>
  {/each}
  <path d="M30 150q-34-22-8-52 14-20 46-10-6-44 36-52 32-8 46 16 16-44 62-40 40 6 40 40 40-28 72 0 24 26 0 54 54-2 62 32 4 42-46 46 8 34-34 42-34 4-48-22-20 38-62 30-32-8-34-38-36 30-68 8-22-20-4-42-44 14-60-12z" fill={gravy} />
  <path d="M64 124q-6-22 20-26 0-34 34-32M168 66q22-22 44-10M286 86q22-2 26 16M330 138q20 0 22 14" stroke={oil} stroke-width="11" /><path d="M120 158q30 20 64 0t80 8" stroke={deep} stroke-width="14" opacity="0.7" />
  <g stroke-width="3" fill="#ffd34d"><path d="M118 98l46 14-3 9-46-14zM250 128l40-20 4 8-40 20zM196 172l-8 34-9-2 8-34z" /></g>
  <g fill="#1fa35a" stroke-width="3.5"><circle cx="226" cy="102" r="12" /><circle cx="102" cy="146" r="10" /><circle cx="318" cy="112" r="9" /><path d="M150 134q-16-14-4-24 8 4 8 12 10-8 16 2-2 12-20 10z" /></g><g fill="#fff3da" stroke="none"><circle cx="223" cy="100" r="3" /><circle cx="230" cy="105" r="3" /><circle cx="102" cy="146" r="3" /></g>
  <!-- The best bone of the pot goes down the glass last -->
  <g {@attach once({ move: [[3450, [0, 0]], [3700, [2, 10], 'in'], [3820, [2, 12]], [4640, [-8, 330], 'in']], turn: [[3450, -14], [4640, 26]] })} style="transform-origin: 224px 150px">
    <path d="M180 120q-20-8-14-24t24-8q4-18 22-12t10 24l24 60q20 0 20 16t-18 16q-4 16-20 12t-14-22z" fill="#fff3da" /><path d="M222 100l24 60q20 0 20 16t-18 16q-2-22-22-30z" fill="#dcc49a" stroke="none" /><path d="M180 120q-20-8-14-24t24-8q4-18 22-12t10 24l24 60q20 0 20 16t-18 16q-4 16-20 12t-14-22z" /><ellipse cx="194" cy="100" rx="11" ry="9" fill="#e8a46a" stroke-width="3.5" />
  </g>
</Actor>

<style>
  .run { position: absolute; left: 0; bottom: var(--floor); width: 0; height: 0; will-change: transform; }
  .close { position: absolute; left: 50%; bottom: -9em; width: 0; height: 0; will-change: transform; }
</style>
