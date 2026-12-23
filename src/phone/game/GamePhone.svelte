<script lang="ts">
  import { untrack, type Snippet } from 'svelte';
  import { loop, play } from '../../audio/mixer';
  import { artOf, type Clarity, type TileLook } from '../../content/art';
  import { wantJoke } from '../../ui/jokes';
  import { SELL_MS, inGame, priceOf } from '../../engine/game';
  import type { Action, Auction, GameEvent, GameView, Player, Reaction } from '../../engine/types';
  import MiniBoard from '../../ui/MiniBoard.svelte';
  import Counter from '../../ui/money/Counter.svelte';
  import GetEffect from '../../ui/money/GetEffect.svelte';
  import PayEffect from '../../ui/money/PayEffect.svelte';
  import Purse from '../../ui/money/Purse.svelte';
  import type { ArtId } from './art';
  import Art from './Art.svelte';
  import AskBuy from './AskBuy.svelte';
  import AskDuel from './AskDuel.svelte';
  import AskEnd from './AskEnd.svelte';
  import AskPaper from './AskPaper.svelte';
  import AskPick from './AskPick.svelte';
  import AskRaise from './AskRaise.svelte';
  import AskRoll from './AskRoll.svelte';
  import AuctionMake from './AuctionMake.svelte';
  import AuctionView from './AuctionView.svelte';
  import Broke from './Broke.svelte';
  import Hand from './Hand.svelte';
  import { tradeLine } from './line.svelte';
  import { askedOf, buzzFor, cityAt, clockText, decisionKey, handOf, outbid, playerOf, sheetStands, tradeRoom, type Sheet } from './logic';
  import Mehngai from './Mehngai.svelte';
  import Mine from './Mine.svelte';
  import Now from './Now.svelte';
  import OfferMake from './OfferMake.svelte';
  import Over from './Over.svelte';
  import Reactions from './Reactions.svelte';
  import Rider from './Rider.svelte';
  import Theirs from './Theirs.svelte';
  import TradeMake from './TradeMake.svelte';
  import TradeView from './TradeView.svelte';

  /** A player's whole game on the phone. It fills the box it is given and lays itself out for that box, upright or sideways. */
  let { game, you, live, event, admin, boardOnPhones, send, react, touch, rentOf, upgradePrice, sellValue, look = 'art', clarity = 'calm', road = 100, sound = false, bar }: {
    game: GameView;
    you: string;
    /** False while the TV is still showing something. There are no buttons then. */
    live: boolean;
    event: GameEvent | null;
    admin: boolean;
    boardOnPhones: boolean;
    send: (action: Action) => void;
    react: (what: Reaction) => void;
    touch: (name: string) => void;
    rentOf: (place: string) => number;
    upgradePrice: (place: string) => number;
    sellValue: (place: string) => number;
    /** How the board shows its places. The cards on the phone always try the painting. */
    look?: TileLook;
    /** How loud the scenery is on this phone's board. */
    clarity?: Clarity;
    /** How wide the road is on this phone's board, 100 is normal. */
    road?: number;
    /** The board on this phone also makes its sounds. For games without a TV in the room. */
    sound?: boolean;
    /** Room for the caller's own small buttons, at the end of the top line. */
    bar?: Snippet;
  } = $props();

  let width = $state(0);
  let height = $state(0);
  const wide = $derived(width > height * 1.15);
  /** Too low for the wallet, so the top line shows the money instead. */
  const low = $derived(height < (wide ? 480 : 520));

  /** Upright but very low, as on a small phone when the caller shows its own buttons around the game. */
  const short = $derived(!wide && height < 460);

  const me = $derived(playerOf(game, you));
  const ask = $derived(askedOf(game, you));
  /** Both phones of a Qabza keep the duel on show until it is decided. */
  const duel = $derived.by(() => {
    if (event?.e === 'qabzaEnd' && you in event.rolls) return { rival: event.who === you ? event.owner : event.who, place: event.place, rolls: event.rolls, won: event.won === (event.who === you) };
    if (ask?.ask !== 'duel' || (event && event.e !== 'duelRoll')) return null;
    return { rival: ask.who === you ? ask.owner : ask.who, place: ask.place, rolls: ask.rolls, won: null };
  });
  /** One auction is one picture from the first call to the result, with every bid in between. */
  const sale = $derived(event?.e === 'auction' || event?.e === 'bid' || event?.e === 'auctionEnd' ? event.auction : event ? null : (game.auction ?? null));
  /** The TV does not stop for a bid, so the phones do not either. */
  const open = $derived(live || event?.e === 'bid');
  const mode = $derived(
    sale && !me?.out && !game.paused ? 'auction'
    : event && !duel ? (me?.out && event.e !== 'over' ? 'out' : 'watch')
    : game.ranking ? 'over'
    : me?.out ? 'out'
    : duel ? 'duel'
    : game.paused ? 'paused'
    : game.trade ? 'trade'
    : live && ask ? 'ask'
    : 'watch',
  );

  /* One tap is one action: the buttons lock until the game has moved on, or until the message was clearly lost. */
  const LOST_AFTER = 4000;
  let lock = $state<string | null>(null);
  let unlock: ReturnType<typeof setTimeout> | undefined;
  const key = $derived(decisionKey(game, you));
  const sent = $derived(lock === key);
  $effect(() => {
    if (!open) lock = null;
  });
  $effect(() => () => clearTimeout(unlock));
  function act(action: Action) {
    if (!open || sent) return;
    lock = key;
    clearTimeout(unlock);
    unlock = setTimeout(() => (lock = null), LOST_AFTER);
    navigator.vibrate?.(15);
    send(action);
  }

  /* Trading. It can be asked for at any time, so it does not wait for `live` and does not lock anything. */
  const room = $derived(tradeRoom(game, you));
  const started = $derived((event?.e === 'offer' && event.trade.from === you) || (event?.e === 'auction' && event.auction.from === you) || game.trade?.from === you || game.auction?.from === you);
  const line = tradeLine(() => game.lined?.includes(you) ?? false, () => started, (action) => send(action));
  /** The last one is on top. Back takes one away. */
  let sheets = $state.raw<Sheet[]>([]);
  const sheet = $derived<Sheet | undefined>(sheets.at(-1));
  const go = (next: Sheet) => (sheets = [...sheets, next]);
  const back = () => (sheets = sheets.slice(0, -1));
  const close = () => (sheets = []);
  $effect(() => {
    if (sheet && !sheetStands(game, you, sheet)) back();
  });
  function start(action: Action) {
    navigator.vibrate?.(15);
    close();
    line.ask(action);
  }
  const ours = $derived(mode === 'trade' && (game.trade!.from === you || game.trade!.to === you));
  /** The sheet stays as it is while the game goes on, but it never covers a question that is not about this player's own plans. */
  const sheeted = $derived(!!sheet && !!me && (mode === 'watch' || mode === 'ask' || (mode === 'trade' && !ours)));
  /** The turn came while a sheet was open. */
  let called = $state(false);
  $effect(() => {
    if (mode !== 'ask') called = false;
    else if (untrack(() => sheet)) called = true;
  });
  $effect(() => {
    if (!sheet) called = false;
  });
  /** Just bought. Sideways its two ways to sell need the whole width. */
  const fresh = $derived(mode === 'ask' && ask?.ask === 'end' && !!ask.sell);
  /** Only selling is left to choose, and the TV does not wait long for that. It counts on while a sheet covers the question. */
  const selling = $derived(mode === 'ask' && ask?.ask === 'end' && !ask.upgrades.length && !ask.qabza.length);
  let runs = $state.raw<{ by: number; of: number } | null>(null);
  $effect.pre(() => {
    runs = selling ? { by: performance.now() + SELL_MS, of: SELL_MS } : null;
  });
  const alone = $derived(sheeted || ours || mode === 'auction' || (wide && fresh));
  const canReact = $derived(mode === 'watch' || mode === 'out' || mode === 'over' || mode === 'paused' || (mode === 'trade' && !alone));

  /** `cards` is only there upright while a question takes the place of the hand. */
  let tab = $state<'main' | 'cards' | 'board'>('main');
  $effect(() => {
    if (mode === 'ask' || mode === 'trade' || mode === 'duel' || mode === 'over' || mode === 'auction') tab = 'main';
    else if (untrack(() => tab) === 'cards') tab = 'main';
  });
  const showCards = $derived(tab === 'cards' && mode === 'ask' && !wide);
  /** Nothing to hold or decide any more, so sideways the reactions take the place of the hand. */
  const idle = $derived(mode === 'over' || mode === 'out' || mode === 'paused' || !me);
  /** Upright, the question has a tab of its own beside the hand. */
  const turn = $derived(mode === 'ask' && !wide);
  const showBoard = $derived(boardOnPhones && tab === 'board' && !alone);

  /* What happened to you: buzz, sound, and the big money effects. */
  interface RentShow {
    kind: 'pay' | 'get';
    event: Extract<GameEvent, { e: 'rent' }>;
    before: number;
    other: Player;
  }
  let rent = $state.raw<RentShow | null>(null);
  /** Rent brings its own sound, so the counter keeps quiet when the balance follows. */
  let hush = $state(false);
  /** All rents went up for the first time. It only plays while there is nothing to press. */
  let mehngai = $state.raw<Extract<GameEvent, { e: 'mehngai' }> | null>(null);
  $effect(() => {
    if (mode !== 'watch' && mode !== 'out') mehngai = null;
  });
  let seen: GameEvent | null = null;
  let lastSale: Auction | null = null;
  $effect(() => {
    if (event === seen) return;
    const last = seen;
    seen = event;
    if (last?.e === 'rent') setTimeout(() => (hush = false), 1200);
    if (!event) return;
    const buzz = buzzFor(event, you, lastSale);
    if (buzz) navigator.vibrate?.(buzz);
    if (event.e === 'mehngai' && event.first) mehngai = event;
    if (event.e === 'move' && event.who === you) fetchArt(event.to);
    if (event.e === 'rent' && (event.from === you || event.to === you)) {
      const other = playerOf(game, event.from === you ? event.to : event.from);
      hush = true;
      if (other && me) rent = { kind: event.from === you ? 'pay' : 'get', event, before: me.money, other };
    } else ring(event);
    if ('auction' in event) lastSale = event.auction;
  });
  /** The painting should be there the moment the buy card opens. */
  function fetchArt(tile: number) {
    const spot = game.tiles[tile];
    if (spot?.kind !== 'place') return;
    new Image().src = artOf(spot.place);
    void wantJoke(spot.place).catch(() => {});
  }
  function ring(event: GameEvent) {
    if (event.e === 'turn' && event.who === you) play('turn');
    else if (event.e === 'offer' && event.trade.to === you) play('offer');
    else if (event.e === 'auction' && event.auction.from !== you) play('offer');
    else if (event.e === 'bid') event.who === you ? play('cash-slam', { gain: 0.6 }) : outbid(lastSale, event.auction, you) && play('thud');
    else if (event.e === 'auctionEnd' && (event.auction.from === you || event.auction.best?.who === you)) play(event.how === 'sold' ? 'hammer' : 'reject');
    else if (event.e === 'offerEnd' && (event.trade.from === you || event.trade.to === you)) play(event.how === 'done' ? 'handshake' : 'reject');
    else if (event.e === 'qabza' && event.owner === you) play('qabza');
    else if (event.e === 'cityFull' && event.who === you) play('cityfull');
    else if (event.e === 'bankrupt' && event.who === you) play('sad');
    else if (event.e === 'over' && event.ranking[0]?.id === you) play('victory');
    else if ((event.e === 'bank' && event.who === you) || (event.e === 'pay' && (event.from === you || event.to === you))) play((event.e === 'bank' ? event.amount > 0 : event.to === you) ? 'riffle' : 'note-rip');
  }
  $effect(() => {
    if (!rent) return;
    // Longer than any effect. A broken picture must never cover the buttons for good.
    const timer = setTimeout(() => (rent = null), 3200);
    return () => clearTimeout(timer);
  });
  const owes = $derived(mode === 'ask' && ask?.ask === 'raise');
  $effect(() => (owes ? loop('heartbeat', { gain: 0.6 }) : undefined));

  /* The clock on the host counts. This only keeps the last minutes smooth. */
  let left = $state<number | null>(null);
  $effect(() => {
    left = game.left;
    if (game.left === null || !live || game.trade || game.auction) return;
    const until = performance.now() + game.left;
    const timer = setInterval(() => (left = Math.max(0, until - performance.now())), 500);
    return () => clearInterval(timer);
  });

  const worth = (place: string) => priceOf(game, place) + (game.deeds[place]?.level ?? 0) * upgradePrice(place);
  const waiting = $derived<ArtId[]>(me && !me.out ? [...(me.wait ? ['wait' as const] : []), ...(me.freeRent ? ['free' as const] : []), ...(me.hostVisitor ? ['chai' as const] : []), ...(me.noRent || game.darkUntil !== null ? ['loadshedding' as const] : [])] : []);
  const myPlaces = $derived(handOf(game, you).flatMap(({ mine }) => mine));
</script>

{#snippet strip()}
  <div class="strip">
    {#if me}
      <Rider player={me} size="2.7em" />
      {#if (mode === 'watch' && !low && !showBoard) || mode === 'over'}<b class="name">{me.name}</b>{:else}<span class="money"><Counter value={me.money} quiet={hush} /></span>{/if}
    {/if}
    <span class="signs">{#each waiting as sign (sign)}<i><Art id={sign} /></i>{/each}</span>
    {#if left !== null && mode !== 'over'}<span class={['clock', { late: left <= 300_000 }]}><i><Art id="clock" /></i>{clockText(left)}</span>{/if}
    {@render bar?.()}
  </div>
{/snippet}

{#snippet main()}
  {#if sheeted && sheet && me}
    {#if called}<button class="called" onclick={close}><i><Art id="dice" /></i>Your turn!</button>{/if}
    {#if sheet.on === 'mine'}<Mine {game} place={sheet.place} {rentOf} {room} {line} onall={(place) => go({ on: 'all', place })} onone={(place) => go({ on: 'one', place })} {close} />
    {:else if sheet.on === 'all'}<AuctionMake {game} {me} place={sheet.place} {rentOf} worth={worth(sheet.place)} {start} {back} />
    {:else if sheet.on === 'one'}<TradeMake {game} {me} place={sheet.place} valueOf={worth} {start} close={back} />
    {:else if sheet.on === 'theirs'}<Theirs {game} {you} who={playerOf(game, sheet.who)!} valueOf={worth} onother={(who) => (sheets = [{ on: 'theirs', who }])} onplace={(place) => go({ on: 'buy', place })} {close} />
    {:else}<OfferMake {game} {me} place={sheet.place} {rentOf} worth={worth(sheet.place)} {room} {line} {start} {back} />{/if}
  {:else if mode === 'auction' && sale}
    <AuctionView {game} auction={sale} ended={event?.e === 'auctionEnd' ? event.how : null} {you} live={open} rent={rentOf(sale.place)} {sent} {act} {react} />
  {:else if mode === 'over'}<Over {game} {you} />
  {:else if mode === 'out' && me}<Broke {me} />
  {:else if mode === 'duel' && duel && me}
    <AskDuel {me} rival={playerOf(game, duel.rival)!} place={duel.place} rolls={duel.rolls} won={duel.won} skin={game.dice[cityAt(game, me.tile)]} canThrow={live} {sent} onthrow={() => act({ a: 'roll' })} />
  {:else if mode === 'paused'}
    <section class="paused"><i><Art id="pause" /></i><h1>Paused</h1><p>{admin ? 'You can start it again' : 'The host stopped the game'}</p></section>
  {:else if mode === 'trade' && game.trade}
    <TradeView {game} trade={game.trade} {you} {live} valueOf={worth} {sent} {act} />
  {:else if mode === 'ask' && ask && me}
    {#if ask.ask === 'roll'}<AskRoll {me} skin={game.dice[cityAt(game, me.tile)]} choose={ask.choose} {sent} {act} {room} {line} ontrade={() => go({ on: 'one' })} />
    {:else if ask.ask === 'buy'}<AskBuy place={ask.place} price={ask.price} canPay={ask.canPay} money={me.money} rent={rentOf(ask.place)} rise={game.rise} {sent} {act} />
    {:else if ask.ask === 'paper'}<AskPaper fine={inGame(game, 500)} {sent} {act} />
    {:else if ask.ask === 'pick'}<AskPick title="Who pays you?" amount={ask.amount} people={game.players.filter(({ id }) => ask.from.includes(id))} {sent} onpick={(who) => act({ a: 'pick', who })} />
    {:else if ask.ask === 'raise'}<AskRaise owed={ask.owed} to={playerOf(game, ask.to)} money={me.money} mine={myPlaces} valueOf={sellValue} {sent} {act} {room} {line} onplayers={(place) => go({ on: 'mine', place })} />
    {:else if ask.ask === 'end'}<AskEnd {game} {me} upgrades={ask.upgrades} qabza={ask.qabza} sell={ask.sell} {runs} {upgradePrice} {rentOf} {sent} {act} {room} {line} ontrade={() => go({ on: 'one' })} onall={(place) => go({ on: 'all', place })} onone={(place) => go({ on: 'one', place })} />{/if}
  {:else}<Now {game} {you} {event} />{/if}
{/snippet}

{#snippet board()}
  <div class="board"><MiniBoard {game} {event} {you} {touch} {rentOf} {look} {clarity} {road} {sound} /></div>
{/snippet}
{#snippet hand()}
  {#if me && !me.out}
    {#if !low}<div class="money-row"><div class="purse"><Purse money={me.money} /></div>{#if !wide}<Reactions {react} square />{/if}</div>{/if}
    <Hand {game} {you} {rentOf} {room} {line} onplace={(place) => go({ on: 'mine', place })} onother={(who) => go({ on: 'theirs', who })} ontrade={() => go({ on: 'one' })} />
  {/if}
{/snippet}
{#snippet tabs()}
  {#if (boardOnPhones || turn) && !alone}
    <nav class={{ three: turn && boardOnPhones }}>
      <button aria-current={tab === 'main'} class={{ call: tab !== 'main' && (mode === 'ask' || mode === 'duel') }} onclick={() => (tab = 'main')}><i><Art id={turn ? 'dice' : 'hand'} /></i>{turn ? 'My turn' : 'My hand'}</button>
      {#if turn}<button aria-current={tab === 'cards'} onclick={() => (tab = 'cards')}><i><Art id="hand" /></i>My hand</button>{/if}
      {#if boardOnPhones}<button aria-current={tab === 'board'} onclick={() => (tab = 'board')}><i><Art id="board" /></i>Board</button>{/if}
    </nav>
  {/if}
{/snippet}

<div class="box" bind:clientWidth={width} bind:clientHeight={height}>
  <div class={['game', { wide, short, alone, idle, boarding: showBoard }]}>
    {#if alone}
      {@render main()}
    {:else if wide}
      <div class="left">{@render main()}{#if canReact && (!idle || showBoard)}<Reactions {react} />{/if}</div>
      <div class="right">
        {@render strip()}
        {#if showBoard}{@render board()}{:else if idle}<Reactions {react} square />{:else}{@render hand()}{/if}
        {@render tabs()}
      </div>
    {:else}
      {@render strip()}
      {#if showBoard}{@render board()}
      {:else if showCards}{@render hand()}
      {:else}
        {@render main()}
        {#if mode === 'watch'}{@render hand()}{/if}
      {/if}
      {#if canReact && (mode !== 'watch' || low || showBoard || !me)}<Reactions {react} />{/if}
      {@render tabs()}
    {/if}
    {#if mehngai}{#key mehngai}<Mehngai percent={mehngai.percent} done={() => (mehngai = null)} />{/key}{/if}
  </div>
</div>
<!-- Outside the box, because it covers the whole screen. -->
{#if rent}
  {#key rent.event}
    {#if rent.kind === 'pay'}<PayEffect amount={rent.event.amount} size={rent.event.size} to={rent.other.name} before={rent.before} done={() => (rent = null)} />
    {:else}<GetEffect amount={rent.event.amount} size={rent.event.size} from={rent.other.name} before={rent.before} streak={rent.event.streak} done={() => (rent = null)} />{/if}
  {/key}
{/if}

<style>
  .box { width: 100%; height: 100%; min-height: 0; flex: 1; container-type: size; }
  /* Every size below is in em, so this one line fits the whole game to the box. */
  .game { position: relative; height: 100%; display: flex; flex-direction: column; gap: 0.6em; font-size: clamp(12.5px, min(4.1cqw, 2.35cqh), 26px); line-height: 1.25; }
  .wide { font-size: max(min(12.5px, 2.6cqw), min(2.7cqw, 4.35cqh, max(22px, 1.9cqw))); display: grid; grid-template: minmax(0, 1fr) / minmax(0, 1.25fr) minmax(0, 1fr); gap: 0.8em; }
  .wide.idle { grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr); }
  .wide.boarding { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.35fr); }
  .wide.alone { grid-template-columns: minmax(0, 1fr); }
  .left, .right { position: relative; min-width: 0; min-height: 0; display: flex; flex-direction: column; gap: 0.6em; }

  .wide.idle .strip { gap: 0.35em; } .wide.idle .strip :global(.rider) { --s: 2.2em !important; } .wide.idle .money { font-size: 0.85em; } .wide.idle .clock { font-size: 0.9em; }
  .strip { flex: none; display: flex; align-items: center; gap: 0.55em; min-height: 2.9em; } .strip > :global(.rider) { flex: none; }
  /* A narrow box: the numbers stay, the pictures beside them shrink or go. */
  @container (max-width: 500px) { .wide .strip { gap: 0.35em; } .wide .strip > :global(.rider) { --s: 2.2em !important; } .wide .clock i { display: none; } .wide nav button { gap: 0.3em; font-size: 0.94em; } .wide nav i { width: 1.4em; } }
  .money { flex: none; padding: 0.28em 0.55em 0.22em; border-radius: 0.6em; background: var(--marigold); color: #14110f; box-shadow: inset 0 0 0 0.16em #14110f; }
  .money :global(.counter) { font-size: 1.35em; }
  .name { font-weight: 800; font-size: 1.15em; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .signs { display: flex; gap: 0.2em; margin-right: auto; } .signs i { width: 1.8em; }
  .clock { display: flex; align-items: center; gap: 0.3em; font-weight: 800; font-size: 1.05em; font-variant-numeric: tabular-nums; white-space: nowrap; } .clock i { width: 1.5em; }
  .late { color: #ff8274; }

  .board { flex: 1; min-height: 0; min-width: 0; position: relative; display: grid; border-radius: 1.3em; overflow: hidden; background: var(--ink-2); }
  .money-row { flex: none; display: flex; align-items: flex-end; justify-content: center; gap: 1.4em; padding: 1em 0 0.15em 0.7em; } .purse { flex: none; width: 13.4em; }
  nav { flex: none; display: grid; grid-template-columns: 1fr 1fr; gap: 0.35em; padding: 0.3em; border-radius: 1em; background: var(--ink-2); }
  .three { grid-template-columns: repeat(3, 1fr); } .three button { gap: 0.3em; font-size: 0.96em; }
  nav button { display: flex; align-items: center; justify-content: center; gap: 0.45em; min-height: max(44px, 2.7em); border-radius: 0.75em; background: none; font-weight: 800; white-space: nowrap; } nav i { width: 1.7em; }
  nav button[aria-current='true'] { background: var(--cream); color: var(--ink); }
  nav .call { background: var(--marigold); color: #14110f; animation: call 0.6s ease-in-out infinite alternate; }
  .called { flex: none; display: flex; align-items: center; justify-content: center; gap: 0.5em; min-height: max(44px, 2.7em); border-radius: 0.9em; background: var(--marigold); color: #14110f; font: 400 1.1em/1 var(--display); animation: glow 0.6s ease-in-out infinite alternate; } .called i { width: 1.8em; }
  .wide.alone:has(.called) { grid-template: auto minmax(0, 1fr) / minmax(0, 1fr); }
  .paused { flex: 1; min-height: 0; display: grid; place-content: center; justify-items: center; gap: 0.4em; border-radius: 1.5em; background: repeating-conic-gradient(from 6deg at 50% 44%, #ffffff17 0 12deg, transparent 0 24deg) var(--cobalt); box-shadow: inset 0 0 0 0.22em var(--cream), inset 0 0 0 0.42em #14110f; } .paused i { width: 7em; } .paused h1 { font: 400 2.2em/1 var(--display); } .paused p { font-weight: 800; }
  @keyframes glow { to { filter: brightness(1.2); } }
  @keyframes call { to { filter: brightness(1.2); scale: 1.03; } }
</style>
