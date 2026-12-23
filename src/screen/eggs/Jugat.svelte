<script lang="ts">
  import { PLAYER_COLORS } from '../../content/colors';
  import VehiclePic from '../../ui/VehiclePic.svelte';
  import Actor from './Actor.svelte';
  import Face from './Face.svelte';
  import Hand from './Hand.svelte';
  import { again, cues, finderOf, once, partnerOf, swing } from './kit';
  import Limb from './Limb.svelte';
  import { PAINT, toneOf } from './paint';
  import type { ShowProps } from './shows';

  /**
   * Two comics trade insults for two players and the clap meter decides. The rooster thinks he is the better comic.
   * With votes from phones, `left` would come from the crowd instead.
   */
  let { game, who }: ShowProps = $props();
  const one = $derived(finderOf(game, who));
  const two = $derived(partnerOf(game, who));
  /** Whether the first player wins. It only has to look like chance, and to stay the same for one battle. */
  const left = $derived((one.money + two.money * 3 + game.round * 7 + one.tile) % 2 === 0);
  const [ASK, BACK, METER, WIN] = [420, 1500, 2560, 3500];
  $effect(() =>
    cues([
      [0, 'whoosh'], [220, 'hit-wood'], [320, 'hit-wood', { pitch: 1.2 }], [ASK, 'open'], [ASK + 500, 'cheer', { gain: 0.35, pitch: 1.2 }], [ASK + 620, 'taali', { gain: 0.6 }],
      [BACK, 'open', { pitch: 0.8 }], [BACK + 520, 'cheer', { gain: 0.45 }], [BACK + 640, 'taali', { gain: 0.8 }], [METER, 'taali'], [METER + 60, 'wheel', { until: WIN - 60, gain: 0.7 }], [METER + 340, 'taali'],
      [WIN, 'wheel-stop'], [WIN + 60, 'cheer', { gain: 0.7 }], [WIN + 120, 'tamatar', { delay: 0.05 }], [WIN + 560, 'offer', { pitch: 1.7 }],
    ]),
  );
  const swingTo = $derived(left ? -58 : 58);
</script>

{#snippet stage(player: typeof one, side: 1 | -1)}
  {const tone = $derived(toneOf(PLAYER_COLORS[player.color]))}
  <!-- A painted crate in the player's colour -->
  <path d="M14 330h232v92H14z" fill={tone[0]} /><path d="M196 330h50v92h-50z" fill={tone[1]} stroke="none" /><path d="M14 360h232M14 390h232" stroke={tone[1]} stroke-width="5" /><path d="M14 330h232v92H14z" /><path d="M4 316h252v20H4z" fill={tone[2]} /><g fill="#14110f" stroke="none"><circle cx="26" cy="346" r="4" /><circle cx="234" cy="346" r="4" /><circle cx="26" cy="408" r="4" /><circle cx="234" cy="408" r="4" /></g>
  <circle cx="130" cy="378" r="46" fill="#fff3da" /><circle cx="130" cy="378" r="38" stroke={side > 0 ? PAINT.red[0] : PAINT.blue[0]} stroke-width="4" stroke-dasharray="3 9" />
{/snippet}
{#snippet mike(x: number, y: number, turn: number)}<g transform="translate({x} {y}) rotate({turn})"><path d="M-7 0h14l-3 46h-8z" fill={PAINT.coal[0]} /><circle cy="-10" r="16" fill={PAINT.steel[0]} /><path d="M-13-16q13 8 26 0M-15-6q15 8 30 0M-6-24v28M6-24v28" stroke-width="2.5" /></g>{/snippet}

<!-- First comic: wide, loud, waistcoat -->
<div class="comic" style="left: 3%" {@attach once({ move: [[0, '-40em 0'], [300, [0, 0], 'back']] })}>
  <Actor w={260} h={430} at="left: 0; bottom: 0">
    <g {@attach once({ move: [[WIN, [0, 0]], [WIN + 160, [0, left ? -40 : 0], 'out'], [WIN + 320, [0, 0], 'in'], [WIN + 480, [0, left ? -34 : 0], 'out'], [WIN + 640, [0, 0], 'in'], [WIN + 800, [0, left ? -26 : 0], 'out'], [WIN + 960, [0, 0], 'in']] })}>
      <Limb d="M104 268V308" w={30} tone={PAINT.cream} cap="butt" /><Limb d="M156 268V308" w={30} tone={PAINT.cream} cap="butt" /><path d="M72 320q-2-14 22-15h26v15zM140 320v-15h26q24 1 22 15z" fill={PAINT.wood[0]} />
      <path d="M70 152q60-24 120 0 24 60 14 126-74 20-148 0-10-66 14-126z" fill={PAINT.cream[0]} /><path d="M70 152q20-9 40-12 6 80-6 144-26 0-48-6-10-66 14-126zM190 152q-20-9-40-12-6 80 6 144 26 0 48-6 10-66-14-126z" fill={PAINT.red[0]} /><path d="M190 152q24 60 14 126-14 4-28 5 16-60 0-137z" fill={PAINT.red[1]} stroke="none" /><g fill={PAINT.gold[0]} stroke-width="2.5"><circle cx="96" cy="190" r="4.5" /><circle cx="96" cy="216" r="4.5" /><circle cx="96" cy="242" r="4.5" /></g><path d="M74 176l14 6M72 204l14 4M186 176l-14 6" stroke={PAINT.gold[0]} stroke-width="4" /><path d="M130 146v130M130 170h.1M130 190h.1M130 210h.1" />
      <g {@attach swing('turn', 260, -7, 6, { from: ASK, until: BACK - 200 })} style="transform-origin: 130px 150px"><g transform="translate(130 96)">
        <g {@attach once({ fade: [[BACK + 300, 1], [BACK + 301, 0, 'cut'], [METER + 100, 0], [METER + 101, 1, 'cut'], [WIN, 1], [WIN + 1, 0, 'cut']] })}><Face skin="tan" eyes="open" mouth="yell" stache="thick" look={[6, 1]} brow={8} /></g>
        <g {@attach once({ fade: [[BACK + 300, 0], [BACK + 301, 1, 'cut'], [METER + 100, 1], [METER + 101, 0, 'cut']] })}><Face skin="tan" eyes="wide" mouth="oh" stache="thick" look={[4, 0]} brow={-20} lift={6} /></g>
        <g {@attach once({ fade: [[WIN, 0], [WIN + 1, 1, 'cut']] })}>{#if left}<Face skin="tan" eyes="happy" mouth="grin" stache="thick" brow={-8} />{:else}<Face skin="tan" eyes="squeeze" mouth="frown" stache="thick" brow={-20} />{/if}</g>
        <path d="M-52-18q-4-50 24-56 24-14 52-4 36 4 28 60-8-20-20-24-40 12-64 0-14 6-20 24z" fill="#1c1410" /><path d="M-30-60q18-10 40-6" stroke="#5f5650" stroke-width="6" />
      </g></g>
      <Limb d="M76 170L50 214 88 226" w={24} tone={PAINT.cream} />{@render mike(94, 182, 18)}<Hand x={90} y={228} turn={14} skin="tan" />
      <g {@attach once({ turn: [[ASK - 100, 40], [ASK + 60, -14, 'back'], [BACK - 100, -14], [BACK + 100, 48], [WIN, 48], [WIN + 100, left ? -70 : 60, 'back']] })} style="transform-origin: 184px 170px"><Limb d="M184 170L226 190 254 160" w={24} tone={PAINT.cream} /><Hand x={256} y={158} turn={50} pose="point" skin="tan" /></g>
    </g>
    {@render stage(one, 1)}
  </Actor>
  <i><VehiclePic id={one.vehicle} /></i>
</div>

<!-- Second comic: thin, dry, never blinks -->
<div class="comic" style="right: 3%" {@attach once({ move: [[60, '40em 0'], [380, [0, 0], 'back']] })}>
  <Actor w={260} h={430} at="left: 0; bottom: 0">
    <g {@attach once({ move: [[WIN, [0, 0]], [WIN + 160, [0, left ? 0 : -40], 'out'], [WIN + 320, [0, 0], 'in'], [WIN + 480, [0, left ? 0 : -34], 'out'], [WIN + 640, [0, 0], 'in'], [WIN + 800, [0, left ? 0 : -26], 'out'], [WIN + 960, [0, 0], 'in']] })}>
      <Limb d="M112 260V308" w={24} tone={PAINT.green} cap="butt" /><Limb d="M148 260V308" w={24} tone={PAINT.green} cap="butt" /><path d="M84 320q-6-14 20-15h20l0 15zM136 320v-15h20q28 1 34 6 2 8-10 9z" fill={PAINT.gold[0]} /><path d="M188 312q10-4 8-14" />
      <path d="M88 146q42-18 84 0 12 60 14 130-56 14-112 0 2-70 14-130z" fill={PAINT.green[0]} /><path d="M172 146q12 60 14 130-16 4-34 5 18-70 4-140z" fill={PAINT.green[1]} stroke="none" /><path d="M130 140v66M112 142q18 18 36 0" stroke={PAINT.gold[0]} stroke-width="7" /><path d="M80 262q50 12 100 0" stroke={PAINT.gold[0]} stroke-width="8" /><path d="M88 146q42-18 84 0 12 60 14 130-56 14-112 0 2-70 14-130z" /><path d="M94 146q-10 60-4 120l-20-2q-4-70 12-114z" fill={PAINT.pink[0]} />
      <g {@attach swing('turn', 260, 7, -6, { from: BACK, until: METER - 200 })} style="transform-origin: 130px 144px"><g transform="translate(130 86) scale(0.94 1.1)">
        <g {@attach once({ fade: [[ASK + 300, 1], [ASK + 301, 0, 'cut'], [BACK, 0], [BACK + 1, 1, 'cut'], [WIN, 1], [WIN + 1, 0, 'cut']] })}><Face skin="deep" eyes="half" mouth="smirk" stache="curl" look={[-6, 1]} brow={4} hair="#2b1d16" /></g>
        <g {@attach once({ fade: [[ASK + 300, 0], [ASK + 301, 1, 'cut'], [BACK, 1], [BACK + 1, 0, 'cut']] })}><Face skin="deep" eyes="wide" mouth="clench" stache="curl" look={[-4, 0]} brow={-22} lift={6} /></g>
        <g {@attach once({ fade: [[WIN, 0], [WIN + 1, 1, 'cut']] })}>{#if left}<Face skin="deep" eyes="squeeze" mouth="frown" stache="curl" brow={-20} />{:else}<Face skin="deep" eyes="happy" mouth="grin" stache="curl" brow={-8} />{/if}</g>
        <path d="M-52-20q-16-54 42-60 66-10 64 58-52-26-106 2z" fill={PAINT.gold[0]} /><path d="M54-22q2-60-50-60 26 14 24 48 16 4 26 12z" fill={PAINT.gold[1]} stroke="none" /><path d="M-48-40q50-34 98-6M-36-62q40-20 74 6" stroke="#fff3da" stroke-width="6" /><path d="M-52-20q-16-54 42-60 66-10 64 58-52-26-106 2z" /><path d="M40-62q34-20 44 4-10 14-34 16z" fill={PAINT.gold[0]} />
      </g></g>
      <Limb d="M178 162L206 210 170 226" w={20} tone={PAINT.green} />{@render mike(166, 180, -18)}<Hand x={168} y={228} turn={-14} flip skin="deep" />
      <g {@attach once({ turn: [[BACK - 100, -40], [BACK + 60, 12, 'back'], [METER - 100, 12], [METER + 100, -46], [WIN, -46], [WIN + 100, left ? -60 : 70, 'back']] })} style="transform-origin: 86px 162px"><Limb d="M86 162L42 182 8 156" w={20} tone={PAINT.green} /><Hand x={6} y={154} turn={-50} pose="point" flip skin="deep" /></g>
    </g>
    {@render stage(two, -1)}
  </Actor>
  <i><VehiclePic id={two.vehicle} /></i>
</div>

<!-- First insult: your face is an identity card photo that came to life -->
<Actor w={300} h={230} at="left: calc(3% + 26em); top: 17%" {@attach once({ size: [[ASK, 0], [ASK + 160, 1.1, 'out'], [ASK + 240, 1], [BACK - 60, 1], [BACK + 60, 0, 'in']] })}>
  <path d="M20 26Q22 8 46 8h210q32 0 34 28v110q-2 28-34 28H92l-66 44 20-46q-24-4-26-26z" fill="#fff" />
  <path d="M44 32h222v118H44z" fill="#cdeedd" /><path d="M44 32h222v20H44z" fill={PAINT.green[0]} /><path d="M56 42h70M236 42h18" stroke="#fff3da" stroke-width="5" /><path d="M58 64h84v76H58z" fill="#fff" /><path d="M158 72h92M158 92h70M158 112h86M158 132h54" stroke="#6d9a86" stroke-width="7" />
  <g transform="translate(100 104) scale(0.52)"><g {@attach swing('turn', 160, -6, 6, { from: ASK + 420, until: BACK })}><path d="M-60 66q0-16 60-16t60 16z" fill={PAINT.blue[0]} /><Face skin="fair" eyes="half" mouth="flat" brow={-14} stubble look={[7, 6]} /><path d="M-50-16q-2-60 54-48 50-2 46 50-10-34-30-26-46-6-70 24z" fill="#1c1410" /><path d="M-10-62l-8-14M4-64l2-16M18-62l10-12" /></g></g>
</Actor>
<!-- Second insult: even the snail behind you is hooting -->
<Actor w={300} h={230} at="right: calc(3% + 26em); top: 21%" {@attach once({ size: [[BACK, 0], [BACK + 160, 1.1, 'out'], [BACK + 240, 1], [METER - 60, 1], [METER + 60, 0, 'in']] })}>
  <path d="M280 26Q278 8 254 8H44Q12 8 10 36v110q2 28 34 28h164l66 44-20-46q24-4 26-26z" fill="#fff" /><path d="M24 138h252" stroke={PAINT.grey[0]} stroke-width="9" /><path d="M40 138h20M90 138h20M140 138h20M190 138h20M240 138h20" stroke="#ffe36b" stroke-width="4" />
  <g {@attach once({ move: [[BACK + 200, [0, 0]], [METER, [-16, 0], 'line']] })}><path d="M58 126V84q0-18 20-18h32q12 0 18 16l8 22v22z" fill={PAINT.gold[0]} /><path d="M58 110h78v16H58z" fill={PAINT.green[0]} /><path d="M72 78h24v22H72z" fill="#123c4a" /><path d="M106 78h8l8 22h-16z" fill="#9fe0f5" /><circle cx="76" cy="128" r="11" fill="#2a2523" /><circle cx="120" cy="128" r="11" fill="#2a2523" /><path d="M40 118q-12-6-22 2" stroke={PAINT.grey[2]} stroke-width="6" /></g>
  <g {@attach once({ move: [[BACK + 200, [22, 0]], [METER, [-34, 0], 'line']] })}><path d="M178 134q-10-20 4-30l6-20M196 104l10-22" stroke-width="12" /><path d="M178 134q-10-20 4-30l6-20M196 104l10-22" stroke={PAINT.pink[2]} /><path d="M170 134q-6-30 16-34 18 2 16 18h64q6 8 0 16z" fill={PAINT.pink[2]} /><circle cx="228" cy="98" r="33" fill={PAINT.teal[0]} /><path d="M228 98q8-8 12 2t-10 16-24-10 14-28 34 14-10 34" stroke="#fff3da" stroke-width="6" /><circle cx="188" cy="82" r="7" fill="#fff" stroke-width="3.5" /><circle cx="206" cy="80" r="7" fill="#fff" stroke-width="3.5" /><circle cx="186" cy="83" r="2.6" fill="#14110f" stroke="none" /><circle cx="204" cy="81" r="2.6" fill="#14110f" stroke="none" /><path d="M172 118l-14-4 2 14z" fill="#5b1420" stroke-width="3" /></g>
  <g {@attach again({ size: [[0, 0.8], [130, 1.15], [260, 0.8]] }, { from: BACK + 240, until: METER })} style="transform-origin: 160px 62px"><path d="M152 60l-26-6M150 48l-20-16M164 40l-4-24" stroke={PAINT.red[0]} stroke-width="8" /></g>
</Actor>

<!-- The clap meter -->
<Actor w={420} h={300} at="left: calc(50% - 21em); top: 15%" {@attach once({ size: [[METER - 80, 0], [METER + 110, 1.08, 'out'], [METER + 200, 1], [4560, 1], [4740, 0, 'in']] })}>
  <g {@attach again({ turn: [[0, 0], [50, 1.6], [100, -1.6], [150, 0]] }, { from: METER + 300, until: WIN })} style="transform-origin: 210px 200px">
    <path d="M20 232Q14 24 210 20q196 4 190 212 0 22-22 22H42q-22 0-22-22z" fill={PAINT.red[0]} /><path d="M400 232q0 22-22 22H42q-20 0-22-16 190 24 330-10 40-90 0-160 52 60 50 164z" fill={PAINT.red[1]} stroke="none" /><path d="M20 232Q14 24 210 20q196 4 190 212 0 22-22 22H42q-22 0-22-22z" />
    <path d="M54 214Q56 60 210 54q154 6 156 160z" fill="#fff3da" /><path d="M54 214Q56 60 210 54v160z" fill={toneOf(PLAYER_COLORS[one.color])[2]} /><path d="M366 214Q364 60 210 54v160z" fill={toneOf(PLAYER_COLORS[two.color])[2]} /><path d="M54 214Q56 60 210 54q154 6 156 160z" />
    <g stroke-width="6">{#each [-80, -60, -40, -20, 0, 20, 40, 60, 80] as a (a)}<path d="M210 74v{a % 40 ? 12 : 22}" transform="rotate({a} 210 214)" />{/each}</g>
    {#each Array(13) as _, i (i)}{const a = $derived(-90 + i * 15)}<g transform="rotate({a} 210 218)"><circle cx="210" cy="34" r="8.5" fill="#7a5a20" stroke-width="3.5" /><circle cx="210" cy="34" r="8.5" fill="#fff1a8" stroke-width="3.5" {@attach again({ fade: [[0, 0.1], [240, 1], [480, 0.1]] }, { from: METER, shift: i / 13 })} /></g>{/each}
    <g {@attach once({ turn: [[METER, 0], [METER + 170, -50], [METER + 350, 46], [METER + 530, -60], [METER + 720, 56], [WIN, swingTo, 'back']] })} style="transform-origin: 210px 214px"><path d="M202 214L208 84h4l6 130z" fill="#14110f" /><path d="M210 66l15 26h-30z" fill={PAINT.red[0]} /></g>
    <!-- Two hands that clap by themselves -->
    <g {@attach again({ move: [[0, [-22, 0]], [70, [6, 0], 'in'], [150, [-22, 0]]] }, { from: METER, until: WIN + 700 })}><Hand x={184} y={262} turn={24} pose="flat" size={1.7} /></g><g {@attach again({ move: [[0, [22, 0]], [70, [-6, 0], 'in'], [150, [22, 0]]] }, { from: METER, until: WIN + 700 })}><Hand x={236} y={262} turn={-24} pose="flat" flip size={1.7} /></g>
  </g>
</Actor>

<!-- The verdict: petals and a garland, or a tomato -->
<Actor w={260} h={300} at="{left ? 'left' : 'right'}: 3%; bottom: calc(var(--floor) + 13.5em)" {@attach once({ move: [[WIN + 40, [0, -46]], [WIN + 300, [0, 0], 'in']], fade: [[WIN + 30, 0], [WIN + 40, 1, 'cut']] })}>
  {#each Array(15) as _, i (i)}{const a = $derived(Math.PI * (i / 14))}<circle cx={130 - Math.cos(a) * 62} cy={150 + Math.sin(a) * 92} r="16" fill={i % 3 === 1 ? PAINT.pink[0] : PAINT.gold[0]} /><circle cx={127 - Math.cos(a) * 62} cy={146 + Math.sin(a) * 92} r="6" fill={i % 3 === 1 ? PAINT.pink[2] : PAINT.gold[2]} stroke="none" />{/each}
</Actor>
<Actor w={220} h={170} at="{left ? 'right' : 'left'}: 5%; bottom: calc(var(--floor) + 25em)" {@attach once({ move: [[WIN + 20, [left ? -30 : 30, 20]], [WIN + 170, [0, 0], 'line']], size: [[WIN + 20, 0.2], [WIN + 170, 0.5], [WIN + 230, 1.2, 'out'], [WIN + 320, 1]], fade: [[WIN + 19, 0], [WIN + 20, 1, 'cut']] })}>
  <path d="M40 90Q4 80 18 54q18-14 40 0-10-36 20-42 24 0 28 26 18-34 46-22 18 16 0 40 36-10 44 14 0 26-36 24 24 26 4 42-26 8-40-20-6 38-34 36-24-10-14-40-30 22-46 4-4-22 10-26z" fill={PAINT.red[0]} /><path d="M70 60q14-14 30-6M140 50q12-8 22 0" stroke={PAINT.red[2]} stroke-width="8" /><g fill="#ffe36b" stroke-width="2.5"><ellipse cx="86" cy="86" rx="6" ry="4" /><ellipse cx="116" cy="76" rx="6" ry="4" /><ellipse cx="124" cy="102" rx="6" ry="4" /></g><path d="M86 118q-4 30 4 40t8-30M130 112q-2 24 6 32" stroke-width="13" /><path d="M86 118q-4 30 4 40t8-30M130 112q-2 24 6 32" stroke={PAINT.red[0]} />
  <!-- He is still in there -->
  <g {@attach once({ size: [[WIN + 520, [1, 0]], [WIN + 600, 1, 'back']] })} style="transform-origin: 106px 78px"><g {@attach again({ size: [[0, 1], [60, [1, 0.1]], [120, 1], [420, 1]] }, { from: WIN + 760 })} style="transform-origin: 106px 78px"><circle cx="86" cy="78" r="15" fill="#fff" /><circle cx="126" cy="78" r="15" fill="#fff" /><circle cx="88" cy="80" r="5" fill="#14110f" stroke="none" /><circle cx="124" cy="80" r="5" fill="#14110f" stroke="none" /></g></g>
</Actor>

<!-- The real star of Faisalabad -->
<Actor w={190} h={230} at="left: calc(50% - 9.5em); bottom: var(--floor); scale: 1.35; transform-origin: 50% 100%" {@attach once({ move: [[WIN + 420, [0, 26]], [WIN + 620, [0, -5], 'out'], [WIN + 740, [0, 0], 'in'], [4800, [0, 0]]], fade: [[WIN + 419, 0], [WIN + 420, 1, 'cut']] })}>
  <g {@attach again({ size: [[0, 1], [90, [1.06, 0.94]], [180, 1]] }, { from: WIN + 700 })} style="transform-origin: 95px 226px">
    <path d="M74 196l-6 28M112 196l6 28M52 226h30M106 226h32" stroke-width="11" /><path d="M74 196l-6 28M112 196l6 28M52 226h30M106 226h32" stroke={PAINT.gold[0]} />
    <path d="M118 150q10-60 56-70-14 20-8 32 20-10 26-4-18 14-18 30 14-2 18 8-26 30-58 34z" fill={PAINT.green[0]} /><path d="M126 146q10-36 34-50M134 158q18-16 34-18" stroke={PAINT.gold[0]} stroke-width="6" />
    <path d="M50 96q-24 100 36 108 64-2 58-60-24 4-32-12z" fill={PAINT.wood[0]} /><path d="M80 146q20 30 50 4-4 38-34 36-24-8-16-40z" fill={PAINT.red[1]} /><path d="M40 118q10-68 46-68t38 78q-12-6-18 8-10-12-20 2-10-14-20 0-10-16-26-20z" fill={PAINT.gold[0]} />
    <path d="M54 34q-10-22 8-20 0-18 16-8 10-12 18 4 14-2 8 22z" fill={PAINT.red[0]} /><path d="M46 62q-6-36 32-36t34 34-32 32-34-30z" fill={PAINT.gold[0]} />
    <path d="M46 46L8 30l16 26zM46 66l-34 14 38 4z" fill={PAINT.gold[1]} /><path d="M42 56l-20 4" stroke="#e8616b" stroke-width="7" /><path d="M48 82q-10 24 4 26t8-24z" fill={PAINT.red[0]} />
    <circle cx="70" cy="50" r="13" fill="#fff" /><circle cx="66" cy="51" r="5" fill="#14110f" stroke="none" /><path d="M56 36l24 2" stroke-width="7" />{@render mike(14, 116, -12)}<path d="M52 128q-26 0-34 12 6 14 40 10z" fill={PAINT.wood[1]} />
  </g>
  <g {@attach again({ size: [[0, 0.7], [160, 1.1], [320, 0.7]] }, { from: WIN + 760 })} style="transform-origin: 0px 50px"><path d="M-14 24l-28-16M-20 48h-32M-14 72l-28 14" stroke-width="13" /><path d="M-14 24l-28-16M-20 48h-32M-14 72l-28 14" stroke="#ffe36b" stroke-width="5" /></g>
</Actor>

<style>
  .comic { position: absolute; bottom: var(--floor); width: 26em; height: 43em; will-change: transform; }
  .comic i { position: absolute; left: 9.2em; bottom: 1.6em; width: 7.6em; height: 7.2em; }
</style>
