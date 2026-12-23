<script lang="ts">
  import { onMount, untrack } from 'svelte';
  import type { Auction, GameEvent, GameView, Player } from '../../../engine/types';
  import { AUCTION_MS, BID_MS, canBid, nextBid } from '../../../engine/game';
  import { loop, play as sound } from '../../../audio/mixer';
  import { rupees, type NoteValue } from '../../../content/money';
  import Note from '../../../ui/money/Note.svelte';
  import { spread } from '../../../ui/money/plan';
  import VehiclePic from '../../../ui/VehiclePic.svelte';
  import Art from '../Art.svelte';
  import Auctioneer from '../Auctioneer.svelte';
  import Deed from '../Deed.svelte';
  import Eyes from '../Eyes.svelte';
  import { callOf, scatter, type Spot, type Table } from '../logic';
  import Petals from '../Petals.svelte';
  import Winner from '../Winner.svelte';

  /** Neelami: one place, everybody bids. Stays from the first shout to the last hammer. The money cards stay on top of it. */
  let { auction, left, end, game, table, paused }: {
    auction: Auction;
    /** Milliseconds until it is decided. */
    left: number;
    end: Extract<GameEvent, { e: 'auctionEnd' }>['how'] | null;
    game: GameView;
    table: Table;
    paused: boolean;
  } = $props();

  const best = $derived(auction.best);
  const call = $derived(end ? 0 : callOf(left));
  const word = $derived(end === 'sold' ? 'MUBARAK!' : end === 'nobody' ? 'KOI NAHI?' : end ? 'WAPAS!' : (['NEELAMI!', 'EK...', 'DO...', 'TEEN!'][call]));
  /** Kept as it was, or the new owner's other places would change it in the middle of the applause. */
  const rent = untrack(() => table.rentOf(auction.place));
  const opening = untrack(() => !auction.best && left > AUCTION_MS - 1500);
  const number = $derived(rupees(best?.amount ?? auction.floor).slice(3));

  /** The fuse is whole after every bid that added time, and burns down from there. */
  let whole = $state(untrack(() => Math.max(left, auction.best ? BID_MS : AUCTION_MS)));
  let before = untrack(() => left);
  $effect(() => {
    if (left > before + 300) whole = left;
    before = left;
  });
  const fuse = $derived(Math.max(0, Math.min(1, left / whole)));

  type Part = 'seller' | 'lead' | 'out' | 'poor' | 'in';
  function part(player: Player): Part {
    if (player.id === auction.from) return 'seller';
    if (player.id === best?.who) return 'lead';
    if (canBid({ ...game, auction }, auction, player)) return 'in';
    return !auction.passed.includes(player.id) && player.money < nextBid(game, auction) ? 'poor' : 'out';
  }

  const crowdNow = $derived(game.players.map((player) => ({ player, now: player.out ? null : part(player) })));

  // ---- Bids ----

  const HOT_FOR = 5000;
  let root: HTMLElement;
  let prize = $state<HTMLElement>();
  let lot = $state<HTMLElement>();
  const crowd = $state<Record<string, HTMLElement>>({});
  let heat = $state(0);
  let flights = $state.raw<{ id: number; from: Spot; to: Spot; notes: NoteValue[] }[]>([]);
  let count = 0;
  const timers = new Set<ReturnType<typeof setTimeout>>();
  const later = (run: () => void, ms: number) => {
    const timer = setTimeout(() => (timers.delete(timer), run()), ms);
    timers.add(timer);
  };
  onMount(() => () => timers.forEach(clearTimeout));

  function middle(of?: HTMLElement): Spot {
    const [box, home] = [(of ?? root).getBoundingClientRect(), root.getBoundingClientRect()];
    return { x: box.x + box.width / 2 - home.x, y: box.y + box.height / 2 - home.y };
  }
  /** The foot of the board, so the notes never cover the number. */
  function foot(): Spot {
    const at = middle(prize);
    return { x: at.x, y: at.y + (prize?.clientHeight ?? 0) * 0.44 };
  }
  /** Only the picture of a bid. Who leads comes from `auction`. */
  export function bid(who: string, amount: number): void {
    heat = Math.min(3, heat + 1);
    later(() => (heat = Math.max(0, heat - 1)), HOT_FOR);
    sound('riffle', { gain: 0.6 });
    sound('cash-slam', { delay: 0.3, pitch: 0.92 + heat * 0.1, gain: 0.5 + heat * 0.15 });
    const flight = { id: (count += 1), from: middle(crowd[who]), to: foot(), notes: spread(amount, 5, 6 + heat * 2) };
    flights = [...flights.slice(-2), flight];
    later(() => (flights = flights.filter((other) => other !== flight)), 1100);
  }
  /** Where the man's face is, for tomatoes. */
  export function face(): Spot {
    const at = middle(root.querySelector<HTMLElement>('.man') ?? undefined);
    return { x: at.x, y: at.y - root.clientHeight * 0.06 };
  }

  $effect(() => {
    if (call) untrack(() => sound('hammer', { pitch: 1 + call * 0.12, delay: call < 3 ? 0.28 : 0, gain: 0.8 }));
  });
  $effect(() => {
    if (call && !paused) return loop('clock', { pitch: 1.1 });
  });

  /** From the easel to whoever won it. */
  let way = $state('0px, 0px');
  $effect(() => {
    if (end !== 'sold' || !best) return;
    const [from, to] = untrack(() => [middle(lot), middle(crowd[best.who])]);
    way = `${Math.round(to.x - from.x)}px, ${Math.round(to.y - from.y)}px`;
  });
</script>

<div class={['neelami', end, `heat${heat}`, `call${call}`]} style="--lead: {best ? table.color(best.who) : '#fff3da'}; --way: {way}; --tall: {game.players.length > 4 ? 77 : 67}" bind:this={root}>
  <i class="cloth"></i>
  {#if end === 'sold'}<Petals count={56} seed={5} />{/if}
  <div class="yard">
    <div class="sign h-sign">{#key word}<span class="h-word">{word}</span>{/key}</div>
    <div class="main">
      <div class="man"><Auctioneer call={end === 'sold' ? 3 : call} {heat} {end} />
        {#if end === 'nobody'}
          <svg class="crow" viewBox="0 0 120 90" aria-hidden="true"><g stroke="#14110f" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M56 70v16M68 70v16" stroke="#f7a81b" stroke-width="5" /><path d="M100 58L118 74 88 70z" fill="#2b3440" /><path d="M30 34q14-8 26 4 34-4 48 24-22 20-52 12-22-8-22-40z" fill="#3b4654" /><path d="M56 46q24 0 40 18-24 6-36-6z" fill="#14110f" /><circle cx="32" cy="28" r="17" fill="#5a6675" /><g class="beak"><path d="M18 24L-6 26l22 6z" fill="#14110f" /><path class="low" d="M17 32L-2 34l18 4z" fill="#14110f" /></g><circle cx="29" cy="24" r="5.5" fill="#fff" stroke-width="2.5" /><circle cx="27.5" cy="24" r="1.6" fill="#14110f" /></g></svg>
          <span class="caw">KAAN KAAN</span>
        {/if}
      </div>
      <div class="lot">
        <i class="h-rays" style="--size: 44em; --ray: var(--lead); --ray-2: #ffd34d"></i>
        <i class="legs"></i>
        <div class="item" bind:this={lot}>
          <Deed place={auction.place} level={game.deeds[auction.place]?.level ?? 0} {rent} joke={end === 'sold'} />
          {#if end === 'sold'}<span class="stamp">BIK GAYA!</span>{/if}
        </div>
        <i class={['cover', { opening }]}></i>
        <span class="from" style="--c: {table.color(auction.from)}"><i><VehiclePic id={table.player(auction.from).vehicle} /></i>{table.player(auction.from).name}</span>
      </div>
      <div class={['offer', { none: !best }]} bind:this={prize}>
        <div class="who">
          {#if best}{#key best.who}<i class="ride"><Winner id={table.player(best.who).vehicle} /></i><b>{table.player(best.who).name}</b>{/key}
          {:else}<i class="ride empty"><Art id="hand" c="#e5408b" /></i><b>Boli lagao!</b>{/if}
        </div>
        <div class="sum h-bulbs" style="--fit: {Math.min(1, 4.6 / number.length).toFixed(2)}">{#key number}<span class="h-word h-gold h-money"><small>Rs</small>{number}</span>{/key}</div>
        <span class="flames">{#each [1, 2, 3] as step (step)}<i class={{ lit: heat >= step }}><Art id="flame" /></i>{/each}</span>
      </div>
    </div>
    <!-- Everybody knows what happens when a fuse reaches the patakha. -->
    <div class="fuse" style="--left: {(fuse * 100).toFixed(2)}%" role="timer">
      <svg class="bang" viewBox="0 0 70 60" aria-hidden="true"><g stroke="#14110f" stroke-width="4" stroke-linejoin="round"><path d="M6 14h16v40H6zM26 10h16v44H26zM46 14h16v40H46z" fill="#e4382b" /><path d="M6 26h16v8H6zM26 24h16v8H26zM46 26h16v8H46z" fill="#ffd34d" stroke-width="3" /><path d="M14 14Q18 0 34 4t24-1" fill="none" /></g></svg>
      <div class="cord"><i class="rope"></i>{#if !end && fuse > 0}<i class="spark"><i></i></i>{/if}</div>
    </div>
  </div>
  {#if end === 'nobody'}
    <svg class="bag" viewBox="0 0 80 90" aria-hidden="true"><path d="M14 34q-10 40 6 50 22 8 42-2 14-16 2-48L58 8q-4-8-8 0l2 20H28l2-20q-4-8-8 0z" fill="#8fdcff" fill-opacity="0.85" stroke="#14110f" stroke-width="4" stroke-linejoin="round" /><path d="M28 46q8 14 0 28M50 44q-6 14 2 30" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" /></svg>
    <i class="dust one"></i><i class="dust two"></i>
  {/if}

  <ul>
    {#each crowdNow as { player, now }, i (player.id)}
      <li class={now} style="--c: {table.color(player.id)}; --i: {i}">
        {#if now}
          <div class="spot" bind:this={crowd[player.id]}>
            <div class="ride"><VehiclePic id={player.vehicle} /><Eyes id={player.vehicle} mood={now === 'seller' ? 'money' : now === 'out' || end === 'nobody' ? 'bored' : 'up'} /></div>
            {#if now === 'lead' || now === 'in'}<svg class="paddle" viewBox="0 0 40 70" aria-hidden="true"><g stroke="#14110f" stroke-width="4"><path d="M20 34v32" stroke-width="10" stroke-linecap="round" /><path d="M20 34v32" stroke="#c98a58" stroke-width="4" stroke-linecap="round" /><circle cx="20" cy="20" r="17" fill="var(--c)" /></g><path d="M12 13h10q6 0 6 6t-6 6h-6l9 7M12 19h15" fill="none" stroke="#14110f" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
            {:else}<i class="note"><Art id={now === 'seller' ? 'coins' : now === 'poor' ? 'wallet' : 'no'} /></i>{/if}
          </div>
        {/if}
      </li>
    {/each}
  </ul>

  {#each flights as { id, from, to, notes } (id)}
    <div class="flight" style="left: {from.x}px; top: {from.y}px; --dx: {to.x - from.x}px; --dy: {to.y - from.y}px" aria-hidden="true">
      {#each notes as value, i (i)}<i class="x" style="animation-delay: {i * 38}ms"><i class="y" style="--r: {Math.round(scatter(id * 7 + i) * 540 - 270)}deg; --h: {(-1 - scatter(id + i * 3) * 4).toFixed(1)}em; animation-delay: {i * 38}ms"><Note {value} silent /></i></i>{/each}
    </div>
  {/each}
</div>

<style>
  .neelami { --size: min(1em, 2.3vmin, 1.26vw, calc((100vh - var(--rail)) / 38)); position: absolute; inset: 0; z-index: 1; display: flex; flex-direction: column; justify-content: space-between; padding-bottom: calc(var(--rail) - 2.6em); overflow: hidden; background: #3a1036; animation: h-fade 0.25s; }
  /* A shamiana: bright patchwork walls, kept dark enough for everything in front, and a striped roof edge. */
  .cloth { position: absolute; inset: 0; background: linear-gradient(#14061acc, #14061a66 45%, #14061ad9), conic-gradient(from 45deg at 50% 50%, #ffc02e 25%, transparent 0) 0 0 / 5em 5em, linear-gradient(90deg, #c22a1f 0 25%, #1c49b8 0 50%, #14814a 0 75%, #c2307a 0) 0 0 / 40em 100%; background-blend-mode: normal; }
  .cloth::before { content: ''; position: absolute; inset: 0 0 auto; height: 3.4em; background: radial-gradient(circle at 50% 0, var(--vermilion) 0 1.9em, #14110f 1.95em 2.2em, transparent 2.25em) 0 1em / 9em 2.4em repeat-x, radial-gradient(circle at 50% 0, var(--cream) 0 1.9em, #14110f 1.95em 2.2em, transparent 2.25em) 4.5em 1em / 9em 2.4em repeat-x, repeating-linear-gradient(90deg, var(--vermilion) 0 4.5em, var(--cream) 0 9em) -2.25em 0 / auto 1.1em repeat-x; }
  .yard { position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column; align-items: center; justify-content: space-evenly; font-size: var(--size); }

  .sign { position: relative; z-index: 2; margin-top: -0.4em; padding: 0.7em 2.2em 0.5em; animation: swing 0.6s cubic-bezier(0.2, 1.5, 0.4, 1) backwards; transform-origin: 50% -6em; } @keyframes swing { from { transform: translateY(-130%) rotate(8deg); } }
  .sign .h-word { display: block; min-width: 5.6em; text-align: center; font-size: 4.4em; animation: h-slam 0.25s ease-in; } .call1 .sign, .call2 .sign { background: #8f5a0a; } .call3 .sign { background: #b3231a; animation: h-nod 0.12s linear infinite alternate; }

  .main { display: grid; grid-template-columns: 25em 21em 27em; align-items: center; justify-content: center; gap: 1.4em; }
  .man { position: relative; z-index: 1; height: 19em; animation: h-rise 0.4s 0.15s backwards; }
  .lot { position: relative; display: grid; place-items: center; } .lot .h-rays { opacity: 0.55; transition: scale 0.4s; } .heat2 .h-rays { scale: 1.15; } .heat3 .h-rays { scale: 1.35; opacity: 0.8; }
  .item { position: relative; z-index: 1; --deed: 20em; } .heat1 .item { animation: h-nod 0.5s ease-in-out infinite alternate; } .heat2 .item, .heat3 .item { animation: h-nod 0.26s ease-in-out infinite alternate; }
  .legs { position: absolute; left: 12%; right: 12%; bottom: -1.6em; height: 5em; border: 0.7em solid #7a3f1d; border-block: 0; outline: 0; }
  .cover { position: absolute; z-index: 2; inset: -1em 0.2em 1.6em; border: 0.26em solid #14110f; border-radius: 1em 1em 0.4em 0.4em; background: radial-gradient(circle, #ffd34d 0 0.4em, transparent 0.45em) 0 0 / 3em 3em, repeating-linear-gradient(90deg, #e5408b 0 1.6em, #c2307a 0 3.2em); transform-origin: 50% 0; transform: scaleY(0); visibility: hidden; } .opening { animation: unveil 0.5s 0.75s cubic-bezier(0.6, 0, 0.8, 0.4) backwards; } @keyframes unveil { from { visibility: visible; transform: none; } to { visibility: visible; transform: translateY(-3em) scaleY(0); } }
  .withdrawn .cover { visibility: visible; transform: none; animation: veil 0.3s ease-in; } @keyframes veil { from { transform: translateY(-2em) scaleY(0); } }
  .from { position: relative; z-index: 3; display: flex; align-items: center; gap: 0.35em; margin-top: -0.5em; padding: 0.1em 0.9em 0 0.3em; font: 400 1.2em/1.2 var(--display); color: #14110f; background: var(--c); border: 0.2em solid #14110f; border-radius: 0.7em; white-space: nowrap; } .from i { width: 2.6em; height: 2.2em; }

  /* Bids can come four times a second, so the face and the number are readable from their first frame. */
  .offer { position: relative; z-index: 1; display: flex; flex-direction: column; border: 0.3em solid #14110f; border-radius: 1.2em; background: #14110f; box-shadow: 0 0 0 0.22em #fff3da, 0 0.7em 0 0.2em #081514; animation: h-rise 0.4s 0.3s backwards; }
  .who { display: flex; align-items: center; gap: 0.7em; min-height: 9.4em; padding: 0.6em 1em 0.4em; color: #14110f; background: var(--lead); border-radius: 0.9em 0.9em 0 0; overflow: hidden; transition: background 0.2s; } .who .ride { flex: none; width: 9em; height: 9em; animation: bump 0.25s ease-out; } .who b { font: 400 1.9em/1.05 var(--display); overflow: hidden; text-overflow: ellipsis; }
  .empty { padding: 1em; animation: h-nod 0.4s infinite alternate !important; }
  .sum { height: 9.6em; display: grid; place-items: center; } .sum .h-word { font-size: calc(7em * var(--fit)); animation: bump 0.22s ease-out; } @keyframes bump { from { transform: scale(1.28) rotate(-2deg); } 60% { transform: scale(0.94); } } .sum small { font-size: 0.42em; margin-right: 0.2em; } .none .h-word { color: var(--cream); opacity: 0.75; font-size: calc(5.4em * var(--fit)); }
  .flames { position: absolute; right: 0.6em; top: -2.1em; display: flex; gap: 0.1em; } .flames i { width: 3.6em; height: 3.6em; scale: 0; transition: scale 0.25s cubic-bezier(0.2, 2, 0.4, 1); } .flames .lit { scale: 1; animation: h-nod 0.3s ease-in-out infinite alternate; }

  .fuse { position: relative; display: flex; align-items: center; width: min(78em, 94%); height: 3.6em; } .bang { position: relative; z-index: 1; flex: none; width: 5.4em; height: 4.6em; margin-right: -0.5em; } .call1 .bang, .call2 .bang { animation: h-nod 0.2s linear infinite alternate; } .call3 .bang { animation: h-nod 0.09s linear infinite alternate; scale: 1.25; }
  .cord { position: relative; flex: 1; height: 1.2em; margin-right: 1.6em; } .rope { position: absolute; left: 0; top: 0; width: var(--left); height: 100%; border: 0.2em solid #14110f; border-radius: 0 0.6em 0.6em 0; background: repeating-linear-gradient(60deg, #fff3da 0 0.5em, #c98a58 0 1em); transition: width 0.2s linear; }
  .call1 .rope, .call2 .rope, .call3 .rope { background: repeating-linear-gradient(60deg, #ffd34d 0 0.5em, #e4382b 0 1em); }
  .spark { position: absolute; left: var(--left); top: 50%; width: 0; height: 0; transition: left 0.2s linear; } .spark i { position: absolute; width: 4.2em; height: 4.2em; margin: -2.1em; background: radial-gradient(circle, #fff 0 18%, #ffd34d 20% 40%, #ff7a1c 42%); clip-path: polygon(50% 0, 59% 33%, 85% 15%, 67% 41%, 100% 50%, 67% 59%, 85% 85%, 59% 67%, 50% 100%, 41% 67%, 15% 85%, 33% 59%, 0 50%, 33% 41%, 15% 15%, 41% 33%); animation: fizz 0.22s linear infinite; } @keyframes fizz { from { transform: scale(0.8); } 50% { transform: scale(1.15) rotate(24deg); } to { transform: scale(0.8) rotate(45deg); } } .call3 .spark { scale: 1.6; }

  /* The crowd looks over the top of its own money cards, which hide their own vehicles while this is open. */
  ul { --gap: 0.55em; --cols: var(--n); position: relative; list-style: none; margin: 0; padding: 0 0.7em; display: flex; flex-wrap: wrap; justify-content: center; gap: 0.2em var(--gap); }
  li { width: min(calc((100vw - 1.4em - (var(--cols) - 1) * var(--gap)) / var(--cols)), 18em); display: grid; place-items: end center; animation: h-rise 0.35s calc(0.3s + var(--i) * 0.06s) backwards; }
  .spot { position: relative; font-size: var(--size); width: 8.6em; height: 8.4em; transition: transform 0.3s cubic-bezier(0.2, 1.6, 0.4, 1); transform-origin: 50% 100%; }
  .spot .ride { position: absolute; left: 0; bottom: 0.4em; width: 7.8em; height: 7.8em; animation: hop 0.6s calc(var(--i) * -0.17s) ease-in-out infinite alternate; } @keyframes hop { to { transform: translateY(-0.3em) rotate(-2deg); } }
  .heat1 .in .ride { animation-duration: 0.42s; } .heat2 .in .ride, .heat3 .in .ride { animation: leap 0.26s calc(var(--i) * -0.11s) ease-out infinite alternate; } @keyframes leap { to { transform: translateY(-0.9em) rotate(-5deg); } }
  .paddle { position: absolute; right: -0.4em; bottom: 0.8em; width: 2.9em; height: 5em; transform-origin: 50% 100%; transform: translateY(1.4em) rotate(14deg); transition: transform 0.25s cubic-bezier(0.2, 1.8, 0.4, 1); }
  .lead .spot { transform: scale(1.18); } .lead .paddle { transform: translateY(-1.8em) scale(1.25); animation: h-nod 0.25s ease-in-out infinite alternate; }
  .out .spot { transform: scale(0.74); opacity: 0.6; } .out .ride { animation: none; } .out .ride > :global(:first-child) { filter: grayscale(0.85); }
  .poor .ride { animation: none; } .poor .spot { transform: scale(0.86); }
  .note { position: absolute; right: -0.3em; bottom: 0.4em; width: 3em; height: 3em; } .out .note { width: 3.6em; height: 3.6em; }

  .flight { position: absolute; z-index: 4; width: 0; height: 0; font-size: var(--size); } .x, .y { position: absolute; } .x { animation: x 0.6s linear backwards; opacity: 0; } .y { width: 5em; margin: -1.2em -2.5em; animation: y 0.6s backwards; }
  @keyframes x { from { transform: none; opacity: 1; } 90% { opacity: 1; } to { transform: translateX(var(--dx)); opacity: 0; } } @keyframes y { 0% { transform: none; animation-timing-function: cubic-bezier(0.2, 0.7, 0.5, 1); } 50% { transform: translateY(calc(var(--dy) * 0.6 + var(--h))) rotate(calc(var(--r) / 2)); animation-timing-function: cubic-bezier(0.5, 0, 0.8, 0.5); } 100% { transform: translateY(var(--dy)) rotate(var(--r)) scale(0.6); } }

  /* Sold: hammer, shake, stamp, and the painting goes home with the winner. */
  .sold .yard { animation: h-shake 0.4s 0.36s; } .sold .item { animation: home 0.75s 1.75s cubic-bezier(0.5, -0.3, 0.7, 1) forwards; z-index: 5; } @keyframes home { to { transform: translate(var(--way)) rotate(12deg) scale(0.16); } }
  .stamp { position: absolute; z-index: 2; left: 50%; top: 34%; translate: -50% -50%; rotate: -12deg; padding: 0.22em 0.4em 0.14em; border: 0.13em solid #c3241a; border-radius: 0.25em; outline: 0.06em solid #c3241a; outline-offset: 0.09em; background: #fff3daee; color: #c3241a; font: 400 2.9em/1 var(--display); white-space: nowrap; animation: h-slam 0.22s ease-in 0.4s backwards; }
  .sold .offer { animation: proud 0.4s 0.45s ease-out 3 alternate; } @keyframes proud { to { transform: scale(1.07) rotate(1.5deg); } } .sold .sign .h-word { color: #ffd34d; animation-delay: 0.45s; animation-fill-mode: backwards; }
  .sold .lead .spot { animation: win 0.34s 0.5s ease-out 6 alternate; } @keyframes win { to { transform: scale(1.3) translateY(-1.4em); } } .sold .rope, .nobody .rope { opacity: 0.35; } .sold .bang { animation: burst 0.4s 0.36s ease-out forwards; } @keyframes burst { 30% { transform: scale(1.8); opacity: 1; } to { transform: scale(2.6); opacity: 0; } }
  /* Nobody: only a crow, a loose shopping bag and some dust. */
  .nobody .cloth { filter: saturate(0.45) brightness(0.8); transition: filter 0.6s; } .nobody .h-rays, .withdrawn .h-rays { opacity: 0; } .nobody .in .ride, .nobody .in .paddle { animation: none; } .nobody .in .spot { transform: scale(0.82) translateY(0.4em); transition-duration: 0.8s; } .nobody .in .ride, .out .ride { scale: -1 1; }
  .crow { position: absolute; z-index: 4; left: 6.6em; top: -4.4em; width: 9.6em; height: 7.2em; animation: perch 0.6s 0.45s cubic-bezier(0.3, 0.9, 0.5, 1) backwards; } @keyframes perch { from { transform: translate(34em, -16em) rotate(-24deg); } } .low { transform-origin: 17px 32px; animation: caw 0.16s 1.2s ease-in-out 8 alternate; } @keyframes caw { to { transform: rotate(-24deg); } }
  .caw { position: absolute; z-index: 4; left: -1.6em; top: -1em; padding: 0.3em 0.6em 0.16em; rotate: -8deg; font: 400 1.4em/1 var(--display); color: #14110f; background: #fff3da; border: 0.14em solid #14110f; border-radius: 0.6em; white-space: nowrap; animation: h-in 0.25s 1.2s backwards; }
  .bag { position: absolute; z-index: 3; left: 0; bottom: calc(var(--rail) + 6em); width: 5.4em; height: 6em; font-size: var(--size); animation: drift 2.7s linear forwards; } @keyframes drift { 0% { transform: translate(-8em, 0) rotate(-20deg); } 25% { transform: translate(24vw, -6em) rotate(40deg); } 50% { transform: translate(48vw, -1em) rotate(120deg); } 75% { transform: translate(74vw, -9em) rotate(200deg); } 100% { transform: translate(106vw, -3em) rotate(320deg); } }
  .dust { position: absolute; z-index: 2; bottom: calc(var(--rail) + 1em); width: 26em; height: 5em; border-radius: 50%; background: radial-gradient(closest-side, #d9c3a0b3, transparent); animation: blow 2.4s 0.2s ease-out both; } .two { animation-delay: 0.7s; bottom: calc(var(--rail) + 4em); } @keyframes blow { from { transform: translateX(-26em) scale(0.6); opacity: 1; } to { transform: translateX(95vw) scale(1.5); opacity: 0; } }

  @media (max-aspect-ratio: 1/1) {
    .neelami { --size: min(1em, 2.3vmin, 1.95vw, calc((100vh - var(--rail)) / var(--tall))); } ul { --cols: var(--half); }
    .main { grid-template-columns: 25em 21em; row-gap: 2.6em; } .offer { grid-column: 1 / -1; justify-self: center; width: 34em; flex-direction: column; } .fuse { width: 94%; }
  }
</style>
