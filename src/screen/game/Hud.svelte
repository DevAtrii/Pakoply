<script lang="ts">
  import { tick, untrack } from 'svelte';
  import type { Auction, GameEvent, GameView, Reaction, TradeOffer } from '../../engine/types';
  import { SELL_MS, priceOf, rentFor } from '../../engine/game';
  import { project } from '../../engine/project';
  import { loop, play as sound } from '../../audio/mixer';
  import { cardById } from '../../content/cards';
  import { fairText, rupees } from '../../content/money';
  import type { Route } from '../../net/room';
  import './hud.css';
  import { DICE_SETTLE, MEHNGAI, SERIES, WHEEL_SPIN, colorOf, isLast, landsAt, lasts, type Spot, type Table } from './logic';
  import Big from './moments/Big.svelte';
  import CardShow from './moments/CardShow.svelte';
  import Dark from './moments/Dark.svelte';
  import Deal from './moments/Deal.svelte';
  import Duel, { type DuelState } from './moments/Duel.svelte';
  import Mehngai from './moments/Mehngai.svelte';
  import Neelami from './moments/Neelami.svelte';
  import Papers from './moments/Papers.svelte';
  import Popup from './moments/Popup.svelte';
  import Rent from './moments/Rent.svelte';
  import Total from './moments/Total.svelte';
  import Visitor from './moments/Visitor.svelte';
  import Wheel from './moments/Wheel.svelte';
  import Deed from './Deed.svelte';
  import Over from './Over.svelte';
  import { wantPainting } from './paintings.svelte';
  import { wantJoke } from '../../ui/jokes';
  import Paused from './Paused.svelte';
  import Reactions from './Reactions.svelte';
  import Strip from './Strip.svelte';
  import { pause } from './time';
  import TopBar from './TopBar.svelte';

  let { game, seats, nets, live, code, again, lobby }: {
    game: GameView;
    seats: { id: string; online: boolean; admin: boolean }[];
    nets: Record<string, { rtt: number | null; route: Route }>;
    /** True when no events are playing, so `game` is exactly how things stand. */
    live: boolean;
    code: string;
    /** Not used: a deed shows the rent as it will be after the event, which only this component knows. */
    rentOf?: (place: string) => number;
    again: () => void;
    lobby: () => void;
  } = $props();

  /** What the strips show. It takes each event at the exact moment its picture lands, then meets `game` again. */
  let shown = $state.raw(untrack(() => game));
  let scene = $state.raw<{ id: number; event: GameEvent; at: Spot; kept: boolean; rise: number } | null>(null);
  /** The place somebody stands on and may buy. */
  let sale = $state.raw<{ who: string; place: string; price: number; at: Spot } | null>(null);
  let duel = $state.raw<DuelState | null>(null);
  let deal = $state.raw<TradeOffer | null>(null);
  let dealEnd = $state<Extract<GameEvent, { e: 'offerEnd' }>['how'] | null>(null);
  let auction = $state.raw<Auction | null>(null);
  let auctionEnd = $state<Extract<GameEvent, { e: 'auctionEnd' }>['how'] | null>(null);
  let auctionLeft = $state(0);
  /** The dice are in the air. */
  let rolling = $state(false);
  let over = $state(false);
  let fresh = $state(false);
  let moods = $state.raw<Record<string, 'hurt' | 'happy' | 'jump'>>({});
  let floats = $state.raw<{ id: number; amount: number; at: Spot }[]>([]);
  let left = $state(untrack(() => game.left));
  let dealLeft = $state(0);

  let root: HTMLElement;
  let top: HTMLElement;
  let rail: HTMLElement;
  let air: Reactions;
  let stall = $state<Neelami>();
  const strips = $state<Record<string, HTMLElement>>({});
  let count = 0;
  let railHigh = $state(0);
  let topHigh = $state(0);

  const table: Table = {
    player: (id) => shown.players.find((player) => player.id === id) ?? shown.players[0],
    color: (id) => colorOf(table.player(id)),
    rentOf: (place, buyer) => {
      const then = scene ? project(shown, scene.event) : shown;
      return rentFor(buyer ? project(then, { e: 'bought', who: buyer, place, price: 0 }) : then, place);
    },
    priceOf: (place) => priceOf(shown, place),
    fair: (text) => fairText(text, shown.rules.startMoney),
  };
  /** Selling the new place on is all that is left to do, so the game moves on by itself soon. */
  const selling = $derived(live && !scene && !game.trade && !game.auction && game.ask.ask === 'end' && !!game.ask.sell && !game.ask.upgrades.length && !game.ask.qabza.length);
  let sellLeft = $state(0);
  $effect(() => {
    if (selling) sellLeft = SELL_MS;
  });
  const online = (id: string) => seats.find((seat) => seat.id === id)?.online ?? true;
  const current = $derived(shown.players[shown.turn]);
  /** Whose strip is lit: in an auction, whoever leads. */
  const lit = $derived(auction ? auction.best?.who : current?.id);
  const darkFor = $derived(shown.darkUntil !== null ? Math.max(1, shown.darkUntil - shown.round) : null);

  function spot(id: string): Spot {
    if (!root) return { x: 0, y: 0 }; // The game was left in the middle of a moment.
    const box = strips[id]?.getBoundingClientRect();
    const home = root.getBoundingClientRect();
    return box ? { x: box.x + box.width / 2 - home.x, y: box.y - home.y } : { x: home.width / 2, y: home.height };
  }

  // ---- Keeping up with the real state ----

  let running = 0;
  function meet() {
    shown = game;
    deal = game.trade;
    dealEnd = null;
    auction = game.auction ?? null;
    auctionEnd = null;
    duel = game.ask.ask === 'duel' ? { who: game.ask.who, owner: game.ask.owner, place: game.ask.place, rolls: game.ask.rolls, won: null } : null;
    over = game.ranking !== null;
  }
  untrack(meet); // A reload can land in the middle of a deal, a Qabza or the end.
  $effect(() => {
    void game;
    if (live) untrack(() => !running && meet());
  });

  $effect(() => {
    const ask = live && !scene && !game.trade && !game.auction && game.ask.ask === 'buy' ? game.ask : null;
    if (ask) untrack(() => sale?.place !== ask.place && (sale = { who: ask.who, place: ask.place, price: ask.price, at: spot(ask.who) }));
    else if (live || scene) sale = null; // In between, it waits for the stamp or for the end of a pause.
  });
  $effect(() =>
    game.tiles.forEach((tile) => {
      if (tile.kind !== 'place') return;
      wantPainting(tile.place);
      void wantJoke(tile.place).catch(() => {}); // Without it the painting just stays still.
    }),
  );

  // ---- Clocks ----

  $effect(() => {
    left = game.left;
  });
  $effect(() => {
    if (game.trade) dealLeft = game.trade.left;
  });
  $effect(() => {
    if (game.auction) auctionLeft = game.auction.left;
  });
  $effect(() => {
    if (game.paused || over) return;
    let before = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      if (auction) {
        // The rules only count while nothing else is being shown.
        if (!auctionEnd && live) auctionLeft = Math.max(0, auctionLeft - (now - before));
      } else if (deal) {
        if (!dealEnd) dealLeft = Math.max(0, dealLeft - (now - before));
      } else {
        if (left !== null) left = Math.max(0, left - (now - before));
        if (selling) sellLeft = Math.max(0, sellLeft - (now - before));
      }
      before = now;
    }, 200);
    return () => clearInterval(timer);
  });
  const lastMinute = $derived(isLast(left) && !game.paused && !over && !deal && !auction);
  $effect(() => {
    if (lastMinute) return loop('clock');
  });

  // ---- Moments ----

  function mood(id: string, now: 'hurt' | 'happy' | 'jump', ms = 1100) {
    moods = { ...moods, [id]: now };
    setTimeout(() => {
      if (moods[id] === now) moods = Object.fromEntries(Object.entries(moods).filter(([key]) => key !== id));
    }, ms);
  }
  /** An amount rising from a strip. It lives on its own, so many players can pay at once. */
  function float(id: string, amount: number) {
    const item = { id: (count += 1), amount, at: spot(id) };
    floats = [...floats, item];
    mood(id, amount > 0 ? 'happy' : 'hurt', 900);
    setTimeout(() => (floats = floats.filter((other) => other !== item)), 1250);
  }

  /** Sounds, in step with the drawings. The board plays the ones it can see: dice, driving, gates, stamps, buildings, locks and the power cut. */
  function hear(event: GameEvent): void {
    switch (event.e) {
      case 'start': return sound('start');
      case 'turn': return sound('turn');
      case 'dice': return event.total >= 11 ? sound('bigroll') : undefined;
      case 'skipped': return sound('close');
      case 'missed': return sound('drain', { gain: 0.6 });
      case 'bank':
        if (event.amount > 0) return sound(event.amount >= 1000 ? 'cash-slam' : 'coins', { delay: 0.15 });
        return event.why === 'committee' ? sound('coins', { gain: 0.5, pitch: 0.9 }) : sound('thud', { delay: 0.1 });
      case 'pay': return sound('riffle', { gain: lasts(event) === SERIES ? 0.6 : 1 });
      case 'rent': {
        const slam = landsAt(event) / 1000;
        sound('note-rip', { delay: 0.1 });
        if (event.size !== 'small') sound('drain', { delay: 0.3 });
        if (event.size === 'tabahi') sound('tabahi', { delay: 0.55 });
        sound('riffle', { delay: slam * 0.7 });
        sound('cash-slam', { delay: slam + 0.75, gain: event.size === 'small' ? 0.6 : 1 });
        if (event.streak > 1) sound(event.streak === 2 ? 'streak1' : event.streak === 3 ? 'streak2' : 'streak3', { delay: 0.95 });
        return;
      }
      case 'noRent': return sound(event.why === 'dark' || event.why === 'bijli' ? 'power-off' : 'confirm', { gain: 0.6 });
      case 'card': return sound('card', { delay: 0.4 });
      case 'special':
        if (event.special === 'chai') return sound('chai');
        if (event.special === 'naka') return sound('whistle', { delay: 0.15 });
        if (event.special === 'rishta') return sound('bangles', { delay: 0.1 });
        return event.special === 'committee' ? sound('open') : undefined;
      case 'paper':
        sound('paper', { delay: 1.1 });
        return sound(event.result === 'free' ? 'confirm' : event.result === 'fine' ? 'error' : 'whistle', { delay: 1.45 });
      case 'committee': return sound('wheel-stop', { delay: WHEEL_SPIN / 1000 }); // The turning itself is heard from the wheel.
      case 'mehngai':
        if (!event.first) {
          sound('whoosh', { delay: 0.2, pitch: 1.3, gain: 0.5 });
          return sound('hop', { delay: MEHNGAI.again / 1000, pitch: 1.7 });
        }
        sound('thud', { delay: 0.3 });
        MEHNGAI.strokes.forEach((at, i) => {
          sound('whoosh', { delay: at / 1000, pitch: 0.7 + i * 0.13, gain: 0.7 });
          if (i) sound('hop', { delay: at / 1000 + 0.06, pitch: 1.3 + i * 0.16 }); // A button goes.
        });
        sound('drain', { delay: MEHNGAI.release / 1000, pitch: 1.35 });
        return sound('wallet-sob', { delay: MEHNGAI.release / 1000 + 0.5, gain: 0.7 });
      case 'cityFull': return sound('cityfull');
      case 'qabza': return sound('qabza');
      case 'duelRoll': return sound('land');
      case 'offer':
        sound('freeze');
        return sound('offer', { delay: 0.6 });
      case 'offerEnd': return sound(event.how === 'done' ? 'handshake' : event.how === 'refused' ? 'reject' : 'close');
      case 'auction':
        sound('taali', { gain: 0.8 });
        sound('whoosh', { delay: 0.75, pitch: 1.2, gain: 0.7 });
        sound('hammer', { delay: 1.15, pitch: 1.15, gain: 0.7 });
        return sound('hammer', { delay: 1.4, pitch: 1.15, gain: 0.8 });
      case 'auctionEnd':
        if (event.how === 'withdrawn') return sound('close');
        if (event.how === 'nobody') return sound('crow', { delay: 0.5 });
        sound('hammer', { delay: 0.36 });
        sound('stamp', { delay: 0.56 });
        sound('cheer', { delay: 0.7 });
        sound('riffle', { delay: 1.1 });
        return sound('whoosh', { delay: 1.75 });
      case 'broke': return sound('wallet-sob');
      case 'bankrupt':
        if (event.left) return sound('leave');
        sound('shutter');
        return sound('sad', { delay: 0.7 });
      case 'fiveLeft': return sound('clock');
      case 'over':
        sound('victory', { delay: 0.6 });
        return sound('cheer', { delay: 1.2 });
    }
  }

  /** Everything that starts together with a moment. */
  function begin(event: GameEvent) {
    switch (event.e) {
      case 'turn':
        fresh = true;
        mood(event.who, 'jump', 700);
        break;
      case 'bank':
        float(event.who, event.amount);
        break;
      case 'pay':
        float(event.from, -event.amount);
        setTimeout(() => float(event.to, event.amount), 180);
        break;
      case 'rent':
        mood(event.from, 'hurt', 1200);
        setTimeout(() => mood(event.to, 'happy', 1500), 350);
        break;
      case 'qabza':
        duel = { who: event.who, owner: event.owner, place: event.place, rolls: { [event.who]: null, [event.owner]: null }, won: null };
        break;
      case 'duelRoll':
        if (duel) duel = { ...duel, rolls: { ...duel.rolls, [event.who]: event.roll } };
        break;
      case 'qabzaEnd':
        duel = { who: event.who, owner: event.owner, place: event.place, rolls: event.rolls, won: event.won };
        break;
      case 'offer':
        deal = event.trade;
        dealEnd = null;
        dealLeft = event.trade.left;
        break;
      case 'offerEnd':
        deal = event.trade;
        dealEnd = event.how;
        break;
      case 'auction':
        auction = event.auction;
        auctionEnd = null;
        auctionLeft = event.auction.left;
        break;
      case 'auctionEnd': {
        const { from, best } = (auction = event.auction);
        auctionEnd = event.how;
        if (event.how !== 'sold' || !best) break;
        setTimeout(() => {
          float(best.who, -best.amount);
          mood(best.who, 'jump', 900); // They paid, but they are the happy one.
          setTimeout(() => float(from, best.amount), 250);
        }, landsAt(event));
        break;
      }
      case 'over':
        shown = project(shown, event);
        over = true;
        break;
    }
  }
  function finish(event: GameEvent) {
    fresh = false;
    if (event.e === 'qabzaEnd') duel = null;
    if (event.e === 'offerEnd') deal = dealEnd = null;
    if (event.e === 'auctionEnd') auction = auctionEnd = null;
  }

  async function run(event: GameEvent, settled?: Promise<unknown>): Promise<void> {
    if (event.e === 'dice') {
      rolling = true;
      await Promise.race([settled ?? pause(DICE_SETTLE), pause(settled ? 6500 : DICE_SETTLE)]);
      await pause(document.hidden ? 0 : 250); // First the dice themselves, then what they add up to.
      rolling = false;
    }
    const long = document.hidden ? 0 : lasts(event);
    let landed = false;
    const land = () => {
      if (!landed) shown = project(shown, event);
      landed = true;
    };
    const timer = setTimeout(land, landsAt(event));
    if (long) {
      const kept = 'place' in event && sale?.place === event.place;
      scene = { id: (count += 1), event, at: spot('who' in event ? event.who : ''), kept, rise: shown.rise ?? 0 };
      begin(event);
      hear(event);
      await pause(long);
      scene = null;
      finish(event);
    } else if (lasts(event)) {
      // Nobody is looking: go straight to how it ends.
      begin(event);
      finish(event);
    }
    clearTimeout(timer);
    land();
  }

  /** Bids come fast and nothing waits for them. The new leader may already be known from `game`, or even a later one. */
  function bid({ who, amount, auction: now }: Extract<GameEvent, { e: 'bid' }>) {
    if (auctionEnd || !auction) return;
    if (amount > (auction.best?.amount ?? 0)) {
      auction = now;
      auctionLeft = now.left;
    }
    if (document.hidden) return;
    stall?.bid(who, amount);
    mood(who, 'jump', 700);
  }

  let line: Promise<void> = Promise.resolve();
  /**
   * Shows one event and resolves when it is over. Events wait for each other.
   * `settled`: for 'dice' only, a promise that the dice on the board lie still. The total appears then.
   */
  export function play(event: GameEvent, settled?: Promise<unknown>): Promise<void> {
    if (event.e === 'bid') {
      bid(event);
      return Promise.resolve();
    }
    running += 1;
    const mine = line.then(() => run(event, settled)).finally(() => {
      running -= 1;
      if (!running && live) meet();
    });
    line = mine.catch(() => {});
    return mine;
  }

  /** The part of the screen under the signs and strips, in pixels. */
  export function insets(): { top: number; right: number; bottom: number; left: number } {
    // Offsets, because the signs may be out of sight for a moment.
    return { top: top.offsetTop + top.offsetHeight, right: 0, bottom: root.clientHeight - rail.offsetTop, left: 0 };
  }

  /** Something thrown by `who` at the player whose turn it is, or at the auctioneer. */
  export function react(who: string, what: Reaction): void {
    const home = root.getBoundingClientRect();
    if (over) return air.send(what, { x: home.width * 0.75, y: home.height }, { x: home.width * 0.25, y: home.height * 0.45 }, home.height);
    air.send(what, spot(who), stall?.face() ?? spot(current?.id ?? ''), home.height);
  }

  $effect(() => {
    if (over) void tick().then(() => root.querySelector<HTMLElement>('[data-nav]')?.focus({ preventScroll: true }));
  });
  const levels = $derived(Object.fromEntries(Object.entries(shown.deeds).map(([place, deed]) => [place, deed.level])));
  const event = $derived(scene?.event);
  const here = $derived(shown.players.filter((player) => !player.out).map(({ id }) => id));
</script>

<div class={['hud', { bidding: auction }]} bind:this={root} style="--rail: {railHigh}px; --head: {topHigh}px; --n: {shown.players.length}; --half: {shown.players.length > 4 ? Math.ceil(shown.players.length / 2) : shown.players.length}">
  <div class={['top', { away: auction }]} bind:this={top} bind:clientHeight={topHigh}>
    <TopBar hurry={selling ? sellLeft / SELL_MS : null} player={current} {fresh} {rolling} ask={live && !scene ? game.ask : null} round={shown.round} rise={shown.rise ?? 0} {left} {code} dark={darkFor} offline={current ? !online(current.id) : false} />
  </div>

  <div class="rail" role="list" bind:this={rail} bind:clientHeight={railHigh}>
    {#each shown.players as player (player.id)}
      <div class="seat" bind:this={strips[player.id]}>
        <Strip {player} now={player.id === lit} deeds={shown.deeds} online={online(player.id)} net={nets[player.id]} lined={game.lined?.includes(player.id) ?? false} mood={moods[player.id] ?? null} />
      </div>
    {/each}
  </div>

  {#each floats as { id, amount, at } (id)}
    <span class={['h-word h-money float', { minus: amount < 0 }]} style="left: {at.x}px; top: {at.y}px" aria-hidden="true">{amount > 0 ? '+' : '-'}{rupees(amount).slice(3)}</span>
  {/each}

  {#if lastMinute}<i class="edge"></i>{/if}

  {#if auction}<Neelami bind:this={stall} {auction} left={auctionLeft} end={auctionEnd} game={shown} {table} paused={game.paused} />{/if}

  <div class="stage">
    {#key scene?.id}
      {#if scene && event}
        {#if event.e === 'dice'}<div class="result"><Total {event} color={table.color(event.who)} /></div>
        {:else if event.e === 'rent'}<div class={event.size === 'tabahi' ? 'middle' : 'low'}><Rent {event} {table} /></div>
        {:else if event.e === 'card'}<div class="middle"><CardShow id={cardById(event.card).id} {table} /></div>
        {:else if event.e === 'paper'}<div class="low"><Papers {event} {table} /></div>
        {:else if event.e === 'dark'}<Dark on={event.on} />
        {:else if event.e === 'committee'}<div class="middle"><Wheel {event} {table} players={here} /></div>
        {:else if event.e === 'mehngai'}<div class={{ puff: !event.first }}><Mehngai {event} from={scene.rise} {table} players={here} /></div>
        {:else if event.e === 'special' && event.special !== 'loadshedding'}<div class="corner"><Visitor special={event.special} /></div>
        {:else if event.e === 'start' || event.e === 'cityFull' || event.e === 'fiveLeft' || (event.e === 'bankrupt' && !event.left)}<Big {event} {table} places={Object.keys(shown.deeds)} />
        {:else if event.e === 'bought' || event.e === 'skipped' || event.e === 'upgrade' || event.e === 'sold' || event.e === 'gate' || event.e === 'missed' || event.e === 'noRent' || event.e === 'broke' || event.e === 'bankrupt'}
          <div class="pop" style="--x: {scene.at.x}px"><Popup {event} {table} kept={scene.kept} /></div>
        {/if}
      {/if}
    {/key}
    {#if sale && !over}<div class="pop" style="--x: {sale.at.x}px"><div class="sale"><Deed place={sale.place} price={sale.price} rent={table.rentOf(sale.place, sale.who)} /></div></div>{/if}
    {#if duel}<Duel {duel} {table} />{/if}
    {#if deal}<Deal trade={deal} left={dealLeft} end={dealEnd} {table} {levels} />{/if}
  </div>

  {#if over}<Over game={shown} {again} {lobby} />{/if}
  <Reactions bind:this={air} />
  {#if game.paused && !over}<Paused />{/if}
</div>

<style>
  .hud { --row: var(--n); position: absolute; inset: 0; isolation: isolate; overflow: hidden; pointer-events: none; display: flex; flex-direction: column; justify-content: space-between; font-size: calc(clamp(10px, 1.45vmin + 0.35vw, 64px) * var(--scale, 1)); user-select: none; padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left); }
  .top { position: relative; z-index: 2; container-type: inline-size; transition: translate 0.3s; } .away { translate: 0 -130%; }
  .rail { position: relative; z-index: 2; --gap: 0.55em; --cols: var(--n); --w: calc((100vw - 1.4em - (var(--cols) - 1) * var(--gap)) / var(--cols)); display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5em var(--gap); padding: 0 0.7em 0.6em; }
  .seat { width: min(var(--w), 18em); }
  /* Moments never grow past the screen, even with the largest text setting. */
  .stage { position: absolute; inset: 0; z-index: 3; font-size: min(1em, 2.3vmin); }
  .low, .middle, .corner, .pop { position: absolute; display: flex; flex-direction: column; align-items: center; }
  .low { left: 0; right: 0; bottom: calc(var(--rail) + 1em); }
  .middle { inset: 0; justify-content: center; }
  /* The dice end up in the middle, as tall as half the board. Their total goes below them, or above when the screen is upright. */
  .result { position: absolute; left: 0; right: 0; bottom: calc(var(--rail) - 2.8em); display: flex; justify-content: center; font-size: min(1.06em, calc(((100vh - var(--head) - var(--rail)) * 0.23 + 2.8em) / 11)); }
  .corner { left: 1.2em; bottom: calc(var(--rail) + 0.4em); }
  .pop { left: clamp(12em, var(--x), calc(100% - 12em)); bottom: calc(var(--rail) + 0.6em); translate: -50%; }
  .puff { position: absolute; right: 1.2em; top: calc(var(--head) + 0.4em); }
  .sale { animation: h-rise 0.4s cubic-bezier(0.2, 1.3, 0.4, 1); }
  .float { position: absolute; z-index: 4; font-size: min(2.3em, calc(100vw / var(--row) / 5.2)); translate: -50% -100%; color: #ffe36b; --side: #11713c; animation: float 1.2s ease-out forwards; } .minus { color: #fff; --side: var(--vermilion); }
  @keyframes float { from { transform: translateY(1em) scale(0.4); opacity: 0; } 22% { transform: translateY(-0.2em) scale(1.2); opacity: 1; } 75% { transform: translateY(-0.9em); opacity: 1; } to { transform: translateY(-1.5em); opacity: 0; } }
  .edge { position: absolute; inset: 0; border: 0.55em solid var(--vermilion); animation: edge 1s ease-in-out infinite; } @keyframes edge { 0%, 100% { opacity: 0.25; } 14% { opacity: 1; } }
  @media (max-aspect-ratio: 1/1) { .stage { font-size: min(1em, 2.3vmin, 1.35vh); } .hud { --row: var(--half); } .rail { --cols: var(--half); } .result { top: calc(var(--head) + 0.6em); bottom: auto; font-size: 1.3em; } }
</style>
