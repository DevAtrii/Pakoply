<script lang="ts">
  import Actor from './Actor.svelte';
  import Face from './Face.svelte';
  import { again, between, cues, frames, once, paper, part, swing } from './kit';
  import { PAINT, SKIN } from './paint';

  /** A wave hits the glass of the television. The sea leaves a few things behind, and a camel who was dressed for a wedding. */
  const HIT = 760;
  $effect(() =>
    cues([
      [0, 'drain', { gain: 0.7, pitch: 0.5 }], [300, 'whoosh', { pitch: 0.55 }], [HIT, 'tamatar', { pitch: 0.6 }], [HIT, 'thud'], [HIT + 40, 'drain', { pitch: 0.8 }], [HIT + 160, 'chappal'],
      [1900, 'hit-glass'], [2060, 'hit-glass', { pitch: 1.1 }], [2220, 'hit-glass', { pitch: 1.2 }], [1620, 'note-rip', { gain: 0.3, pitch: 1.8 }], [2300, 'note-rip', { gain: 0.3, pitch: 1.6 }], [3000, 'note-rip', { gain: 0.3, pitch: 1.7 }],
      [2500, 'whoosh', { pitch: 0.7, gain: 0.6 }], [3560, 'tamatar', { pitch: 1.1 }],
    ]),
  );
  // Drops on the glass: they wait, let go, stop, and let go again.
  const beads = Array.from({ length: 74 }, (_, i) => ({ x: between(i, 0.01, 0.99), y: between(i * 1.7, 0.02, 0.72), r: between(i * 2.9, 5, 17), go: between(i * 4.3, 200, 2300), far: between(i * 6.1, 0.08, 0.5), late: i % 9 === 0 }));
  const glass = frames<HTMLCanvasElement>((at, node) => {
    const { ink, wide, high } = paper(node);
    ink.clearRect(0, 0, wide, high);
    if (at < HIT) return;
    const dry = 1 - part(at, 4000, 4650);
    for (const { x, y, r, go, far, late } of beads) {
      const born = late ? 3600 : HIT + 140;
      if (at < born) continue;
      const t = at - born - (late ? 200 : go);
      const slip = part(t, 0, 500) ** 2 * 0.4 + part(t, 800, 1300) ** 2 * 0.6;
      const [px, top] = [x * wide, y * high];
      const py = top + slip * far * high;
      const size = r * (0.6 + 0.4 * part(at, born, born + 90)) * (1 - slip * 0.25);
      ink.globalAlpha = 0.34 * dry * (1 - part(t, 1500, 2400));
      if (py - top > 4) (ink.strokeStyle = '#c4efff'), (ink.lineWidth = size * 1.1), (ink.lineCap = 'round'), ink.beginPath(), ink.moveTo(px, top), ink.lineTo(px, py), ink.stroke();
      ink.globalAlpha = 0.95 * dry;
      ink.beginPath(), ink.moveTo(px, py - size * 1.7), ink.bezierCurveTo(px + size * 0.5, py - size * 0.8, px + size, py - size * 0.3, px + size, py + size * 0.15), ink.arc(px, py + size * 0.15, size, 0, Math.PI), ink.bezierCurveTo(px - size, py - size * 0.3, px - size * 0.5, py - size * 0.8, px, py - size * 1.7), ink.closePath();
      (ink.fillStyle = '#8fd6f7'), ink.fill(), (ink.lineWidth = 3), (ink.strokeStyle = '#14305e'), ink.stroke();
      ink.beginPath(), ink.arc(px - size * 0.34, py - size * 0.05, size * 0.26, 0, 7), (ink.fillStyle = '#fff'), ink.fill();
    }
    ink.globalAlpha = 1;
  });
  const FOAM = Array.from({ length: 9 }, (_, i) => `q${i % 2 ? 40 : 60} -${70 + (i % 3) * 24} 110 -10 q30 -30 60 10`).join('');
</script>

{#snippet weed(d: string, w = 20)}<path {d} stroke-width={w + 9} /><path {d} stroke="#1f8a4c" stroke-width={w} /><path {d} stroke="#5ad08c" stroke-width={w * 0.24} stroke-dasharray="16 14" />{/snippet}

<!-- The wave with its passenger -->
<Actor w={1500} h={1000} at="left: calc(50% - 75em); top: calc(100% - 63em)" {@attach once({ move: [[0, '70cqw 84em'], [520, '6cqw 10em', 'out'], [HIT, '-6cqw 0em', 'in'], [HIT + 60, '-6cqw 0em'], [HIT + 260, '-10cqw 130em', 'in']], size: [[520, 1], [HIT, [1.5, 1.25], 'in']] })}>
  <path d="M-900 1500V640Q-300 600 60 470 200 420 260 300 340 120 560 70 800 20 960 170 1010 250 960 330q-30-70-90-62 30 40 14 92-40-60-96-44 24 40 4 84-46-50-96-26-130 60-120 260 20 200 260 250 500 60 1500 40V1500z" fill="#1f6fb8" />
  <path d="M-900 1500V700Q-260 660 120 520 280 450 330 330 400 170 580 130 760 96 860 190 720 180 640 290 560 420 600 640 660 840 900 900 1300 960 2400 930V1500z" fill="#2f97de" stroke="none" />
  <path d="M-900 760Q-200 730 190 580 340 510 390 370 450 230 600 190M-600 900Q0 860 300 700 440 610 470 470M-300 1010Q200 960 420 820 540 730 540 600M-700 1130Q100 1100 520 940" stroke="#8fd6f7" stroke-width="16" /><path d="M230 640q90-40 140-130M420 260q50-60 110-84M60 760q90-20 160-60" stroke="#fff" stroke-width="11" opacity="0.8" />
  <path d="M300 250Q240 200 290 150q-10-70 70-70 10-70 90-50 30-60 100-30 50-50 110-6 60-30 100 14 70-10 90 50 70 0 80 66 60 20 40 84 30 50-10 92-26-60-84-52 26 40 8 86-36-52-92-38 20 36 0 80-44-46-92-24-6-50 30-86-50-16-88 18-8-40 24-70-60-20-104 26-10-36 14-66-90 0-140 70-60 90-120 116-60-20-16-90z" fill="#fff" />
  <path d="M340 220q-16-30 14-52M420 130q10-34 44-30M560 90q20-26 54-14M720 100q34-14 58 12M840 170q30 6 32 36" stroke="#8fd6f7" stroke-width="12" /><g fill="#fff"><circle cx="210" cy="220" r="26" /><circle cx="170" cy="150" r="15" /><circle cx="260" cy="90" r="18" /><circle cx="1010" cy="420" r="22" /><circle cx="960" cy="480" r="13" /><circle cx="400" cy="0" r="14" /></g>
  <!-- A crab, surfing on somebody's lost slipper -->
  <g transform="translate(700 40)"><g {@attach swing('turn', 420, -10, 9)}>
    <path d="M-130 46q-14-34 40-36l130-6q70 0 78 24 0 26-60 26H-90q-34 0-40-8z" fill={PAINT.gold[0]} /><path d="M-126 48q60 14 230-2-8 20-46 20H-86q-34 0-40-18z" fill={PAINT.red[0]} /><path d="M30 10q-30-50-70-44M30 10q-50-20-86 6" stroke={PAINT.blue[0]} stroke-width="13" />
    <g transform="translate(-20 -44)">{@render crab()}</g>
  </g></g>
</Actor>

{#snippet crab()}
  <g stroke-width="11"><path d="M-52 16l-34 14-8 26M-44 28l-22 22-2 20M52 16l34 14 8 26M44 28l22 22 2 20" /></g><g stroke={PAINT.red[0]} stroke-width="4"><path d="M-52 16l-34 14-8 26M-44 28l-22 22-2 20M52 16l34 14 8 26M44 28l22 22 2 20" /></g>
  <path d="M-46-10l-40-24M46-10l40-24" stroke-width="18" /><path d="M-46-10l-40-24M46-10l40-24" stroke={PAINT.red[0]} stroke-width="8" />
  <path d="M-84-30q-38 0-38-34 4-30 30-34l-4 26 22-20q24 16 16 40-6 18-26 22zM84-30q38 0 38-34-4-30-30-34l4 26-22-20q-24 16-16 40 6 18 26 22z" fill={PAINT.red[0]} /><path d="M-108-56q0-14 8-20M66-58q2-8 6-10" stroke={PAINT.red[2]} stroke-width="5" />
  <path d="M-64 6q0-40 64-40T64 6 0 44-64 6z" fill={PAINT.red[0]} /><path d="M64 6Q64 44 0 44q46-14 46-66 18 10 18 28z" fill={PAINT.red[1]} stroke="none" /><path d="M-46-6q8-14 26-16" stroke={PAINT.red[2]} stroke-width="6" />
  <path d="M-20-30v-20M20-30v-20" stroke-width="9" /><circle cx="-20" cy="-58" r="15" fill="#fff" /><circle cx="20" cy="-58" r="15" fill="#fff" /><path d="M-38-66h34v10q-2 12-17 12t-17-12zM4-66h34v10q-2 12-17 12T4-56z" fill="#14110f" /><path d="M-8-62H8" stroke-width="6" /><path d="M-32-60l8 8M10-60l8 8" stroke="#fff" stroke-width="3" />
  <path d="M0 8q-12-8-22 0-12 6-20-2-2 14 18 15 18 0 24-8 6 8 24 8 20-1 18-15-8 8-20 2-10-8-22 0z" fill="#2b1d16" stroke-width="3" /><path d="M-12 26q12 8 24 0" />
{/snippet}

<!-- For a moment there is only water -->
<Actor w={1600} h={1100} at="left: calc(50% - 80em); top: -14em; opacity: 0.94" {@attach once({ fade: [[HIT - 40, 0], [HIT, 1]], move: [[HIT, [0, 0]], [HIT + 180, [0, 1]], [HIT + 900, [0, 100], 'in']] })}>
  <path d="M-900 1500V130q60-90 120-10 40-50 70 0 30-80 100-10 30-40 70 0 40-90 120-10 30-40 60 0M-900 1500V130 {FOAM.length ? `q60-90 120-10 ${FOAM}${FOAM}` : ''} V1500z" fill="#38a3e6" stroke="none" />
  <path d="M-900 90 q60-90 120-10 {FOAM}{FOAM} V150 q-60 70-130 20-60 60-120 10-70 60-130 0-60 60-140 10-50 50-120 0-70 60-140 4-60 50-120 0-70 60-140 0-60 60-130 6-60 50-120 0-70 60-130 0-60 50-130 0-70 60-120 0-60 50-120 0z" fill="#fff" />
  <path d="M-200 420q60 40 130 0M200 330q50 34 110 0M620 460q70 40 140 0M1060 360q60 36 120 0M1400 500q60 30 110 0M80 640q60 36 120 0M460 720q60 36 130 0M900 660q50 30 110 0" stroke="#c4efff" stroke-width="15" />
  <!-- Down here life goes on -->
  <g fill="#8fd6f7" stroke="none" opacity="0.3"><path d="M420 200h110l-210 760h-190zM800 200h70l-120 760h-150zM1180 200h130l-90 760h-210z" /></g>
  <path d="M-200 1500V840q90-60 200-20t240-10 260 14 300-20 280 16 300-10 420 0v690z" fill="#1f6fb8" stroke="none" />
  <!-- A rickshaw, parked -->
  <g transform="translate(1130 640) rotate(-8)"><path d="M-130 90V-30q10-70 90-74h90q50 4 66 60l20 60q30 10 30 60v14z" fill={PAINT.green[1]} /><path d="M-130 0V-30q10-70 90-74h90q50 4 66 60l10 44z" fill={PAINT.gold[1]} /><path d="M20-76h34q26 4 36 40l8 32H20zM-100-66h90v62h-100q0-40 10-62z" fill="#8fd6f7" /><circle cx="-76" cy="96" r="32" fill="#14305e" /><circle cx="110" cy="96" r="30" fill="#14305e" /><circle cx="-76" cy="96" r="12" fill={PAINT.steel[0]} /><circle cx="110" cy="96" r="12" fill={PAINT.steel[0]} /><path d="M-128 30h270" stroke={PAINT.red[0]} stroke-width="10" /></g>
  <!-- Its driver, who will not let the tea get wet -->
  <g transform="translate(560 640) scale(1.15)"><g {@attach swing('turn', 700, -7, 7)}>
    <path d="M-150-120q10-84 120-90 110 6 124 90-20-20-40 0-20-22-42 0-20-20-42 0-20-22-42 0-20-20-40 0-18-20-38 0z" fill={PAINT.red[0]} /><path d="M-72-120q0-60 42-90 44 30 42 90-20-20-42 0-20-22-42 0z" fill="#fff3da" /><path d="M-30-210v-18M-30-120V40" stroke-width="8" />
    <path d="M20 128l-14 62M66 128l24 58" stroke-width="32" /><path d="M20 128l-14 62M66 128l24 58" stroke={PAINT.cream[0]} stroke-width="22" /><path d="M-6 50q48-20 96 0 12 50 6 92-54 18-108 0-6-44 6-92z" fill={PAINT.teal[0]} /><path d="M90 50q12 50 6 92-16 6-34 9 18-50 8-106z" fill={PAINT.teal[1]} stroke="none" />
    <path d="M6 70L-28 44" stroke-width="30" /><path d="M6 70L-28 44" stroke={PAINT.teal[0]} stroke-width="20" /><circle cx="-30" cy="34" r="14" fill={SKIN.tan[0]} /><path d="M84 70l44 6 10-40" stroke-width="30" /><path d="M84 70l44 6 10-40" stroke={PAINT.teal[0]} stroke-width="20" /><path d="M118-22h42l-6 42h-30z" fill="#b06c35" /><path d="M118-22h42l-2 12h-38z" fill="#fff" /><circle cx="140" cy="26" r="14" fill={SKIN.tan[0]} />
    <g transform="translate(42 -8)"><Face skin="tan" eyes="half" mouth="none" stache="thick" brow={-10} hair="#1c1410" look={[6, 2]} /><circle cx="-34" cy="32" r="19" fill={SKIN.tan[0]} /><circle cx="34" cy="32" r="19" fill={SKIN.tan[1]} /><path d="M-10 42q10-8 20 0" /></g>
  </g></g>
  {#each [[330, 380], [270, 440], [380, 450], [1270, 330], [1340, 390], [1210, 400], [820, 500], [760, 560]] as [x, y], i (i)}<g transform="translate({x} {y}) scale({i < 3 ? 1 : -1} 1)"><g {@attach swing('move', 380, [0, 0], [10, -8], { shift: i * 0.21 })}><path d="M-30 0q30-34 66 0-36 34-66 0l-22-18v36z" fill={[PAINT.gold, PAINT.pink][i % 2][0]} /><path d="M6-14q8 14 0 28" stroke={[PAINT.gold, PAINT.pink][i % 2][1]} stroke-width="5" /><circle cx="20" cy="-4" r="4.5" fill="#14110f" stroke="none" /></g></g>{/each}
  <g fill="#c4efff" stroke="#1f6fb8" stroke-width="5">{#each Array(16) as _, i (i)}<circle cx={between(i, 40, 1560)} cy={between(i * 3, 240, 800)} r={between(i * 5, 9, 34)} />{/each}</g>
</Actor>

<canvas {@attach glass}></canvas>

<!-- What the sea forgot -->
<Actor w={420} h={260} at="left: -3em; top: -4em" {@attach once({ fade: [[HIT, 0], [HIT + 10, 1, 'cut']], move: [[HIT + 700, [0, 0]], [3600, [0, 1.5]], [4500, [0, 3]]] })}><g {@attach swing('turn', 1900, -1.5, 1.5)}>{@render weed('M-10 60Q90 120 60 200T100 330', 22)}{@render weed('M0 40Q140 60 150 150T210 250', 18)}{@render weed('M20 30Q220 10 270 90T330 150', 15)}</g></Actor>
<Actor w={200} h={130} at="right: 24%; top: 17%" {@attach once({ size: [[HIT, 0], [HIT + 90, 1.3, 'out'], [HIT + 200, 1]], move: [[2350, [0, 0]], [2520, [0, 1.6]], [3200, '4em 70em', 'in']], turn: [[HIT, -22], [2350, -22], [2520, -4], [3200, 170, 'in']] })}>
  <path d="M6 74Q-4 26 60 28l90 0q46 4 44 38-4 34-52 34H58Q14 104 6 74z" fill={PAINT.wood[0]} /><path d="M16 72q-4-32 44-32h86q34 2 34 26-4 22-42 22H60q-38 2-44-16z" fill={PAINT.wood[2]} stroke-width="3" /><path d="M150 64Q110 30 64 40M150 64Q110 92 68 90" stroke-width="21" /><path d="M150 64Q110 30 64 40M150 64Q110 92 68 90" stroke={PAINT.pink[0]} stroke-width="11" /><circle cx="150" cy="64" r="9" fill={PAINT.gold[0]} /><path d="M30 70h.1M44 58h.1M44 80h.1" stroke-width="6" />
</Actor>
<!-- The crab knocks, asks to be let in, and leaves offended -->
<Actor w={280} h={200} at="right: 6%; top: 34%" {@attach once({ size: [[HIT, 0], [HIT + 110, 1.25, 'out'], [HIT + 230, 1]], move: [[2500, [0, 0]], [2620, [3, 0]], [3400, '40em -3em', 'in']] })}>
  <g transform="translate(140 118)"><g {@attach again({ turn: [[0, 0], [70, -9, 'in'], [160, 0]] }, { from: 1830, until: 2310 })}>{@render crab()}</g></g>
</Actor>

<!-- A fish, flat against the glass -->
<div class="fish" {@attach once({ size: [[HIT, 0], [HIT + 80, 1.35, 'out'], [HIT + 220, 1]], move: [[1560, [0, 0]], [1900, [0, 7]], [2260, [0, 7.6]], [2560, [0, 16]], [2960, [0, 16.6]], [3400, [0, 27]], [4000, [0, 29]], [4500, [0, 62], 'in']] })}>
  <svg class="slime" viewBox="0 0 160 300" preserveAspectRatio="none" {@attach once({ size: [[1560, [1, 0]], [3400, [1, 1]]], fade: [[3600, 1], [4200, 0]] })}><path d="M10 300V20Q30 0 50 16 80-4 104 14 130 0 150 24V300z" fill="#c4efff" opacity="0.5" /><path d="M46 300V40M112 300V50" stroke="#fff" stroke-width="7" opacity="0.7" /></svg>
  <Actor w={330} h={250} at="left: -16.5em; top: -12.5em"><g {@attach again({ size: [[0, 1], [160, [0.95, 1.08]], [360, 1]] }, { from: 1560, until: 3360 })} style="transform-origin: 165px 200px">
    <path d="M60 70L4 30q-10 40 14 62-28 20-18 66l58-34zM270 70l56-40q10 40-14 62 28 20 18 66l-58-34z" fill={PAINT.gold[0]} /><path d="M18 50l34 34M14 130l38-24M312 50l-34 34M316 130l-38-24" stroke={PAINT.gold[1]} stroke-width="6" />
    <path d="M120 28q20-44 56-26 30-14 38 28z" fill={PAINT.gold[0]} /><path d="M140 24l6-14M165 20V4M190 24l-6-14" stroke={PAINT.gold[1]} stroke-width="5" />
    <path d="M165 20q118 0 118 104T165 234 47 124 165 20z" fill={PAINT.teal[0]} /><path d="M283 124q0 110-118 110 74-24 82-110 4-60-28-90 64 22 64 90z" fill={PAINT.teal[1]} stroke="none" /><ellipse cx="165" cy="176" rx="82" ry="54" fill="#d6f6f2" stroke="none" />
    <g stroke={PAINT.teal[2]} stroke-width="5"><path d="M130 42q10 12 20 0 10 12 20 0 10 12 20 0M116 60q8 10 18 2M196 62q10 8 18-2" /></g><path d="M165 20q118 0 118 104T165 234 47 124 165 20z" />
    <g fill={PAINT.pink[0]} opacity="0.4" stroke="none"><ellipse cx="84" cy="150" rx="16" ry="10" /><ellipse cx="246" cy="150" rx="16" ry="10" /></g>
    <circle cx="94" cy="98" r="36" fill="#fff" /><circle cx="236" cy="98" r="36" fill="#fff" /><g {@attach again({ move: [[0, [0, 0]], [700, [0, 0]], [760, [9, 5]], [1300, [9, 5]], [1360, [0, 0]], [1500, [0, 0]]] }, { from: 1300 })}><circle cx="100" cy="100" r="13" fill="#14110f" /><circle cx="230" cy="100" r="13" fill="#14110f" /><circle cx="95" cy="94" r="5" fill="#fff" stroke="none" /><circle cx="225" cy="94" r="5" fill="#fff" stroke="none" /></g>
    <path d="M58 82q34-22 68-4M272 82q-34-22-68-4" fill="none" stroke-width="7" />
    <!-- Lips -->
    <path d="M165 138q22-18 44 0 28 12 20 40-4 28-32 30-16 12-32 2-16 10-32-2-28-2-32-30-8-28 20-40 22-18 44 0z" fill="#ff7a6b" /><path d="M229 178q-4 28-32 30-16 12-32 2 34-4 38-34 0-20-8-42 6-2 14 4 28 12 20 40z" fill="#d94b45" stroke="none" /><ellipse cx="165" cy="174" rx="24" ry="17" fill="#5b1420" /><path d="M122 158q8-12 22-10M182 146q10-4 18 4" stroke="#ffd1c4" stroke-width="7" />
  </g></Actor>
</div>

<!-- The wedding guest -->
<div class="behind"><div class="camel" {@attach once({ move: [[2480, [0, 62]], [2860, [0, 0], 'back'], [4300, [0, 0]], [4680, [0, 62], 'in']] })}>
  <Actor w={380} h={560} at="left: 0; bottom: 0">
    <path d="M112 280q-6 160-52 290h260q-46-130-52-290z" fill="#d9a35c" /><path d="M268 280q6 160 52 290h-80q-14-150-26-290z" fill="#ad7636" stroke="none" /><path d="M120 330q12 12 24 0M118 380q14 12 28 0M106 430q16 12 32 0" stroke="#ad7636" stroke-width="6" />
    <!-- Garland, once fresh -->
    <g>{#each Array(13) as _, i (i)}{const k = $derived(i / 12)}<circle cx={96 + k * 188} cy={400 + Math.sin(k * Math.PI) * 78} r="17" fill={i % 3 === 1 ? PAINT.red[0] : PAINT.gold[0]} /><circle cx={93 + k * 188} cy={396 + Math.sin(k * Math.PI) * 78} r="6" fill={i % 3 === 1 ? PAINT.red[2] : PAINT.gold[2]} stroke="none" />{/each}</g>
    <g {@attach once({ turn: [[2860, 0], [3060, -9], [3180, 9], [3300, -7], [3400, 0], [3540, -10, 'out'], [3600, 7, 'in'], [3800, 0]] })} style="transform-origin: 190px 320px">
      <path d="M92 178Q30 160 26 200q20 26 68 14zM288 178q62-18 66 22-20 26-68 14z" fill="#d9a35c" /><path d="M48 192q18 8 36 4M332 192q-18 8-36 4" stroke="#8a5a26" stroke-width="7" />
      <path d="M190 120q104 0 104 86 0 50-24 80 26 30 14 72-16 40-94 40t-94-40q-12-42 14-72-24-30-24-80 0-86 104-86z" fill="#e5b36d" /><path d="M294 206q0 50-24 80 26 30 14 72-16 40-94 40 56-20 60-66 0-26-10-46 24-40 16-120 38 24 38 80z" fill="#b8803e" stroke="none" />
      <!-- Muzzle with a split lip, nostrils like letter boxes -->
      <path d="M112 304q34-34 78-34t78 34q26 34 10 60-20 36-88 36t-88-36q-16-26 10-60z" fill="#f2cc93" /><path d="M268 304q26 34 10 60-20 36-88 36 62-18 62-64 0-20-6-46 12 4 22 14z" fill="#d3a062" stroke="none" />
      <path d="M146 306q14-12 26 2M208 308q12-14 26-2" stroke-width="8" /><path d="M190 312v26M190 338q-24 26-64 14M190 338q24 26 64 14" stroke-width="6" />
      <g {@attach once({ size: [[3400, 0], [3520, 1, 'out'], [3560, 0, 'in']] })} style="transform-origin: 190px 350px"><path d="M84 330q-34 30 0 60 30 10 50-14zM296 330q34 30 0 60-30 10-50-14z" fill="#f2cc93" /></g>
      <path d="M156 362h68l-6 16q-28 10-56 0z" fill="#fffdf6" /><path d="M179 363v18M202 363v18" stroke-width="4" />
      <!-- Tired eyes, long lashes -->
      {#each [-1, 1] as side (side)}<g transform="translate({190 + side * 56} 216)"><ellipse rx="25" ry="24" fill="#fff" /><circle cx={side * -4} cy="6" r="11" fill="#14110f" /><circle cx={side * -4 - 4} cy="2" r="4" fill="#fff" stroke="none" /><path d="M-30 4q30-12 60 0 0-36-30-36T-30 4z" fill="#b8803e" /><path d="M{side * 22}-2l{side * 18}-6M{side * 26} 4l{side * 18} 0M{side * 14}-6l{side * 14}-12" stroke-width="5" /><path d="M-18 32q18 8 36 0" stroke="#8a5a26" /></g>{/each}
      <!-- Wedding turban with its fan, and the sea on top of it -->
      <path d="M190 74q-30-90 26-104 40 4 50 28-34 4-36 76z" fill={PAINT.gold[0]} /><path d="M208 60q-8-54 16-78M222 64q0-40 26-62" stroke={PAINT.gold[1]} stroke-width="5" />
      <path d="M84 158q-6-92 106-92t106 92q-24-24-106-24T84 158z" fill={PAINT.pink[0]} /><path d="M296 158q6-80-76-90 34 30 30 76 30 4 46 14z" fill={PAINT.pink[1]} stroke="none" /><path d="M92 130Q160 60 260 82M88 146q80-70 196-34M140 74q70 0 140 40" stroke={PAINT.gold[0]} stroke-width="7" /><path d="M84 158q-6-92 106-92t106 92q-24-24-106-24T84 158z" />
      <path d="M190 108l15 17-15 19-15-19z" fill={PAINT.green[0]} /><circle cx="190" cy="126" r="5" fill="#fff" stroke="none" />
      {@render weed('M120 70Q70 90 80 150T54 240', 17)}{@render weed('M170 60Q110 60 112 110T96 180', 14)}{@render weed('M210 62Q290 60 292 130T318 220', 16)}
      <g transform="translate(150 46) rotate(-16)"><path d="M0-30l9 20 22 2-16 15 5 22L0 18l-20 11 5-22-16-15 22-2z" fill="#ff8a3c" /><circle cx="-5" cy="-3" r="3" fill="#14110f" stroke="none" /><circle cx="6" cy="-3" r="3" fill="#14110f" stroke="none" /><path d="M-4 6q5 4 9 0" stroke-width="3" /></g>
    </g>
    {#each [[70, 250], [316, 236], [120, 430], [262, 440], [190, 480]] as [x, y], i (x)}<path d="M{x} {y}q10 16 0 24-12-8 0-24z" fill="#8fd6f7" stroke-width="4" {@attach again({ move: [[0, [0, 0]], [600, [0, 110], 'in']], fade: [[0, 1], [520, 1], [600, 0]] }, { from: 2860, shift: i * 0.23 })} />{/each}
  </Actor>
  <!-- He had some of it in his mouth -->
  <Actor w={560} h={300} at="left: 17em; bottom: 9em" {@attach once({ size: [[3550, 0], [3640, 1, 'out'], [3780, 1], [3900, [1, 0.2], 'in']], fade: [[3800, 1], [3900, 0]] })}>
    <path d="M0 210Q200 160 330 60q20-50 70-50 10-30 50-10 50-6 50 40 50 20 20 60 20 50-40 50-30 40-70 10-40 20-70-10Q200 220 0 226z" fill="#8fd6f7" /><path d="M90 200q140-20 260-100M400 60q20-20 44-12M460 110q24 0 26-20" stroke="#fff" stroke-width="12" />
  </Actor>
</div></div>

<style>
  .fish { position: absolute; left: 45%; top: 31%; width: 0; height: 0; will-change: transform; }
  .slime { position: absolute; left: -9em; bottom: 0; width: 18em; height: 26em; transform-origin: 50% 100%; fill: none; }
  .camel { position: absolute; left: 8%; bottom: -8em; width: 38em; height: 56em; will-change: transform; }
</style>
