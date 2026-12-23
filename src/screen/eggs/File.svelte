<script lang="ts">
  import Actor from './Actor.svelte';
  import Face from './Face.svelte';
  import Hand from './Hand.svelte';
  import { again, between, cues, once, swing, type Key } from './kit';
  import Limb from './Limb.svelte';
  import { PAINT, SKIN, type Tone } from './paint';

  /** The file goes a long way, meets everybody, and arrives exactly where it was. */
  const WINGS = 820;
  /** Which desk, and when the stamp comes down there. */
  const STOPS: [desk: 0 | 1 | 2, at: number][] = [[0, 640], [1, 1440], [2, 2020], [1, 2480], [2, 2840], [1, 3140], [0, 3900]];
  const BACK = 3560;
  $effect(() =>
    cues([
      [0, 'whoosh', { pitch: 0.6, gain: 0.6 }], [240, 'thud', { gain: 0.5 }], ...STOPS.map(([, at], i) => [at, 'stamp', { pitch: i === 6 ? 0.7 : 1 + i * 0.06 }] as const), [WINGS, 'streak1', { gain: 0.5 }], [WINGS + 100, 'paper'], [1700, 'paper'], [2240, 'paper', { pitch: 1.1 }], [2640, 'paper', { pitch: 1.2 }], [2960, 'paper', { pitch: 1.3 }], [3260, 'whoosh'],
      [BACK, 'land'], [BACK + 10, 'thud', { gain: 0.6 }], [4150, 'chai', { gain: 0.7 }], [4180, 'sad', { gain: 0.3 }],
    ]),
  );
  const DESK = 41;
  const place = (desk: number): number => (desk - 1) * DESK;
  // Up from one desk, over, and down on the next, a little higher every time.
  const path: Key[] = [[WINGS, [place(0), 0]], [WINGS + 160, [place(0), -7], 'out']];
  for (let i = 1; i < STOPS.length; i++) {
    const [desk, at] = STOPS[i];
    const [from, before] = STOPS[i - 1];
    const [leave, land] = [i === 1 ? WINGS + 160 : before + 110, i === STOPS.length - 1 ? BACK : at - 60];
    const [a, b] = [place(from), place(desk)];
    path.push([leave, i === 1 ? [a, -7] : [a, 0]], [(leave + land) / 2, [(a + b) / 2, -14 - i * 1.6], 'out'], [land, [b, 0], 'in']);
  }
  const squash: Key[] = STOPS.flatMap(([, at], i): Key[] => [[at - 20, 1], [at + 40, [1.22, 0.7], 'in'], [at + 110, i === 6 ? 1 : [0.94, 1.08], 'back']]);
  /** What each stamp leaves behind. None of it helps. */
  const marks = [[-22, -28, -14, 'red'], [24, -34, 12, 'blue'], [-26, 14, 20, 'pink'], [22, 6, -24, 'red'], [-4, 38, 8, 'blue'], [4, -10, -40, 'green']] as const;

  interface Clerk { shirt: Tone; skin: keyof typeof SKIN; cup: Tone; desk: Tone }
  const clerks: Clerk[] = [
    { shirt: PAINT.cream, skin: 'tan', cup: PAINT.pink, desk: PAINT.wood },
    { shirt: PAINT.teal, skin: 'fair', cup: PAINT.blue, desk: ['#a8642f', '#754118', '#d1935a'] },
    { shirt: PAINT.gold, skin: 'deep', cup: PAINT.red, desk: PAINT.wood },
  ];
  const slam = (desk: number): Key[] => STOPS.filter(([d]) => d === desk).flatMap(([, at]): Key[] => [[at - 190, 0], [at - 90, 16, 'out'], [at, -25, 'in'], [at + 70, -25], [at + 230, 0]]);
</script>

{#snippet cup(x: number, y: number, tone: Tone)}
  <g transform="translate({x} {y})"><ellipse cy="2" rx="30" ry="7" fill="#fff" /><path d="M18-24q18-2 16 8-2 10-18 10" stroke-width="10" /><path d="M18-24q18-2 16 8-2 10-18 10" stroke={tone[0]} stroke-width="3" /><path d="M-21-34h42q2 32-14 35h-14q-16-3-14-35z" fill={tone[0]} /><path d="M21-34q2 32-14 35h-8q12-14 10-35z" fill={tone[1]} stroke="none" /><path d="M-21-34h42q2 32-14 35h-14q-16-3-14-35z" /><ellipse cy="-34" rx="21" ry="6" fill="#b06c35" />
    {#each [-8, 8] as at, i (at)}<path d="M{at}-46q-8-10 0-18t0-16" stroke="#fff" stroke-width="5" {@attach again({ move: [[0, [0, 10]], [900, [0, -18]]], fade: [[0, 0], [300, 0.9], [900, 0]] }, { shift: i / 2 })} />{/each}</g>
{/snippet}
{#snippet heap(x: number, y: number, count: number)}{#each Array(count) as _, i (i)}<g transform="translate({x + between(i + count, -5, 5)} {y - i * 13})"><path d="M-40 0v-12h80V0z" fill={[PAINT.green, PAINT.blue, PAINT.pink, PAINT.cream][i % 4][0]} stroke-width="4" /><path d="M-34-4h52" stroke="#fff" stroke-width="3" /></g>{/each}{/snippet}
{#snippet stamp()}<path d="M-6-34q0-14 13-14t13 14l-4 18h12q8 2 8 14v8h-58v-8q0-12 8-14h12z" fill={PAINT.wood[0]} transform="translate(0 6)" /><path d="M-22 12h58v8h-58z" fill={PAINT.red[0]} />{/snippet}

<!-- The office comes up from behind the cards -->
<div class="behind">
  {#each clerks as { shirt, skin, cup: china, desk: wood }, n (n)}
    <Actor w={350} h={360} at="left: calc(50% + {place(n) - 17.5}em); bottom: -0.6em" {@attach once({ move: [[n * 70, [0, 42]], [300 + n * 70, [0, 0], 'back'], [4350, [0, 0]], [4660, [0, 44], 'in']] })}>
      <!-- Chair back, then the clerk -->
      <path d="M150 230V96q0-18 18-18h76q18 0 18 18v134z" fill={PAINT.wood[1]} /><path d="M166 226V104h80v122" stroke={PAINT.wood[0]} stroke-width="6" />
      <g {@attach once({ move: STOPS.filter(([d]) => d === n).flatMap(([, at]): Key[] => [[at - 60, [0, 0]], [at + 10, [-6, 9], 'in'], [at + 200, [0, 0], 'out']]) })}>
        <path d="M144 250q-6-86 34-96h56q42 10 36 96z" fill={shirt[0]} /><path d="M234 154q42 10 36 96h-44q18-50 8-96z" fill={shirt[1]} stroke="none" /><path d="M144 250q-6-86 34-96h56q42 10 36 96" />
        {#if n === 0}<path d="M160 158l24-4 22 40 22-40 24 6 10 90H154z" fill={PAINT.green[0]} /><path d="M158 206l12 12 12-12 12 12 12-12 12 12 12-12 12 12 14-12" stroke={PAINT.gold[0]} stroke-width="5" /><path d="M206 194v56" stroke-width="4" /><path d="M176 170v28M184 170v24" stroke={PAINT.blue[0]} stroke-width="5" />
        {:else if n === 1}<path d="M150 164q56 40 112-2l10 34q-66 40-130 0z" fill={PAINT.pink[0]} /><path d="M146 190q60 34 122-2" stroke={PAINT.gold[0]} stroke-width="5" stroke-dasharray="2 9" />
        {:else}<path d="M192 156l14 20 14-20" fill="#fff" /><path d="M200 174h12l6 60-12 14-12-14z" fill={PAINT.blue[0]} /><path d="M200 190l14 8M198 208l18 10" stroke="#fff" stroke-width="4" /><circle cx="236" cy="196" r="10" fill={PAINT.red[0]} stroke-width="3" />{/if}
        <g transform="translate(206 104) scale(0.98)">
          <g {@attach swing('turn', 1500 + n * 300, n === 2 ? 5 : -2, n === 2 ? 11 : 3, { shift: n * 0.3 })} style="transform-origin: 0px 60px">
            {#if n === 0}
              <g {@attach once({ fade: [[BACK, 1], [BACK + 1, 0, 'cut'], [4120, 0], [4121, 1, 'cut']] })}><Face {skin} eyes="half" mouth="flat" stache="walrus" hair="#e8e3d6" look={[-5, 5]} brow={-4} old /></g><g {@attach once({ fade: [[BACK, 0], [BACK + 1, 1, 'cut'], [4120, 1], [4121, 0, 'cut']] })}><Face {skin} eyes="open" mouth="none" stache="walrus" hair="#e8e3d6" look={[-7, 5]} brow={-14} lift={6} old /></g>
              <path d="M-46-20q-4-34 46-38t46 38q-20-20-46-20t-46 20z" fill={PAINT.wood[0]} /><path d="M-40-30q38-18 80 0" stroke={PAINT.wood[2]} stroke-width="4" /><g stroke-width="4"><circle cx="-18" cy="10" r="14" fill="#d5f0ff66" /><circle cx="18" cy="10" r="14" fill="#d5f0ff66" /><path d="M-4 10h8M-32 6q-14 10-14 34M32 6q14 10 14 34" /></g>
            {:else if n === 1}
              <circle cx="4" cy="-70" r="22" fill="#2b1d16" /><Face {skin} eyes="half" mouth="smirk" stache="none" hair="#2b1d16" look={[6, 3]} brow={-10} /><path d="M-50 4q-12-66 50-66t50 66q-10-34-50-44-40 10-50 44z" fill="#2b1d16" /><path d="M-30-40q12-12 30-14" stroke="#6b4a3a" stroke-width="5" /><path d="M-44-26l-14-10M44-26l14-10M-32-8l-8-3M34-8l8-3" stroke-width="4" /><circle cx="-50" cy="30" r="6" fill={PAINT.gold[0]} stroke-width="3" /><circle cx="50" cy="30" r="6" fill={PAINT.gold[0]} stroke-width="3" /><path d="M14-70v-30l8 30" fill={PAINT.gold[0]} stroke-width="4" />
            {:else}
              <Face {skin} eyes="shut" mouth="oh" stache="thin" hair="#1c1410" brow={-10} /><path d="M-50-12q-10-52 46-54 60-4 54 54-10-22-24-26-30 12-60 2-12 8-16 24z" fill="#1c1410" /><path d="M-24-50q16-8 34-4" stroke="#5f5650" stroke-width="5" /><circle cx="12" cy="36" fill="#d5f0ff" fill-opacity="0.7" r="13" stroke-width="3" {@attach swing('size', 900, 0.3, 1.5)} style="transform-origin: 6px 30px" />
            {/if}
          </g>
        </g>
        {#if n === 1}<Limb d="M254 178L292 216 262 226" w={22} tone={shirt} /><Hand x={262} y={226} turn={-80} size={0.7} {skin} />
        {:else if n === 2}<Limb d="M254 178L296 226 256 170" w={22} tone={shirt} /><Hand x={254} y={166} turn={-20} size={0.8} {skin} />{/if}
      </g>
      <!-- Desk -->
      <path d="M22 236h306v124H22z" fill={wood[0]} /><path d="M270 236h58v124h-58z" fill={wood[1]} stroke="none" /><path d="M22 236h306v124H22zM44 262h120v80H44zM186 262h120v80H186z" /><path d="M56 274h40M198 274h40" stroke={wood[2]} stroke-width="5" /><circle cx="104" cy="302" r="6" fill={PAINT.gold[0]} /><circle cx="246" cy="302" r="6" fill={PAINT.gold[0]} /><path d="M8 216h334v24H8z" fill={wood[0]} /><path d="M16 222h310" stroke={wood[2]} stroke-width="5" /><path d="M8 216h334v24H8z" />
      {@render heap(304, 216, [7, 4, 9][n])}
      {#if n === 0}
        <!-- He finds time for tea once the file is back -->
        <g {@attach once({ fade: [[4110, 1], [4111, 0, 'cut']] })}>{@render cup(236, 214, china)}</g><g {@attach once({ fade: [[4110, 0], [4111, 1, 'cut']], move: [[4111, [0, 50]], [4300, [0, 0], 'out']] })}><Limb d="M258 184L300 206 246 158" w={22} tone={shirt} /><g transform="rotate(-14 226 156)">{@render cup(226, 166, china)}</g><Hand x={248} y={158} turn={-60} size={0.75} {skin} /></g>
      {:else}{@render cup(n === 1 ? 240 : 232, 214, china)}{/if}
    </Actor>
  {/each}
</div>

<!-- The file: it only wanted one signature -->
<div class="file" {@attach once({ move: [[0, [place(0), 44]], [300, [place(0), 0], 'back'], ...path, [4350, [place(0), 0]], [4660, [place(0), 60], 'in']], turn: [[WINGS + 160, 0], [WINGS + 320, 10], [1360, 0], [1560, 0], [1760, 10], [1950, 0], [2140, 0], [2280, -12], [2410, 0], [2600, 0], [2700, 14], [2770, 0], [2950, 0], [3020, -14], [3080, 0], [3260, 0], [3400, -16], [BACK, 0]] })}>
  <Actor w={300} h={200} at="left: -15em; bottom: 0; transform-origin: 15em 19em" {@attach once({ size: squash })}>
    {#each [-1, 1] as side (side)}
      <g transform="translate({150 + side * 42} 104) scale({side} 1)"><g {@attach once({ size: [[WINGS - 10, 0], [WINGS + 180, 1, 'back'], [BACK, 1], [4120, 1], [4260, [0.7, 0.5], 'in']], turn: [[4100, 0], [4260, 70, 'in']] })}><g {@attach again({ turn: [[0, -34], [70, 30], [140, -34]] }, { from: WINGS + 100, until: BACK })}><path d="M0 0Q20-70 100-76q-4 20-16 26 14-2 18 2-8 18-24 22 12 0 14 6-20 22-44 20Q20 20 0 14z" fill="#fff" /><path d="M10 6q38-4 72-16M10-2q40-14 78-38" stroke="#cfd2dc" stroke-width="5" /></g></g></g>
    {/each}
    <!-- Every desk adds some paper -->
    <g {@attach once({ size: [[640, [1, 1]], [1440, [1, 1]], [1480, [1.12, 1.03]], [2020, [1.12, 1.03]], [2060, [1.24, 1.07]], [2480, [1.24, 1.07]], [2520, [1.34, 1.1]], [2840, [1.34, 1.1]], [2880, [1.46, 1.14]], [3140, [1.46, 1.14]], [3180, [1.6, 1.18]]] })} style="transform-origin: 150px 190px"><path d="M104 190V54l86-6 8 14v128z" fill="#fff" /><path d="M110 60l-8-8v136M194 66l6 4v118M190 50l-6 8" stroke-width="3" stroke="#b9b3a4" /></g>
    <path d="M94 190V62h36l10-14h66v142z" fill={PAINT.green[0]} /><path d="M188 48h18v142h-30q18-60 12-142z" fill={PAINT.green[1]} stroke="none" /><path d="M94 190V62h36l10-14h66v142z" /><path d="M104 74h20" stroke={PAINT.green[2]} stroke-width="6" />
    <path d="M94 150h112" stroke-width="15" /><path d="M94 150h112" stroke={PAINT.red[0]} stroke-width="7" /><path d="M150 150q-26-22-30-4 4 12 30 4 26-22 30-4-4 12-30 4l-10 24M150 150l12 22" stroke-width="12" /><path d="M150 150q-26-22-30-4 4 12 30 4 26-22 30-4-4 12-30 4l-10 24M150 150l12 22" stroke={PAINT.red[0]} stroke-width="5" />
    <!-- Its hopes, and what is left of them -->
    <g transform="translate(150 104)">
      <g {@attach once({ fade: [[640, 1], [641, 0, 'cut'], [WINGS, 0], [WINGS + 1, 1, 'cut'], [2480, 1], [2481, 0, 'cut']] })}><circle cx="-18" r="12" fill="#fff" stroke-width="4" /><circle cx="18" r="12" fill="#fff" stroke-width="4" /><circle cx="-15" r="5" fill="#14110f" stroke="none" /><circle cx="21" r="5" fill="#14110f" stroke="none" /><path d="M-12 18q12 12 24 0" /></g>
      <g {@attach once({ fade: [[640, 0], [641, 1, 'cut'], [WINGS, 1], [WINGS + 1, 0, 'cut']] })}><path d="M-28-8l18 8-18 8M28-8L10 0l18 8M-8 20h16" /></g>
      <g {@attach once({ fade: [[2480, 0], [2481, 1, 'cut'], [3900, 1], [3901, 0, 'cut']] })}><circle cx="-18" r="13" fill="#fff" stroke-width="4" /><circle cx="18" r="13" fill="#fff" stroke-width="4" /><path d="M-24-4q8-6 10 2t-8 6M12-4q8-6 10 2t-8 6" stroke-width="3" /><path d="M-10 22q5-8 10 0t10 0" /></g>
      <g {@attach once({ fade: [[3900, 0], [3901, 1, 'cut']] })}><path d="M-30-10q12-10 24-2M30-10q-12-10-24-2" stroke-width="4" /><circle cx="-18" cy="2" r="10" fill="#fff" stroke-width="4" /><circle cx="18" cy="2" r="10" fill="#fff" stroke-width="4" /><circle cx="-18" cy="5" r="4" fill="#14110f" stroke="none" /><circle cx="18" cy="5" r="4" fill="#14110f" stroke="none" /><path d="M-10 24q10-10 20 0" /><path d="M28 10q8 12 0 18-8-6 0-18z" fill="#8fd0ff" stroke-width="3" /></g>
    </g>
    {#each marks as [x, y, turn, tone], i (i)}<g transform="translate({150 + x} {116 + y}) rotate({turn})"><g {@attach once({ fade: [[STOPS[i][1] + 19, 0], [STOPS[i][1] + 20, 0.92, 'cut'], [3940, 0.92], [3941, 0.45, 'cut']] })} stroke={PAINT[tone][0]}>{#if i % 3 === 0}<circle r="19" stroke-width="5" /><circle r="12" stroke-width="2.5" /><path d="M-6 0l5 6 8-11" />{:else if i % 3 === 1}<path d="M-24-11h48v22h-48z" /><path d="M-16-2h32M-16 5h20" stroke-width="4" />{:else}<circle r="18" stroke-width="7" stroke="#a8743a" /><path d="M12 14q6 6 2 12" stroke="#a8743a" />{/if}</g></g>{/each}
  </Actor>
</div>

<!-- The arms that do all the work, in front of the file -->
<div class="behind">
  {#each clerks as { shirt, skin }, n (n)}
    <Actor w={350} h={360} at="left: calc(50% + {place(n) - 17.5}em); bottom: -0.6em" {@attach once({ move: [[n * 70, [0, 42]], [300 + n * 70, [0, 0], 'back'], [4350, [0, 0]], [4660, [0, 44], 'in']] })}>
      <g {@attach once({ turn: slam(n) })} style="transform-origin: 160px 180px"><Limb d="M160 180L112 150 104 88" w={24} tone={shirt} /><g transform="translate(90 118) rotate(24)">{@render stamp()}</g><Hand x={104} y={90} turn={6} size={0.95} {skin} /></g>
    </Actor>
  {/each}
</div>

<!-- The verdict: come tomorrow -->
<Actor w={240} h={90} at="left: calc(50% + {place(0) - 23.4}em); bottom: calc(var(--floor) + 11.8em)" {@attach once({ fade: [[3919, 0], [3920, 1, 'cut']], size: [[3920, 1.6], [4050, 1, 'back']], turn: [[3920, -18], [4050, -7]], move: [[4350, [0, 0]], [4660, [0, 60], 'in']] })}><path d="M10 16h220v58H10z" fill="#fff3da" /><path d="M19 25h202v40H19z" stroke={PAINT.red[0]} stroke-width="5" /><text x="120" y="57" class="verdict">KAL AANA</text></Actor>

<!-- Feathers and forms -->
{#each Array(16) as _, i (i)}
  {const from = $derived(WINGS + 200 + i * 150)}
  <Actor w={50} h={50} at="left: {between(i, 12, 88)}%; top: {between(i * 3, 18, 42)}%" {@attach once({ fade: [[from - 1, 0], [from, 1, 'cut'], [from + 900, 1], [from + 1100, 0]], move: [[from, [0, 0]], [from + 360, [between(i * 5, 3, 7), 6]], [from + 720, [between(i * 7, -5, -1), 13]], [from + 1100, [4, 21]]], turn: [[from, between(i * 9, -60, 60)], [from + 360, -30], [from + 720, 34], [from + 1100, -20]] })}>
    {#if i % 2}<path d="M8 40Q4 10 40 6 44 38 8 40z" fill="#fff" stroke-width="4" /><path d="M4 46L34 14" stroke-width="3" />{:else}<path d="M10 4h28l6 8v34H10z" fill="#fff" stroke-width="4" /><path d="M16 16h20M16 24h20M16 32h12" stroke={PAINT.blue[0]} stroke-width="3" />{/if}
  </Actor>
{/each}
<!-- Ink and thunder at every stamp -->
{#each STOPS as [desk, at] (at)}<Actor w={200} h={120} at="left: calc(50% + {place(desk) - 10 - 11.4}em); bottom: calc(var(--floor) + 20em)" {@attach once({ fade: [[at - 1, 0], [at, 1, 'cut'], [at + 130, 1], [at + 200, 0]], size: [[at, 0.6], [at + 120, 1.15, 'out']] })}><path d="M40 100L6 84M56 66L30 30M100 54V10M144 66l26-36M160 100l34-16" stroke-width="15" /><path d="M40 100L6 84M56 66L30 30M100 54V10M144 66l26-36M160 100l34-16" stroke={PAINT.gold[0]} stroke-width="7" /></Actor>{/each}

<style>
  .file { position: absolute; left: calc(50% - 11.4em); scale: 0.86; transform-origin: 0 0; bottom: calc(var(--floor) + 13em); width: 0; height: 0; will-change: transform; }
  .verdict { font: 400 31px 'Bowlby One', sans-serif; fill: #e4382b; stroke: none; text-anchor: middle; }
</style>
