<script lang="ts">
  import { untrack } from 'svelte';
  import { play } from '../../audio/mixer';
  import { rupees } from '../../content/money';
  import type { Size } from '../../engine/types';
  import Counter from './Counter.svelte';
  import Kamai from './Kamai.svelte';
  import Note from './Note.svelte';
  import Plate from './Plate.svelte';
  import Wallet from './Wallet.svelte';
  import { coinArt, fringeArt, phoolArt, seeded, starArt, sunArt } from './art';
  import { buzz, calm, ems, getPlan, kamai, runCues } from './plan';

  /** Full screen, on the phone of whoever gets paid. It must make them want the next one. A tap skips it, and `done` runs once unless this is taken off the page first. */
  let { amount, size, from, before, streak, done }: { amount: number; size: Size; from: string; before: number; streak: number; done: () => void } = $props();

  const plan = untrack(() => getPlan(amount, size));
  const still = calm();
  const level = { small: 0, big: 1, tabahi: 2 } as const;
  const badge = untrack(() => kamai(streak));
  const random = seeded(untrack(() => Math.round(amount)) + 11);
  const around = (reach: number) => Math.round((random() * 2 - 1) * reach);

  const landed = plan.notes.map((value, i) => ({ value, land: plan.lands[i]!, from: around(50), spin: around(200) }));
  /** Some notes go into the wallet. The rest pile up on both sides once there are too many. */
  const every = plan.notes.length < 8 ? 1 : plan.notes.length < 15 ? 2 : 3;
  const kept = landed.filter((_, i) => i % every === 0).map((note, i, all) => ({ ...note, side: all.length > 1 ? (i / (all.length - 1)) * 2 - 1 : 0 }));
  const piled = landed.filter((_, i) => i % every !== 0).map((note, i) => ({ ...note, left: i % 2 === 0, level: Math.floor(i / 2), turn: around(9), slide: around(7) }));
  const coins = Array.from({ length: plan.coins }, (_, i) => {
    const angle = ((i + 0.5) / plan.coins) * Math.PI;
    return { x: Math.round(Math.cos(angle) * (22 + random() * 42)), y: Math.round(-24 - Math.sin(angle) * 30 - random() * 24), turn: around(500), late: Math.round(random() * 160) + (i % 3 === 2 && plan.coins > 20 ? 420 : 0), wide: Math.round(85 + random() * 50) / 10 };
  });
  const petals = Array.from({ length: plan.coins >= 30 ? 14 : 0 }, (_, i) => ({ left: Math.round(((i + random()) / 14) * 96), late: Math.round(random() * 900), turn: around(400), wide: 5 + Math.round(random() * 5) }));
  const beat = (plan.lands.at(-1)! - plan.lands[0]!) / Math.max(1, plan.lands.length - 1);

  let balance = $state(untrack(() => before));
  let root: HTMLElement;
  let runner: ReturnType<typeof runCues> | undefined;

  $effect(() =>
    untrack(() => {
      if (!still) navigator.vibrate?.(buzz([[plan.burst, 25], ...(badge ? [[plan.badge + 150, 35] as [number, number]] : []), [plan.slam, size === 'small' ? 40 : size === 'big' ? 90 : 160]]));
      runner = runCues(
        [
          [60, () => play('riffle', { pitch: size === 'small' ? 1.1 : 1, gain: size === 'small' ? 0.7 : 1 })],
          [plan.count, () => (balance = before + amount)],
          [plan.burst, () => play('coins', { gain: size === 'small' ? 0.6 : 1 })],
          ...(size === 'tabahi' ? [[plan.burst + 420, () => play('coins', { pitch: 1.15 })] as [number, () => void]] : []),
          ...(badge ? [[plan.badge, () => play(`streak${badge}`)] as [number, () => void]] : []),
          [plan.slam, () => play('cash-slam', { pitch: size === 'small' ? 1.2 : size === 'big' ? 1 : 0.88, gain: size === 'small' ? 0.65 : 1 })],
        ],
        plan.end,
        () => { navigator.vibrate?.(0); done(); },
        root,
      );
      return () => { runner?.stop(); navigator.vibrate?.(0); };
    }),
  );
</script>

<div bind:this={root} class={['get', size, { still }]} style:--beat="{Math.max(70, beat)}ms" style:--first="{plan.lands[0]}ms" style:--times={Math.min(plan.lands.length, Math.floor((plan.lands.at(-1)! - plan.lands[0]!) / Math.max(70, beat)) + 1)} style:--burst="{plan.burst}ms" style:--badge="{plan.badge}ms" style:--slam="{plan.slam}ms" style:--ems={ems(before + amount)} style:--sum={ems(amount) + 2.3}>
  <div class="sun"><img src={sunArt(level[size])} alt="" /></div>
  <div class="fringe" style:background-image="url({fringeArt(false)})"></div>

  <div class="scene">
    <div class={['news', { streaky: badge }]}>
      {#if badge}<div class="kamai b{badge}"><Kamai {streak} /></div>{/if}
      <div class="from"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22l9-10h-5V2H8v10H3z" fill="currentColor" /></svg><b>{from}</b></div>
      <div class="amount">+{rupees(amount)}</div>
      <div class="total">
        <img class="star" src={starArt('slam')} alt="" />
        <div class="slam"><Plate><Counter value={balance} size="big" time={plan.slam - plan.count} /></Plate></div>
      </div>
    </div>
    <div class="till">
      <div class="gulp">
        <Wallet mood={size === 'small' ? 'happy' : 'rich'}>
          {#each kept as { value, land, from: start, spin, side }, i (i)}
            <div class="note in" style:transform="translate({side * 17}%, {Math.abs(side) * 10 + (i % 2) * 6}%) rotate({side * 15}deg)">
              <div class="rain" style:--land="{land}ms" style:--start="{start}cqw" style:--spin="{spin}deg"><Note {value} silent /></div>
            </div>
          {/each}
        </Wallet>
      </div>
      {#each piled as { value, land, from: start, spin, left, level: high, turn, slide }, i (i)}
        <div class="note" style:left="{(left ? 0 : 60) + slide * 0.6}%" style:bottom="{high * 3.6 - 2}%" style:transform="rotate({turn}deg)">
          <div class="rain" style:--land="{land}ms" style:--start="{start}cqw" style:--spin="{spin}deg"><Note {value} silent /></div>
        </div>
      {/each}
      <div class="coins">
        {#each coins as { x, y, turn, late, wide }, i (i)}<img src={coinArt} alt="" style:--x="{x}cqmin" style:--y="{y}cqmin" style:--turn="{turn}deg" style:--late="{late}ms" style:width="{wide}cqmin" />{/each}
      </div>
    </div>
  </div>
  {#each petals as { left, late, turn, wide }, i (i)}<img class="phool" src={phoolArt(i % 2 ? 'gold' : 'pink')} alt="" style:left="{left}%" style:width="{wide}cqmin" style:--late="{late}ms" style:--turn="{turn}deg" />{/each}
  <button type="button" aria-label="{rupees(amount)} from {from}. Skip" onclick={() => runner?.skip()}></button>
</div>

<style>
  .get { position: fixed; inset: 0; z-index: 60; overflow: hidden; container-type: size; background: var(--marigold); color: var(--ink); animation: arrive 120ms ease-out; --jolt: 0cqmin; }
  .big { --jolt: 0.7cqmin; }
  .tabahi { --jolt: 1.8cqmin; }
  button { position: absolute; inset: 0; z-index: 2; width: 100%; height: 100%; background: none; outline-offset: -8px; }

  .sun { position: absolute; left: 50%; top: 74%; width: 164cqmax; height: 164cqmax; margin: -82cqmax 0 0 -82cqmax; animation: spin 2600ms linear both; }
  .sun img { width: 100%; height: 100%; }
  .fringe { position: absolute; inset: 0 0 auto; height: clamp(30px, 7cqmin, 80px); background-repeat: repeat-x; background-size: auto 100%; background-position: 50% 0; }

  .scene { isolation: isolate; position: absolute; inset: max(clamp(36px, 8.5cqmin, 92px), env(safe-area-inset-top)) env(safe-area-inset-right) max(3cqh, env(safe-area-inset-bottom)) env(safe-area-inset-left); display: grid; grid-template-rows: 1fr auto; justify-items: center; align-items: center; --wide: min(104cqw, 56cqh); --counter: min(80cqw / var(--ems), 12.5cqw, 14cqh, 8rem); animation: shake 420ms linear var(--slam) both; }
  .news { position: relative; z-index: 1; display: grid; justify-items: center; gap: 1.1cqmin; font-size: clamp(1rem, 4.6cqmin, 3.2rem); max-width: 96cqw; }
  .from { display: flex; align-items: center; gap: 0.4em; max-width: 92cqw; padding: 0.25em 0.9em 0.2em 0.6em; border-radius: 0.6em; background: var(--cream); box-shadow: 0 0 0 0.14em #10211f; animation: pop 320ms ease-out 60ms both; }
  .from b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 800; }
  .from svg { width: 1.1em; height: 1.1em; flex: none; color: var(--parrot); }
  .amount { font: 400 min(2.2em, 90cqw / var(--sum))/1 var(--display); padding: 0.26em 0.55em 0.22em; border-radius: 0.35em; background: var(--parrot); color: #fff; rotate: -2deg; box-shadow: 0 0 0 0.09em #10211f, 0 0.16em 0 0.09em #10211f; white-space: nowrap; animation: pop 380ms ease-out 160ms both; }
  .total { position: relative; display: grid; place-items: center; margin-top: 0.5em; font-size: 0.75em; }
  .from, .amount { position: relative; z-index: 1; }
  .slam { animation: slam 420ms linear calc(var(--slam) - 160ms) both; }
  .star { position: absolute; width: 96cqmin; height: 96cqmin; max-width: none; left: 50%; top: 50%; margin: -48cqmin; opacity: 0; animation: burst 420ms ease-out var(--slam); }
  .small .star { display: none; }
  .tabahi .star { width: 130cqmin; height: 130cqmin; margin: -65cqmin; }

  .kamai { width: min(34cqmin, 20cqh); animation: badge 520ms linear var(--badge) both; margin-bottom: -1cqmin; }
  .b2 { width: min(43cqmin, 23cqh); }
  .b3 { width: min(56cqmin, 24cqh); }

  .till { position: relative; width: var(--wide); height: calc(var(--wide) * 0.66); }
  .gulp { position: absolute; left: 14%; bottom: 0; width: 72%; transform-origin: 50% 100%; animation: gulp var(--beat) ease-out var(--first) var(--times); }
  .note { position: absolute; width: 40%; }
  .in { left: 14%; top: 3%; width: 72%; transform-origin: 50% 150%; }
  .rain { will-change: transform; animation: rain 520ms linear calc(var(--land) - 340ms) both; }
  .coins { position: absolute; left: 50%; top: 30%; }
  .coins img { position: absolute; aspect-ratio: 1; opacity: 0; animation: coin 1050ms linear calc(var(--burst) + var(--late)); }
  .phool { position: absolute; top: -12cqmin; aspect-ratio: 1; animation: shower 1500ms linear var(--late) both; }

  @keyframes arrive { from { opacity: 0; } }
  @keyframes spin { from { transform: rotate(-14deg); } to { transform: rotate(26deg); } }
  @keyframes pop { 0% { opacity: 0; transform: scale(0.3); } 60% { opacity: 1; transform: scale(1.14); } 100% { transform: none; } }
  @keyframes badge { 0% { opacity: 0; transform: scale(2.4) rotate(-28deg); } 38% { opacity: 1; transform: scale(0.84) rotate(7deg); } 60% { transform: scale(1.12) rotate(-5deg); } 80% { transform: scale(0.97) rotate(2deg); } 100% { transform: none; } }
  @keyframes gulp { 0%, 100% { transform: none; } 35% { transform: scale(1.05, 0.93); } 70% { transform: scale(0.98, 1.04); } }
  @keyframes rain { 0% { transform: translate(var(--start), -115cqh) rotate(var(--spin)); animation-timing-function: cubic-bezier(0.5, 0.1, 0.9, 0.7); } 65% { transform: none; animation-timing-function: ease-out; } 78% { transform: translateY(-13%) rotate(2deg); animation-timing-function: ease-in; } 100% { transform: none; } }
  @keyframes coin { 0% { opacity: 1; transform: scale(0.4); animation-timing-function: cubic-bezier(0.1, 0.6, 0.5, 1); } 42% { opacity: 1; transform: translate(calc(var(--x) * 0.62), var(--y)) rotate(calc(var(--turn) * 0.5)); animation-timing-function: cubic-bezier(0.5, 0, 0.8, 0.5); } 100% { opacity: 1; transform: translate(var(--x), 62cqh) rotate(var(--turn)); } }
  @keyframes shower { from { transform: none; } to { transform: translateY(125cqh) rotate(var(--turn)); } }
  @keyframes slam { 0% { transform: none; animation-timing-function: ease-out; } 24% { transform: scale(1.2); animation-timing-function: ease-in; } 40% { transform: scale(0.94); } 62% { transform: scale(1.05); } 100% { transform: none; } }
  @keyframes burst { 0% { opacity: 1; transform: scale(0.35); } 45% { opacity: 1; } 100% { opacity: 0; transform: scale(1.12) rotate(9deg); } }
  @keyframes shake { 0%, 100% { transform: none; } 14% { transform: translateY(var(--jolt)); } 34% { transform: translateY(calc(var(--jolt) * -0.7)); } 58% { transform: translateY(calc(var(--jolt) * 0.4)); } 80% { transform: translateY(calc(var(--jolt) * -0.2)); } }

  /* Held sideways, or on a TV: the money on the left and the numbers on the right. */
  @container (min-aspect-ratio: 1 / 1) {
    .sun { left: 27%; top: 64%; }
    .scene { grid: 1fr / minmax(0, 1fr) minmax(0, 1fr); column-gap: 1cqw; padding: 0 2.5cqw; --wide: min(48cqw, 100cqh); --counter: min(37cqw / var(--ems), 6.6cqw, 17cqh, 8rem); }
    .news { grid-area: 1 / 2; font-size: clamp(1rem, 5.2cqmin, 4rem); max-width: 47cqw; }
    .from { max-width: 44cqw; }
    .till { grid-area: 1 / 1; align-self: end; }
    /* The badge sits beside the amount, because there is no height to spare. */
    .streaky { grid-template-columns: auto auto; column-gap: 1.2cqw; }
    .streaky .kamai { grid-area: 1 / 2 / 3 / 3; margin: 0; }
    .streaky .from { align-self: end; max-width: 27.5cqw; }
    .streaky .amount { align-self: start; font-size: min(1.7em, 27cqw / var(--sum)); }
    .streaky .total { grid-area: 3 / 1 / 4 / 3; }
    .kamai { width: min(38cqmin, 14cqw); } .b2 { width: min(46cqmin, 17cqw); } .b3 { width: min(54cqmin, 18.5cqw); }
  }

  .still, .still :global(*) { animation: none !important; }
  .still .star, .still .coins, .still .phool { display: none; }
</style>
