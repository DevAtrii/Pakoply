<script lang="ts">
  import type { Clarity, TileLook } from '../content/art';
  import { CITIES, SPECIALS } from '../content/cities';
  import { PLAYER_COLORS } from '../content/colors';
  import { fairText, rupees } from '../content/money';
  import { placeById } from '../content/places';
  import { priceOf } from '../engine/game';
  import type { GameEvent, GameView } from '../engine/types';
  import type { BoardView } from '../three/board/BoardView';
  import VehiclePic from './VehiclePic.svelte';

  let { game, event, you, touch, rentOf, look = 'art', clarity = 'calm', road = 100, sound = false }: {
    game: GameView;
    event: GameEvent | null;
    you: string;
    /** A scenery part was tapped, one of TOUCHABLES, or a place tile, as 'place:12'. */
    touch: (name: string) => void;
    rentOf?: (place: string) => number;
    /** Paintings or big names on the places. */
    look?: TileLook;
    clarity?: Clarity;
    /** How wide the road is, 100 is normal. */
    road?: number;
    /** Turn on when no TV in the room plays the board's sounds. */
    sound?: boolean;
  } = $props();

  let canvas: HTMLCanvasElement;
  let sheet = $state<HTMLElement>();
  let board = $state.raw<BoardView | null>(null);
  let failed = $state(false);
  let open = $state<number | null>(null);
  let far = $state(false);
  let playing = 0;

  const me = $derived(game.players.find((player) => player.id === you));
  const tile = $derived(open === null ? null : game.tiles[open]);
  const place = $derived(tile?.kind === 'place' ? placeById(tile.place) : null);
  const deed = $derived(place ? game.deeds[place.id] : undefined);
  const owner = $derived(deed && game.players.find((player) => player.id === deed.owner));
  const color = (player: { color: number }) => PLAYER_COLORS[player.color % PLAYER_COLORS.length];

  $effect(() => {
    let gone = false;
    let made: BoardView | undefined;
    import('../three/board/BoardView')
      .then(({ BoardView }) => {
        if (gone) return;
        made = new BoardView(canvas, {
          low: true,
          silent: !sound,
          touch: (name) => touch(name),
          tile: (index) => show(index === open ? null : index),
        });
        made.setLook(look);
        made.setClarity(clarity);
        made.setRoad(road);
        made.load(game);
        board = made;
      })
      .catch(() => (failed = true));
    return () => {
      gone = true;
      made?.dispose();
      board = null;
    };
  });

  $effect(() => board?.setLook(look));
  $effect(() => board?.setClarity(clarity));
  $effect(() => board?.setRoad(road));
  // The real state may arrive before its events have been shown, so corrections wait for the show to end.
  $effect(() => {
    const view = game;
    if (board && !playing) board.sync(view);
  });
  $effect(() => {
    const news = event;
    if (!board || !news) return;
    const now = board;
    playing += 1;
    void now.play(news).finally(() => {
      playing -= 1;
      if (!playing && board === now) now.sync(game);
    });
  });
  // The part of the board behind the open sheet does not count.
  $effect(() => {
    if (!board) return;
    const box = sheet?.getBoundingClientRect();
    const all = canvas.getBoundingClientRect();
    const beside = !!box && box.height > all.height * 0.7;
    board.setInsets({ top: 0, left: 0, right: box && beside ? all.right - box.left : 0, bottom: box && !beside ? all.bottom - box.top : 0 });
  });

  function show(index: number | null): void {
    open = index;
    if (index !== null) board?.focusTile(index);
  }
  function find(): void {
    open = null;
    far = false;
    board?.focusOn(you);
  }
  function whole(): void {
    open = null;
    far = true;
    board?.overview();
  }
</script>

<div class="mini">
  <canvas bind:this={canvas} hidden={failed}></canvas>
  {#if failed}<p class="none">No 3D on this phone. Look at the TV.</p>{/if}

  <div class="keys">
    {#if me && !me.out}
      <button class="slab" style:--face={color(me)} aria-label="Find me" onclick={find}><span><VehiclePic id={me.vehicle} /></span></button>
    {/if}
    <button class="slab" style:--face="var(--ink-3)" aria-label="Whole board" aria-pressed={far} onclick={whole}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8V4h4M17 4h4v4M21 16v4h-4M7 20H3v-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /><rect x="7" y="8" width="10" height="8" rx="3" fill="none" stroke="currentColor" stroke-width="2.8" /></svg>
    </button>
  </div>

  {#if tile}
    <section bind:this={sheet} style:--city={CITIES[tile.city].color}>
      <header>
        <div>
          <small>{CITIES[tile.city].name}</small>
          <h2>{place ? place.name : tile.kind === 'special' ? SPECIALS[tile.special].name : `${CITIES[tile.city].name} Gate`}</h2>
        </div>
        <button class="x" aria-label="Close" onclick={() => show(null)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" /></svg>
        </button>
      </header>
      <div class="tape"></div>
      {#if place}
        <div class="facts">
          {#if owner}
            <div class="who" style:--own={color(owner)}><span><VehiclePic id={owner.vehicle} /></span><b>{owner.id === you ? 'You' : owner.name}</b></div>
          {:else}
            <div class="who free"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 22V3M5 4h12l-3 4 3 4H5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" /></svg><b>For sale</b></div>
          {/if}
          <dl>
            <div><dt>Price</dt><dd>{rupees(priceOf(game, place.id))}</dd></div>
            {#if rentOf}<div><dt>Rent{#if game.rise}<em class="rise">+{game.rise}%</em>{/if}</dt><dd class="rent">{rupees(rentOf(place.id))}</dd></div>{/if}
          </dl>
          <div class="levels" role="img" aria-label="Level {deed?.level ?? 0} of 3">
            {#each CITIES[tile.city].buildings as name, i (name)}
              <figure class={{ on: (deed?.level ?? 0) > i }}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={['M4 22V13h16v9zM2 13l3-6h14l3 6z', 'M4 22V9h16v13zM2 10l10-7 10 7z', 'M5 22V6h14v16zM3 7l9-6 9 6zM9 11h2v2H9zM13 11h2v2h-2zM9 15h2v2H9zM13 15h2v2h-2z'][i]} fill="currentColor" fill-rule="evenodd" /></svg>
                <figcaption>{name}</figcaption>
              </figure>
            {/each}
          </div>
        </div>
      {:else}
        <p class="note">{fairText(tile.kind === 'special' ? SPECIALS[tile.special].text : 'Pass and get Rs 500', game.rules.startMoney)}</p>
      {/if}
    </section>
  {/if}
</div>

<style>
  .mini { position: relative; width: 100%; height: 100%; overflow: hidden; container-type: size; background: var(--ink); }
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; touch-action: none; }
  .none { position: absolute; inset: 0; display: grid; place-content: center; padding: 2rem; text-align: center; font-size: 1.2rem; }
  .keys { position: absolute; top: max(10px, env(safe-area-inset-top)); right: max(10px, env(safe-area-inset-right)); display: grid; gap: 14px; }
  .keys button { position: relative; width: 56px; height: 50px; padding: 0; display: grid; place-items: center; border-radius: 15px; }
  .keys span { width: 50px; height: 50px; }
  .keys svg { width: 28px; height: 28px; }
  .keys [aria-pressed='true'] { color: var(--marigold); }

  section {
    position: absolute; inset: auto 0 0; max-height: 78%; overflow-y: auto;
    background: var(--ink-2); border-top: 5px solid var(--city);
    padding-bottom: env(safe-area-inset-bottom);
    animation: rise 220ms cubic-bezier(0.2, 1.3, 0.4, 1);
  }
  @keyframes rise { from { transform: translateY(60%); } }
  header { display: flex; align-items: center; gap: 12px; padding: 8px 10px 8px 16px; background: var(--city); color: #fff; text-shadow: 0 2px 0 #0007; }
  header div { flex: 1; min-width: 0; }
  small { display: block; font-weight: 800; font-size: 0.85rem; line-height: 1; opacity: 0.92; }
  h2 { font: 400 clamp(1.1rem, 5.4cqw, 1.5rem)/1.1 var(--display); overflow-wrap: anywhere; }
  .x { width: 44px; height: 44px; flex: none; display: grid; place-items: center; border-radius: 12px; background: #0005; color: #fff; }
  .x svg { width: 22px; height: 22px; }
  .tape { height: 9px; background-size: 18px 9px, 18px 9px, auto; }
  .facts { display: grid; grid-template-columns: 1fr auto; gap: 10px 16px; align-items: center; padding: 12px 16px 14px; }
  .who { display: flex; align-items: center; gap: 10px; min-width: 0; font-size: 1.1rem; }
  .who b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 800; }
  .who span { flex: none; width: 50px; height: 50px; border-radius: 13px; background: var(--own); border: 3px solid var(--cream); overflow: hidden; }
  .free { color: var(--marigold); }
  .free svg { width: 34px; height: 34px; flex: none; }
  dl { margin: 0; display: grid; gap: 2px; justify-items: end; }
  dl div { display: flex; gap: 10px; align-items: baseline; }
  dt { font-size: 0.9rem; opacity: 0.8; }
  dd { margin: 0; font: 400 1.05rem/1.2 var(--display); font-variant-numeric: tabular-nums; }
  .rent { color: var(--marigold); }
  .rise { display: inline-block; margin-left: 6px; padding: 0.25em 0.5em 0.2em; border-radius: 48% 48% 46% 46% / 58% 58% 52% 52%; background: var(--marigold); color: #14110f; font: 400 0.72rem/1 var(--display); }
  .levels { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  figure { margin: 0; display: grid; justify-items: center; gap: 1px; padding: 7px 4px 5px; border-radius: 12px; background: var(--ink); color: #54807b; text-align: center; }
  figure svg { width: 28px; height: 28px; }
  figcaption { font-size: 0.78rem; line-height: 1.1; font-weight: 800; }
  figure.on { background: var(--city); color: #fff; }
  .note { padding: 16px; font-size: 1.2rem; font-weight: 800; }

  /* Sideways phones: the sheet stands on the right and the board keeps its height. */
  @container (min-aspect-ratio: 5 / 4) {
    section { inset: 0 0 0 auto; width: min(290px, 46%); max-height: none; border-top: 0; border-left: 5px solid var(--city); padding-right: env(safe-area-inset-right); animation-name: slide; }
    @keyframes slide { from { transform: translateX(60%); } }
    .facts { grid-template-columns: 1fr; }
    dl { justify-items: stretch; }
    dl div { justify-content: space-between; }
    .keys { right: auto; left: max(10px, env(safe-area-inset-left)); }
    .levels { gap: 5px; }
    figcaption { font-size: 0.7rem; }
  }
</style>
