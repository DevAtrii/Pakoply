<script lang="ts">
  import { untrack } from 'svelte';
  import { CITIES } from '../../content/cities';
  import { rupees, toNotes } from '../../content/money';
  import { placeById } from '../../content/places';
  import { AUCTION_MS } from '../../engine/game';
  import type { Action, Auction, GameView, Reaction } from '../../engine/types';
  import { calm } from '../../ui/money/plan';
  import Note from '../../ui/money/Note.svelte';
  import Art from './Art.svelte';
  import Btn from './Btn.svelte';
  import Building from './Building.svelte';
  import Fuse from './Fuse.svelte';
  import { outbid, playerOf, raisesFor, seatIn, type Raise } from './logic';
  import Painting from './Painting.svelte';
  import Reactions from './Reactions.svelte';
  import Rider from './Rider.svelte';
  import Rise from './Rise.svelte';
  /**
   * One place for sale to everybody, on every phone. Blue: you can bid. Green: yours so far. Red: somebody went over you.
   * Bids come fast and from everyone, so every part keeps its place and its element, and only what is written on it changes.
   */
  let { game, auction, ended = null, you, live, rent, sent, act, react }: { game: GameView; auction: Auction; /** Set while the TV shows how it ended. */ ended?: 'sold' | 'nobody' | 'withdrawn' | null; you: string; live: boolean; rent: number; sent: boolean; act: (action: Action) => void; react: (what: Reaction) => void } = $props();

  const spot = $derived(placeById(auction.place));
  const city = $derived(CITIES[spot.city]);
  const level = $derived(game.deeds[auction.place]?.level ?? 0);
  const me = $derived(playerOf(game, you));
  const seller = $derived(playerOf(game, auction.from));
  const best = $derived(playerOf(game, auction.best?.who ?? null));
  const amount = $derived(auction.best?.amount ?? auction.floor);
  const seat = $derived(seatIn(game, auction, you));
  const raises = $derived(raisesFor(game, auction, me?.money ?? 0));
  const open = $derived(live && !ended);
  /** Everybody who can or could buy, with the best one marked. */
  const crowd = $derived(game.players.filter((player) => player.id !== auction.from && !player.out));
  let painted = $state(false);

  /** Passed, but looking again. */
  let again = $state(false);
  /** Somebody went over this player's bid, and they have not answered yet. */
  let hit = $state(false);
  const bidding = $derived(seat === 'bid' || (seat === 'passed' && again));
  const mood = $derived(ended ? (ended === 'sold' && (auction.best?.who === you || auction.from === you) ? 'lead' : 'quiet') : seat === 'lead' ? 'lead' : seat === 'seller' ? 'seller' : hit && bidding ? 'hit' : bidding ? 'bid' : 'quiet');

  let root: HTMLElement;
  let tag: HTMLElement;
  let last: Auction | null = null;
  $effect(() => {
    const before = last;
    last = auction;
    untrack(() => {
      if (!before || before.best?.amount === auction.best?.amount) return;
      if (outbid(before, auction, you)) {
        hit = true;
        if (!calm()) root.animate([{ translate: '0' }, { translate: '-2.6%' }, { translate: '2.2%' }, { translate: '-1.4%' }, { translate: '0.7%' }, { translate: '0' }], { duration: 340, easing: 'ease-out' });
      } else if (auction.best?.who === you) hit = again = false;
      pop();
    });
  });
  const pop = () => calm() || tag.animate([{ scale: 1.14 }, { scale: 1 }], { duration: 200, easing: 'ease-out' });

  /* A bid goes out the moment the finger lands. Waiting for it to lift again would lose bids while the price is running, and it could only ever be the amount that stood there. */
  let picked = $state(0);
  function bid({ amount, can }: Raise, i: number) {
    if (!can || !open || sent) return;
    picked = i;
    act({ a: 'bid', amount });
  }
  function pass() {
    hit = again = false;
    if (seat === 'bid') act({ a: 'pass' });
  }
</script>

<section class={['auction', mood]} aria-label="{spot.name} is for sale to everybody" bind:this={root} style="--city:{city.color}">
  <i class="rays"></i>
  <header>
    {#if seller}<Rider player={seller} size="2.7em" />{/if}<i class="mega"><Art id="boli" /></i>
    <div class="crowd" aria-hidden="true">{#each crowd as player (player.id)}<span class={{ gone: auction.passed.includes(player.id) && auction.best?.who !== player.id, top: auction.best?.who === player.id }}><Rider {player} size="1.9em" /></span>{/each}</div>
    {#if me}<span class="purse" aria-label="You have {rupees(me.money)}"><i><Art id="wallet" /></i>{rupees(me.money)}</span>{/if}
  </header>

  <div class="show">
    <div class="frame">
      <div class="picture">
        {#if !painted}<i class="plot"><Building {level} color={city.color} /></i>{/if}
        <Painting place={auction.place} bind:ready={painted} joke={ended ?? 'open'} />
        <b class="city"><i><Art id={spot.city} /></i>{city.name}</b>
        {#if level > 0}<span class="floors" aria-label="Level {level}">{#each Array.from({ length: level }, (_, i) => i) as step (step)}<u></u>{/each}</span>{/if}
        {#if ended === 'sold'}<b class="stamp">SOLD!</b>{/if}
      </div>
    </div>
    <h2>{spot.name}</h2>
    <p class="rent">Rent <b>{rupees(rent)}</b><Rise percent={game.rise} /></p>
  </div>

  <div class={['fuse', { out: ended }]}><Fuse left={auction.left} full={AUCTION_MS} live={open} /></div>

  <div class="best" role="status">
    <span class="face">
      {#if best}<Rider player={best} size="var(--pic)" />{:else}<i class="nobody"><Art id="crowd" /></i>{/if}
      {#if best && (seat === 'lead' || ended === 'sold')}<i class="crown"><Art id="crown" /></i>{/if}
    </span>
    <div class="tag" bind:this={tag}>
      <small>{best ? (best.id === you ? 'You' : best.name) : 'From'}</small>
      <strong style="--n:{rupees(amount).length}">{rupees(amount)}</strong>
    </div>
  </div>

  <div class="desk">
    {#if ended}
      <p class="say big">{#if ended === 'sold'}{auction.best?.who === you ? 'It is yours!' : auction.from === you ? `+${rupees(amount)}` : 'Sold!'}{:else}<i><Art id={ended === 'nobody' ? 'no' : 'back'} /></i>{ended === 'nobody' ? 'No bids' : 'Taken back'}{/if}</p>
    {:else if seat === 'seller'}
      <div class="foot">
        <Btn tone="no" art="back" label="Take back" disabled={!open || sent || !!auction.best} busy={sent && !auction.best} onclick={() => act({ a: 'withdraw' })} />
        <Btn tone="yes" art="shake" label="Sold!" amount={auction.best ? rupees(amount) : undefined} big disabled={!open || sent || !auction.best} busy={sent && !!auction.best} onclick={() => act({ a: 'sold' })} />
      </div>
    {:else if seat === 'lead'}
      <p class="say big proud"><i><Art id="phool" /></i>You lead!<i><Art id="phool" /></i></p>
    {:else if bidding}
      <div class="raises">
        {#each raises as raise, i (i)}
          <!-- Keyboards and screen readers send a click without a pointer, so `detail` is 0. -->
          <button class={['raise', `r${i}`, { sent, busy: sent && picked === i }]} disabled={!raise.can || !open || sent} aria-label="Bid {rupees(raise.amount)}" onpointerdown={(event) => event.isPrimary && event.button === 0 && bid(raise, i)} onclick={(event) => event.detail === 0 && bid(raise, i)}>
            <span class="plus">{#if raise.plus === null}<i class="hand"><Art id="crowd" /></i>{:else}<em>+</em><span class="notes">{#each toNotes(raise.plus) as value, n (n)}<i><Note {value} silent /></i>{/each}</span>{/if}</span>
            <b style="--n:{raise.amount.toLocaleString('en').length}">{raise.amount.toLocaleString('en')}</b>
          </button>
        {/each}
      </div>
      <button class="pass" disabled={!open || sent} data-sfx="back" onclick={pass}><i><Art id="no" /></i>No thanks</button>
    {:else}
      {#if seat === 'passed'}<button class="slab back" disabled={!open} onclick={() => (again = true)}><i><Art id="crowd" /></i>Bid again</button>
      {:else}<p class="say"><i><Art id={seat === 'poor' ? 'wallet' : 'trade'} /></i>{seat === 'poor' ? 'Not enough money' : 'No trades left'}</p>{/if}
      <Reactions {react} />
    {/if}
  </div>
</section>

<style>
  .auction { --pic: 5.6em; --bg: var(--cobalt); position: relative; isolation: isolate; flex: 1; min-height: 0; min-width: 0; display: grid; grid-template: auto minmax(0, 1fr) auto auto auto / minmax(0, 1fr); grid-template-areas: 'head' 'show' 'fuse' 'best' 'desk'; gap: 0.6em; padding: 0.85em 0.85em 0.95em; border-radius: 1.5em; background: var(--bg); box-shadow: inset 0 0 0 0.22em var(--cream), inset 0 0 0 0.42em #14110f; overflow: hidden; transition: background-color 0.18s; }
  .rays { position: absolute; z-index: -1; inset: 0.42em; border-radius: 1.1em; background: repeating-conic-gradient(from 6deg at 50% 60%, #ffffff17 0 12deg, transparent 0 24deg); }
  .lead { --bg: #178a4c; } .hit { --bg: #c42f23; } .seller { --bg: #c42a73; } .quiet { --bg: #23504c; }

  header { grid-area: head; display: flex; align-items: center; gap: 0.35em; min-width: 0; } header > :global(.rider) { flex: none; } .mega { flex: none; width: 1.8em; }
  .crowd { flex: 1; min-width: 0; display: flex; overflow: hidden; padding: 0.15em; } .crowd span { flex: 0 1 auto; min-width: 1.1em; transition: opacity 0.2s, translate 0.15s; } .crowd .gone { opacity: 0.32; filter: grayscale(1); } .crowd .top { translate: 0 -0.12em; z-index: 1; }
  .purse { flex: none; display: flex; align-items: center; gap: 0.3em; padding: 0.25em 0.55em 0.2em 0.35em; border-radius: 0.6em; background: #14110f; color: var(--marigold); font: 400 1.05em/1.2 var(--display); white-space: nowrap; } .purse i { width: 1.5em; }

  .show { grid-area: show; min-height: 0; min-width: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
  .frame { flex: 0 1 auto; min-height: 0; width: 100%; aspect-ratio: 4 / 3; container-type: size; display: grid; justify-items: center; align-items: end; }
  .picture { position: relative; width: min(100cqw, 133.3cqh); aspect-ratio: 4 / 3; border-radius: 0.9em; overflow: hidden; background: var(--city); box-shadow: 0 0 0 0.17em #14110f; }
  .plot { position: absolute; inset: 12% 20%; }
  .city { position: absolute; left: 0.5em; top: 0.5em; display: flex; align-items: center; gap: 0.35em; padding: 0.25em 0.55em 0.2em 0.35em; border-radius: 0.5em; background: var(--city); font: 400 0.85em/1.1 var(--display); box-shadow: 0 0 0 0.15em #14110f; } .city i { width: 1.4em; }
  .floors { position: absolute; right: 0.5em; top: 0.5em; display: flex; gap: 0.2em; padding: 0.3em; border-radius: 0.4em; background: #14110f; } u { width: 1em; height: 0.75em; border-radius: 0.14em; background: var(--vermilion); box-shadow: inset 0 0.18em 0 #ffffff66; }
  /* The lowest part of every painting is only ground, so the ribbon lies on it. */
  h2 { position: relative; flex: none; max-width: 96%; margin-top: -0.75em; padding: 0.2em 0.6em 0.14em; border-radius: 0.3em; background: var(--city); font: 400 1.4em/1.05 var(--display); text-align: center; text-wrap: balance; text-shadow: 0 0.09em 0 #14110f; box-shadow: 0 0 0 0.12em #14110f, 0 0.2em 0 0.12em #14110f; }
  .rent { flex: none; margin-top: 0.55em; display: flex; align-items: center; gap: 0.35em; padding: 0.15em 0.6em 0.08em; border-radius: 0.55em; background: var(--cream); color: #14110f; font-weight: 800; white-space: nowrap; } .rent b { font: 400 1.1em/1.3 var(--display); color: #107a40; }
  .stamp { position: absolute; left: 50%; top: 50%; padding: 0.2em 0.5em 0.12em; border: 0.14em solid var(--vermilion); border-radius: 0.25em; background: #fff3dae6; color: var(--vermilion); font: 400 2.3em/1 var(--display); translate: -50% -50%; rotate: -12deg; animation: slam 0.28s cubic-bezier(0.3, 1.6, 0.6, 1) both; }

  @container (max-height: 6.5em) { .city, .floors { display: none; } }

  .fuse { grid-area: fuse; } .out { visibility: hidden; }
  .best { grid-area: best; container-type: inline-size; min-height: calc(var(--pic) + 0.7em); display: flex; align-items: center; justify-content: center; gap: 0.8em; min-width: 0; padding: 0.35em 0.6em; border-radius: 1.3em; background: #14110f; box-shadow: inset 0 0 0 0.18em var(--marigold); }
  .face { position: relative; flex: none; width: var(--pic); height: var(--pic); } .nobody { display: block; padding: 0.7em; } .crown { position: absolute; z-index: 1; width: 52%; left: 24%; top: -24%; }
  .tag { min-width: 0; display: grid; transform-origin: 0 50%; } .tag small { font-weight: 800; font-size: 1.1em; line-height: 1.15; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  /* A longer amount gets smaller figures, but never runs out of its box. */
  strong { color: var(--marigold); font: 400 1em/1.08 var(--display); font-size: min(2.75em, calc((100cqw - var(--pic) - 2.4em) / (var(--n) * 0.66))); white-space: nowrap; }

  .desk { grid-area: desk; min-width: 0; height: 9.7em; display: flex; flex-direction: column; justify-content: center; gap: 0.75em; }
  .foot { display: flex; gap: 0.6em; }
  .raises { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.55em; padding-bottom: 0.3em; }
  .raise { --face: var(--parrot); min-width: 0; min-height: 44px; display: grid; align-content: center; justify-items: center; gap: 0.3em; padding: 0.3em 0.2em 0.2em; border-radius: 1em; background: var(--face); color: #fff; box-shadow: 0 0 0 0.17em #14110f, 0 0.42em 0 0.17em #14110f; transition: translate 70ms; touch-action: manipulation; }
  .r1 { --face: var(--marigold); color: #14110f; }  .r2 { --face: var(--rani); } .hit .r0 { --face: #178a4c; }
  .raise:active:not(:disabled) { translate: 0 0.3em; box-shadow: 0 0 0 0.17em #14110f, 0 0.1em 0 0.17em #14110f; } .raise:disabled { opacity: 0.4; } .sent:disabled { opacity: 1; } .busy { filter: brightness(1.2); translate: 0 0.2em; }
  .raise b { --size: 1.5em; font: 400 1em/1 var(--display); font-size: min(var(--size), calc((100cqw - 3.4em) / 3 / (var(--n) * 0.72))); white-space: nowrap; } .plus { display: flex; align-items: center; justify-content: center; gap: 0.15em; height: 2em; } .plus em { font: 400 1.4em/1 var(--display); } .plus .hand { width: 2.2em; }
  /* One note where there is one for this amount, else a small pile that makes it up. */
  .notes { --note: 3.6em; display: flex; } .notes i { flex: none; width: var(--note); } .notes i + i { margin-left: calc(0.34em - var(--note)); }
  .pass, .back { flex: none; display: flex; align-items: center; justify-content: center; gap: 0.5em; min-height: max(44px, 2.8em); padding: 0 1.2em; border-radius: 0.95em; background: #14110f; color: var(--cream); font-weight: 800; font-size: 1.05em; } .pass i { width: 1.1em; color: #ff8274; }
  .back { --face: var(--parrot); background: var(--face); align-self: center; font: 400 1.15em/1 var(--display); min-height: max(46px, 2.7em); box-shadow: 0 0 0 0.15em #14110f, 0 0.36em 0 0.15em #14110f; } .back i { width: 1.9em; }
  .say { display: flex; align-items: center; justify-content: center; gap: 0.5em; font: 400 1.3em/1.1 var(--display); text-shadow: 0 0.09em 0 #14110f; text-align: center; } .say i { width: 1.8em; flex: none; } .say.big { font-size: 2.3em; } .say.big i { width: 1.1em; } .proud i { animation: sway 1.4s ease-in-out infinite alternate; transform-origin: 50% 100%; } .proud i:last-child { animation-direction: alternate-reverse; }

  /* Tall phones: more room for the face, the money and the thumbs. */
  @container (min-height: 660px) and (max-aspect-ratio: 1 / 1) { .auction { --pic: 7.6em; gap: 0.9em; } .desk { height: 11.6em; } .raise b { --size: 1.65em; } .notes { --note: 4.1em; } }
  /* Sideways: the place on the left, the money and the buttons on the right. */
  :global(.wide) .auction { --pic: min(5em, 22cqh); column-gap: 1em; grid-template: auto minmax(0, 1fr) auto auto / minmax(0, 0.82fr) minmax(0, 1fr); grid-template-areas: 'head head' 'show best' 'show desk' 'fuse desk'; }
  :global(.wide) .best { align-self: stretch; } :global(.wide) .desk { height: 9em; }
  @keyframes sway { from { rotate: -12deg; } to { rotate: 12deg; } }
  @keyframes slam { from { scale: 2.6; opacity: 0; } }
</style>
