<script lang="ts">
  import Actor from './Actor.svelte';
  import Face from './Face.svelte';
  import Hand from './Hand.svelte';
  import { again, between, cues, finderOf, frames, once, paper, swing } from './kit';
  import Limb from './Limb.svelte';
  import { PAINT, SKIN } from './paint';
  import Ride from './Ride.svelte';
  import type { ShowProps } from './shows';

  /** One stolen mango shakes the whole tree. The thief buys the finder's silence, and the gardener gets the last mango. */
  let { game, who }: ShowProps = $props();
  const finder = $derived(finderOf(game, who));
  const [CRACK, NOTE, BONK] = [900, 3080, 4020];
  $effect(() =>
    cues([
      [120, 'hop', { gain: 0.4 }], [340, 'hop', { gain: 0.4, pitch: 0.9 }], [560, 'hop', { gain: 0.4 }], [CRACK, 'hit-wood', { pitch: 1.4 }],
      ...Array.from({ length: 15 }, (_, i) => [1180 + i * 118, i % 3 ? 'hit-wood' : 'thud', { gain: 0.35 + (i % 4) * 0.1, pitch: 0.8 + (i % 5) * 0.12 }] as const),
      [2700, 'qabza', { gain: 0.3 }], [NOTE, 'whoosh', { pitch: 1.4 }], [NOTE + 360, 'cash-slam'], [BONK, 'thud'], [BONK + 10, 'hit-wood', { pitch: 0.7 }],
    ]),
  );
  // Mangoes: some bounce away, the rest build a heap around the boy.
  const BOY = 0.24;
  const heap = [-3.2, -2.3, -1.4, 1.4, 2.3, 3.2, -2.8, -1.9, -0.9, 0.9, 1.9, 2.8, -2.2, -1.2, 1.2, 2.2, -1.6, -0.6, 0.6, 1.6, -1, 0, 1].map((x, i) => ({ x: x * 34, y: -[20, 20, 20, 20, 20, 20, 54, 54, 54, 54, 54, 54, 88, 88, 88, 88, 120, 122, 122, 120, 148, 152, 148][i], at: 1250 + i * 78, turn: between(i, -0.8, 0.8), kind: i % 4 }));
  const loose = Array.from({ length: 40 }, (_, i) => ({ x: between(i, 0.02, 0.98), at: 1080 + i * 46 + between(i * 3, 0, 160), size: between(i * 5, 0.75, 1.2), hop: between(i * 7, 70, 170), far: between(i * 11, -130, 130), kind: i % 4 }));
  /** Marks the top edge of the player cards. */
  let ground = $state<HTMLElement>();
  let kinds: HTMLCanvasElement[] = [];
  function mango(kind: number): HTMLCanvasElement {
    const cloth = document.createElement('canvas');
    cloth.width = cloth.height = 180;
    const ink = cloth.getContext('2d')!;
    ink.scale(2, 2), ink.translate(45, 45), (ink.lineJoin = ink.lineCap = 'round');
    const body = new Path2D('M-8-24Q-34-20-34 6-32 32 0 32 30 30 32 2 32-22 8-26-2-28-8-24z');
    const [base, dark, light] = [['#ffb829', '#e07b12', '#ffe07a'], ['#f7a81b', '#d9622b', '#ffd97a'], ['#ffc83d', '#e8902a', '#fff0a0'], ['#c9cf3a', '#8fa01f', '#eef08a']][kind];
    (ink.fillStyle = base), ink.fill(body), ink.save(), ink.clip(body), (ink.fillStyle = dark), ink.beginPath(), ink.ellipse(20, 14, 26, 38, 0.5, 0, 7), ink.fill(), (ink.fillStyle = base), ink.beginPath(), ink.ellipse(-8, -4, 32, 34, 0.4, 0, 7), ink.fill(), ink.restore();
    (ink.strokeStyle = light), (ink.lineWidth = 5), ink.stroke(new Path2D('M-24-2q2-10 12-14')), (ink.strokeStyle = '#14110f'), (ink.lineWidth = 4.5), ink.stroke(body), (ink.lineWidth = 6), ink.stroke(new Path2D('M0-26q0-6 5-10')), (ink.fillStyle = '#1fa35a');
    const leaf = new Path2D('M4-34q14-14 30-4-12 12-30 4z');
    ink.fill(leaf), (ink.lineWidth = 3.5), ink.stroke(leaf);
    if (kind === 1) (ink.fillStyle = '#14110f'), ink.fill(new Path2D('M-14 2a3.6 4.6 0 1 0 .1 0zM8 2a3.6 4.6 0 1 0 .1 0z')), ink.stroke(new Path2D('M-8 14q5 5 10 0'));
    return cloth;
  }
  const rain = frames<HTMLCanvasElement>((at, node) => {
    const { ink, wide, high } = paper(node);
    ink.clearRect(0, 0, wide, high);
    if (at < 1000) return;
    kinds = kinds.length ? kinds : [0, 1, 2, 3].map(mango);
    const floor = high * (ground ? ground.offsetTop / node.clientHeight : 0.83);
    const put = (kind: number, x: number, y: number, turn: number, size: number, flat = 1) => {
      ink.save(), ink.translate(x, y), ink.rotate(turn), ink.scale(size / flat, size * flat), ink.drawImage(kinds[kind], -45, -45, 90, 90), ink.restore();
    };
    const fade = 1 - Math.max(0, Math.min(1, (at - 4250) / 350));
    ink.globalAlpha = fade;
    const G = 0.0034;
    for (const { x, at: from, size, hop, far, kind } of loose) {
      const land = floor - 30 * size;
      const fall = Math.sqrt((2 * (land + 80)) / G);
      const t = at - from;
      if (t < 0) continue;
      const jump = 2 * Math.sqrt((2 * hop) / G);
      const [px, spin] = [x * wide + (t > fall ? ((t - fall) / jump) * far : 0), t * 0.004 * Math.sign(far)];
      if (t < fall) put(kind, px, -80 + 0.5 * G * t * t, spin, size);
      else {
        // Up once more, then off the edge of the cards and out of the picture.
        const b = t - fall;
        put(kind, px, land - Math.sqrt(2 * hop * G) * b + 0.5 * G * b * b, spin, size, b < 50 ? 0.8 : 1);
      }
    }
    for (const { x, y, at: from, turn, kind } of heap) {
      const goal = floor + y;
      const fall = Math.sqrt((2 * (goal + 80)) / G);
      const t = at - from + fall * 0.4;
      if (t < 0) continue;
      const rest = t - fall;
      put(kind, BOY * wide + x, rest < 0 ? -80 + 0.5 * G * t * t : goal, turn + Math.min(0, rest) * 0.003, 1.05, rest >= 0 && rest < 70 ? 0.8 : 1);
    }
    ink.globalAlpha = 1;
  });
</script>

{#snippet branch()}
  <path d="M-30-20Q120 60 300 40T470 90" stroke-width="30" /><path d="M-30-20Q120 60 300 40T470 90" stroke={PAINT.wood[0]} stroke-width="20" /><path d="M-30-26Q120 54 300 34" stroke={PAINT.wood[2]} stroke-width="5" />
  {#each [[60, 40, 30, 0], [110, 20, -20, 1], [150, 70, 50, 2], [200, 30, 0, 0], [240, 76, 70, 1], [290, 20, -30, 2], [330, 70, 40, 0], [380, 40, 10, 1], [420, 100, 60, 2], [460, 80, 0, 0], [20, 10, 60, 2], [180, 90, 100, 1], [300, 96, 90, 0]] as [x, y, turn, tone] (`${x}`)}<g transform="translate({x} {y}) rotate({turn})"><path d="M0 0Q30-40 96-24 60 26 0 0z" fill={[PAINT.green[0], '#33b86c', PAINT.green[1]][tone]} /><path d="M8-3Q40-20 78-20" stroke={PAINT.green[1]} stroke-width="4" /></g>{/each}
{/snippet}

<i class="ground" bind:this={ground}></i>
<!-- The tree looks in from both corners -->
<div class="tree" style="left: 0" {@attach once({ move: [[0, [-50, -20]], [260, [0, 0], 'out'], [4300, [0, 0]], [4600, [-50, -20], 'in']] })}><Actor w={480} h={160} at="left: 0; top: 0" {@attach again({ turn: [[0, 0], [60, 3.5], [120, -3], [180, 0]] }, { from: CRACK, until: 3000 })}>{@render branch()}</Actor></div>
<div class="tree" style="right: 0" {@attach once({ move: [[0, [50, -20]], [300, [0, 0], 'out'], [4300, [0, 0]], [4600, [50, -20], 'in']] })}><Actor w={480} h={160} at="right: 0; top: 0; scale: -1 1" {@attach again({ turn: [[0, 0], [60, -3.5], [120, 3], [180, 0]] }, { from: CRACK, until: 3000 })}>{@render branch()}</Actor></div>

<!-- The gardener was behind you the whole time -->
<div class="behind"><Actor w={420} h={470} at="right: 4%; bottom: -5em" {@attach once({ move: [[2560, [0, 52]], [2900, [0, 0], 'out'], [BONK, [0, 0]], [BONK + 90, [0, 5], 'in'], [BONK + 260, [0, 2]], [4450, [0, 2]], [4680, [0, 52], 'in']] })}>
  <path d="M40 480Q30 330 130 300h160q100 30 90 180z" fill={PAINT.cream[0]} /><path d="M290 300q100 30 90 180h-90q20-90 0-180z" fill={PAINT.cream[1]} stroke="none" />
  <path d="M96 316q110-40 226 0l40 80q-60 50-152 52T56 392z" fill={PAINT.red[0]} /><path d="M322 316l40 80q-40 32-92 44 40-60 22-134 16 4 30 10z" fill={PAINT.red[1]} stroke="none" /><g fill="#fff">{#each [[100, 366], [146, 384], [196, 392], [246, 390], [298, 376]] as [x, y] (x)}<path d="M{x} {y - 15}l10 15-10 15-10-15z" stroke-width="3.5" />{/each}</g><path d="M70 380q130 70 280 6M108 336q100-30 204 0" stroke={PAINT.blue[0]} stroke-width="9" /><path d="M96 316q110-40 226 0l40 80q-60 50-152 52T56 392z" />
  <g transform="translate(210 196) scale(1.9)" stroke-width="3">
    <g {@attach once({ size: [[BONK, 1], [BONK + 60, [1.14, 0.78], 'in'], [BONK + 260, 1, 'back']] })} style="transform-origin: 0px 60px">
      <g {@attach once({ fade: [[BONK, 1], [BONK + 1, 0, 'cut']] })}><g {@attach swing('turn', 520, -3, 3)}><Face skin="deep" eyes="angry" mouth="clench" stache="curl" brow={24} hair="#e8e3d6" look={[-6, 4]} old /></g></g>
      <g {@attach once({ fade: [[BONK, 0], [BONK + 1, 1, 'cut']] })}><Face skin="deep" eyes="dizzy" mouth="oh" stache="curl" brow={-20} hair="#e8e3d6" old /></g>
      <path d="M-54-20q-18-62 50-66 72-6 62 64-54-28-112 2z" fill={PAINT.gold[0]} /><path d="M58-22q8-62-50-64 28 14 26 54 14 4 24 10z" fill={PAINT.gold[1]} stroke="none" /><path d="M-50-42q54-34 106-4M-38-66q44-20 82 10" stroke={PAINT.green[0]} stroke-width="6" /><path d="M-54-20q-18-62 50-66 72-6 62 64-54-28-112 2z" />
    </g>
  </g>
  <g {@attach swing('turn', 300, -5, 5, { from: 2900, until: BONK })} style="transform-origin: 60px 430px"><path d="M24 440L70 150" stroke-width="22" /><path d="M24 440L70 150" stroke={PAINT.wood[2]} stroke-width="12" /><path d="M60 214l10-4M46 306l10-2" /><Hand x={46} y={318} turn={10} size={1.7} skin="deep" /></g>
</Actor></div>
<!-- One more for him -->
<Actor w={90} h={90} at="right: calc(4% + 16.5em); bottom: calc(var(--floor) + 32em)" {@attach once({ fade: [[BONK - 330, 0], [BONK - 329, 1, 'cut'], [4600, 1], [4660, 0]], move: [[BONK - 330, [0, -46]], [BONK, [0, 1], 'in'], [BONK + 240, [-9, -9], 'out'], [BONK + 620, [-20, 36], 'in']], turn: [[BONK, 0], [BONK + 620, -300, 'line']] })}>
  <g transform="translate(45 45) scale(1.2)"><path d="M-8-24Q-34-20-34 6-32 32 0 32 30 30 32 2 32-22 8-26-2-28-8-24z" fill="#ffb829" /><path d="M8-26q24 4 24 28Q30 30 0 32q24-14 22-34 0-16-14-24z" fill="#e07b12" stroke="none" /><path d="M-24-2q2-10 12-14" stroke="#ffe07a" stroke-width="6" /><path d="M0-26q0-6 5-10" stroke-width="6" /><path d="M4-34q14-14 30-4-12 12-30 4z" fill={PAINT.green[0]} /><circle cx="-12" cy="4" r="4" fill="#14110f" stroke="none" /><circle cx="10" cy="4" r="4" fill="#14110f" stroke="none" /><path d="M-10 14q9 9 18 0" /></g>
</Actor>

<!-- The finder, who saw everything -->
<div class="finder" {@attach once({ move: [[2200, '64cqw 0'], [2700, [0, 0], 'out']] })}>
  <div {@attach once({ size: [[NOTE + 360, 1], [NOTE + 420, [1.1, 0.86]], [NOTE + 560, 1, 'back']] })} style="transform-origin: 50% 100%"><Ride player={finder} size={19} /></div>
</div>

<!-- The thief: on tiptoe, then caught in the rain -->
<Actor w={230} h={270} at="left: calc({BOY * 100}% - 11.5em); bottom: var(--floor)" {@attach once({ move: [[0, '-40em 0'], [CRACK - 60, [0, 0], 'line'], [4350, [0, 0]], [4650, '-44em 0', 'in']] })}>
  <g {@attach again({ move: [[0, [0, 0]], [110, [0, -14], 'out'], [220, [0, 0], 'in']], turn: [[0, -4], [110, 5], [220, -4]] }, { from: 0, until: 880 })}><g {@attach again({ size: [[0, 1], [50, [1.05, 0.92]], [130, 1]] }, { from: 1300, until: 2860 })} style="transform-origin: 115px 266px">
    <Limb d="M96 206L88 250" w={22} tone={SKIN.tan} cap="butt" /><Limb d="M130 206L140 250" w={22} tone={SKIN.tan} cap="butt" /><path d="M66 264q2-16 36-14v14zM128 264v-14q32-2 34 14z" fill={PAINT.blue[0]} /><path d="M76 190h78l6 34h-36l-8-10-8 10H70z" fill={PAINT.wood[0]} />
    <path d="M78 130q36-14 72 0 8 32 8 66-44 12-88 0 0-34 8-66z" fill={PAINT.green[0]} /><path d="M150 130q8 32 8 66-12 4-28 5 10-36 2-76z" fill={PAINT.green[1]} stroke="none" />
    <!-- His shirt is full -->
    <path d="M52 178q60-30 128 0 6 40-62 44-70-4-66-44z" fill={PAINT.green[2]} /><g transform="translate(92 164)"><path d="M-8-20Q-26-16-26 6-24 24 0 24 24 22 24 0 24-18 6-20z" fill="#ffb829" /></g><g transform="translate(140 162)"><path d="M-8-20Q-26-16-26 6-24 24 0 24 24 22 24 0 24-18 6-20z" fill="#f7a81b" /></g><g transform="translate(116 152)"><path d="M-8-20Q-26-16-26 6-24 24 0 24 24 22 24 0 24-18 6-20z" fill="#ffc83d" /><path d="M-16-2q2-8 10-10" stroke="#fff0a0" /></g><path d="M52 178q60 30 128 0 6 40-62 44-70-4-66-44z" fill={PAINT.green[0]} /><path d="M180 178q6 40-62 44 40-10 40-34z" fill={PAINT.green[1]} stroke="none" /><path d="M52 178q60 30 128 0 6 40-62 44-70-4-66-44z" />
    <Limb d="M82 146L44 160 58 182" w={18} tone={PAINT.green} /><Hand x={56} y={186} turn={60} size={0.8} /><Limb d="M148 146L188 160 176 182" w={18} tone={PAINT.green} /><Hand x={178} y={186} turn={-60} flip size={0.8} />
    <g transform="translate(115 80) scale(0.94)">
      <g {@attach once({ fade: [[CRACK, 1], [CRACK + 1, 0, 'cut']] })}><Face skin="tan" eyes="half" mouth="smirk" look={[6, 2]} brow={-6} hair="#1c1410" /></g>
      <g {@attach once({ fade: [[CRACK, 0], [CRACK + 1, 1, 'cut'], [1500, 1], [1501, 0, 'cut'], [2860, 0], [2861, 1, 'cut'], [BONK + 60, 1], [BONK + 61, 0, 'cut']] })}><Face skin="tan" eyes="wide" mouth="clench" look={[4, -3]} brow={-22} lift={6} hair="#1c1410" /></g>
      <g {@attach once({ fade: [[1500, 0], [1501, 1, 'cut'], [2860, 1], [2861, 0, 'cut']] })}><Face skin="tan" eyes="squeeze" mouth="yell" brow={-22} hair="#1c1410" /></g><g {@attach once({ fade: [[BONK + 60, 0], [BONK + 61, 1, 'cut']] })}><Face skin="tan" eyes="happy" mouth="gap" brow={-8} hair="#1c1410" /></g>
      <path d="M-50-12q-16-56 36-56 10-14 24-2 14-12 24 4 30 8 16 54-10-26-24-28-30 10-52 0-14 6-24 28z" fill="#1c1410" /><path d="M-26-54q12-8 26-6" stroke="#5f5650" stroke-width="6" />
    </g>
  </g></g>
</Actor>
<canvas {@attach rain}></canvas>

<!-- Hush money, a hundred of it -->
<Actor w={230} h={130} at="right: calc(4% + 35em); bottom: calc(var(--floor) + 17.5em)" {@attach once({ fade: [[NOTE, 0], [NOTE + 1, 1, 'cut']], move: [[NOTE, '-36cqw 6em'], [NOTE + 190, '-16cqw -12em', 'out'], [NOTE + 360, [0, 0], 'in'], [BONK, [0, 0]]], turn: [[NOTE, -200], [NOTE + 360, -8]], size: [[NOTE, 0.3], [NOTE + 360, 1.15], [NOTE + 460, 1]] })}>
  <path d="M6 16q110-14 218 0v98q-108 14-218 0z" fill="#e4574b" /><path d="M224 16v98q-60 8-110 7 70-20 74-108z" fill="#b7352d" stroke="none" /><path d="M18 28q96-12 194 0v74q-98 12-194 0z" stroke="#ffd1c4" stroke-width="4" /><path d="M6 16q110-14 218 0v98q-108 14-218 0z" />
  <text x="26" y="84" class="sum">100</text><g transform="translate(192 68) scale(0.72)"><path d="M-8-24Q-34-20-34 6-32 32 0 32 30 30 32 2 32-22 8-26-2-28-8-24z" fill="#ffb829" /><path d="M4-34q14-14 30-4-12 12-30 4z" fill={PAINT.green[0]} /><path d="M-24-2q2-10 12-14" stroke="#ffe07a" stroke-width="6" /></g>
</Actor>

<style>
  .ground { position: absolute; bottom: var(--floor); height: 0; }
  .tree { position: absolute; top: 0; width: 0; height: 0; will-change: transform; scale: 0.8; }
  .finder { position: absolute; right: calc(4% + 38em); bottom: var(--floor); width: 19em; height: 19em; will-change: transform; }
  .sum { font: 400 52px 'Bowlby One', sans-serif; fill: #fff3da; stroke: #14110f; stroke-width: 9; paint-order: stroke; letter-spacing: -2px; text-anchor: start; }
</style>
