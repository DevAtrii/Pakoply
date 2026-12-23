<script lang="ts">
  import { PLAYER_COLORS } from '../../content/colors';
  import VehiclePic from '../../ui/VehiclePic.svelte';
  import Actor from './Actor.svelte';
  import Face from './Face.svelte';
  import Hand from './Hand.svelte';
  import { again, between, cues, frames, inGame, leaderOf, once, paper, part, swing } from './kit';
  import Limb from './Limb.svelte';
  import { PAINT, SKIN, toneOf } from './paint';
  import type { ShowProps } from './shows';

  /** Rain, then a flood, and everyone floats by in a wash tub. A fin comes closer. It is only a buffalo. */
  let { game }: ShowProps = $props();
  const leader = $derived(leaderOf(game));
  const crew = $derived(inGame(game));
  $effect(() =>
    cues([
      [0, 'riffle', { gain: 0.5, pitch: 0.6 }], [260, 'thud', { pitch: 0.6 }], [500, 'whoosh', { pitch: 0.6 }], [900, 'tamatar', { gain: 0.5 }], [1300, 'tamatar', { gain: 0.4, pitch: 1.3 }],
      [2100, 'heartbeat', { until: 3350 }], [3380, 'tamatar', { pitch: 0.7 }], [3420, 'offer', { pitch: 0.6 }], [3500, 'cheer', { gain: 0.35 }], [4400, 'drain', { pitch: 0.7 }],
    ]),
  );
  const drops = Array.from({ length: 90 }, (_, i) => [between(i, -0.05, 1.2), between(i * 1.9, 0, 1), between(i * 3.1, 0.7, 1.3)] as const);
  const rain = frames<HTMLCanvasElement>((at, node) => {
    const { ink, wide, high } = paper(node);
    ink.clearRect(0, 0, wide, high);
    const heavy = part(at, 0, 500) * (1 - part(at, 3500, 4300));
    if (!heavy) return;
    ink.lineCap = 'round';
    const lines = (w: number, color: string) => {
      ink.beginPath();
      for (const [x, start, fast] of drops) {
        const k = (start + (at / 620) * fast) % 1;
        const [px, py] = [(x - k * 0.13) * wide, (k * 1.2 - 0.15) * high];
        ink.moveTo(px, py), ink.lineTo(px - 5, py + 34 * fast);
      }
      ink.lineWidth = w, (ink.strokeStyle = color), ink.stroke();
    };
    ink.globalAlpha = heavy * 0.9;
    lines(7, '#14305ea0'), lines(3.2, '#d5f0ff');
    ink.globalAlpha = 1;
  });
  /** The level of the water: up, and at the end out through the plug hole. */
  const flood = (late: number) => once({ move: [[250 + late, [0, 34]], [1150 + late, [0, -1], 'back'], [4350, [0, 0]], [4900, [0, 34], 'in']] });
  /** Tubs drift from one side to the other. */
  const lanes = $derived(crew.slice(0, 8).map((player, i) => ({ player, boss: player.id === leader.id, row: i % 2, from: 620 + i * (900 / crew.length), far: 78 - (i * 64) / Math.max(1, crew.length - 1) })));
</script>

{#snippet wave(fill: string, top: string, y: number, ms: number, shift: number, clear = 1)}
  <!-- One strip of painted waves, wide enough to slide by one wave for ever -->
  <svg class="wave" viewBox="0 0 2400 420" preserveAspectRatio="xMinYMin slice" style="top: {y}em" stroke="#14110f" stroke-width="5" {@attach again({ move: [[0, [shift - 16, 0]], [ms, [shift, 0], 'line']] })}>
    <path d="M0 40{Array.from({ length: 15 }, () => 'q30-34 80-34 40 0 46 26-22-8-34 6 24 16 68 2').join('')}V420H0z" {fill} fill-opacity={clear} /><g fill="none" stroke={top} stroke-width="8" stroke-linecap="round">{#each Array(15) as _, i (i)}<path d="M{i * 160 + 40} 34q22-14 44-13M{i * 160 + 30} 84q30 14 62 0M{i * 160 + 96} 120q22 10 44 0" />{/each}</g>
  </svg>
{/snippet}

<canvas {@attach rain}></canvas>

<div class="sea" {@attach flood(0)}><div class="level">
  {@render wave('#1f6fb8', '#5fb4ea', 0, 1300, 0)}

  <!-- A gentleman whom nothing can disturb -->
  <div class="drift" style="top: -13em" {@attach once({ move: [[900, '-46em 0'], [4700, '74cqw 0', 'line']] })}><div {@attach swing('turn', 1500, -5, 5)}>
    <Actor w={330} h={250} at="left: 0; top: 0">
      <path d="M150 66Q160 10 240 6q84 2 94 58-22-14-44 0-24-14-48 0-26-14-48 2-20-14-44 0z" fill={PAINT.red[0]} /><path d="M194 66q4-46 46-60-10 24-6 58zM290 64q0-40-50-58 84 2 94 58-22-14-44 0z" fill={PAINT.gold[0]} /><path d="M242 6V170" stroke-width="13" /><path d="M242 6V170" stroke={PAINT.wood[2]} stroke-width="5" />
      <!-- He lies on his charpai with the paper and a cup of tea -->
      <path d="M36 196h270v18H36z" fill={PAINT.wood[0]} /><path d="M44 200q130 24 254 0" stroke="none" /><path d="M46 196l20 18M76 196l20 18M106 196l20 18M136 196l20 18M166 196l20 18M196 196l20 18M226 196l20 18M256 196l20 18M66 196l-20 18M96 196l-20 18M126 196l-20 18M156 196l-20 18M186 196l-20 18M216 196l-20 18M246 196l-20 18M276 196l-20 18" stroke={PAINT.cream[0]} stroke-width="4" /><path d="M36 196h270v18H36z" /><path d="M34 180h18v62H34zM292 180h18v62h-18z" fill={PAINT.wood[1]} /><path d="M32 176q11-14 22 0v8H32zM290 176q11-14 22 0v8h-22z" fill={PAINT.gold[0]} />
      <path d="M250 194q-4-36 30-36t34 36z" fill={PAINT.pink[0]} /><path d="M262 178q20-10 40 0" stroke={PAINT.gold[0]} stroke-width="6" />
      <Limb d="M176 182L118 150 78 186" w={30} tone={PAINT.cream} /><path d="M82 170q-34-14-42 4t14 24l30-4z" fill={SKIN.deep[0]} /><path d="M50 168l-6-10M42 174l-9-7" stroke-width="3" /><Limb d="M180 186L122 184 64 188" w={28} tone={PAINT.cream} /><path d="M66 174q-36-10-42 8t16 22l28-6z" fill={SKIN.deep[0]} /><path d="M30 178l-8-5M28 186h-9" stroke-width="3" />
      <path d="M160 160q60-26 104-4 10 28-8 40h-94q-14-18-2-36z" fill={PAINT.cream[0]} /><path d="M162 184h96q-2 8-8 12h-88z" fill={PAINT.cream[1]} stroke="none" /><path d="M176 154q34-8 60 4l-2 38h-50z" fill={PAINT.teal[0]} /><path d="M210 152v44M222 164h.1M222 178h.1" stroke-width="5" />
      <g transform="translate(262 136) rotate(14) scale(0.72)"><Face skin="deep" eyes="half" mouth="smirk" stache="walrus" hair="#d9d4c8" look={[-5, 2]} old /><path d="M-50-20q-10-50 50-50t50 50q-50-24-100 0z" fill="#e8e3d6" /><path d="M-52-28q52-26 104 0l-2 13q-50-20-100 0z" fill={PAINT.green[0]} /></g>
      <Limb d="M176 166L140 150 142 116" w={20} tone={PAINT.cream} /><Hand x={142} y={118} turn={4} skin="deep" /><g transform="translate(136 78)"><path d="M-20-12h40l-5 30h-30z" fill="#c98a4a" /><path d="M-20-12h40l-1 7h-38z" fill="#fff3da" /><path d="M20-6q14 0 12 10t-16 8" /><path d="M-24 20h48" stroke-width="8" /><path d="M-8-22q-8-10 0-18t0-16M8-22q-8-10 0-18" stroke="#fff" stroke-width="5" opacity="0.85" {@attach again({ move: [[0, [0, 4]], [700, [0, -8]]], fade: [[0, 0], [200, 1], [700, 0]] })} /></g>
    </Actor>
  </div></div>

  {#each lanes as { player, boss, row, from, far } (player.id)}
    {const tone = $derived(toneOf(PLAYER_COLORS[player.color]))}
    {#if row === 0}{@render tub(player, boss, tone, from, far, -10.5)}{/if}
  {/each}
  {@render wave('#2a86d0', '#8fd6f7', 6.4, 1000, -5, 0.9)}

  <!-- The fin, and what is under it -->
  <div class="drift fin" style="top: 4.4em" {@attach once({ move: [[2000, '104cqw 0'], [3250, '47cqw 0', 'line'], [3420, '46cqw 0'], [4700, '44cqw 0']] })}>
    <div {@attach once({ move: [[3340, [0, 0]], [3560, [0, -24], 'back'], [4300, [0, -23]], [4600, [0, 10], 'in']] })}>
      <div {@attach swing('turn', 700, -3, 4)}><Actor w={330} h={420} at="left: -16em; top: 0">
        <path d="M70 200q100-50 190 0 60 60 50 220H20q-4-150 50-220z" fill="#4a4550" /><path d="M260 200q60 60 50 220h-70q30-120-20-236z" fill="#322e38" stroke="none" />
        <!-- Horns, ears, a white blaze and a very pleased face -->
        <path d="M96 116q-70 6-86-50 26 26 60 20 24-2 40 10zM234 116q70 6 86-50-26 26-60 20-24-2-40 10z" fill="#8b8478" /><path d="M20 78q24 22 54 18M310 78q-24 22-54 18" stroke="#c9c2b2" stroke-width="6" />
        <path d="M92 136q-50-14-66 10 24 26 72 14zM238 136q50-14 66 10-24 26-72 14z" fill="#5d5764" /><path d="M46 146q20 8 42 4M284 146q-20 8-42 4" stroke="#e59aa8" stroke-width="8" />
        <path d="M90 120q4-50 75-50t75 50q10 70-12 112-20 36-63 36t-63-36q-22-42-12-112z" fill="#4a4550" /><path d="M240 120q10 70-12 112-20 36-63 36 40-20 44-70 6-60-10-120 38 10 41 42z" fill="#322e38" stroke="none" />
        <path d="M165 74q18 10 12 40t-12 44q-18-20-12-44t12-40z" fill="#fff3da" stroke-width="4" />
        <path d="M94 214q10-44 71-44t71 44q4 56-71 56t-71-56z" fill="#e59aa8" /><path d="M236 214q4 56-71 56 40-20 44-86 24 10 27 30z" fill="#bf6f80" stroke="none" /><ellipse cx="138" cy="200" rx="10" ry="7" fill="#5b1420" /><ellipse cx="192" cy="200" rx="10" ry="7" fill="#5b1420" /><path d="M116 226q48 32 98 0-6 34-50 34t-48-34z" fill="#5b1420" /><path d="M126 233q38 18 78 0l-4 10q-36 12-70 0z" fill="#fffdf6" stroke-width="3" />
        <!-- Goggles and a snorkel made from a pipe -->
        <path d="M88 122q76-24 154 0v20q-76-16-154 0z" fill={PAINT.pink[0]} /><g fill="#bff0ff" stroke-width="7"><circle cx="130" cy="134" r="27" /><circle cx="200" cy="134" r="27" /></g><g stroke={PAINT.gold[0]} stroke-width="5"><circle cx="130" cy="134" r="26" /><circle cx="200" cy="134" r="26" /></g>
        <circle cx="134" cy="137" r="13" fill="#14110f" /><circle cx="196" cy="137" r="13" fill="#14110f" /><circle cx="130" cy="131" r="5" fill="#fff" stroke="none" /><circle cx="192" cy="131" r="5" fill="#fff" stroke="none" /><path d="M108 120q8-10 18-8" stroke="#fff" stroke-width="5" />
        <path d="M216 250q48 4 44-50V40" stroke-width="24" /><path d="M216 250q48 4 44-50V40" stroke={PAINT.gold[0]} stroke-width="14" /><path d="M260 72h.1M260 110h.1M260 150h.1" stroke={PAINT.red[0]} stroke-width="16" stroke-linecap="butt" />
        <!-- The fin is tied on with string -->
        <path d="M118 76Q132-26 214-40q-26 50-6 116-44 18-90 0z" fill="#7d8fa8" /><path d="M214-40q-26 50-6 116-16 7-34 8-6-70 40-124z" fill="#566880" stroke="none" /><path d="M118 76Q132-26 214-40q-26 50-6 116-44 18-90 0z" /><path d="M140 40q16 6 28 0M150 14q14 6 26 0" /><path d="M96 74q70 26 140 0" stroke="#fff3da" stroke-width="7" /><path d="M164 84l-14 16M164 84l16 14" stroke="#fff3da" stroke-width="6" />
        <g {@attach again({ move: [[0, [0, 0]], [420, [0, -120], 'out'], [700, [30, -20], 'in']], fade: [[0, 1], [640, 1], [700, 0]] }, { from: 3500 })}><path d="M250 26q-10-14 4-26 16 10 6 26zM276 32q0-14 14-16 4 14-14 16zM240 34q-14-4-14-18 14 2 14 18z" fill="#bfeaff" stroke-width="4" /></g>
      </Actor></div>
    </div>
    <svg class="ripple" viewBox="0 0 300 60" stroke="#14110f" stroke-width="5"><path d="M10 40Q60 8 100 24q50-30 96 0 50-18 94 18-60 18-140 14T10 40z" fill="#eafaff" /><path d="M60 40q40-12 80 0M170 42q36-10 70 0" stroke="#5fb4ea" fill="none" /></svg>
  </div>

  {#each lanes as { player, boss, row, from, far } (player.id)}
    {const tone = $derived(toneOf(PLAYER_COLORS[player.color]))}
    {#if row === 1}{@render tub(player, boss, tone, from, far, -3.6)}{/if}
  {/each}
  {@render wave('#38a3e6', '#c4efff', 13.4, 760, -11, 0.95)}
</div></div>

{#snippet tub(player: (typeof crew)[number], boss: boolean, tone: readonly string[], from: number, far: number, top: number)}
  <div class="drift" style="top: {top}em" {@attach once({ move: [[from, '-30em 0'], [3000, `${far - 6}cqw 0`, 'out'], [3350, `${far}cqw 0`, 'line'], [4700, `${far + 30}cqw 0`, 'in']] })}>
    <div {@attach swing('move', 760 + (from % 3) * 90, [0, 0], [0, 1.3])}><div {@attach swing('turn', 980 + (from % 4) * 80, -8, 8, { shift: 0.3 })} style="transform-origin: 11em 15em">
      <div {@attach again({ move: [[0, [0, 0]], [45, [-0.5, 0]], [90, [0.5, 0]], [130, [0, 0]]] }, { from: 2500, until: 3280 })}>
        <div class="who"><VehiclePic id={player.vehicle} /></div>
        <Actor w={230} h={190} at="left: 0; top: 2em" layer={false}>
          <path d="M8 88h214l-20 84q-4 12-18 12H46q-14 0-18-12z" fill={tone[0]} /><path d="M170 88h52l-20 84q-4 12-18 12h-40q24-30 26-96z" fill={tone[1]} stroke="none" /><path d="M22 118h186M30 150h170" stroke={tone[1]} stroke-width="7" /><path d="M34 104l14 64" stroke={tone[2]} stroke-width="9" /><path d="M8 88h214l-20 84q-4 12-18 12H46q-14 0-18-12z" />
          <path d="M2 74h226q6 10 0 20H2q-6-10 0-20z" fill={tone[2]} /><path d="M12 124q-22 0-20-18M218 124q22 0 20-18" stroke-width="13" /><path d="M12 124q-22 0-20-18M218 124q22 0 20-18" stroke={tone[2]} stroke-width="5" />
          {#each [62, 115, 168] as x (x)}<g transform="translate({x} 134)" stroke-width="3">{#each [0, 72, 144, 216, 288] as a (a)}<circle r="8" fill="#fff3da" transform="rotate({a}) translate(0 -11)" />{/each}<circle r="7" fill={PAINT.red[0]} /></g>{/each}
          {#if boss}
            <!-- The richest one bathes in comfort -->
            <g fill="#fff" stroke="#2a5bd7" stroke-width="4"><circle cx="26" cy="72" r="16" /><circle cx="52" cy="66" r="20" /><circle cx="84" cy="74" r="14" /><circle cx="196" cy="70" r="19" /><circle cx="170" cy="76" r="13" /></g>
            <path d="M184 40q-14-26 12-34 22-2 24 16 18-2 14 8-4 8-16 8 10 22-12 26-34 2-40-24 10 8 18 0z" fill={PAINT.gold[0]} /><path d="M218 20q14-4 18 2-2 8-16 8z" fill={PAINT.red[0]} /><circle cx="206" cy="18" r="4" fill="#14110f" stroke="none" /><path d="M186 48q12 8 22-2" />
            <path d="M80-38L76-66l18 12 14-20 14 20 18-12-4 28z" fill={PAINT.gold[0]} /><circle cx="108" cy="-46" r="6" fill={PAINT.red[0]} stroke-width="3" />
          {/if}
        </Actor>
      </div>
    </div></div>
  </div>
{/snippet}

<style>
  /* Over the player cards the water is nearly clear. The space above belongs to the umbrella and the horns, which the mask would cut off. */
  .sea { position: absolute; left: 0; right: 0; bottom: 0; height: calc(var(--floor) + 51em); will-change: transform; mask: linear-gradient(#000 calc(100% - var(--floor) - 1em), #0005 calc(100% - var(--floor) + 1em)); }
  .level { position: absolute; inset: 30em 0 0; }
  .wave { position: absolute; left: 0; width: max(240em, 130cqw); height: 60em; will-change: transform; }
  .drift { position: absolute; left: 0; will-change: transform; }
  .who { position: absolute; left: 3em; top: 0; width: 17em; height: 13em; }
  .ripple { position: absolute; left: -15em; top: 5.5em; width: 30em; height: 6em; }
</style>
