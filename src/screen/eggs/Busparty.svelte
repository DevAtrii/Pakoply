<script lang="ts">
  import Actor from './Actor.svelte';
  import Face from './Face.svelte';
  import Hand from './Hand.svelte';
  import { again, cues, once, swing } from './kit';
  import Limb from './Limb.svelte';
  import { PAINT, SKIN } from './paint';

  /** The painted bus stops, thinks for a moment, and becomes a wedding. When it drives off, one dancer is still in the air. */
  const [ON, BEAT, OFF] = [900, 380, 3560];
  const beats = Array.from({ length: 7 }, (_, i) => ON + i * BEAT);
  /** The horn: steps above the lowest note. */
  const TUNE = [0, 4, 7, 4, 9, 7, 4, 0, 4, 7, 12, 7, 9, 12];
  $effect(() =>
    cues([
      [0, 'whoosh', { pitch: 0.7 }], [620, 'hit-wood', { pitch: 0.7 }], [ON - 60, 'power-on', { gain: 0.8 }],
      ...TUNE.map((step, i) => [ON + (i * BEAT) / 2, 'join', { pitch: 0.9 * 2 ** (step / 12), gain: 0.75 }] as const),
      ...beats.map((at) => [at, 'thud', { gain: 0.6, pitch: 1.2 }] as const), ...beats.map((at) => [at + BEAT / 2, 'taali', { gain: 0.35 }] as const),
      [OFF, 'whoosh'], [4160, 'wallet-sob', { gain: 0.6 }], [4340, 'thud'], [4500, 'hop'], [4620, 'hop'], [4740, 'hop'],
    ]),
  );
  /** Everything jumps on the beat. */
  const jump = (high: number, shift = 0) => again({ move: [[0, [0, 0]], [BEAT * 0.45, [0, -high], 'out'], [BEAT, [0, 0], 'in']] }, { from: ON, until: OFF, shift });
  const bulbs = Array.from({ length: 23 }, (_, i) => i);
</script>

{#snippet flower(x: number, y: number, r: number, a: string, b: string)}
  <g transform="translate({x} {y})" stroke-width="3">{#each [0, 60, 120, 180, 240, 300] as turn (turn)}<ellipse cy={-r} rx={r * 0.52} ry={r * 0.72} fill={a} transform="rotate({turn})" />{/each}<circle r={r * 0.52} fill={b} /></g>
{/snippet}
{#snippet wheel(x: number)}
  <g transform="translate({x} 392)"><circle r="42" fill="#2a2523" /><circle r="42" stroke="#5f5650" stroke-width="5" stroke-dasharray="7 10" fill="none" />
    <g {@attach once({ turn: [[0, -900], [620, 0, 'out'], [OFF, 0], [OFF + 500, 900, 'in']] })}><circle r="27" fill={PAINT.gold[0]} />{#each [0, 45, 90, 135] as turn (turn)}<path d="M-26 0H26" transform="rotate({turn})" stroke={PAINT.red[0]} stroke-width="6" />{/each}<circle r="10" fill={PAINT.cream[0]} stroke-width="4" /></g>
  </g>
{/snippet}
{#snippet passenger(x: number, skin: keyof typeof SKIN, hair: string, scarf: string | null, shift: number)}
  <g transform="translate({x} 194)"><g {@attach swing('turn', BEAT * 2, -13, 13, { from: ON, until: OFF, shift })} style="transform-origin: 0px 40px">
    {#if scarf}<path d="M-34 48Q-40-38 0-38T34 48z" fill={scarf} />{:else}<path d="M-36 52q0-24 36-24t36 24z" fill={PAINT.cream[0]} />{/if}
    <g transform="scale(0.52)"><Face {skin} eyes="happy" mouth="grin" stache={scarf ? 'none' : 'thick'} {hair} brow={-8} /><path d="M-49-16q-6-48 49-48t49 48q-18-26-49-26t-49 26z" fill={hair} /></g>
  </g></g>
{/snippet}

<div class="party">
<div class="bus" {@attach once({ move: [[0, '-90em 0'], [620, '3em 0', 'out'], [760, '0em 0', 'both'], [OFF, '0em 0'], [OFF + 160, '-4em 0', 'both'], [OFF + 540, '150cqw 0', 'in']], turn: [[560, 0], [660, 5], [800, 0], [OFF, 0], [OFF + 160, -9], [OFF + 540, -3]] })}>
  <!-- Coloured light, once the party starts -->
  <Actor w={760} h={440} at="left: 0; bottom: 0" {@attach once({ fade: [[ON - 10, 0], [ON + 60, 0.62], [OFF, 0.62], [OFF + 160, 0]] })}>
    {#each [[150, PAINT.pink[0], -34, 0], [290, PAINT.gold[0], -14, 0.3], [440, PAINT.teal[0], 12, 0.6], [580, PAINT.green[0], 32, 0.2]] as [x, fill, turn, shift] (x)}
      <g transform="translate({x} 120) rotate({turn})"><path d="M-12 0L-92-560H92L12 0z" fill={fill as string} stroke="none" opacity="0.75" {@attach swing('turn', BEAT * 4, -18, 18, { from: ON - 60, shift: shift as number })} /></g>
    {/each}
  </Actor>

  <Actor w={760} h={440} at="left: 0; bottom: 0">
    <ellipse cx="380" cy="434" rx="350" ry="12" fill="#14110f" opacity="0.4" stroke="none" />
    <g {@attach again({ size: [[0, [1.03, 0.94]], [BEAT * 0.45, [0.98, 1.05], 'out'], [BEAT, [1.03, 0.94], 'in']], move: [[0, [0, 0]], [BEAT * 0.45, [0, -26], 'out'], [BEAT, [0, 0], 'in']], turn: [[0, -1.6], [BEAT * 0.5, 1.6], [BEAT, -1.6]] }, { from: ON, until: OFF })} style="transform-origin: 380px 430px">
      <!-- The dance floor -->
      <g {@attach jump(44)}><g transform="translate(210 40)">
        <!-- Uncle, shoulders first -->
        <Limb d="M-14 54L-24 92" w={20} tone={PAINT.cream} /><Limb d="M14 54L30 88" w={20} tone={PAINT.cream} /><path d="M-36-16q36-14 72 0l8 78q-44 16-88 0z" fill={PAINT.cream[0]} /><path d="M-36-16q14-8 24-8l-4 90q-16 0-28-4z" fill={PAINT.blue[0]} /><path d="M36-16q-14-8-24-8l4 90q16 0 28-4z" fill={PAINT.blue[1]} />
        <g {@attach swing('turn', BEAT, -14, 14, { from: ON, until: OFF })} style="transform-origin: -32px 0px"><Limb d="M-32 0L-62-26-54-66" w={18} tone={PAINT.cream} /><Hand x={-54} y={-64} pose="point" size={0.85} turn={-8} /></g><g {@attach swing('turn', BEAT, 14, -14, { from: ON, until: OFF })} style="transform-origin: 32px 0px"><Limb d="M32 0L62-26 54-66" w={18} tone={PAINT.cream} /><Hand x={54} y={-64} pose="point" size={0.85} turn={8} flip /></g>
        <g transform="translate(0 -62) scale(0.78)"><g {@attach swing('move', BEAT, [-9, 0], [9, 0], { from: ON, until: OFF })}><Face eyes="happy" mouth="yell" stache="curl" brow={-10} lift={4} /><path d="M-52-20q-10-60 56-58 60 0 46 58-50-26-102 0z" fill={PAINT.pink[0]} /><path d="M-48-34q50-34 94-4M-34-54q40-20 72 4" stroke={PAINT.gold[0]} stroke-width="7" /><path d="M10-76q4-36 34-34-2 18-12 40z" fill={PAINT.gold[0]} /></g></g>
      </g></g>
      <g {@attach jump(32, 0.5)}><g transform="translate(520 62)">
        <!-- A goat who paid for a seat -->
        <Limb d="M-34 10L-40 58" w={12} tone={PAINT.white} /><Limb d="M-14 14L-12 60" w={12} tone={PAINT.white} /><Limb d="M34 10L30 58" w={12} tone={PAINT.white} /><Limb d="M50 6L56 56" w={12} tone={PAINT.white} />
        <path d="M-52-10q4-30 50-28 50-2 60 20 2 34-20 36h-70q-22-6-20-28z" fill={PAINT.white[0]} /><path d="M58-18q2 34-20 36h-50q40-4 46-46 18 0 24 10z" fill={PAINT.white[1]} stroke="none" /><path d="M-20-36q-14 24 10 26t10-22M20-34q10 20 30 8" fill="#8a5a3a" /><path d="M56-26q20-8 14-26" stroke-width="9" />
        <g {@attach swing('turn', BEAT, -15, 13, { from: ON, until: OFF })} style="transform-origin: -48px -16px"><path d="M-62-10q-10-50-30-70l36-10q26 30 28 62z" fill={PAINT.white[0]} /><path d="M-60-92q20-34 6-46 26 10 18 54zM-84-94q4-34-12-42 28 0 32 42z" fill="#8b8478" /><path d="M-52-84q30-10 34 8-14 12-32 6z" fill="#e59aa8" /><path d="M-104-92q26-14 48 6 6 34-12 40-34 6-54-6-10-22 18-40z" fill={PAINT.white[0]} /><path d="M-92-48q-2 26 8 34 8-14 8-34z" fill={PAINT.white[1]} /><path d="M-116-62q8 8 20 2M-118-74l6 2" /><path d="M-110-86l52-4q2 24-14 24-12 0-14-12-4 14-16 12-10-2-8-20z" fill="#14110f" /><path d="M-102-82l6 8M-78-84l6 8" stroke="#fff" /></g>
        <path d="M-56-16q10 16 26 2" stroke={PAINT.red[0]} stroke-width="9" /><circle cx="-40" cy="-2" r="9" fill={PAINT.gold[0]} />
      </g></g>

      <!-- Roof rack, then the body -->
      <path d="M52 128V92H650v36" stroke-width="13" /><path d="M52 128V92H650v36M150 92v36M250 92v36M350 92v36M450 92v36M550 92v36" stroke={PAINT.gold[0]} stroke-width="5" />
      <path d="M22 374V160q0-36 40-36h600q46 0 58 44l24 98v108z" fill={PAINT.red[0]} /><path d="M22 316h716v58H22z" fill={PAINT.blue[0]} /><path d="M22 348h716v26H22z" fill={PAINT.blue[1]} stroke="none" /><path d="M22 268h720l4 48H22z" fill={PAINT.gold[0]} /><path d="M40 146q8-10 30-10h580" stroke={PAINT.red[2]} stroke-width="8" />
      <!-- Windows with passengers -->
      {#each [54, 164, 274, 384] as x (x)}<path d="M{x} 164h96v88h-96z" fill="#123c4a" />{/each}
      {@render passenger(102, 'fair', '#2b1d16', PAINT.green[0], 0)}{@render passenger(212, 'tan', '#2b1d16', null, 0.5)}{@render passenger(322, 'deep', '#d9d4c8', PAINT.pink[0], 0.25)}{@render passenger(432, 'tan', '#1c1410', null, 0.7)}
      {#each [54, 164, 274, 384] as x (x)}<path d="M{x} 222h96v30h-96z" fill={PAINT.red[0]} /><path d="M{x} 228h96" stroke={PAINT.gold[0]} stroke-width="4" /><path d="M{x} 164h96v88h-96z" /><path d="M{x + 8} 172q14 18 22 0 8 18 22 0 8 18 22 0 8 14 14 0" stroke={PAINT.gold[0]} stroke-width="5" />{/each}
      <!-- Door, windscreen, driver -->
      <path d="M498 160h78v202h-78z" fill="#0f2322" /><path d="M602 164h62q28 0 36 34l12 54H602z" fill="#9fe0f5" /><path d="M602 164h30l-30 60z" fill="#fff" opacity="0.6" stroke="none" />
      <g transform="translate(646 216) scale(0.5)"><Face eyes="open" mouth="smirk" stache="walrus" /><path d="M-44-20h88v14q-4 20-24 20T-2-2q-4 16-22 16T-44-6z" fill="#14110f" /><path d="M-34-14l12 14M10-14l12 14" stroke="#fff" /><path d="M-50-22q0-44 50-44t50 44z" fill={PAINT.green[0]} /></g><path d="M602 164h62q28 0 36 34l12 54H602z" /><path d="M652 252q8-26 30-22" stroke-width="7" />
      <!-- Hand painted panels: flowers, a peacock, a truck's worth of diamonds -->
      {@render flower(92, 292, 13, PAINT.pink[0], PAINT.cream[0])}{@render flower(186, 292, 13, PAINT.green[0], PAINT.cream[0])}{@render flower(280, 292, 13, PAINT.pink[0], PAINT.cream[0])}{@render flower(374, 292, 13, PAINT.green[0], PAINT.cream[0])}{@render flower(462, 292, 13, PAINT.pink[0], PAINT.cream[0])}{@render flower(650, 292, 13, PAINT.pink[0], PAINT.cream[0])}
      <g stroke-width="3">{#each [138, 232, 326, 420, 604, 700] as x (x)}<path d="M{x} 278l14 14-14 14-14-14z" fill={PAINT.blue[0]} /><path d="M{x} 285l7 7-7 7-7-7z" fill="#fff" />{/each}</g>
      <g transform="translate(330 338)"><path d="M0 14Q-50 24-84-8-60-24-34-6-46-30-20-30-4-18 0 0q4-18 20-30 26 0 14 24 26-18 50-2Q50 24 0 14z" fill={PAINT.green[0]} stroke-width="3.5" /><g fill={PAINT.gold[0]} stroke-width="2.5"><circle cx="-62" cy="-6" r="6" /><circle cx="-24" cy="-18" r="6" /><circle cx="24" cy="-18" r="6" /><circle cx="62" cy="-6" r="6" /></g><path d="M-9 18Q-14-14 0-26 14-14 9 18z" fill={PAINT.teal[0]} stroke-width="3.5" /><circle cy="-22" r="8" fill={PAINT.teal[0]} stroke-width="3.5" /><path d="M6-22l10 3-9 4z" fill={PAINT.gold[0]} stroke-width="2.5" /></g>
      <!-- Front: crown, big eyelashes, a smile of a bumper -->
      <path d="M560 130q10-60 84-70 66 4 78 74l-20 12q-40-24-142-16z" fill={PAINT.gold[0]} /><path d="M640 66l12 20 24 2-18 16 6 24-24-12-22 12 6-24-18-16 22-2z" fill={PAINT.pink[0]} /><path d="M578 118q20-40 40-44M704 118q-10-32-28-44" stroke={PAINT.red[0]} stroke-width="7" />
      <path d="M738 316h26q8 0 8 10v24q0 10-8 10h-26z" fill={PAINT.steel[0]} /><path d="M716 312q22 2 24 28" stroke={PAINT.steel[0]} stroke-width="6" />
      <g transform="translate(722 290)"><ellipse rx="17" ry="22" fill="#fff3c4" /><path d="M-16-8q16-14 32 0-2-18-16-18t-16 18z" fill={PAINT.red[1]} {@attach again({ size: [[0, [1, 1]], [60, [1, 2.4]], [140, [1, 1]]] }, { from: 780, until: 920 })} /><path d="M8-22l8-12M16-14l12-6" stroke-width="4" /></g>
      <!-- Every bulb it owns -->
      <path d="M22 262h720" stroke-width="13" />{#each bulbs as i (i)}<circle cx={38 + i * 30.5} cy="262" r="7.5" fill="#6b5a3a" stroke-width="3" /><circle cx={38 + i * 30.5} cy="262" r="7.5" fill={['#ffe36b', '#ff86ba', '#8fffc0'][i % 3]} stroke-width="3" {@attach again({ fade: [[0, 1], [BEAT, 0.25], [BEAT * 2, 1]] }, { from: ON, shift: (i % 3) / 3 })} style="opacity: 0" />{/each}
      <!-- Chains -->
      {#each Array(20) as _, i (i)}<g {@attach swing('turn', BEAT, -16, 16, { from: ON, until: OFF, shift: (i % 4) / 4 })} style="transform-origin: {48 + i * 35}px 374px"><path d="M{48 + i * 35} 374v18" stroke-width="7" /><path d="M{48 + i * 35} 374v18" stroke={PAINT.steel[0]} /><path d="M{48 + i * 35} 390l7 9-7 9-7-9z" fill={PAINT.steel[0]} stroke-width="3" /></g>{/each}
      <path d="M22 374V160q0-36 40-36h600q46 0 58 44l24 98v108z" />

      <!-- The conductor lives in the doorway -->
      <g {@attach once({ fade: [[OFF + 2000, 1]] })}><g {@attach swing('turn', BEAT * 2, -5, 9, { from: ON, until: OFF })} style="transform-origin: 536px 180px">
        <Limb d="M528 300L520 366" w={19} tone={PAINT.coal} /><Limb d="M550 300L566 358" w={19} tone={PAINT.coal} /><path d="M502 372q0-10 26-10v12h-26zM556 366q20-8 30 6l-28 4z" fill={PAINT.wood[0]} /><path d="M508 224q32-12 62 0l4 82q-34 10-68 0z" fill={PAINT.green[0]} /><path d="M570 224l4 82-22 5q14-40 4-91z" fill={PAINT.green[1]} stroke="none" /><path d="M540 222v84" /><path d="M514 268h26v24h-26z" fill={PAINT.wood[0]} stroke-width="4" /><path d="M518 266l4-14h8v14M528 264l6-12h6v12" fill="#8fd19e" stroke-width="3" />
        <Limb d="M512 234L494 204 512 168" w={16} tone={PAINT.green} /><Hand x={512} y={170} size={0.75} />
        <g {@attach again({ turn: [[0, 0], [BEAT * 0.4, 34, 'in'], [BEAT, 0]] }, { from: ON, until: OFF })} style="transform-origin: 566px 236px"><Limb d="M566 236L612 244 634 220" w={16} tone={PAINT.green} /><Hand x={634} y={222} size={0.85} turn={40} pose="open" /></g>
        <g transform="translate(540 186) scale(0.62)"><Face eyes="open" mouth="yell" stache="thin" look={[4, 1]} brow={-6} lift={3} /><path d="M-50-14q-14-54 50-54 66 0 50 54-10-26-24-30-30 14-50 0-14 6-26 30z" fill="#1c1410" /><path d="M-48-34q48-24 96 0l-2 12q-46-20-92 0z" fill={PAINT.red[0]} /></g>
      </g></g>
      {@render wheel(148)}{@render wheel(618)}
    </g>
  </Actor>
</div>

<!-- One dancer notices a little late that the floor has left -->
<Actor w={200} h={260} at="left: calc(50% - 4em); bottom: 0" {@attach once({ move: [[ON, [-4, -30]], [ON + 1, [-4, -30]], [OFF + 120, [-4, -34]], [4180, [-4, -35], 'line'], [4340, [-4, 0], 'in'], [4460, [-4, 0]], [4920, '100cqw 0', 'in']] })}>
  <g {@attach once({ move: [[0, '-1200px 0px'], [620, '0px 0px', 'out']] })}><g {@attach jump(30, 0.3)}><g {@attach once({ size: [[4330, 1], [4360, [1.25, 0.7]], [4460, 1, 'back']], turn: [[4460, 0], [4560, 14]] })} style="transform-origin: 100px 256px">
    <g {@attach swing('turn', 170, -26, 26, { from: 3780, until: 4180 })} style="transform-origin: 86px 190px"><Limb d="M86 190L78 238" w={22} tone={PAINT.gold} /><path d="M58 252q0-13 30-13v13z" fill={PAINT.red[0]} /></g><g {@attach swing('turn', 170, 26, -26, { from: 3780, until: 4180 })} style="transform-origin: 114px 190px"><Limb d="M114 190L122 238" w={22} tone={PAINT.gold} /><path d="M112 252v-13q30 0 30 13z" fill={PAINT.red[0]} /></g>
    <path d="M60 116q40-16 80 0 4 40 18 82-58 20-116 0 14-42 18-82z" fill={PAINT.teal[0]} /><path d="M140 116q4 40 18 82-18 7-40 9 18-46 6-96z" fill={PAINT.teal[1]} stroke="none" /><path d="M46 186q54 18 108 0" stroke={PAINT.gold[0]} stroke-width="8" /><path d="M100 112v28M88 114q12 16 24 0" stroke={PAINT.gold[0]} stroke-width="5" /><path d="M60 116q40-16 80 0 4 40 18 82-58 20-116 0 14-42 18-82z" />
    <g {@attach swing('turn', BEAT, -16, 16, { from: ON, until: OFF })} style="transform-origin: 66px 130px"><Limb d="M66 130L34 104 46 62" w={19} tone={PAINT.teal} /><Hand x={46} y={64} pose="open" flip size={0.95} /></g><g {@attach swing('turn', BEAT, 16, -16, { from: ON, until: OFF })} style="transform-origin: 134px 130px"><Limb d="M134 130L166 104 154 62" w={19} tone={PAINT.teal} /><Hand x={154} y={64} pose="open" size={0.95} /></g>
    <g transform="translate(100 66) scale(0.84)">
      <path d="M-56 50Q-66-70 0-70T56 50q-16 12-26-4h-60q-10 16-26 4z" fill="#1c1410" />
      <g {@attach once({ fade: [[3860, 1], [3861, 0, 'cut']] })}><Face skin="fair" eyes="happy" mouth="grin" brow={-8} hair="#1c1410" /></g><g {@attach once({ fade: [[3860, 0], [3861, 1, 'cut'], [4180, 1], [4181, 0, 'cut']] })}><Face skin="fair" eyes="wide" mouth="flat" brow={-20} lift={8} hair="#1c1410" /></g><g {@attach once({ fade: [[4180, 0], [4181, 1, 'cut']] })}><Face skin="fair" eyes="wide" mouth="yell" brow={-24} lift={6} look={[6, 0]} hair="#1c1410" /></g>
      <path d="M-50-14Q-46-66 0-66T50-14Q30-46 0-48T-50-14z" fill="#1c1410" /><path d="M0-50v14" stroke={PAINT.gold[0]} stroke-width="5" /><circle cy="-32" r="6" fill={PAINT.red[0]} stroke-width="3" /><circle cx="-52" cy="26" r="7" fill={PAINT.gold[0]} stroke-width="3" /><circle cx="52" cy="26" r="7" fill={PAINT.gold[0]} stroke-width="3" />
    </g>
  </g></g></g>
</Actor>
</div>
<!-- Dust where the bus was -->
<Actor w={300} h={120} at="left: calc(50% - 40em); bottom: calc(var(--floor) - 1em)" {@attach once({ size: [[OFF + 200, 0], [OFF + 420, 1, 'out'], [4500, 1.3]], fade: [[OFF + 200, 0.95], [4500, 0]] })}><path d="M30 110q-30-10-14-40 14-20 40-10 6-44 50-40 34 4 40 30 34-24 60 4 14 20 4 34 40-10 52 10 4 14-10 14z" fill="#fff3da" /><path d="M60 80q10-14 26-10M140 66q14-10 28 0" stroke="#dcc49a" stroke-width="7" /></Actor>

<style>
  /* A little smaller than drawn, so nobody on the roof covers the turn sign. */
  .party { position: absolute; inset: 0 0 var(--floor); scale: 0.84; transform-origin: 50% 100%; }
  .bus { position: absolute; left: calc(50% - 38em); bottom: -1em; width: 76em; height: 44em; transform-origin: 50% 100%; will-change: transform; }
</style>
