<script lang="ts">
  import Actor from './Actor.svelte';
  import Face from './Face.svelte';
  import Hand from './Hand.svelte';
  import { again, between, cues, frames, once, paper, part, swing } from './kit';
  import Limb from './Limb.svelte';
  import { PAINT } from './paint';

  /** The sun puts on its sunglasses, and everything gives up. Except one man who has moved into his fridge. */
  const [COOL, HOT] = [780, 1150];
  $effect(() =>
    cues([
      [0, 'whoosh', { pitch: 0.6 }], [COOL, 'hit-glass', { pitch: 0.8 }], [COOL + 60, 'streak2', { gain: 0.6 }], [HOT, 'drain', { pitch: 0.5 }], [1500, 'tick'], [1750, 'tick', { pitch: 1.2 }], [1960, 'tick', { pitch: 1.4 }], [2120, 'hit-glass', { pitch: 1.3 }],
      [2180, 'streak1', { gain: 0.5, pitch: 1.3 }], [2300, 'whoosh', { pitch: 0.8 }], [2560, 'thud'], [2860, 'doorslam', { gain: 0.6, pitch: 1.4 }], [3150, 'chai', { gain: 0.6 }], [4000, 'doorslam'],
    ]),
  );
  // Paint running down from the top edge, in three coats. It keeps clear of the turn sign and is longest at the sides.
  const coats = [PAINT.teal, PAINT.pink, PAINT.red].map((tone, n) => {
    let x = -30 - n * 23;
    const drips = Array.from({ length: 40 }, (_, i) => {
      const seed = n * 50 + i;
      const drip = { x, wide: between(seed, 26, 62), gap: between(seed * 3, 14, 40), long: between(seed * 5, 0.25, 1) ** 1.6, from: HOT - 100 + n * 130 + between(seed * 7, 0, 900) };
      x += drip.wide + drip.gap;
      return drip;
    });
    return { tone, drips, base: [34, 22, 11][n], reach: [430, 310, 190][n] };
  });
  const melt = frames<HTMLCanvasElement>((at, node) => {
    const { ink, wide, high } = paper(node);
    ink.clearRect(0, 0, wide, high);
    const come = part(at, HOT - 350, HOT + 250);
    if (!come) return;
    ink.translate(0, -50 * (1 - come) - 520 * part(at, 4250, 4700) ** 2);
    ink.lineJoin = ink.lineCap = 'round';
    for (const { tone, drips, base, reach } of coats) {
      const shape = new Path2D();
      shape.moveTo(-100, -80);
      shape.lineTo(-100, base);
      const ends = drips.map(({ x, wide: w, gap, long, from }) => {
        const middle = x + w / 2;
        const side = Math.min(1, Math.abs(middle / wide - 0.5) * 2);
        // Slow, a rush, then slow again, like honey.
        const k = 1 - (1 - part(at, from, 4300)) ** 1.7;
        // Nothing hangs over the turn sign: there the coat stays above the edge.
        const up = -90 * (1 - part(side, 0.2, 0.36));
        const y = up + base + 4 + k * long * (12 + Math.max(0, side - 0.27) * 1.5 * reach) * (1 + 0.04 * Math.sin(at / 160 + x));
        shape.lineTo(x, up + base + gap / 2);
        shape.lineTo(x, y + w / 2);
        shape.arc(middle, y + w / 2, w / 2, Math.PI, 0, true);
        shape.lineTo(x + w, up + base + gap / 2);
        shape.arc(x + w + gap / 2, up + base + gap / 2, gap / 2, Math.PI, 0);
        return { x, w, y, long, from };
      });
      shape.lineTo(wide + 200, base), shape.lineTo(wide + 200, -80), shape.closePath();
      (ink.lineWidth = 10), (ink.strokeStyle = '#14110f'), ink.stroke(shape), (ink.fillStyle = tone[0]), ink.fill(shape);
      ends.forEach(({ x, w, y, long, from }, i) => {
        (ink.strokeStyle = tone[1]), (ink.lineWidth = w * 0.26), ink.beginPath(), ink.moveTo(x + w * 0.8, Math.min(y, base * 0.4)), ink.lineTo(x + w * 0.8, y + w * 0.42), ink.stroke();
        (ink.strokeStyle = tone[2]), (ink.lineWidth = 6), ink.beginPath(), ink.moveTo(x + w * 0.26, y - 40), ink.lineTo(x + w * 0.26, y + w * 0.4), ink.stroke();
        // Some of the drops let go.
        if (long < 0.5 || i % 3) return;
        const t = (at - from - 700) % 900;
        if (at < from + 700 || at > 3900) return;
        const fall = y + w * 0.6 + 0.0011 * t * t;
        const r = w * 0.27;
        ink.beginPath(), ink.moveTo(x + w / 2, fall - r * 1.6), ink.quadraticCurveTo(x + w / 2 + r * 1.3, fall, x + w / 2 + r, fall + r * 0.4), ink.arc(x + w / 2, fall + r * 0.4, r, 0, Math.PI), ink.quadraticCurveTo(x + w / 2 - r * 1.3, fall, x + w / 2, fall - r * 1.6), ink.closePath();
        (ink.lineWidth = 8), (ink.strokeStyle = '#14110f'), ink.stroke(), (ink.fillStyle = tone[0]), ink.fill();
      });
    }
  });
  /** How far the bunting hangs at `x`. */
  const hang = (x: number): number => 200 * (x / 760) * (1 - x / 760);
</script>

<canvas {@attach melt}></canvas>

<!-- The sun takes the corner -->
<div class="sun" {@attach once({ move: [[0, [34, -30]], [420, [0, 0], 'back'], [4400, [0, 0]], [4780, [36, -32], 'in']], size: [[COOL, 1], [COOL + 90, 1.16, 'out'], [COOL + 260, 1.05], [HOT, 1.05], [2400, 1.2], [4400, 1.2]] })}>
  <Actor w={520} h={520} at="left: -26em; top: -26em" {@attach again({ turn: [[0, 0], [9000, 360, 'line']] })}>
    {#each Array(16) as _, i (i)}<path d="M212 78Q236 40 260-14q24 54 48 92z" fill={i % 2 ? PAINT.red[0] : PAINT.gold[0]} transform="rotate({i * 22.5} 260 260)" />{/each}
  </Actor>
  <Actor w={520} h={520} at="left: -26em; top: -26em">
    <circle cx="260" cy="260" r="182" fill="#ffc531" /><path d="M360 108a182 182 0 0 1-150 327q160 20 204-130 20-110-54-197z" fill="#f08a1b" stroke="none" /><circle cx="260" cy="260" r="182" /><path d="M112 206q20-66 84-92" stroke="#fff3a8" stroke-width="16" />
    <g transform="translate(236 276) scale(2.1)" stroke-width="2.8">
      <path d="M-34-18q14-14 28 0M10-18q14-14 28 0" {@attach once({ fade: [[COOL - 30, 1], [COOL - 20, 0]] })} stroke-width="4" />
      <g {@attach once({ fade: [[COOL, 1], [COOL + 1, 0, 'cut']] })}><circle cx="-20" cy="-4" r="13" fill="#fff" /><circle cx="24" cy="-4" r="13" fill="#fff" /><circle cx="-24" cy="0" r="6" fill="#14110f" stroke="none" /><circle cx="20" cy="0" r="6" fill="#14110f" stroke="none" /></g>
      <g fill="#e4382b" opacity="0.45" stroke="none"><ellipse cx="-44" cy="20" rx="12" ry="8" /><ellipse cx="48" cy="20" rx="12" ry="8" /></g>
      <path d="M-4 8q-8 10 2 14 8 3 12-4" fill="#f7a81b" />
      <g {@attach once({ fade: [[COOL + 80, 1], [COOL + 81, 0, 'cut']] })}><path d="M-18 34q20 10 40 0" stroke-width="4" /></g>
      <g {@attach once({ fade: [[COOL + 80, 0], [COOL + 81, 1, 'cut']] })}><path d="M-32 28q34 20 72-4-2 34-34 36-32 0-38-32z" fill="#7a1c14" /><path d="M-30 31q34 18 68-4l-2 12q-30 16-62 2z" fill="#fffdf6" /><path d="M-12 38v10M6 38v10M22 34v10" stroke-width="2" /></g>
      <path d="M-46 24q-14-8-30 2-8 8 0 14 10 2 14-6 8 4 16-2z" fill="#2b1d16" opacity="0" />
      <!-- Sunglasses, from above -->
      <g {@attach once({ move: [[COOL - 330, [0, -150]], [COOL, [0, 0], 'in'], [3330, [0, 0]], [3450, [0, 14], 'back'], [3900, [0, 14]], [4000, [0, 0]]], turn: [[COOL - 330, -26], [COOL, 0, 'in']], fade: [[COOL - 331, 0], [COOL - 330, 1, 'cut']] })}>
        <path d="M-50-16h46q8-4 14 0h46q0 34-24 36-20 0-24-26-6-4-10 0-4 26-24 26-24-2-24-36z" fill="#14110f" /><path d="M-42-11h30q0 24-14 25-15-1-16-25zM18-11h30q-1 24-16 25-13-1-14-25z" fill="#3b3352" stroke="none" /><path d="M-36-8l14 16M-28-8l12 13M24-8l14 16" stroke="#fff" stroke-width="4" opacity="0.85" />
        <path d="M-50-16l-28-8M56-16l24-8" stroke-width="6" />
      </g>
      <!-- He lowers them to look at the fridge -->
      <g {@attach once({ fade: [[3440, 0], [3441, 1, 'cut'], [3930, 1], [3931, 0, 'cut']] })}><path d="M-46-4q24-26 44 0zM12-4q20-26 42 0z" fill="#fff" /><circle cx="-32" cy="-8" r="6" fill="#14110f" stroke="none" /><circle cx="24" cy="-8" r="6" fill="#14110f" stroke="none" /><path d="M-46-28q18-12 34-2M14-34q20-8 36 8" stroke-width="5" /></g>
    </g>
  </Actor>
</div>

<!-- Bunting that gives up, and a crow that already has -->
<Actor w={760} h={60} at="left: 11%; top: 15%; transform-origin: 38em 0" ink={4} {@attach once({ move: [[500, [0, -26]], [820, [0, 0], 'back'], [4250, [0, 0]], [4600, [0, -30], 'in']], size: [[HOT, [1, 0.7]], [3900, [1, 2.7], 'both']] })}>
  <path d="M0 0Q380 100 760 0" stroke-width="5" />
  {#each Array(18) as _, i (i)}{const x = $derived(24 + i * 42)}<path d="M{x - 17} {hang(x - 17)}L{x + 17} {hang(x + 17)}Q{x + 8} {hang(x) + 22} {x + 1} {hang(x) + 40}Q{x - 8} {hang(x) + 22} {x - 17} {hang(x - 17)}z" fill={[PAINT.pink, PAINT.gold, PAINT.teal, PAINT.red, PAINT.green][i % 5][0]} />{/each}
</Actor>
<Actor w={110} h={110} at="left: calc(11% + 25em); top: calc(15% - 9.4em)" {@attach once({ move: [[500, [0, -26]], [820, [0, hang(305) * 0.07], 'back'], [HOT, [0, hang(305) * 0.07]], [3900, [0, hang(305) * 0.27], 'both'], [4250, [0, hang(305) * 0.27]], [4600, [0, -30], 'in']] })}>
  <path d="M46 88v10M64 88v10" stroke={PAINT.gold[0]} stroke-width="6" /><path d="M20 62L-6 84l30-4z" fill="#2a2830" /><path d="M16 66q0-34 38-36 36 2 36 32-2 28-38 28-34 0-36-24z" fill="#3b3944" /><path d="M90 62q-2 28-38 28 26-14 22-54 16 8 16 26z" fill="#232129" stroke="none" />
  <path d="M34 26q2-22 24-22t24 22q0 20-24 20T34 26z" fill="#4c4957" /><g {@attach again({ size: [[0, [1, 1]], [150, [1, 0.6]], [300, [1, 1]]] })} style="transform-origin: 78px 26px"><path d="M76 18l26 2-24 8z" fill="#2a2830" stroke-width="4" /><path d="M76 30l22 10-24-2z" fill="#2a2830" stroke-width="4" /><path d="M80 28l12 4-4 10-8-4z" fill="#e8616b" stroke-width="3" /></g>
  <path d="M50 20h22" stroke-width="5" /><circle cx="61" cy="24" r="5" fill="#fff" stroke-width="3" /><path d="M36 6q-9 12 0 18 9-6 0-18z" fill="#bfeaff" stroke-width="3" {@attach again({ move: [[0, [0, 0]], [500, [-14, 26], 'in']], fade: [[0, 1], [400, 1], [500, 0]] })} />
  <g {@attach swing('turn', 260, -24, 20)} style="transform-origin: 28px 70px"><path d="M28 70L2 62" stroke-width="13" /><path d="M2 62q-26-2-28-26 6-24 34-22 14 24-6 48z" fill={PAINT.pink[0]} /><path d="M2 60L-18 28M2 60L-4 18" stroke={PAINT.pink[1]} stroke-width="4" /></g>
</Actor>

<!-- A thermometer that has seen enough -->
<Actor w={110} h={330} at="left: 3%; top: 27%" {@attach once({ move: [[300, '-20em 0'], [640, [0, 0], 'back'], [4300, [0, 0]], [4600, '-20em 0', 'in']] })}>
  <g {@attach again({ turn: [[0, -2], [45, 2], [90, -2]] }, { from: 1500, until: 2120 })} style="transform-origin: 55px 300px">
    <path d="M28 40q0-26 27-26t27 26v190q24 14 24 42 0 46-51 46T4 272q0-28 24-42z" fill="#fff3da" /><path d="M82 230q24 14 24 42 0 46-51 46 34-20 30-60z" fill="#dcc49a" stroke="none" /><path d="M28 40q0-26 27-26t27 26v190q24 14 24 42 0 46-51 46T4 272q0-28 24-42z" /><path d="M44 46q0-14 11-14t11 14v200H44z" fill="#fff" stroke-width="4" /><g stroke-width="4"><path d="M70 70h12M70 100h12M70 130h12M70 160h12M70 190h12" /></g>
    <path d="M48 52h14v200H48z" fill={PAINT.red[0]} stroke="none" {@attach once({ size: [[700, [1, 0.3]], [HOT, [1, 0.42]], [2100, [1, 1.05], 'in']] })} style="transform-origin: 55px 252px" /><circle cx="55" cy="272" r="34" fill={PAINT.red[0]} /><path d="M34 262q4-14 16-18" stroke="#ff9d8a" stroke-width="6" />
    <circle cx="44" cy="270" r="7" fill="#fff" stroke-width="3" /><circle cx="68" cy="270" r="7" fill="#fff" stroke-width="3" /><circle cx="45" cy="268" r="3" fill="#14110f" stroke="none" /><circle cx="67" cy="268" r="3" fill="#14110f" stroke="none" /><ellipse cx="56" cy="288" rx="7" ry="6" fill="#5b1420" stroke-width="3" />
  </g>
  <g {@attach once({ fade: [[2110, 0], [2120, 1, 'cut']] })}>
    {#each [[-50, -60], [-20, -96], [20, -100], [56, -70], [76, -30], [-70, -20]] as [x, y] (x)}<path d="M55 20q12 16 0 24-12-8 0-24z" fill={PAINT.red[0]} stroke-width="4" {@attach once({ move: [[2120, [0, 0]], [2400, [x, y], 'out'], [2800, [x * 1.4, 160], 'in']], fade: [[2700, 1], [2800, 0]] })} />{/each}
    <path d="M30 34l14-22 10 14 12-22 10 26 14-8-8 26H34z" fill="#fff" />
  </g>
</Actor>

<!-- A hen saves on gas -->
<Actor w={280} h={230} at="left: 15%; bottom: calc(var(--floor) - 0.4em)" {@attach once({ move: [[900, '-46em 0'], [1500, [0, 0], 'out'], [4300, [0, 0]], [4700, '-50em 0', 'in']] })}>
  <ellipse cx="150" cy="224" rx="120" ry="8" fill="#14110f" opacity="0.35" stroke="none" />
  <g {@attach again({ move: [[0, [0, 0]], [75, [0, -12], 'out'], [150, [0, 0], 'in']], turn: [[0, -4], [75, 4], [150, -4]] }, { from: 900, until: 1500 })}><g {@attach once({ size: [[1600, 1], [1900, [1.12, 0.84]], [2150, [1.14, 0.82]], [2210, [0.88, 1.2], 'out'], [2380, 1, 'back']], move: [[2150, [0, 0]], [2260, [0, -46], 'out'], [2420, [-46, 0], 'in']] })} style="transform-origin: 90px 220px">
    <path d="M78 190l-4 30M104 190l4 30M60 222h28M96 222h28" stroke-width="11" /><path d="M78 190l-4 30M104 190l4 30M60 222h28M96 222h28" stroke={PAINT.gold[0]} />
    <path d="M10 110q-14-30 10-40 0 14 10 20 0-22 18-24-4 18 6 30z" fill={PAINT.cream[1]} /><path d="M14 104q0 90 78 92 72-4 70-74 0-34-22-50-28 14-58 38-40 10-68-6z" fill={PAINT.cream[0]} /><path d="M162 122q2 70-70 74 44-20 44-64 14-20 4-60 22 16 22 50z" fill={PAINT.cream[1]} stroke="none" /><path d="M50 130q8 38 50 28 10-14 10-30-30 14-60 2z" fill={PAINT.wood[2]} /><path d="M62 142q14 8 34 4" stroke-width="4" />
    <path d="M118 28q-8-20 8-18 2-16 14-6 12-8 16 6 12 0 6 18z" fill={PAINT.red[0]} /><path d="M100 60q0-36 36-36t34 34q0 30-32 34-38-2-38-32z" fill={PAINT.cream[0]} /><path d="M166 52l30 10-30 12z" fill={PAINT.gold[0]} /><path d="M156 80q14 4 8 24-14 0-14-20z" fill={PAINT.red[0]} />
    <g {@attach once({ fade: [[1600, 1], [1601, 0, 'cut'], [2220, 0], [2221, 1, 'cut']] })}><circle cx="146" cy="52" r="12" fill="#fff" /><circle cx="150" cy="53" r="5" fill="#14110f" stroke="none" /></g><g {@attach once({ fade: [[1600, 0], [1601, 1, 'cut'], [2220, 1], [2221, 0, 'cut']] })}><path d="M136 44l18 8-18 8" /><path d="M176 24q8 10 0 16-8-6 0-16zM104 14q8 10 0 16-8-6 0-16z" fill="#bfeaff" stroke-width="3.5" /></g><path d="M134 36l22 2" stroke-width="6" />
  </g></g>
  <!-- The egg comes out ready -->
  <g {@attach once({ size: [[2190, 0], [2300, 1.15, 'out'], [2400, 1]] })} style="transform-origin: 160px 214px"><path d="M210 206h62" stroke-width="17" /><path d="M210 206h62" stroke={PAINT.wood[0]} stroke-width="8" /><path d="M82 194h140q-2 30-32 30h-76q-30 0-32-30z" fill={PAINT.coal[0]} /><ellipse cx="152" cy="194" rx="70" ry="12" fill={PAINT.coal[2]} /><path d="M98 192q6-14 30-10 24-10 44 0 32-2 30 10-18 10-50 8-50 2-54-8z" fill="#ffe36b" /><path d="M112 190q16-6 36-2" stroke="#fff6c2" stroke-width="5" /><g stroke-width="2.5" fill={PAINT.green[0]}><circle cx="136" cy="192" r="4" /><circle cx="170" cy="190" r="4" /><circle cx="184" cy="195" r="3" fill={PAINT.red[0]} /><circle cx="118" cy="195" r="3" fill={PAINT.red[0]} /></g></g>
  {#each [0, 1, 2] as i (i)}<path d="M{120 + i * 34} 172q-8-10 0-18t0-16" stroke="#fff" stroke-width="6" {@attach again({ move: [[0, [0, 8]], [600, [0, -26]]], fade: [[0, 0], [200, 0.95], [600, 0]] }, { from: 2400, shift: i / 3 })} style="opacity: 0" />{/each}
</Actor>

<!-- Room to let, with ice -->
<Actor w={300} h={390} at="left: 52%; bottom: calc(var(--floor) - 0.6em)" {@attach once({ move: [[2240, '60cqw 0'], [2560, [-1, 0], 'out'], [2660, [0, 0]], [4300, [0, 0]], [4700, '66cqw 0', 'in']], turn: [[2500, 0], [2580, -5], [2680, 0]] })}>
  <ellipse cx="130" cy="384" rx="130" ry="9" fill="#14110f" opacity="0.4" stroke="none" />
  <g fill="#2a2523"><circle cx="44" cy="374" r="13" /><circle cx="214" cy="374" r="13" /></g>
  <path d="M10 24Q10 4 32 4h196q22 0 22 20v344H10z" fill={PAINT.teal[0]} /><path d="M206 4h22q22 0 22 20v344h-44z" fill={PAINT.teal[1]} stroke="none" /><path d="M10 24Q10 4 32 4h196q22 0 22 20v344H10z" />
  <path d="M28 24h200v326H28z" fill="#dff8ff" /><path d="M28 24h200v26H28zM28 24h22v326H28z" fill="#a9dcea" stroke="none" /><path d="M28 24h200v326H28z" /><path d="M28 74h52M176 74h52" stroke-width="7" /><path d="M34 26q6 24 12 0 8 34 16 0 6 20 12 0 8 40 16 0 8 24 14 0 8 30 16 0 6 22 14 0 8 36 16 0 8 22 14 0 8 30 16 0 8 22 14 0 6 26 14 0" fill="#fff" stroke-width="4" />
  <!-- Butter, a bottle, and the tenant -->
  <path d="M34 52h36v22H34z" fill="#ffe36b" stroke-width="4" /><path d="M190 74V44h6v-10h12v10h6v30z" fill={PAINT.green[0]} stroke-width="4" />
  <Limb d="M108 270L88 316" w={26} tone={PAINT.cream} /><Limb d="M148 270L170 316" w={26} tone={PAINT.cream} /><path d="M62 336q0-18 40-18v18zM154 336v-18q40 0 40 18z" fill={PAINT.wood[0]} />
  <path d="M80 164q48-22 96 0 14 54 10 110-58 18-116 0-4-56 10-110z" fill={PAINT.cream[0]} /><path d="M176 164q14 54 10 110-18 6-40 8 20-60 6-124z" fill={PAINT.cream[1]} stroke="none" />
  <path d="M84 162q44-20 90 0l14 40q-24 20-60 22t-62-20z" fill={PAINT.red[0]} /><g fill="#fff" stroke="none"><circle cx="96" cy="184" r="4" /><circle cx="116" cy="190" r="4" /><circle cx="138" cy="190" r="4" /><circle cx="160" cy="184" r="4" /></g><path d="M74 204q54 24 108 0" stroke={PAINT.blue[0]} stroke-width="8" /><path d="M84 162q44-20 90 0l14 40q-24 20-60 22t-62-20z" />
  <g transform="translate(128 118)"><g {@attach swing('turn', 900, -4, 4)}><Face skin="deep" eyes="half" mouth="grin" stache="curl" brow={-6} /><path d="M-46-18h92v12q-4 20-24 20T0-4q-2 18-22 18T-46-6z" fill="#14110f" /><path d="M-38-12l12 14M10-12l12 14" stroke="#fff" /><path d="M-50-24q-8-46 50-46t50 46q-50-22-100 0z" fill={PAINT.blue[0]} /><path d="M50-24q8-46-50-46 32 8 34 40z" fill={PAINT.blue[1]} stroke="none" /><path d="M-40-46q40-20 80 2" stroke="#fff" stroke-width="5" stroke-dasharray="2 10" /><path d="M-50-24q-8-46 50-46t50 46q-50-22-100 0z" /></g></g>
  <Limb d="M172 186L204 220 178 246" w={20} tone={PAINT.cream} /><path d="M154 206h38l-6 54h-26z" fill="#fff" /><path d="M157 226h32l-4 34h-24z" fill="#fff3da" stroke="none" /><path d="M154 206h38l-6 54h-26z" /><path d="M178 208l16-40" stroke-width="10" /><path d="M178 208l16-40" stroke={PAINT.pink[0]} stroke-width="4" /><Hand x={180} y={250} turn={-70} size={0.75} skin="deep" />
  {#each [0, 1, 2, 3] as i (i)}<g transform="translate({56 + i * 50} 40)"><path d="M0-9V9M-8-5L8 5M-8 5L8-5" stroke="#fff" stroke-width="5" {@attach again({ move: [[0, [0, 0]], [1300, [-60 - i * 12, 290], 'line']], turn: [[0, 0], [1300, 200, 'line']], fade: [[0, 0], [100, 1], [1100, 1], [1300, 0]] }, { from: 2900, until: 4000, shift: i * 0.23 })} style="opacity: 0" /></g>{/each}
  <!-- The door -->
  <g {@attach once({ size: [[2820, [1, 1]], [2980, [-0.34, 1], 'out'], [3920, [-0.34, 1]], [4010, [1, 1], 'in']] })} style="transform-origin: 250px 190px"><path d="M10 24Q10 4 32 4h196q22 0 22 20v344H10z" fill={PAINT.teal[0]} /><path d="M196 4h32q22 0 22 20v344h-54z" fill={PAINT.teal[1]} stroke="none" /><path d="M10 116h240M30 24q0-6 10-6h90" stroke-width="5" /><path d="M10 24Q10 4 32 4h196q22 0 22 20v344H10z" /><path d="M26 60v36M26 140v70" stroke-width="16" /><path d="M26 60v36M26 140v70" stroke={PAINT.steel[0]} stroke-width="7" />
    <g transform="translate(136 224)" stroke-width="3.5">{#each Array(8) as _, i (i)}<ellipse cy="-36" rx="13" ry="24" fill={i % 2 ? PAINT.gold[0] : PAINT.pink[0]} transform="rotate({i * 45})" />{/each}<circle r="18" fill={PAINT.cream[0]} /><circle r="8" fill={PAINT.red[0]} /></g><path d="M66 320q34-20 70 0t70 0" stroke={PAINT.gold[0]} stroke-width="7" /></g>
</Actor>

<style>
  .sun { position: absolute; right: 7em; top: 8em; width: 0; height: 0; will-change: transform; scale: 1; }
</style>
