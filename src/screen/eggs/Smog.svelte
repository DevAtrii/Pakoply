<script lang="ts">
  import Actor from './Actor.svelte';
  import Face from './Face.svelte';
  import Hand from './Hand.svelte';
  import { again, between, cues, frames, once, paper, part, swing } from './kit';
  import Limb from './Limb.svelte';
  import { PAINT } from './paint';

  /**
   * Smog rolls in until only eyes are left. A rubber glove wipes the screen clean, and one last little cloud tries to look innocent.
   * On phones everybody would wipe a part: see `wiped`, which only needs the strokes.
   */
  $effect(() =>
    cues([
      [0, 'drain', { pitch: 0.55 }], [900, 'power-off', { gain: 0.35, pitch: 0.8 }], [1330, 'tick', { gain: 0.7 }], [1560, 'tick', { gain: 0.7, pitch: 1.2 }],
      ...[1760, 1900, 2040, 2280, 2420, 2560, 2780, 2920, 3060].map((at, i) => [at, 'chappal', { gain: 0.35, pitch: 1.9 + (i % 3) * 0.25 }] as const),
      [1720, 'whoosh'], [2240, 'whoosh'], [2740, 'whoosh'], [4060, 'whoosh', { pitch: 1.5 }], [4160, 'thud', { gain: 0.7, pitch: 1.6 }],
    ]),
  );

  /** Three wipes: when, from where to where (part of the width), and how high (part of the height). */
  const WIPES = [[1700, 2180, 1.12, -0.16, 0.16], [2230, 2690, -0.16, 1.14, 0.47], [2740, 3220, 1.14, -0.3, 0.76]] as const;
  type Spot = [x: number, y: number];
  function along(n: number, at: number, wide: number, high: number): Spot {
    const [from, to, a, b, row] = WIPES[n];
    const k = part(at, from, to);
    return [(a + (b - a) * k) * wide, (row + Math.sin(k * 16) * 0.05) * high];
  }
  /** Every stroke of the cloth up to now. */
  const wiped = (at: number, wide: number, high: number): Spot[][] =>
    WIPES.map(([from, to], n) => (at <= from ? [] : Array.from({ length: 25 }, (_, i) => along(n, from + ((Math.min(at, to) - from) * i) / 24, wide, high))));

  const TONES = [['#8f8153', '#766a42', '#a3945f'], ['#b3a06a', '#96854f', '#c6b37b'], ['#d1bd86', '#b09c65', '#e6d5a2']] as const;
  /** One bank of smog, painted once and then only moved. */
  function bank(seed: number, [tone, shade, light]: readonly [string, string, string], high: number): HTMLCanvasElement {
    const cloth = document.createElement('canvas');
    [cloth.width, cloth.height] = [1000, 820];
    const ink = cloth.getContext('2d')!;
    const puffs = Array.from({ length: 34 }, (_, i) => [between(seed + i, 40, 800), between(seed + i * 3.3, 20, 760), between(seed + i * 7.1, 70, 140)]);
    const edge = Array.from({ length: 9 }, (_, i) => [between(seed + i * 5, 760, 900), 30 + i * 92, between(seed + i * 2, 60, 92)]);
    puffs.push(...edge);
    for (const [grow, color] of [[5, '#14110f'], [0, tone]] as const) {
      ink.fillStyle = color;
      for (const [x, y, r] of puffs) ink.beginPath(), ink.arc(x, y, r + grow, 0, 7), ink.fill();
      ink.fillRect(0, 0, 806, high + 100);
      // Nothing may show through between the clouds at the edge.
      for (const [x, y] of edge) ink.fillRect(700, y - 48, x - 700, 96);
    }
    // Clouds within the cloud, each with a dark belly and a shine.
    ink.lineCap = 'round';
    for (let n = 0; n < 15; n += 1) {
      const [x, y, r] = [between(seed + n * 3, -20, 740), ((n * 283) % 760) + 30, between(seed + n, 34, 62)];
      const lumps = [[0, 0, 1], [0.95, 0.25, 0.8], [-0.95, 0.3, 0.75], [0.45, -0.55, 0.8], [-0.5, -0.4, 0.7], [1.7, 0.5, 0.5], [-1.6, 0.55, 0.45]];
      for (const [grow, color, dy] of [[4, '#14110fb0', 0], [0, shade, 0], [-6, light, -7]] as const) {
        ink.fillStyle = color;
        for (const [dx, up, size] of lumps) ink.beginPath(), ink.arc(x + dx * r, y + up * r + dy, Math.max(4, r * size + grow), 0, 7), ink.fill();
      }
      ink.strokeStyle = '#ffffff70';
      ink.lineWidth = 6;
      ink.beginPath(), ink.arc(x + r * 0.42, y - r * 0.6, r * 0.55, 3.5, 4.7), ink.stroke();
    }
    return cloth;
  }
  let banks: HTMLCanvasElement[] = [];
  const bubbles = Array.from({ length: 60 }, (_, i) => [i % 3, between(i, 0, 1), between(i * 2.7, -1, 1), between(i * 5.1, 4, 15)] as const);
  let glove = $state<HTMLElement>();

  const smog = frames<HTMLCanvasElement>((at, node) => {
    const { ink, wide, high } = paper(node);
    banks = banks.length ? banks : [0, 1, 2, 3].map((n) => bank(n * 40 + 3, TONES[n < 3 ? n : 1], high));
    ink.clearRect(0, 0, wide, high);
    // Banks from both sides, each layer a little later.
    [0, 1, 2, 3].forEach((n) => {
      const k = 1 - (1 - part(at, n * 170, 950 + n * 130)) ** 2.2;
      const left = n % 2 === 0;
      ink.save();
      ink.globalAlpha = 0.93;
      if (!left) ink.translate(wide, 0), ink.scale(-1, 1);
      ink.drawImage(banks[n], -1960 + k * (wide * 0.62 + 160) + Math.sin(at / 420 + n) * 14 - 40, -30 + Math.sin(at / 600 + n * 2) * 10, 1000, 820);
      ink.drawImage(banks[n], -1000 + k * (wide * 0.62 + 160) + Math.sin(at / 420 + n) * 14 - 40, -30 + Math.sin(at / 600 + n * 2) * 10, 1000, 820);
      ink.restore();
    });
    // The player cards stay readable: the smog gets thin near the floor.
    ink.globalCompositeOperation = 'destination-out';
    const thin = ink.createLinearGradient(0, high * 0.76, 0, high * 0.86);
    thin.addColorStop(0, '#0000'), thin.addColorStop(1, '#000d');
    ink.fillStyle = thin;
    ink.fillRect(0, high * 0.76, wide, high * 0.24);
    const strokes = wiped(at, wide, high);
    ink.lineCap = ink.lineJoin = 'round';
    for (const [wideness, alpha] of [[high * 0.4, 0.55], [high * 0.34, 1]] as const) {
      ink.lineWidth = wideness;
      ink.globalAlpha = alpha;
      for (const stroke of strokes) trace(ink, stroke);
    }
    // Whatever the cloth missed gives up.
    ink.globalAlpha = part(at, 3150, 3450);
    ink.fillRect(0, 0, wide, high);
    // Soap: streaks and bubbles along the way of the cloth.
    ink.globalCompositeOperation = 'source-over';
    strokes.forEach((stroke, n) => {
      const dry = 1 - part(at, WIPES[n][1], WIPES[n][1] + 620);
      if (!stroke.length || dry <= 0) return;
      ink.globalAlpha = 0.5 * dry;
      ink.strokeStyle = '#e9fbff';
      for (const [off, w] of [[-0.12, 5], [-0.04, 3], [0.05, 7], [0.13, 4]]) ink.save(), ink.translate(0, off * high), (ink.lineWidth = w), trace(ink, stroke), ink.restore();
      ink.globalAlpha = dry;
      ink.lineWidth = 2.5;
      for (const [row, k, off, r] of bubbles) {
        const [from, to] = WIPES[row];
        const born = from + (to - from) * k;
        if (row !== n || at < born) continue;
        const [x, y] = along(row, born, wide, high);
        ink.beginPath(), ink.arc(x, y + off * high * 0.15 + (at - born) * 0.05, r, 0, 7);
        ink.fillStyle = '#ffffffb0', ink.fill(), (ink.strokeStyle = '#2a5bd7'), ink.stroke();
      }
    });
    ink.globalAlpha = 1;
    // The glove holds the cloth.
    const now = at < WIPES[1][0] - 25 ? 0 : at < WIPES[2][0] - 25 ? 1 : 2;
    const [x, y] = along(now, at, wide, high);
    if (glove) glove.style.transform = `translate(${x / 10 - 24}em, ${y / 10 - 20}em) rotate(${(now === 1 ? 14 : -14) + Math.sin(at / 60) * 4}deg)`;
  });
  function trace(ink: CanvasRenderingContext2D, stroke: Spot[]): void {
    if (!stroke.length) return;
    ink.beginPath();
    stroke.forEach(([x, y], i) => (i ? ink.lineTo(x, y) : ink.moveTo(x, y)));
    ink.stroke();
  }
  /** Eyes in the dark: per cent across, per cent down, size, when, colour. */
  const eyes = [[34, 40, 1.2, 1180, '#fff'], [80, 20, 0.8, 1260, '#ffe36b'], [10, 62, 1.1, 1330, '#fff'], [30, 66, 0.7, 1420, '#fff'], [90, 66, 1, 1470, '#fff'], [52, 24, 0.7, 1530, '#a8ff9a']] as const;
</script>

{#snippet puff(tone: string, dark: string)}
  <path d="M40 150q-40-6-34-44 6-28 36-28 2-44 46-48 30-2 46 22 30-20 56 2 20 18 12 46 34 8 28 38-6 26-38 24-16 22-50 12-28 18-56 0-30 10-46-24z" fill={tone} /><path d="M202 100q34 8 28 38-6 26-38 24-16 22-50 12-28 18-56 0-20 8-34-6 90 10 128-14 24-18 22-54z" fill={dark} stroke="none" /><path d="M40 150q-40-6-34-44 6-28 36-28 2-44 46-48 30-2 46 22 30-20 56 2 20 18 12 46 34 8 28 38-6 26-38 24-16 22-50 12-28 18-56 0-30 10-46-24z" /><path d="M58 82q0-26 24-34M22 104q2-10 12-12" stroke="#fff" opacity="0.6" stroke-width="7" />
{/snippet}

<canvas {@attach smog}></canvas>

<!-- Two clouds lead the way. They do not feel well either. -->
<Actor w={236} h={190} at="left: 4%; top: 22%" {@attach once({ move: [[0, '-40em 0'], [900, '6em 0', 'out'], [1700, '9em 1em', 'line'], [2000, '-46em 0', 'in']] })}>
  <g {@attach again({ size: [[0, 1], [70, [1.08, 0.94]], [140, 1], [210, [1.08, 0.94]], [280, 1], [700, 1]] }, { from: 250 })} style="transform-origin: 118px 180px">{@render puff('#cbb67c', '#9c8850')}<g transform="translate(112 106)"><Face bare eyes="half" mouth="none" brow={-16} hair="#4a3f22" /><path d="M-40 22q40-14 80 0l-6 28q-34 14-68 0z" fill="#bfe6f0" /><path d="M-36 32q36-10 72 0M-34 42q34-8 68 0M-40 22l-26-14M40 22l30-14" stroke-width="3" /></g></g>
</Actor>
<Actor w={236} h={190} at="right: 3%; top: 38%" {@attach once({ move: [[150, '40em 0'], [1100, '-6em 0', 'out'], [2200, '-8em 1em', 'line'], [2550, '46em 2em', 'in']] })}>
  <g {@attach again({ size: [[0, 1], [70, [1.1, 0.92]], [140, 1], [600, 1]] }, { from: 400 })} style="transform-origin: 118px 180px">{@render puff('#b8a468', '#87773f')}<g transform="translate(112 104)"><Face bare skin="sick" eyes="squeeze" mouth="oh" brow={-20} hair="#4a3f22" /></g></g>
  {#each [0, 1, 2] as i (i)}<circle cx="96" cy="150" r="9" fill="#8f8153" stroke-width="3" {@attach again({ move: [[0, [0, 0]], [420, [-90 - i * 14, -20 + i * 26]]], size: [[0, 0.4], [420, 1.7]], fade: [[0, 1], [420, 0]] }, { from: 420, shift: i * 0.12 })} style="transform-origin: 96px 150px" />{/each}
</Actor>

<!-- Then only eyes are left -->
{#each eyes as [x, y, size, from, white], i (i)}
  <Actor w={90} h={44} at="left: {x}%; top: {y}%; scale: {size}" {@attach once({ fade: [[from, 0], [from + 10, 1, 'cut'], [WIPES[y < 35 ? 0 : 1][0] + (y < 35 ? (1 - x / 100) : x / 100) * 460, 1], [WIPES[y < 35 ? 0 : 1][0] + (y < 35 ? (1 - x / 100) : x / 100) * 460 + 20, 0]] })}>
    <g {@attach again({ size: [[0, 1], [40, [1, 0.08]], [90, 1], [430 + i * 90, 1]] }, { from: from + 160 })} style="transform-origin: 45px 22px">
      <ellipse cx="22" cy="22" rx="19" ry="20" fill={white} /><ellipse cx="66" cy="22" rx="19" ry="20" fill={white} /><g fill="#14110f" stroke="none" {@attach again({ move: [[0, [-6, 0]], [300, [-6, 0]], [340, [7, 2], 'cut'], [700, [7, 2]], [740, [-6, 0], 'cut']] }, { shift: i * 0.3 })}><circle cx="22" cy="22" r="8" /><circle cx="66" cy="22" r="8" /></g>
    </g>
  </Actor>
{/each}

<!-- A man who came prepared, and is carried away with the dirt -->
<Actor w={220} h={300} at="left: 56%; bottom: var(--floor)" {@attach once({ fade: [[1200, 0], [1210, 1, 'cut']], move: [[1200, [6, 0]], [2700, [0, 0], 'line'], [3000, [0, 0]], [3230, '-80cqw -4em', 'line']], turn: [[2990, 0], [3060, -58]] })}>
  <ellipse cx="108" cy="296" rx="70" ry="8" fill="#14110f" opacity="0.35" stroke="none" />
  <Limb d="M88 220V280" w={28} tone={PAINT.cream} cap="butt" /><Limb d="M128 220V280" w={28} tone={PAINT.cream} cap="butt" /><path d="M66 294q-2-16 22-16h16v16zM112 294v-16h16q24 0 24 16z" fill={PAINT.wood[0]} />
  <path d="M68 136q40-18 80 0 12 50 14 112-54 16-108 0 2-62 14-112z" fill={PAINT.green[0]} /><path d="M148 136q12 50 14 112-16 6-36 7 16-60 4-126z" fill={PAINT.green[1]} stroke="none" /><path d="M108 132v70M108 150h.1M108 168h.1M108 186h.1M66 236q42 12 84 0" stroke-width="4" />
  <g transform="translate(108 84)"><Face skin="tan" eyes="wide" mouth="none" brow={-14} look={[-3, 0]} /><path d="M-48-24q-4-42 48-42t48 42q-48-14-96 0z" fill={PAINT.red[0]} /><path d="M48-24q4-42-48-42 34 6 36 38z" fill={PAINT.red[1]} stroke="none" /><path d="M-30-52q12-10 28-8" stroke="#fff" stroke-width="6" opacity="0.7" /><path d="M-54-22q54-18 108 0v7q-54-16-108 0z" fill={PAINT.coal[0]} />
    <g fill="#8be3ee" fill-opacity="0.45" stroke-width="6"><ellipse cx="-20" cy="-7" rx="22" ry="20" /><ellipse cx="20" cy="-7" rx="22" ry="20" /></g><g stroke={PAINT.gold[0]} stroke-width="5"><ellipse cx="-20" cy="-7" rx="21" ry="19" /><ellipse cx="20" cy="-7" rx="21" ry="19" /></g>
    <path d="M-40 20q40-14 80 0l-7 32q-33 14-66 0z" fill="#fdfbf4" /><path d="M-36 31q36-10 72 0M-33 43q33-8 66 0M-40 20l-12-14M40 20l12-14" stroke-width="3" /><circle cx="22" cy="38" r="7" fill={PAINT.grey[0]} stroke-width="3" /></g>
  <!-- His torch only finds more smog -->
  <g {@attach swing('turn', 900, -16, 12)} style="transform-origin: 76px 160px"><path d="M26 128L-300 30V230L26 146z" fill="#fff3a8" opacity="0.5" stroke="none" /><path d="M54 126H26l-10-6v34l10-6h28z" fill={PAINT.coal[2]} /><path d="M16 120v34" stroke="#fff3a8" stroke-width="6" /><Limb d="M76 152L62 166 46 146" w={24} tone={PAINT.green} /><Hand x={52} y={148} turn={-60} skin="tan" /></g>
  <g {@attach swing('turn', 420, -8, 12)} style="transform-origin: 144px 156px"><Limb d="M144 156L176 182 196 152" w={24} tone={PAINT.green} /><Hand x={198} y={150} turn={24} pose="open" skin="tan" /></g>
</Actor>

<!-- The glove -->
<div class="glove" bind:this={glove} {@attach once({ fade: [[1690, 0], [1700, 1, 'cut'], [3260, 1], [3270, 0]] })}>
  <Actor w={520} h={420}>
    <path d="M40 150q-30-60 40-70 40-50 110-26 60-34 120 6 70-2 70 66 34 50-20 90-20 50-90 36-60 30-110-6-80 14-90-44-44-16-30-52z" fill="#fff3da" /><g stroke={PAINT.red[0]} stroke-width="7" opacity="0.85"><path d="M44 130q160-50 330 0M40 180q170-40 340 6M110 84q-20 90 10 166M190 60q-10 120 0 210M280 60q20 110-6 190" /></g><path d="M40 150q-30-60 40-70 40-50 110-26 60-34 120 6 70-2 70 66 34 50-20 90-20 50-90 36-60 30-110-6-80 14-90-44-44-16-30-52z" />
    <g fill="#fff" stroke="#2a5bd7" stroke-width="3">{#each [[70, 236, 22], [110, 262, 30], [160, 256, 18], [330, 236, 26], [368, 206, 18], [56, 92, 16], [300, 56, 20]] as [x, y, r] (x)}<circle cx={x} cy={y} {r} />{/each}</g>
    <path d="M300 440q-26-70-60-86-60-10-104-56-24-30-4-46 20-12 46 12l40 26L120 176q-22-26-2-42t42 6l74 88-54-112q-14-32 12-42t40 18l58 106-22-104q-6-34 22-38t34 26l28 122 14-60q8-28 30-24t20 34l-24 160q50 66 60 120z" fill={PAINT.gold[0]} /><path d="M392 194q20 6 20 34l-24 160q50 66 60 120l-100-68q-10-60 0-130z" fill={PAINT.gold[1]} stroke="none" />
    <path d="M134 150q-4-10 4-14M196 104q-4-12 6-18M288 74q0-12 8-14" stroke="#ffe9a8" stroke-width="10" /><path d="M222 288l-42-26M234 228l16 26M304 194l8 30M374 224l-2 34" />
    <path d="M290 420q70-46 164-30l420 900H620z" fill={PAINT.gold[0]} /><path d="M454 390l420 900H790L420 396z" fill={PAINT.gold[1]} stroke="none" /><path d="M330 440l280 760" stroke="#ffd166" stroke-width="9" /><path d="M286 420q70-46 168-34" stroke-width="30" /><path d="M286 420q70-46 168-34" stroke="#ffd166" stroke-width="20" />
  </Actor>
</div>

<!-- The last one, whistling. It nearly works. -->
<Actor w={236} h={190} at="right: 10%; top: 24%; scale: 0.62" {@attach once({ size: [[3380, 0], [3560, 1, 'back']], move: [[4150, [0, 0]], [4420, '60cqw -40cqh', 'out']], turn: [[4150, 0], [4420, 700, 'line']] })}>
  <g {@attach swing('move', 520, [0, 0], [0, -9])}>{@render puff('#cbb67c', '#9c8850')}<g transform="translate(112 104)"><g {@attach once({ fade: [[3990, 1], [4000, 0, 'cut']] })}><Face bare eyes="open" mouth="oh" look={[5, -6]} brow={-10} lift={4} hair="#4a3f22" /></g><g {@attach once({ fade: [[3990, 0], [4000, 1, 'cut']] })}><Face bare eyes="wide" mouth="clench" brow={-24} look={[-6, 0]} hair="#4a3f22" /></g></g></g>
  {#each [0, 1] as i (i)}<g {@attach again({ move: [[0, [0, 0]], [400, [-50, -60 - i * 20]]], fade: [[0, 1], [400, 0]] }, { from: 3560, until: 3980, shift: i * 0.5 })}><path d="M60 140q-8 0-8 7t9 6 8-8v-26l12 4" stroke-width="9" /><path d="M60 140q-8 0-8 7t9 6 8-8v-26l12 4" stroke="#fff3da" stroke-width="4" fill="#fff3da" /></g>{/each}
</Actor>
<Actor w={300} h={200} at="right: 21em; top: 26%" {@attach once({ move: [[3780, '-130em 6em'], [4040, [2, 0], 'out'], [4120, [-3, 1]], [4170, [5, -1], 'in'], [4420, [5, -1]], [4680, '-130em 6em', 'in']] })}>
  <path d="M-1700 60H120v84H-1700z" fill={PAINT.gold[0]} /><path d="M-1700 122H120v22H-1700z" fill={PAINT.gold[1]} stroke="none" /><path d="M96 46v112" stroke-width="34" /><path d="M96 46v112" stroke="#ffd166" stroke-width="24" />
  <path d="M110 52q60-20 96 0 16 40 0 92-50 26-96 8z" fill={PAINT.gold[0]} /><path d="M206 100q8 20 0 44-50 26-96 8 60 0 96-52z" fill={PAINT.gold[1]} stroke="none" /><path d="M150 150q-6 22 14 22t24-24" fill={PAINT.gold[0]} />
  <g {@attach once({ turn: [[4120, -74], [4170, 0, 'in']] })} style="transform-origin: 196px 74px"><path d="M186 56q40-10 92 2 16 6 14 18t-18 12q-50 2-88 6z" fill={PAINT.gold[0]} /><path d="M206 66q30-6 60 2" stroke="#ffe9a8" stroke-width="8" /></g><path d="M196 104q36 2 34 20-4 16-40 12z" fill={PAINT.gold[0]} />
</Actor>

<style>
  .glove { position: absolute; left: 0; top: 0; width: 52em; height: 42em; will-change: transform; }
</style>
