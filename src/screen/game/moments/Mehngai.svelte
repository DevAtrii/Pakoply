<script lang="ts">
  import type { GameEvent } from '../../../engine/types';
  import VehiclePic from '../../../ui/VehiclePic.svelte';
  import Art from '../Art.svelte';
  import Eyes from '../Eyes.svelte';
  import { MEHNGAI, type Table } from '../logic';
  import PriceTag from '../PriceTag.svelte';

  /** All rents go up. The first time a Seth pumps up a price tag until it flies off; later it only puffs up in the corner, next to its number. */
  let { event, from, table, players }: {
    event: Extract<GameEvent, { e: 'mehngai' }>;
    /** Percent before this. */
    from: number;
    table: Table;
    /** Everyone still in. */
    players: string[];
  } = $props();
  const strokes = $derived(event.first ? MEHNGAI.strokes : [MEHNGAI.again]);
  let done = $state(0);
  let down = $state(false);
  let loose = $state(false);
  /** Later puffs start from an already fat one. */
  const puff = $derived(loose ? 0 : event.first ? done : 3 + done);
  const percent = $derived(Math.round(from + ((event.percent - from) * done) / strokes.length));

  $effect(() => {
    const timers = strokes.flatMap((at, i) => [
      setTimeout(() => ((down = true), (done = i + 1)), at),
      setTimeout(() => (down = false), at + 170),
    ]);
    if (event.first) timers.push(setTimeout(() => (loose = true), MEHNGAI.release));
    return () => timers.forEach(clearTimeout);
  });
</script>

{#if event.first}
  <div class={['all', { down, loose }]} style="--fly: {MEHNGAI.gone - MEHNGAI.release}ms">
    <i class="h-rays" style="--size: 130em; --ray: #f7a81b; --ray-2: #e5408b"></i>
    <span class="h-word title" style="--grow: {1 + done * 0.03}">MEHNGAI!</span>
    <div class="show">
      <div class="scene">
        <svg class="seth" viewBox="0 0 330 260" aria-hidden="true">
          <g stroke="#14110f" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">
            <g class="hose"><path d="M206 238c34 16 46-40 74-12s46 8 80-10" fill="none" stroke-width="15" /><path d="M206 238c34 16 46-40 74-12s46 8 80-10" fill="none" stroke="#2a5bd7" stroke-width="7" /></g>
            {#key done}{#if done}<circle class="gulp" r="12" fill="#2a5bd7" />{/if}{/key}
            <path d="M72 188h82l8 50h-34l-13-28-13 28H64z" fill="#fff3da" /><path d="M100 250H60q-14-2-14-18 9 7 19 6h35zM126 250h40q14-2 14-18-9 7-19 6h-35z" fill="#7a3f1d" />
            <!-- The pump: the rod and both hands go down together. -->
            <g class="rod"><path d="M200 122v60" stroke-width="13" /><path d="M200 122v60" stroke="#c8d0d8" stroke-width="5" /></g>
            <path d="M184 170h32v66h-32z" fill="#e4382b" /><path d="M184 182h32M184 224h32" stroke="#ffd34d" stroke-width="5" /><path d="M200 194l8 9-8 9-8-9z" fill="#ffd34d" stroke-width="3" /><path d="M170 236h60v12h-60z" fill="#f7a81b" />
            <g class="torso">
              <path d="M66 112q-24 52-2 86h98q22-34-2-86-18-18-47-18t-47 18z" fill="#fff3da" />
              <path d="M68 110q-24 48-6 78h38l8-84q-26-6-40 6zM158 110q24 48 6 78h-38l-8-84q26-6 40 6z" fill="#7b3fa0" /><path d="M108 105l-8 82M118 105l8 82" stroke="#ffd34d" stroke-width="4" fill="none" />
              <path d="M74 132l7 7-7 7-7-7zM78 160l7 7-7 7-7-7zM152 132l7 7-7 7-7-7zM148 160l7 7-7 7-7-7z" fill="#ffd34d" stroke-width="2.5" />
              <path d="M84 104q29 46 58 0" fill="none" stroke-width="8" /><path d="M84 104q29 46 58 0" fill="none" stroke="#ffd34d" stroke-width="4" stroke-dasharray="5 3" /><circle cx="113" cy="130" r="7" fill="#ffd34d" stroke-width="3" />
              <g class="head">
                <circle cx="73" cy="62" r="9" fill="#c98a58" /><circle cx="153" cy="62" r="9" fill="#c98a58" />
                <path d="M113 18q40 0 40 44 0 44-40 44T73 62q0-44 40-44z" fill="#c98a58" /><path d="M92 103q21 9 42 0" fill="none" stroke-width="3" />
                <path d="M71 56Q66 10 116 9q46 0 40 47-6-20-20-26-34 8-48-2-14 10-17 28z" fill="#14110f" /><path d="M92 20q16-6 34-4" fill="none" stroke="#5b6470" stroke-width="4" />
                <path d="M76 50h34v10q-2 14-17 14T77 60zM116 50h34l-1 10q-2 14-16 14t-17-14z" fill="#1c2b4a" stroke="#ffd34d" stroke-width="3.5" /><path d="M110 53h6" stroke="#ffd34d" stroke-width="4" /><path d="M83 56l8 10M124 56l8 10" stroke="#fff" stroke-width="3" opacity="0.8" />
                <path d="M113 66q9 10 0 13-9-3 0-13z" fill="#b87646" stroke-width="3" />
                <path d="M101 94q14 10 27-3" fill="#fff" stroke-width="3.5" /><path d="M113 97v5" stroke="#ffd34d" stroke-width="5" />
                <path class="mooch" d="M113 82q-12-7-26 2-13 7-24-9 0 25 26 23 15-1 24-9 9 8 24 9 26 2 26-23-11 16-24 9-14-9-26-2z" fill="#14110f" stroke-width="2" />
              </g>
            </g>
            <g class="arms"><path d="M78 124q34 52 110 8" fill="none" stroke-width="27" /><path d="M154 118q20 6 48 10" fill="none" stroke-width="27" /><path d="M78 124q34 52 110 8M154 118q20 6 48 10" fill="none" stroke="#fff3da" stroke-width="18" /></g>
            <g class="rod"><path d="M172 118h56" stroke-width="16" /><path d="M172 118h56" stroke="#f7a81b" stroke-width="8" /><circle cx="186" cy="120" r="12" fill="#c98a58" /><circle cx="212" cy="120" r="12" fill="#c98a58" /></g>
          </g>
        </svg>
        <div class="tag">
          {#if loose}<i class="puffs" aria-hidden="true"><i></i><i></i><i></i></i>{/if}
          <PriceTag {puff} {loose} />
        </div>
      </div>
      <div class="count"><span class="h-word small">Rent</span>{#key done}<span class="h-word h-gold h-money number" style="--fit: {Math.min(1, 4 / `+${event.percent}%`.length)}">+{percent}%</span>{/key}</div>
    </div>
    <ul class={{ few: players.length < 5 }}>
      {#each players as id, i (id)}
        <li style="--i: {i}; --c: {table.color(id)}">
          <div class="ride">
            <VehiclePic id={table.player(id).vehicle} />
            <Eyes id={table.player(id).vehicle} mood={loose ? 'dizzy' : 'up'} />
          </div>
          <i class="wallet"><Art id="wallet" /></i>
          {#if i % 2 === 0}<svg class="moth" viewBox="0 0 60 44" aria-hidden="true"><g stroke="#14110f" stroke-width="3" stroke-linejoin="round"><path class="wing" d="M30 24Q8-6 4 14t26 14zM30 26Q10 30 16 40t14-10z" fill="#d9c3a0" /><path class="wing" d="M30 24Q52-6 56 14T30 28zM30 26q20 4 14 14T30 30z" fill="#c9ae84" /><path d="M30 18v18" stroke-width="6" stroke-linecap="round" /><path d="M30 16l-6-10M30 16l6-10" fill="none" stroke-linecap="round" /></g></svg>{/if}
        </li>
      {/each}
    </ul>
  </div>
{:else}
  <div class="quick">
    <div class="tag"><PriceTag {puff} /></div>
    {#key done}<span class="h-word h-gold h-money number">+{percent}%</span>{/key}
  </div>
{/if}

<style>
  .all { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: space-evenly; gap: 0.6em; padding: 1em 0 1.2em; overflow: hidden; background: #7d1a4add; animation: h-fade 0.2s, h-fade 0.3s 3.9s reverse forwards; }
  .title { position: relative; font-size: 6.6em; scale: var(--grow); transition: scale 0.25s cubic-bezier(0.2, 2.4, 0.4, 1); animation: drop 0.35s 0.1s backwards; } @keyframes drop { from { transform: translateY(-130%) rotate(-6deg); } }
  .show { position: relative; z-index: 2; display: flex; align-items: center; gap: 2.4em; }
  .scene { position: relative; width: 42em; height: 21em; animation: h-rise 0.35s 0.1s backwards; }
  .seth { position: absolute; left: 0; bottom: 0; width: 26.6em; height: 21em; overflow: visible; }
  .rod, .arms, .torso, .head { transition: transform 0.13s ease-out; } .down .rod { transform: translateY(32px); } .down .arms { transform: translateY(24px); } .down .torso { transform: translateY(15px) rotate(3deg); transform-origin: 110px 200px; }
  .head { transform-origin: 113px 104px; } .down .head { transform: rotate(5deg) translateY(2px); } .loose .head { transform: rotate(-9deg); }
  .mooch { transform-box: fill-box; transform-origin: 50% 40%; animation: twirl 0.45s ease-in-out infinite alternate; } @keyframes twirl { from { transform: scale(1, 0.94) rotate(-2deg); } to { transform: scale(1.09, 1.06) rotate(2deg); } }
  .gulp { offset-path: path('M206 238c34 16 46-40 74-12s46 8 80-10'); animation: gulp 0.26s linear forwards; } @keyframes gulp { from { offset-distance: 0%; } 85% { opacity: 1; } to { offset-distance: 100%; opacity: 0; } }
  .loose .hose { transform-origin: 206px 238px; animation: whip 0.2s ease-in-out 5 alternate; } @keyframes whip { from { transform: rotate(-16deg); } to { transform: rotate(10deg); } }

  .tag { position: relative; width: 17em; height: 18.7em; } .scene .tag { position: absolute; right: 0; bottom: 0.4em; }
  /* Around the room like a balloon, once nearly into the viewers' faces, and out where its little sign will hang. */
  .loose .tag { animation: fly var(--fly) linear forwards; }
  @keyframes fly {
    0% { transform: none; animation-timing-function: ease-out; }
    14% { transform: translate(8vw, -20vh) rotate(70deg); animation-timing-function: ease-in-out; }
    32% { transform: translate(-46vw, -8vh) rotate(-60deg) scale(0.95); animation-timing-function: ease-in-out; }
    50% { transform: translate(-22vw, 14vh) rotate(-200deg) scale(1.7); animation-timing-function: ease-in-out; }
    68% { transform: translate(22vw, 6vh) rotate(-330deg) scale(0.9); animation-timing-function: ease-in-out; }
    84% { transform: translate(-6vw, -24vh) rotate(-520deg) scale(0.5); animation-timing-function: ease-in; }
    100% { transform: translate(30vw, -46vh) rotate(-700deg) scale(0.12); }
  }
  .puffs { position: absolute; left: 8%; bottom: 0; } .puffs i { position: absolute; left: calc(var(--n, 0) * -2.6em); top: calc(var(--n, 0) * 1.1em); width: 3.4em; height: 3.4em; margin: -1.7em; border: 0.24em solid #14110f; border-radius: 50%; background: #fff; animation: puff 0.3s ease-out infinite; } .puffs i:nth-child(2) { --n: 1; animation-delay: 0.1s; } .puffs i:nth-child(3) { --n: 2; animation-delay: 0.2s; }
  @keyframes puff { from { transform: scale(0.4); } to { transform: scale(1.25); opacity: 0; } }

  .count { display: flex; flex-direction: column; align-items: center; width: 24em; animation: h-in 0.3s 0.3s backwards; } .small { font-size: 3em; }
  .number { font-size: calc(8em * var(--fit, 1)); animation: bump 0.3s ease-out; } @keyframes bump { from { transform: scale(1, 0.7); } 45% { transform: scale(1.1, 1.18); } }

  ul { position: relative; list-style: none; margin: 0; padding: 0 1em; width: 100%; display: flex; flex-wrap: wrap; justify-content: center; gap: 0.7em 0.9em; }
  .few { font-size: 1.35em; }
  li { position: relative; width: 9em; animation: h-rise 0.35s calc(0.15s + var(--i) * 0.04s) backwards; } li::before { content: ''; position: absolute; inset: auto 2% 0; height: 1.5em; background: var(--c); border: 0.24em solid #14110f; border-radius: 1em; }
  .ride { position: relative; width: 7em; height: 7em; margin: 0 0 -0.4em 0.2em; transform-origin: 40% 90%; rotate: -9deg; animation: stare 0.5s ease-in-out infinite alternate; } @keyframes stare { to { transform: translateY(-0.18em) rotate(-2deg); } }
  /* Each wallet reads the number, shakes and lands on its head. */
  .wallet { position: absolute; right: 0; bottom: 0.7em; width: 3.5em; height: 3.5em; transform-origin: 50% 55%; animation: h-nod 0.12s calc(0.9s + var(--i) * 0.11s) 6 alternate, faint 0.5s calc(1.6s + var(--i) * 0.11s) cubic-bezier(0.5, 0, 0.6, 1) forwards; }
  @keyframes faint { 30% { transform: translateY(-1.5em) rotate(60deg); } 66% { transform: translateY(0) rotate(180deg); } 78% { transform: translateY(0.1em) rotate(186deg) scale(1.16, 0.8); } 100% { transform: rotate(172deg); } }
  .moth { position: absolute; right: 0.4em; bottom: 3em; width: 2.3em; height: 1.7em; opacity: 0; animation: moth 1.9s calc(1.8s + var(--i) * 0.11s) ease-in-out forwards; } .wing { transform-origin: 30px 24px; animation: flutter 0.11s linear infinite alternate; } @keyframes flutter { to { transform: scaleX(0.35); } }
  @keyframes moth { 0% { transform: translateY(1.4em) scale(0.3); opacity: 0; } 12% { opacity: 1; } 35% { transform: translate(-1.8em, -1.6em) rotate(-14deg); } 65% { transform: translate(1em, -3.6em) rotate(12deg); opacity: 1; } 100% { transform: translate(-1.2em, -6.4em) rotate(-10deg); opacity: 0; } }

  .quick { display: flex; flex-direction: row-reverse; align-items: center; transform-origin: 70% 0; animation: h-in 0.25s, tuck 0.3s 1.15s ease-in forwards; } .quick .tag { width: 9em; height: 9.9em; } .quick .number { font-size: 3.6em; margin-right: 0.35em; }
  @keyframes tuck { to { transform: translateY(-60%) scale(0.1); opacity: 0; } }

  @media (max-height: 480px) { .few { font-size: 1.1em; } }
  @media (max-aspect-ratio: 1/1) { .title { font-size: 5.2em; } .show { flex-direction: column; gap: 0.4em; font-size: min(1em, 2.1vw); } ul { max-width: 44em; } }
</style>
