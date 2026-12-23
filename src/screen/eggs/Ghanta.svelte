<script lang="ts">
  import { PLAYER_COLORS } from '../../content/colors';
  import Actor from './Actor.svelte';
  import Face from './Face.svelte';
  import Hand from './Hand.svelte';
  import { again, between, cues, inGame, once, swing } from './kit';
  import Limb from './Limb.svelte';
  import { PAINT, SKIN, toneOf } from './paint';
  import type { ShowProps } from './shows';

  /** The clock was tapped once too often. Somebody was sitting on its hand. When it breaks, it pays everyone. */
  let { game }: ShowProps = $props();
  const crew = $derived(inGame(game));
  /** The scream lasts 3.3 seconds, and so does the ride. */
  const [GO, STOP, PAY] = [760, 3330, 3680];
  $effect(() =>
    cues([
      [0, 'whoosh', { pitch: 0.7 }], [220, 'thud'], [420, 'tick'], [590, 'tick', { pitch: 1.1 }], [GO, 'wheel', { until: 2000, gain: 0.6 }], [2000, 'wheel', { until: STOP, pitch: 1.35, gain: 0.8 }],
      [1500, 'whoosh', { pitch: 1.2, gain: 0.6 }], [2100, 'whoosh', { pitch: 1.4, gain: 0.6 }], [2550, 'hit-wood', { pitch: 1.6 }], [2850, 'hit-glass'], [3100, 'hit-wood', { pitch: 1.9 }],
      [STOP, 'wheel-stop'], [STOP + 40, 'doorslam', { gain: 0.7 }], ...crew.map((_, i) => [PAY + 380 + i * 90, 'coins', { pitch: 1 + i * 0.05 }] as const), [PAY + 420, 'count', { gain: 0.6 }],
    ]),
  );
  const spin = once({ turn: [[0, 6], [420, 6], [450, 18, 'back'], [590, 18], [620, 30, 'back'], [GO, 30], [2000, 660, 'in'], [STOP, 2050, 'line'], [STOP + 110, 2086, 'out'], [STOP + 260, 2058], [STOP + 420, 2076], [STOP + 600, 2070]] });
  const parts = Array.from({ length: 9 }, (_, i) => ({ from: 2450 + i * 110, dx: between(i, -46, 46), up: between(i * 2.3, -22, -8), size: between(i * 1.7, 0.6, 1.2), kind: i % 3 }));
</script>

{#snippet cog(r: number, fill: string)}<path d={Array.from({ length: 16 }, (_, i) => `${i ? 'L' : 'M'}${(Math.cos((i / 16) * Math.PI * 2) * (i % 2 ? r : r * 0.74)).toFixed(1)} ${(Math.sin((i / 16) * Math.PI * 2) * (i % 2 ? r : r * 0.74)).toFixed(1)}`).join('') + 'z'} {fill} /><circle r={r * 0.34} fill="#fff3da" />{/snippet}

<div class="clock" {@attach once({ move: [[0, [0, -72]], [220, [0, 0], 'in'], [300, [0, -1.6]], [380, [0, 0]], [4600, [0, 0]], [4980, [0, -76], 'in']] })}>
  <div {@attach again({ move: [[0, [0, 0]], [30, [0.35, -0.2]], [60, [-0.35, 0.25]], [90, [0, 0]]] }, { from: 1900, until: STOP })}>
    <Actor w={480} h={560} at="left: -24em; top: 0">
      <!-- The top of the tower -->
      <path d="M120 506V430h240v76z" fill={PAINT.red[0]} /><path d="M300 430h60v76h-60z" fill={PAINT.red[1]} stroke="none" /><path d="M160 506v-8q0-30 30-30t30 30v8zM260 506v-8q0-30 30-30t30 30v8z" fill="#3a1512" />
      <path d="M150 76Q160 10 240-20q80 30 90 96z" fill={PAINT.green[0]} /><path d="M330 76Q320 10 240-20q34 40 36 96z" fill={PAINT.green[1]} stroke="none" /><path d="M150 76Q160 10 240-20q80 30 90 96M240-20v-34" /><circle cx="240" cy="-58" r="9" fill={PAINT.gold[0]} /><path d="M196 66q4-40 26-62M284 66q-4-40-26-62" stroke={PAINT.green[2]} stroke-width="5" />
      <path d="M52 150l24-40h328l24 40v220l-24 60H76l-24-60z" fill={PAINT.red[0]} /><path d="M404 110l24 40v220l-24 60h-50q50-160 0-320z" fill={PAINT.red[1]} stroke="none" /><path d="M52 150l24-40h328l24 40v220l-24 60H76l-24-60z" /><path d="M40 98h400v20H40zM40 424h400v20H40z" fill="#fff3da" /><g fill={PAINT.gold[0]} stroke-width="3">{#each Array(9) as _, i (i)}<path d="M{60 + i * 45} 101l7 7-7 7-7-7zM{60 + i * 45} 427l7 7-7 7-7-7z" />{/each}</g>
      <!-- Eight little arches, one for each bazaar -->
      <g fill={PAINT.blue[0]} stroke-width="3.5">{#each [[74, 134], [406, 134], [74, 398], [406, 398]] as [x, y] (`${x}${y}`)}<circle cx={x} cy={y} r="13" /><circle cx={x} cy={y} r="5" fill="#fff3da" />{/each}</g>
      <circle cx="240" cy="270" r="172" fill={PAINT.gold[0]} /><path d="M240 98a172 172 0 0 1 0 344q120-60 120-172T240 98z" fill={PAINT.gold[1]} stroke="none" /><circle cx="240" cy="270" r="172" /><circle cx="240" cy="270" r="146" fill="#fff8e6" /><path d="M356 182a146 146 0 0 1-116 234 146 146 0 0 0 116-234z" fill="#ead9b4" stroke="none" />
      {#each Array(24) as _, i (i)}<circle cx={240 + Math.cos((i / 24) * Math.PI * 2) * 159} cy={270 + Math.sin((i / 24) * Math.PI * 2) * 159} r="5.5" fill={i % 2 ? '#e4382b' : '#fff3da'} stroke-width="2.5" />{/each}
      {#each Array(8) as _, i (i)}<g transform="rotate({i * 45} 240 270)"><path d="M240 134l14 20-14 20-14-20z" fill={[PAINT.red, PAINT.blue, PAINT.green, PAINT.pink][i % 4][0]} stroke-width="4" /><path d="M240 144l7 10-7 10-7-10z" fill="#fff" stroke="none" /></g>{/each}
      <circle cx="240" cy="270" r="66" stroke={PAINT.teal[0]} stroke-width="5" stroke-dasharray="3 12" />
      <g transform="translate(240 270)">{#each Array(12) as _, i (i)}<ellipse cy="-40" rx="8" ry="17" fill={i % 2 ? PAINT.pink[0] : PAINT.gold[0]} stroke-width="3" transform="rotate({i * 30})" />{/each}</g>
      <!-- The glass did not survive -->
      <g {@attach once({ fade: [[STOP, 0], [STOP + 1, 1, 'cut']] })} stroke-width="4"><path d="M330 170l-26 30 18 16-34 22M304 200l-26-8M322 216l30 4M150 360l30-20-4-26M180 340l14 26" /></g>
    </Actor>
    <!-- Speed -->
    <Actor w={480} h={560} at="left: -24em; top: 0" {@attach once({ fade: [[1500, 0], [2100, 1], [STOP - 60, 1], [STOP, 0]] })}><g {@attach once({ turn: [[1500, 0], [STOP, 1500, 'line']] })} style="transform-origin: 240px 270px"><g stroke="#fff" stroke-width="9" opacity="0.8"><path d="M240 62a208 208 0 0 1 190 124M240 478A208 208 0 0 1 52 356" /><path d="M446 300a208 208 0 0 1-70 126M34 246a208 208 0 0 1 60-122" /></g><g stroke="#14110f" stroke-width="4"><path d="M250 42a228 228 0 0 1 180 104M226 498A228 228 0 0 1 48 396" /></g></g></Actor>

    <!-- Hour hand, then the minute hand with its guest -->
    <Actor w={480} h={560} at="left: -24em; top: 0; transform-origin: 24em 27em" {@attach once({ turn: [[0, 140], [GO, 140], [2000, 40, 'in'], [STOP, -700, 'line'], [STOP + 500, -690, 'back']] })}><path d="M232 276l-10-56 18-40 18 40-10 56z" fill={PAINT.blue[0]} /></Actor>
    <Actor w={480} h={560} at="left: -24em; top: 0; transform-origin: 24em 27em" {@attach spin}>
      <path d="M231 300l5-196h8l5 196z" fill="#14110f" /><path d="M240 62l24 48-24-12-24 12z" fill={PAINT.red[0]} />
      <g {@attach once({ size: [[1000, 1], [2200, [1, 1.12]], [STOP, [1, 1.16]], [STOP + 140, [1.1, 0.9]], [STOP + 320, 1]] })} style="transform-origin: 240px 250px">
        <!-- Turban, coming undone behind him -->
        <g {@attach once({ size: [[900, [0, 0]], [2000, 1], [STOP + 100, 1], [STOP + 420, [0.9, 0.3]]] })} style="transform-origin: 212px 88px"><g {@attach swing('turn', 130, -6, 6, { until: STOP })} style="transform-origin: 212px 88px"><path d="M212 88Q150 60 118 110T30 150Q-6 190 6 244" stroke-width="30" /><path d="M212 88Q150 60 118 110T30 150Q-6 190 6 244" stroke={PAINT.pink[0]} stroke-width="20" /><path d="M206 84Q150 56 114 106T26 146" stroke={PAINT.pink[2]} stroke-width="5" /></g></g>
        <!-- Kurta tail and legs wrapped round the hand -->
        <path d="M206 150q-46 20-60 70 34-4 52 14 30-30 40-60z" fill={PAINT.cream[1]} {@attach swing('turn', 110, -9, 9, { from: GO, until: STOP })} style="transform-origin: 214px 160px" />
        <path d="M204 126q36-12 72 0 8 46 2 84-38 14-76 0-6-38 2-84z" fill={PAINT.cream[0]} /><path d="M276 126q8 46 2 84-12 5-26 7 12-44 4-96z" fill={PAINT.cream[1]} stroke="none" /><path d="M240 120v44M240 132h.1M240 148h.1" /><path d="M206 176q34 10 70 0" stroke={PAINT.teal[0]} stroke-width="8" /><path d="M204 126q36-12 72 0 8 46 2 84-38 14-76 0-6-38 2-84z" />
        <Limb d="M218 206L196 236 254 262" w={22} tone={PAINT.cream} /><Limb d="M262 206L284 238 228 254" w={22} tone={PAINT.cream} />
        <path d="M250 252q26-4 30 10 0 12-16 12-16 0-20-8z" fill={PAINT.wood[0]} /><g {@attach once({ move: [[1800, [0, 0]], [2300, [-420, 120], 'in']], turn: [[1800, 0], [2300, -900, 'line']] })} style="transform-origin: 214px 256px"><path d="M230 244q-26-4-30 10 0 12 16 12 16 0 20-8z" fill={PAINT.wood[0]} /></g><path d="M228 246q-14-2-22 6 2 10 14 10 12 0 14-6z" fill={SKIN.tan[0]} stroke-width="4" />
        <Limb d="M212 140L186 118 236 100" w={20} tone={PAINT.cream} /><Limb d="M268 140L294 122 244 112" w={20} tone={PAINT.cream} /><Hand x={236} y={102} turn={80} size={0.8} /><Hand x={244} y={114} turn={-80} flip size={0.8} />
        <!-- His face goes through a lot -->
        <g transform="translate(240 40) scale(0.92)"><g {@attach swing('turn', 120, -5, 5, { from: GO, until: STOP })}>
          <g {@attach once({ fade: [[GO - 1, 1], [GO, 0, 'cut']] })}><Face eyes="open" mouth="flat" stache="walrus" hair="#e8e3d6" look={[0, 5]} brow={-10} old /></g>
          <g {@attach once({ fade: [[GO - 1, 0], [GO, 1, 'cut'], [2500, 1], [2501, 0, 'cut']] })}><Face eyes="wide" mouth="yell" stache="walrus" hair="#e8e3d6" brow={-26} lift={7} old /></g>
          <g {@attach once({ fade: [[2500, 0], [2501, 1, 'cut'], [STOP, 1], [STOP + 1, 0, 'cut']] })}><Face skin="sick" eyes="squeeze" mouth="yell" stache="walrus" hair="#e8e3d6" brow={-26} lift={5} old /></g>
          <g {@attach once({ fade: [[STOP, 0], [STOP + 1, 1, 'cut']] })}><Face skin="sick" eyes="dizzy" mouth="sick" stache="walrus" hair="#e8e3d6" brow={-22} lift={3} old /><g fill={SKIN.sick[0]} {@attach again({ size: [[0, 0.7], [220, 1.15], [440, 0.7]] }, { from: STOP })} style="transform-origin: 0px 34px"><ellipse cx="-46" cy="36" rx="16" ry="14" /><ellipse cx="46" cy="36" rx="16" ry="14" /></g></g>
          <path d="M-34-46q8-18 34-18t34 18q-34-12-68 0z" fill="#e8e3d6" /><g {@attach once({ fade: [[1100, 1], [1300, 0]] })}><path d="M-52-24q-14-52 44-56 66-6 62 56-52-24-106 0z" fill={PAINT.pink[0]} /><path d="M-48-42q48-30 98-6M-36-62q40-16 74 8" stroke={PAINT.gold[0]} stroke-width="6" /></g>
        </g></g>
        {#each [0, 1, 2] as i (i)}<path d="M180 60q-16 8-14 18 14 4 20-10z" fill="#bfeaff" stroke-width="3.5" {@attach again({ move: [[0, [0, 0]], [260, [-110 - i * 16, 50 - i * 60]]], fade: [[0, 1], [260, 0]] }, { from: 1300, until: STOP, shift: i / 3 })} />{/each}
      </g>
      <circle cx="240" cy="270" r="20" fill={PAINT.gold[0]} /><circle cx="240" cy="270" r="7" fill="#14110f" />
    </Actor>
    <!-- Boing -->
    <Actor w={200} h={260} at="left: -10em; top: 14em" {@attach once({ size: [[STOP, [1, 0]], [STOP + 90, [0.9, 1.3], 'out'], [STOP + 200, [1.1, 0.8]], [STOP + 320, [0.95, 1.1]], [STOP + 460, 1]] })}>
      <g transform="translate(0 -110)"><path d="M100 240q-34-6 0-20t0-20 0-20 0-20 0-20 0-20" stroke-width="15" /><path d="M100 240q-34-6 0-20t0-20 0-20 0-20 0-20 0-20" stroke={PAINT.steel[0]} stroke-width="6" />
      <path d="M62 96q-4-40 38-42 40 2 38 42-38 22-76 0z" fill={PAINT.gold[0]} /><path d="M86 56q-6-20 10-20 4-12 14 0 14-2 8 20z" fill={PAINT.red[0]} /><circle cx="86" cy="78" r="9" fill="#fff" stroke-width="3" /><circle cx="114" cy="78" r="9" fill="#fff" stroke-width="3" /><circle cx="86" cy="78" r="3" fill="#14110f" stroke="none" /><circle cx="114" cy="78" r="3" fill="#14110f" stroke="none" /><path d="M90 90l10-6 10 6-10 14z" fill={PAINT.red[0]} stroke-width="3.5" /></g>
    </Actor>
  </div>
</div>

<!-- Screws and wheels it will miss later -->
{#each parts as { from, dx, up, size, kind }, i (i)}
  <Actor w={80} h={80} at="left: calc(50% - 4em); top: 34%; scale: {size}" {@attach once({ fade: [[from, 0], [from + 1, 1, 'cut']], move: [[from, [0, 0]], [from + 320, [dx * 0.6, up], 'out'], [from + 900, [dx * 1.5, 70], 'in']], turn: [[from, 0], [from + 900, dx * 20, 'line']] })}>
    <g transform="translate(40 40)">{#if kind === 0}{@render cog(32, PAINT.gold[0])}{:else if kind === 1}{@render cog(24, PAINT.steel[0])}{:else}<path d="M-14-20h28v14H6v30l-6 8-6-8V-6h-8z" fill={PAINT.steel[0]} /><path d="M-6 4h12M-6 14h12" stroke-width="3" />{/if}</g>
  </Actor>
{/each}
<!-- Pigeons resign -->
{#each [[-1, 700], [1, 860], [-1, 1250], [1, 1500]] as [side, from], i (i)}
  <Actor w={130} h={100} at="left: calc(50% - 6em); top: 14%; scale: 0.8" {@attach once({ fade: [[from, 0], [from + 1, 1, 'cut']], move: [[from, [side * 14, 0]], [from + 900, `${side * 62}cqw ${-4 - i * 5}em`, 'in']] })}>
    <g transform={side < 0 ? '' : 'translate(130 0) scale(-1 1)'}><path d="M20 50q-4-20 16-22 16 0 18 14l54 8 16 14q-40 22-76 8-24-4-28-22z" fill={PAINT.grey[2]} /><path d="M20 44L4 50l16 6z" fill={PAINT.gold[0]} /><circle cx="33" cy="42" r="6" fill="#fff" stroke-width="3" /><circle cx="33" cy="42" r="2.4" fill="#14110f" stroke="none" /><path d="M46 56q10 6 6 14" stroke={PAINT.green[0]} stroke-width="6" /><path d="M60 54Q56 4 92-4q16 34-2 60z" fill={PAINT.grey[0]} {@attach again({ size: [[0, [1, 1]], [70, [1, -0.8]], [140, [1, 1]]] })} style="transform-origin: 76px 54px" /></g>
  </Actor>
{/each}

<!-- Rs 88 lands on every card -->
{#each crew as player, i (player.id)}
  {const tone = $derived(toneOf(PLAYER_COLORS[player.color]))}
  <div class="pay" style="--at: {game.players.findIndex((other) => other.id === player.id) - (game.players.length - 1) / 2}; --n: {game.players.length}">
    <div {@attach once({ fade: [[PAY + i * 40, 0], [PAY + 1 + i * 40, 1, 'cut']], move: [[PAY + i * 40, `calc(var(--at) * var(--step) * -1) -34em`], [PAY + 400 + i * 90, [0, 0], 'in'], [PAY + 520 + i * 90, [0, -3], 'out'], [PAY + 640 + i * 90, [0, 0], 'in']], size: [[PAY + i * 40, 0.3], [PAY + 400 + i * 90, 1], [PAY + 430 + i * 90, [1.15, 0.8]], [PAY + 520 + i * 90, 1]] })}>
      <Actor w={150} h={150} at="left: -7.5em; top: -15em" layer={false}>
        <circle cx="79" cy="79" r="66" fill={tone[1]} /><circle cx="73" cy="73" r="66" fill={PAINT.gold[0]} /><circle cx="73" cy="73" r="52" fill={PAINT.gold[2]} stroke={PAINT.gold[1]} stroke-width="4" /><path d="M24 58q8-26 32-34" stroke="#fff" stroke-width="7" />
      </Actor><b class="h-word h-money">88</b>
    </div>
  </div>
{/each}

<style>
  .clock { position: absolute; left: 50%; top: 16.5%; width: 0; height: 0; scale: 0.88; transform-origin: 0 0; will-change: transform; }
  /* The same sum as the cards in Hud.svelte. */
  .pay { --step: min((100cqw - 1.4 * var(--hud) + 0.55 * var(--hud)) / var(--n), 18.55 * var(--hud)); position: absolute; left: calc(50% + var(--at) * var(--step)); bottom: calc(var(--floor) - 1em); width: 0; height: 0; }
  .pay b { position: absolute; left: -1.9em; top: -1.86em; width: 3.7em; text-align: center; font-size: 5.4em; }
</style>
