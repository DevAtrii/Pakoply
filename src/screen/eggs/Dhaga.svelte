<script lang="ts">
  import Actor from './Actor.svelte';
  import Face from './Face.svelte';
  import Hand from './Hand.svelte';
  import { again, between, cues, frames, leaderOf, once, paper, part, swing } from './kit';
  import Limb from './Limb.svelte';
  import { PAINT } from './paint';
  import Ride from './Ride.svelte';
  import type { ShowProps } from './shows';

  /** The loom loses its temper and weaves the richest player into the summer collection. */
  let { game }: ShowProps = $props();
  const leader = $derived(leaderOf(game));
  const [MAD, WRAP, BOW] = [760, 1250, 3260];
  $effect(() =>
    cues([
      [0, 'whoosh', { pitch: 0.8 }], ...[180, 330, 480, 630].map((at) => [at, 'hit-wood', { gain: 0.6 }] as const), [MAD, 'shake', { until: BOW - 80 }], [MAD, 'levelup', { gain: 0.3, pitch: 0.7 }],
      ...Array.from({ length: 11 }, (_, i) => [WRAP + i * 172, i % 2 ? 'whoosh' : 'riffle', { gain: 0.5, pitch: 1.2 + i * 0.06 }] as const), [BOW, 'levelup'], [BOW + 280, 'stamp'], [BOW + 620, 'confirm'], [BOW + 300, 'thud', { gain: 0.6 }],
    ]),
  );
  const COLORS = [PAINT.red, PAINT.gold, PAINT.green, PAINT.pink, PAINT.blue, PAINT.teal];
  /** Bands of cloth from the bottom up: height, half width, colour. */
  const bands = Array.from({ length: 9 }, (_, i) => ({ y: 214 - i * 21, half: 96 + Math.sin(((i + 1) / 10) * Math.PI) * 34, tone: COLORS[i % 6], from: WRAP + i * 200, side: i % 2 ? 1 : -1 }));
  const threads = frames<HTMLCanvasElement>((at, node) => {
    const { ink, wide, high } = paper(node);
    ink.clearRect(0, 0, wide, high);
    if (at < MAD || at > BOW + 160) return;
    const [x0, y0, x1, y1] = [wide * 0.03 + 300, high * 0.56, wide * 0.93 - 170, high * 0.62];
    const reach = part(at, MAD + 60, WRAP);
    const slack = part(at, BOW - 120, BOW + 160);
    ink.lineCap = 'round';
    COLORS.forEach((tone, n) => {
      ink.beginPath();
      for (let i = 0; i <= 34; i += 1) {
        const k = i / 34;
        if (k > reach || k < slack) continue;
        const wild = Math.sin(k * Math.PI) * (90 + 40 * Math.sin(at / 210 + n));
        const [x, y] = [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k + (n - 2.5) * 11 * (1 - k) + Math.sin(k * 7 - at / 95 + n * 1.3) * wild * 0.55 - Math.sin(k * Math.PI) * (70 + n * 16)];
        if (k === 0 || (slack && k - 1 / 34 < slack)) ink.moveTo(x, y);
        else ink.lineTo(x, y);
      }
      (ink.strokeStyle = '#14110f'), (ink.lineWidth = 11), ink.stroke(), (ink.strokeStyle = tone[0]), (ink.lineWidth = 6), ink.stroke(), (ink.strokeStyle = tone[2]), (ink.lineWidth = 1.8), ink.stroke();
    });
  });
  const shuttles = Array.from({ length: 6 }, (_, i) => ({ from: MAD + 120 + i * 370, dy: between(i, -24, 4), tone: COLORS[(i * 2 + 1) % 6] }));
</script>

{#snippet reel(x: number, tone: readonly string[])}
  <g transform="translate({x} 96)"><path d="M-17-34h34v8h-34zM-17 26h34v8h-34z" fill={PAINT.wood[2]} /><path d="M-13-26h26v52h-26z" fill={tone[0]} /><path d="M-13-16h26M-13-6h26M-13 4h26M-13 14h26" stroke={tone[1]} stroke-width="3.5" {@attach swing('move', 70, [0, -3], [0, 3], { from: MAD, until: BOW })} /></g>
{/snippet}

<!-- The richest player only came to look -->
<div class="victim" {@attach once({ move: [[100, '40em 0'], [640, [0, 0], 'out']] })}>
  <div {@attach again({ turn: [[0, -4], [90, 4], [180, -4]] }, { from: WRAP, until: BOW })} style="transform-origin: 50% 100%">
    <!-- The plate stays, so everyone still knows who is in there -->
    <div class="plate"><Ride player={leader} size={27} vehicle={false} /></div>
    <div {@attach once({ fade: [[2500, 1], [2700, 0]] })}><Ride player={leader} size={27} crown plate={false} /></div>
    <Actor w={270} h={270} at="left: 0; top: 0">
      {#each bands as { y, half, tone, from, side }, i (i)}
        <g {@attach once({ size: [[from, [0, 1]], [from + 190, [1.08, 1], 'out'], [from + 260, 1]] })} style="transform-origin: {135 + side * half}px {y}px">
          <path d="M{135 - half} {y - 14}Q135 {y + 12} {135 + half} {y - 14}l{6} 28Q135 {y + 44} {129 - half} {y + 14}z" fill={tone[0]} /><path d="M{135 + half} {y - 14}l6 28q-24 12-56 18 6-16 2-32 28-4 48-14z" fill={tone[1]} stroke="none" />
          <path d="M{135 - half + 4} {y - 2}Q135 {y + 26} {135 + half} {y - 2}" stroke={i % 2 ? '#fff3da' : tone[2]} stroke-width="7" stroke-dasharray={['2 15', '14 10', '1 11'][i % 3]} />
        </g>
      {/each}
      <!-- Wrapped to the top, with a parting for the eyes -->
      <g {@attach once({ size: [[3040, 0], [3200, 1.12, 'out'], [3280, 1]] })} style="transform-origin: 135px 40px">
        <path d="M44 52q2-60 91-62 90 2 92 62-92 32-183 0z" fill={PAINT.pink[0]} /><path d="M227 52q-2-60-92-62 50 14 52 70 22-2 40-8z" fill={PAINT.pink[1]} stroke="none" /><path d="M50 36q80 26 170 0M66 14q66 18 138 0" stroke="#fff3da" stroke-width="7" stroke-dasharray="1 13" />
        <path d="M74 86q60 20 122 0v34q-60 18-122 0z" fill="#14110f" /><g {@attach again({ size: [[0, 1], [70, [1, 0.08]], [150, 1], [260, 1], [330, [1, 0.08]], [400, 1], [1000, 1]] }, { from: BOW + 340 })} style="transform-origin: 135px 104px"><circle cx="108" cy="106" r="15" fill="#fff" stroke="none" /><circle cx="162" cy="106" r="15" fill="#fff" stroke="none" /><g {@attach again({ move: [[0, [-6, 0]], [500, [-6, 0]], [560, [6, 0]], [1060, [6, 0]], [1120, [-6, 0]]] }, { from: BOW })}><circle cx="108" cy="107" r="6" fill="#14110f" stroke="none" /><circle cx="162" cy="107" r="6" fill="#14110f" stroke="none" /></g></g>
      </g>
      <g {@attach once({ size: [[BOW, 0], [BOW + 160, 1.3, 'out'], [BOW + 260, 1]] })} style="transform-origin: 135px -14px"><path d="M135-14Q80-70 58-44t18 44 59-14zM135-14q55-56 77-30t-18 44-59-14z" fill={PAINT.gold[0]} /><path d="M76-36q14 4 34 16M194-36q-14 4-34 16" stroke={PAINT.gold[1]} stroke-width="6" /><path d="M126-8l-26 48 20-4 8 16 12-54zM144-8l26 48-20-4-8 16-12-54z" fill={PAINT.gold[0]} /><circle cx="135" cy="-14" r="15" fill={PAINT.red[0]} /></g>
      <!-- Ready for the shop window -->
      <g {@attach once({ size: [[BOW + 240, 0], [BOW + 330, 1.35, 'out'], [BOW + 420, 1]] })} style="transform-origin: 226px 96px"><g {@attach swing('turn', 620, -9, 9, { from: BOW + 420 })} style="transform-origin: 226px 96px"><path d="M226 96l26 26" stroke-width="4" /><path d="M244 112l36-8 60 62-46 46-60-62z" fill="#fff3da" /><circle cx="262" cy="130" r="6" fill="#14110f" stroke="none" /><g transform="translate(290 160) rotate(45)"><path d="M-22-10L22 10" stroke={PAINT.red[0]} stroke-width="0" /><circle cx="-14" cy="-8" r="6.5" stroke={PAINT.red[0]} stroke-width="6" /><circle cx="14" cy="10" r="6.5" stroke={PAINT.red[0]} stroke-width="6" /><path d="M14-14L-14 16" stroke={PAINT.red[0]} stroke-width="7" /></g></g></g>
    </Actor>
  </div>
</div>

<canvas {@attach threads}></canvas>

<!-- The loom -->
<Actor w={400} h={400} at="left: 2%; bottom: calc(var(--floor) - 0.6em)" {@attach once({ move: [[0, '-50em 0'], [240, [0, 0], 'back'], [4400, [0, 0]]] })}>
  <ellipse cx="200" cy="394" rx="190" ry="10" fill="#14110f" opacity="0.4" stroke="none" />
  <g {@attach again({ move: [[0, [0, 0]], [40, [-5, -9]], [80, [6, 0]], [120, [-3, -6]], [160, [0, 0]]], turn: [[0, -1.4], [80, 1.4], [160, -1.4]] }, { from: MAD, until: BOW })} style="transform-origin: 200px 390px">
    <path d="M38 390V70h30v320zM332 390V70h30v320z" fill={PAINT.green[0]} /><path d="M56 70h12v320H56zM350 70h12v320h-12z" fill={PAINT.green[1]} stroke="none" /><path d="M20 376h66v18H20zM314 376h66v18h-66z" fill={PAINT.green[1]} /><path d="M38 390V70h30v320zM332 390V70h30v320z" />
    <path d="M22 118h356v18H22z" fill={PAINT.wood[0]} />{@render reel(100, PAINT.red)}{@render reel(150, PAINT.gold)}{@render reel(200, PAINT.pink)}{@render reel(250, PAINT.blue)}{@render reel(300, PAINT.teal)}
    <!-- Its face: two lamps and a mouth full of threads -->
    <path d="M52 140h296v104H52z" fill={PAINT.red[0]} /><path d="M300 140h48v104h-48z" fill={PAINT.red[1]} stroke="none" /><path d="M52 140h296v104H52z" /><path d="M62 152h276" stroke={PAINT.red[2]} stroke-width="5" />
    {#each [-1, 1] as side (side)}<g transform="translate({200 + side * 70} 190)"><circle r="36" fill={PAINT.gold[0]} /><circle r="27" fill="#fff" /><g {@attach once({ fade: [[MAD, 1], [MAD + 1, 0, 'cut'], [BOW + 100, 0], [BOW + 101, 1, 'cut']] })}><circle r="10" cx={side * -5} fill="#14110f" /><path d="M-30-12q30-18 60 0V-32H-30z" fill={PAINT.red[1]} /></g><g {@attach once({ fade: [[MAD, 0], [MAD + 1, 1, 'cut'], [BOW + 100, 1], [BOW + 101, 0, 'cut']] })}><g {@attach again({ turn: [[0, 0], [340, 360 * side, 'line']] }, { from: MAD, until: BOW + 100 })}><path d="M0 0q5-7 9 0t-9 11-17-9 13-20 23 13" stroke={PAINT.red[0]} stroke-width="5" /></g></g><path d="M{side * -34} -18L{side * 36} -46" stroke-width="13" /></g>{/each}
    <path d="M84 244h232v64H84z" fill="#3a1512" /><g stroke-width="5">{#each Array(15) as _, i (i)}<path d="M{96 + i * 15} 246v60" stroke={COLORS[i % 6][0]} />{/each}</g><path d="M84 244h232v64H84z" />
    <g {@attach again({ move: [[0, [0, 0]], [70, [0, 30]], [140, [0, 0]]] }, { from: 160, until: BOW })}><path d="M70 246h260v18H70z" fill={PAINT.wood[2]} /><path d="M86 264l8 12 8-12 8 12 8-12 8 12 8-12 8 12 8-12 8 12 8-12 8 12 8-12 8 12 8-12 8 12 8-12 8 12 8-12 8 12 8-12 8 12 8-12 8 12 8-12 8 12 8-12 8 12 8-12" stroke="#fff" stroke-width="4" /></g>
    <!-- Cloth already done -->
    <path d="M96 308h208v70q-104 22-208 0z" fill={PAINT.blue[0]} /><g fill={PAINT.gold[0]} stroke-width="3">{#each Array(5) as _, i (i)}<path d="M{118 + i * 41} 322l12 14-12 14-12-14z" />{/each}</g><path d="M98 364q102 20 204 0" stroke={PAINT.pink[0]} stroke-width="8" /><path d="M96 308h208v70q-104 22-208 0z" />
    <g transform="translate(362 268)"><g {@attach once({ turn: [[0, 0], [MAD, 200, 'line'], [BOW, 2400, 'line'], [4200, 2520, 'out']] })}><circle r="38" fill={PAINT.gold[0]} /><circle r="28" fill={PAINT.green[1]} />{#each [0, 60, 120] as a (a)}<path d="M-28 0H28" transform="rotate({a})" stroke={PAINT.gold[0]} stroke-width="8" />{/each}<circle r="9" fill="#fff3da" /></g></g>
    <!-- Smoke, because of course -->
    {#each [0, 1, 2, 3] as i (i)}<path d="M{70 + i * 80} 60q-14-4-8-18 8-12 20-4 10-14 22 0 16 0 10 16-6 10-16 6-14 8-28 0z" fill="#fff3da" stroke-width="4" {@attach again({ move: [[0, [0, 10]], [560, [-12, -80]]], size: [[0, 0.4], [560, 1.4]], fade: [[0, 1], [560, 0]] }, { from: MAD + 100, until: BOW + 300, shift: i * 0.27 })} style="transform-origin: {86 + i * 80}px 50px" />{/each}
  </g>
  <!-- The weaver has the lever. The lever also has him. -->
  <g {@attach once({ fade: [[4800, 1]] })}><g transform="translate(420 190)"><g {@attach again({ turn: [[0, -34], [80, 38], [160, -34]] }, { from: MAD, until: BOW })} style="transform-origin: -30px 60px">
    <path d="M-34 90L-20-24" stroke-width="17" /><path d="M-34 90L-20-24" stroke={PAINT.steel[0]} stroke-width="8" /><circle cx="-19" cy="-32" r="14" fill={PAINT.red[0]} />
    <g {@attach again({ turn: [[0, 26], [80, -18], [160, 26]] }, { from: MAD, until: BOW })} style="transform-origin: -16px -20px">
      <Limb d="M30 98L44 146" w={20} tone={PAINT.cream} /><Limb d="M54 94L78 138" w={20} tone={PAINT.cream} /><path d="M26 158q4-16 24-12l14 4-2 12zM62 146q8-14 26-6l12 8-6 10z" fill={PAINT.wood[0]} />
      <path d="M14 24q30-14 56 2 8 40 4 76-32 14-62 0-4-40 2-78z" fill={PAINT.teal[0]} /><path d="M70 26q8 40 4 76-12 5-24 6 12-44 4-88z" fill={PAINT.teal[1]} stroke="none" /><path d="M42 20v80" /><path d="M20 34q-4 40-20 60l14 6q16-30 18-64zM62 30q14 30 10 72l14-2q6-44-10-70z" fill={PAINT.gold[0]} stroke-width="4" /><path d="M10 78l8 4M16 62l8 3M76 60l8-2M78 78l8-1" stroke-width="2.5" />
      <Limb d="M22 40L-8 26-18-14" w={18} tone={PAINT.teal} /><Limb d="M62 40L20 10-14-22" w={18} tone={PAINT.teal} /><Hand x={-18} y={-10} size={0.8} /><Hand x={-14} y={-20} size={0.8} turn={-20} />
      <g transform="translate(46 -24) scale(0.7)">
        <g {@attach once({ fade: [[MAD, 1], [MAD + 1, 0, 'cut'], [BOW + 100, 0], [BOW + 101, 1, 'cut']] })}><Face skin="fair" eyes="open" mouth="grin" stache="thick" hair="#6b6660" look={[4, 0]} /></g><g {@attach once({ fade: [[MAD, 0], [MAD + 1, 1, 'cut'], [BOW + 100, 1], [BOW + 101, 0, 'cut']] })}><Face skin="fair" eyes="wide" mouth="yell" stache="thick" hair="#6b6660" brow={-26} lift={6} /></g>
        <path d="M-50-14q-4-50 50-50t50 50l-8-2q-40-34-84 0z" fill="#6b6660" /><path d="M-50-30q50-34 100 0l0 12q-50-26-100 0z" fill={PAINT.red[0]} /><g stroke="#14110f" stroke-width="4" fill="#d5f0ff66"><circle cx="-20" cy="-6" r="19" /><circle cx="20" cy="-6" r="19" /></g>
      </g>
    </g>
  </g></g></g>
</Actor>

<!-- Shuttles leave the machine -->
{#each shuttles as { from, dy, tone }, i (i)}
  <Actor w={130} h={50} at="left: calc(2% + 24em); bottom: calc(var(--floor) + 14em)" {@attach once({ fade: [[from, 0], [from + 1, 1, 'cut'], [from + 560, 1], [from + 561, 0, 'cut']], move: [[from, [0, 0]], [from + 280, `31cqw ${dy - 14}em`, 'line'], [from + 560, `62cqw ${dy}em`, 'line']], turn: [[from, -24], [from + 560, 700, 'line']] })}>
    <path d="M4 25Q40-2 90 6l36 19-36 19Q40 52 4 25z" fill={PAINT.wood[2]} /><path d="M4 25q40 26 86 19l36-19q-60 14-122 0z" fill={PAINT.wood[0]} stroke="none" /><path d="M4 25Q40-2 90 6l36 19-36 19Q40 52 4 25z" /><path d="M36 14h50v22H36z" fill={tone[0]} /><path d="M46 14v22M56 14v22M66 14v22M76 14v22" stroke={tone[1]} stroke-width="3" />
  </Actor>
{/each}

<style>
  .victim { position: absolute; right: 10.5%; bottom: var(--floor); width: 27em; height: 27em; will-change: transform; }
  .plate { position: absolute; inset: 0; }
</style>
