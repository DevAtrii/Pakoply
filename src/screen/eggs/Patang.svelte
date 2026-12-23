<script lang="ts">
  import Actor from './Actor.svelte';
  import Face from './Face.svelte';
  import Hand from './Hand.svelte';
  import { again, cues, frames, leaderOf, once, paper, part, swing } from './kit';
  import Limb from './Limb.svelte';
  import { PAINT } from './paint';
  import Ride from './Ride.svelte';
  import type { ShowProps } from './shows';

  /** Two kites with a grudge. One string is cut, and the loser comes down over the richest player's eyes. */
  let { game }: ShowProps = $props();
  const leader = $derived(leaderOf(game));
  const [CUT, LAND] = [2050, 3420];
  $effect(() =>
    cues([
      [80, 'whoosh', { pitch: 1.3 }], [420, 'whoosh', { pitch: 1.6 }], [900, 'chappal', { pitch: 1.5 }], [1240, 'whoosh', { pitch: 1.8 }], [1420, 'chappal', { pitch: 1.7 }], [1600, 'riffle', { gain: 0.7, pitch: 1.5 }],
      [CUT, 'note-rip'], [CUT + 60, 'cheer', { gain: 0.6 }], [CUT + 500, 'drain', { gain: 0.6, pitch: 1.2 }], [LAND, 'tamatar', { gain: 0.6, pitch: 0.7 }], [LAND + 60, 'thud', { gain: 0.6 }],
      [LAND + 250, 'hit-wood'], [LAND + 520, 'hit-wood', { pitch: 0.8 }], [LAND + 760, 'thud', { pitch: 1.3 }],
    ]),
  );
  let winner = $state<HTMLElement>();
  let loser = $state<HTMLElement>();
  type Spot = [x: number, y: number, turn: number];
  const mix = (a: number, b: number, k: number) => a + (b - a) * k;
  const soft = (k: number) => k * k * (3 - 2 * k);

  /** Where a kite is during the fight: it comes up from its flyer, then both chase each other round and bump at 900 and 1420. */
  function fight(side: -1 | 1, at: number, wide: number, high: number): Spot {
    const up = soft(part(at, 0, 650));
    const round = ((at - 650) / 700) * Math.PI;
    const near = 0.5 + 0.5 * Math.cos(((at - 900) / 520) * Math.PI * 2);
    const far = mix(250, 92, part(at, 500, 900) * near);
    const [x, y] = [wide / 2 + side * far * Math.cos(Math.max(0, round) * 0.9), high * 0.34 + side * 70 * Math.sin(Math.max(0, round) * 1.3)];
    return [mix(wide / 2 + side * 480, x, up), mix(high * 0.75, y, up), side * 16 + Math.sin(at / 90 + side) * 9 + side * near * 14];
  }
  const kites = frames<HTMLCanvasElement>((at, node) => {
    const { ink, wide, high } = paper(node);
    ink.clearRect(0, 0, wide, high);
    const goal = [wide * 0.7, high * 0.62];
    let a = fight(-1, Math.min(at, CUT), wide, high);
    let b = fight(1, Math.min(at, CUT), wide, high);
    if (at > CUT) {
      const k = part(at, CUT, CUT + 900);
      a = [mix(a[0], wide * 0.2, soft(k)) + Math.sin(at / 260) * 26 * k, mix(a[1], high * 0.3, soft(k)) + Math.sin(at / 190) * 12, a[2] * (1 - k) + Math.sin(at / 170) * 12];
      // Falls like a leaf: wide swings that get smaller, and it leans into each one.
      const f = part(at, CUT, LAND);
      const wave = Math.sin(f * Math.PI * 3.5);
      b = [mix(b[0], goal[0], soft(f)) + wave * 150 * (1 - f), mix(b[1], goal[1], f ** 1.35) - Math.abs(Math.cos(f * Math.PI * 3.5)) * 26 * (1 - f), wave * 46 * (1 - f * 0.7) + b[2] * (1 - f)];
    }
    const hands: Spot[] = [[wide * 0.108, high * 0.655, 0], [wide * 0.9, high * 0.655, 0]];
    // The strings: glassy, slightly slack, and sparks where they saw at each other.
    const string = (from: Spot, to: Spot, color: string, slack: number) => {
      for (const [w, c] of [[6, '#14110f'], [2.6, color]] as const) ink.beginPath(), ink.moveTo(from[0], from[1]), ink.quadraticCurveTo((from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + slack, to[0], to[1] + 10), (ink.lineWidth = w), (ink.strokeStyle = c), (ink.lineCap = 'round'), ink.stroke();
    };
    string(hands[0], a, '#ffd34d', 46 - 30 * part(at, 700, 1500));
    if (at < CUT) string(hands[1], b, '#fff3da', 46 - 30 * part(at, 700, 1500));
    else {
      const loose = part(at, CUT, CUT + 700);
      if (loose < 1) {
        // The end that is still in his hand comes down in curls.
        ink.beginPath();
        for (let i = 0; i <= 40; i += 1) {
          const k = i / 40;
          const [x, y] = [mix(hands[1][0], mix(wide * 0.62, wide * 0.86, loose), k) + Math.sin(k * 26 + at / 60) * 16 * k * (0.4 + loose), mix(hands[1][1], mix(high * 0.4, high * 0.8, loose ** 2), k) + Math.cos(k * 26 + at / 60) * 14 * k];
          if (i) ink.lineTo(x, y);
          else ink.moveTo(x, y);
        }
        ink.lineWidth = 6, (ink.strokeStyle = '#14110f'), ink.stroke(), (ink.lineWidth = 2.6), (ink.strokeStyle = '#fff3da'), ink.stroke();
      }
    }
    if (at > 1500 && at < CUT + 260) {
      const [x, y] = [(a[0] + b[0]) / 2 + (at > CUT ? 20 : 0), high * 0.5];
      for (let i = 0; i < 14; i += 1) {
        const k = ((at * 0.0042 + i * 0.37) % 1) * (at > CUT ? 1.8 : 1);
        const turn = i * 2.4 + 0.3;
        ink.beginPath(), ink.moveTo(x + Math.cos(turn) * 60 * k, y + Math.sin(turn) * 60 * k), ink.lineTo(x + Math.cos(turn) * (60 * k + 20), y + Math.sin(turn) * (60 * k + 20));
        ink.globalAlpha = Math.max(0, 1 - k * 0.6);
        ink.lineWidth = 9, (ink.strokeStyle = '#14110f'), ink.stroke(), (ink.lineWidth = 4.5), (ink.strokeStyle = i % 2 ? '#ffd34d' : '#ff5a3c'), ink.stroke();
      }
      ink.globalAlpha = 1;
    }
    if (winner) winner.style.transform = `translate(${a[0] / 10}em, ${a[1] / 10}em) rotate(${a[2]}deg)`;
    if (loser) loser.style.transform = `translate(${b[0] / 10}em, ${b[1] / 10}em) rotate(${b[2]}deg)`;
  });
</script>

{#snippet kite(tail: string, a: readonly string[], b: readonly string[])}
  <!-- Paper tail with fringes -->
  <g {@attach swing('turn', 300, -9, 9)} style="transform-origin: 0px 96px"><path d="M-24 128l24-40 24 40q-24 14-48 0z" fill={tail} /><path d="M-16 130l-10 34M-6 134l-6 38M6 134l5 38M16 130l10 34" stroke={tail} stroke-width="8" /><path d="M-10 128l4 14M8 128l-2 14" stroke-width="3" /></g>
  <path d="M0-112L104 0 0 112-104 0z" fill={a[0]} /><path d="M0-112L104 0 0 112z" fill={a[1]} stroke="none" /><path d="M0-112L54-54H-54z" fill={b[0]} /><path d="M0 112L-40 69H40z" fill={b[0]} /><path d="M-104 0l34-37v74zM104 0L70-37v74z" fill={b[2]} />
  <g fill="#fff3da" stroke-width="3"><circle cy="-78" r="10" /><circle cx="-20" cy="-64" r="5" /><circle cx="20" cy="-64" r="5" /></g><circle cy="-78" r="4.5" fill={a[0]} stroke="none" />
  <path d="M0-112L104 0 0 112-104 0z" stroke-width="7" /><path d="M0-112V112" stroke={PAINT.wood[0]} stroke-width="5" opacity="0.65" /><path d="M-102 0Q0-104 102 0" stroke={PAINT.wood[0]} stroke-width="5" opacity="0.65" /><path d="M-84-8L-12-86" stroke="#fff" stroke-width="6" opacity="0.65" />
{/snippet}

<!-- The richest player, minding their own business -->
<div class="leader" {@attach once({ move: [[900, '60cqw 0'], [1900, [0, 0], 'out']] })}>
  <div {@attach once({ turn: [[LAND, 0], [LAND + 110, 9], [LAND + 260, -7], [LAND + 420, 6], [LAND + 600, -5], [LAND + 800, 0]], move: [[LAND, [0, 0]], [LAND + 240, [-9, 0]], [LAND + 500, [8, 0]], [LAND + 760, [-5, 0]], [LAND + 900, [0, 0]]] })} style="transform-origin: 50% 90%"><Ride player={leader} size={25} crown /></div>
</div>

<canvas {@attach kites}></canvas>

<!-- The two flyers -->
<Actor w={230} h={270} at="left: 3%; bottom: var(--floor)" {@attach once({ move: [[0, '-30em 0'], [380, [0, 0], 'back']] })}>
  <ellipse cx="100" cy="266" rx="70" ry="8" fill="#14110f" opacity="0.35" stroke="none" />
  <g {@attach again({ move: [[0, [0, 0]], [130, [0, -34], 'out'], [260, [0, 0], 'in']] }, { from: CUT + 60, until: CUT + 1620 })}>
    <Limb d="M84 206L78 252" w={24} tone={PAINT.cream} cap="butt" /><Limb d="M118 206L124 252" w={24} tone={PAINT.cream} cap="butt" /><path d="M56 264q0-14 34-13v13zM112 264v-13q34 0 34 13z" fill={PAINT.red[0]} />
    <path d="M66 132q36-16 72 0 10 44 12 92-48 16-96 0 2-48 12-92z" fill={PAINT.pink[0]} /><path d="M138 132q10 44 12 92-14 5-32 6 14-52 4-104z" fill={PAINT.pink[1]} stroke="none" /><path d="M102 128v44M86 130q16 14 32 0" stroke={PAINT.gold[0]} stroke-width="6" /><path d="M66 132q36-16 72 0 10 44 12 92-48 16-96 0 2-48 12-92z" />
    <g transform="translate(102 82) scale(0.92)">
      <g {@attach once({ fade: [[CUT - 1, 1], [CUT, 0, 'cut']] })}><Face skin="tan" eyes="angry" mouth="clench" brow={14} look={[4, -5]} hair="#1c1410" /></g><g {@attach once({ fade: [[CUT - 1, 0], [CUT, 1, 'cut']] })}><Face skin="tan" eyes="happy" mouth="gap" brow={-8} lift={5} hair="#1c1410" /></g>
      <path d="M-50-14q-10-52 34-56 12-14 34-4 44 4 34 58-8-24-22-26-30 8-58-4-16 8-22 32z" fill="#1c1410" /><path d="M-30-52q16-12 34-8" stroke="#5f5650" stroke-width="6" />
    </g>
    <!-- He pulls, hand over hand -->
    <g {@attach swing('turn', 260, -14, 14, { until: CUT })} style="transform-origin: 134px 146px"><Limb d="M134 146L160 176 152 214" w={22} tone={PAINT.pink} /><Hand x={151} y={214} turn={150} skin="tan" /></g>
    <g {@attach swing('turn', 260, 12, -14, { until: CUT })} style="transform-origin: 74px 146px"><Limb d="M74 146L52 178 84 196" w={22} tone={PAINT.pink} /><Hand x={86} y={196} turn={70} skin="tan" /></g>
  </g>
</Actor>
<Actor w={250} h={270} at="right: 3%; bottom: var(--floor)" {@attach once({ move: [[0, '30em 0'], [420, [0, 0], 'back']] })}>
  <ellipse cx="130" cy="266" rx="76" ry="8" fill="#14110f" opacity="0.35" stroke="none" />
  <g {@attach once({ turn: [[700, 0], [1500, 14], [CUT, 20], [CUT + 220, 88, 'in'], [CUT + 330, 78, 'out'], [CUT + 430, 88, 'in']], move: [[CUT, [0, 0]], [CUT + 220, [-70, 14]]] })} style="transform-origin: 160px 262px">
    <Limb d="M112 206L104 252" w={24} tone={PAINT.coal} cap="butt" /><Limb d="M146 206L154 252" w={24} tone={PAINT.coal} cap="butt" /><path d="M80 264q0-14 36-13v13zM140 264v-13q36 0 36 13z" fill={PAINT.white[0]} /><path d="M84 258h30M144 258h28" stroke={PAINT.blue[0]} stroke-width="5" />
    <path d="M94 134q36-16 72 0 8 40 8 80-44 14-88 0 0-40 8-80z" fill={PAINT.teal[0]} /><path d="M166 134q8 40 8 80-14 5-30 5 12-46 4-91z" fill={PAINT.teal[1]} stroke="none" /><path d="M88 176h86M90 156h82" stroke={PAINT.cream[0]} stroke-width="7" /><path d="M94 134q36-16 72 0 8 40 8 80-44 14-88 0 0-40 8-80z" />
    <g transform="translate(130 82) scale(0.92)">
      <g {@attach once({ fade: [[CUT - 1, 1], [CUT, 0, 'cut']] })}><Face skin="fair" eyes="half" mouth="smirk" look={[-4, -4]} brow={6} hair="#5a3216" /></g><g {@attach once({ fade: [[CUT - 1, 0], [CUT, 1, 'cut'], [CUT + 420, 1], [CUT + 421, 0]] })}><Face skin="fair" eyes="wide" mouth="oh" look={[-4, -5]} brow={-22} lift={5} hair="#5a3216" /></g><g {@attach once({ fade: [[CUT + 420, 0], [CUT + 421, 1, 'cut']] })}><Face skin="fair" eyes="dizzy" mouth="sick" brow={-18} hair="#5a3216" /></g>
      <path d="M-50-18q-6-46 50-46t50 46q-50-20-100 0z" fill={PAINT.gold[0]} /><path d="M50-18q6-46-50-46 30 8 34 40z" fill={PAINT.gold[1]} stroke="none" /><path d="M-50-18q-20-4-36 6 20 14 46 4 10-6 38-14z" fill={PAINT.red[0]} /><circle cy="-64" r="6" fill={PAINT.red[0]} />
    </g>
    <g {@attach swing('turn', 240, -12, 14, { until: CUT })} style="transform-origin: 98px 148px"><Limb d="M98 148L62 170 58 210" w={22} tone={PAINT.teal} /><Hand x={58} y={210} turn={170} skin="fair" /></g><g {@attach swing('turn', 240, 14, -12, { until: CUT })} style="transform-origin: 162px 148px"><Limb d="M162 148L176 184 124 198" w={22} tone={PAINT.teal} /><Hand x={122} y={198} turn={-80} skin="fair" /></g>
    <!-- The spool, spinning on its stick -->
    <g transform="translate(66 226)"><path d="M-46 0H46" stroke-width="13" /><path d="M-46 0H46" stroke={PAINT.wood[2]} stroke-width="5" /><path d="M-24-20h48v40h-48z" fill="#fff3da" /><path d="M-24-12h48M-24-4h48M-24 4h48M-24 12h48" stroke={PAINT.pink[0]} stroke-width="3.5" {@attach swing('move', 90, [0, -3], [0, 3], { until: CUT })} /><path d="M-32-28h10v56h-10zM22-28h10v56H22z" fill={PAINT.red[0]} /></g>
  </g>
  {#each [0, 1, 2] as i (i)}<g {@attach once({ fade: [[CUT + 420, 0], [CUT + 430, 1, 'cut']] })}><g {@attach again({ turn: [[0, 0], [900, 360, 'line']] }, { shift: i / 3 })} style="transform-origin: 52px 206px"><path d="M52 162l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1z" fill="#ffd34d" stroke-width="3.5" /></g></g>{/each}
</Actor>

<div class="kite" bind:this={winner}><Actor w={240} h={240} at="left: -12em; top: -12em" layer={false}><g transform="translate(120 120)">{@render kite(PAINT.gold[0], PAINT.red, PAINT.gold)}<g transform="translate(0 6) scale(1.12)"><Face bare eyes="angry" mouth="grin" stache="curl" brow={22} look={[5, 1]} /></g></g></Actor></div>
<div class="kite" bind:this={loser}><Actor w={240} h={240} at="left: -12em; top: -12em" layer={false}><g transform="translate(120 120)">
  <g {@attach once({ size: [[LAND - 60, 1], [LAND + 60, [1.12, 0.7], 'in'], [LAND + 200, [1.04, 0.86], 'back']] })}>
    {@render kite(PAINT.pink[0], PAINT.blue, PAINT.teal)}
    <g transform="translate(0 6) scale(1.12)">
      <g {@attach once({ fade: [[CUT - 1, 1], [CUT, 0, 'cut']] })}><Face bare eyes="half" mouth="smirk" stache="thin" brow={8} look={[-5, 0]} /></g>
      <g {@attach once({ fade: [[CUT - 1, 0], [CUT, 1, 'cut'], [LAND, 1], [LAND + 1, 0]] })}><Face bare eyes="wide" mouth="yell" stache="thin" brow={-26} lift={6} look={[0, 3]} /></g>
      <g {@attach once({ fade: [[LAND, 0], [LAND + 1, 1, 'cut']] })}><Face bare eyes="dizzy" mouth="none" stache="thin" brow={-18} /><path d="M-18 38q18 8 36 0-1 30-14 32-16 0-14-30z" fill="#e8616b" /><path d="M2 44v14" stroke-width="3" /></g>
    </g>
  </g>
</g></Actor></div>

<div class="shout h-word" {@attach once({ size: [[CUT, 0], [CUT + 170, 1.15, 'out'], [CUT + 260, 1], [CUT + 900, 1], [CUT + 1060, 0, 'in']], turn: [[CUT, -20], [CUT + 200, -5]] })}>Bo kata!</div>

<style>
  .kite { position: absolute; left: 0; top: 0; width: 0; height: 0; will-change: transform; }
  .leader { position: absolute; left: calc(70% - 12.5em); bottom: calc(var(--floor) - 1em); will-change: transform; }
  .shout { position: absolute; left: 0; right: 0; top: 17%; text-align: center; font-size: 9em; text-indent: 0.6em; }
</style>
