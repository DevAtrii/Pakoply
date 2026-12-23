<script lang="ts">
  import qrcode from 'qrcode-generator';
  import { tick, untrack } from 'svelte';
  import { onSound, revOnce, setVolume, unlock } from '../audio/engine';
  import { levels, music, play, preload } from '../audio/mixer';
  import { LOBBY_MUSIC } from '../content/sfx';
  import { EggWatch, type Found } from '../engine/eggs';
  import { inGame, rentFor } from '../engine/game';
  import { project } from '../engine/project';
  import Joke from '../ui/Joke.svelte';
  import { announce, announceAfter, notice, say as speakLine, setVoiceSpeed, slowNet } from './voice';
  import type { GameEvent, GameView } from '../engine/types';
  import { RoomHost } from '../net/host';
  import { joinLink } from '../net/lan.svelte';
  import type { PadKey, TvCommand } from '../net/protocol';
  import { MAX_PLAYERS, mixOf, type RoomView, type Route } from '../net/room';
  import { BoardView } from '../three/board/BoardView';
  import { full, goFull, leaveFull } from '../ui/fullscreen.svelte';
  import Glyph from '../ui/Glyph.svelte';
  import { focusLabel, moveFocus, padKeyFrom } from '../ui/nav';
  import Ping from '../ui/Ping.svelte';
  import SettingsPanel from '../ui/SettingsPanel.svelte';
  import Share from '../ui/Share.svelte';
  import VehiclePic from '../ui/VehiclePic.svelte';
  import EggShow from './eggs/EggShow.svelte';
  import Hud from './game/Hud.svelte';

  let room = $state.raw<RoomView>(null!);
  let nets = $state.raw<Record<string, { rtt: number | null; route: Route }>>({});
  let status = $state<RoomHost['status']>('opening');
  let shout = $state('');
  let openSettings = $state(false);
  /** The board was pushed away from its normal view. */
  let moved = $state(false);
  /** The first press on "End game" only asks. */
  let ending = $state(false);
  /** The first press on "New room" only asks, when somebody is here. */
  let clearing = $state(false);
  let sound = $state(false);
  let view = $state.raw<GameView | null>(null);
  let live = $state(false);
  let canvas = $state<HTMLCanvasElement>();
  let hud = $state<Hud>();
  let board: BoardView | null = null;
  /** Changes when a different game starts, so the board is built again. */
  let built = '';
  let eggs: EggWatch | null = null;
  let joke = $state<{ place: string; n: number } | null>(null);
  /** The hidden surprise on show now. */
  let surprise = $state.raw<(Found & { n: number }) | null>(null);
  let surprises = 0;
  let quiet: ReturnType<typeof setTimeout> | undefined;

  const TRY_SPEED = ['V06', 'V10', 'V13', 'V17', 'V33', 'V34', 'V37'];

  function say(text: string) {
    shout = text;
    clearTimeout(quiet);
    quiet = setTimeout(() => (shout = ''), 3500);
  }
  const host = new RoomHost({
    changed: refresh,
    pad,
    command,
    joined: (seat, again, first) => {
      say(again ? `${seat.name} is back` : first ? `${seat.name} is the host` : `${seat.name} joined`);
      revOnce(seat.vehicle);
      play(first ? 'crown' : 'join');
      speakLine(again ? ['V07'] : first ? ['V02'] : ['V03', 'V04'], first || room.phase === 'lobby' ? 1 : 0.5, 2500);
    },
    farAway: (seat) => {
      say(`${seat.name}: same Wi-Fi is faster`);
      speakLine(['V05'], 1, 4000);
    },
    left: (seat) => say(room.phase === 'playing' ? `${seat.name} left. Scan to come back` : `${seat.name} left`),
    started: () => {
      openSettings = false;
      play('start');
    },
    game: (next, ready) => {
      if (next?.paused && view && !view.paused) speakLine(['V42'], 1, 3000);
      view = next;
      live = ready;
      if (next && board) fit(next);
      if (next) notice(next, ready);
    },
    show,
    move: (x, y, by, at) => board?.move(x, y, by, at),
    react: (who, what) => hud?.react(who, what),
    touch: tapped,
  });
  /** Somebody touched the board, here or on a phone. `who` is null for the TV itself. */
  function tapped(who: string | null, what: string) {
    const place = /^place:(\d+)$/.exec(what);
    if (!place) return hatch(eggs?.tap(who, what, Date.now()));
    const tile = view?.tiles[Number(place[1])];
    if (tile?.kind === 'place' && eggs?.joke(Number(place[1]), Date.now())) joke = { place: tile.place, n: (joke?.n ?? 0) + 1 };
  }
  function hatch(found: Found | null | undefined) {
    if (!found || !view) return;
    const { egg, who } = found;
    if (!surprise) surprise = { ...found, n: (surprises += 1) };
    if (egg.id === 'garmi') sunglasses();
    speakLine([egg.line], 1, 4000);
    if (egg.then) speakLine([egg.then], 1, 5000);
    const lucky = egg.gift?.to === 'all' ? view.players.filter((player) => !player.out).map(({ id }) => id) : who ? [who] : [];
    if (egg.gift && lucky.length) host.runner?.gift(lucky, inGame(view, egg.gift.amount));
  }
  /** The sun on the board joins in for a while. */
  function sunglasses() {
    const glasses = board?.scenery?.touch.sun?.getObjectByName('glasses');
    if (!glasses) return;
    glasses.visible = true;
    setTimeout(() => (glasses.visible = false), 9000);
  }
  $effect(() => {
    const clock = setInterval(() => room.phase === 'playing' && live && !view?.paused && !view?.ranking && hatch(eggs?.quiet(Date.now())), 1000);
    return () => clearInterval(clock);
  });
  function fit(next: GameView) {
    if (!board) return;
    const key = JSON.stringify([next.board, next.shape, next.tiles, next.players.map((player) => player.id)]);
    if (key === built) {
      if (live) board.sync(next);
      return;
    }
    built = key;
    eggs = new EggWatch(next.board, Date.now());
    board.setLook(room.settings.look);
    board.setClarity(room.settings.clarity);
    board.setRoad(room.settings.roadScale);
    board.load(next);
    board.setScale(room.settings.boardScale);
  }
  async function show(event: GameEvent) {
    await tick(); // The board and the overlay appear together with the first event.
    if (view) announce(event, view);
    if (view) hatch(eggs?.event(event, project(view, event), Date.now()));
    // The total of the dice may only appear once they lie still.
    let still: (() => void) | undefined;
    const settled = event.e === 'dice' && board ? new Promise<void>((done) => (still = done)) : undefined;
    await Promise.all([board?.play(event, still).finally(still), hud?.play(event, settled)]);
    announceAfter(event);
  }
  $effect(() => {
    const place = canvas;
    if (!place) return;
    // Only a new canvas may run this again: a canvas cannot be used for 3D a second time.
    return untrack(() => {
      const made = new BoardView(place, { keep: true, touch: (what) => tapped(null, what), moved: (away) => (moved = away) });
      board = made;
      built = '';
      if (view) fit(view);
      const inset = () => hud && made.setInsets(hud.insets());
      const watcher = new ResizeObserver(inset);
      watcher.observe(place);
      inset();
      return () => {
        watcher.disconnect();
        made.dispose();
        board = null;
      };
    });
  });
  $effect(() => {
    if (!sound) return;
    preload(); // So the first dice of the night are heard.
    if (untrack(() => room.phase === 'lobby' && !room.seats.length)) speakLine(['V01']);
  });
  $effect(() => {
    void room.settings.textScale;
    if (hud) void tick().then(() => hud && board?.setInsets(hud.insets()));
  });
  $effect(() => music(room.settings.music ? (room.phase === 'playing' && view ? view.board : LOBBY_MUSIC) : null));
  function refresh() {
    const before = room?.settings;
    if (room && room.seats.filter((seat) => seat.online).length > host.room.seats.filter((seat) => seat.online).length) play('leave');
    const rode = new Map(room?.seats.map((seat) => [seat.id, seat.vehicle]));
    room = host.room.view();
    if (before && before.boardScale !== room.settings.boardScale) {
      say(`Board size ${room.settings.boardScale}%`);
      board?.setScale(room.settings.boardScale);
    }
    if (before && before.roadScale !== room.settings.roadScale) {
      say(`Road size ${room.settings.roadScale}%`);
      board?.setRoad(room.settings.roadScale);
    }
    if (before && before.look !== room.settings.look) board?.setLook(room.settings.look);
    if (before && before.clarity !== room.settings.clarity) board?.setClarity(room.settings.clarity);
    if (before && before.volume !== room.settings.volume) say(room.settings.volume ? `Volume ${room.settings.volume}%` : 'Muted');
    setVolume(room.settings.volume);
    levels(mixOf(room.settings));
    setVoiceSpeed(room.settings.voiceSpeed / 100);
    if (before && before.voiceSpeed !== room.settings.voiceSpeed) speakLine(TRY_SPEED); // So the host hears the difference at once.
    for (const seat of room.seats) if (rode.has(seat.id) && rode.get(seat.id) !== seat.vehicle) revOnce(seat.vehicle);
    status = host.status;
    nets = Object.fromEntries(room.seats.map((seat) => [seat.id, host.net(seat.id)]));
    slowNet(room.seats.filter(({ online }) => online).map(({ id }) => nets[id].rtt));
  }
  refresh();
  // Untracked: a game that is being restored is read here, and running this twice would close the room.
  $effect(() => untrack(() => {
    host.open();
    onSound((playing) => (sound = playing));
    unlock(); // Works without a touch only where the browser already trusts this site.
    return () => host.close();
  }));

  async function showFocus() {
    await tick();
    host.setTv({ focus: focusLabel() });
  }
  function pad(key: PadKey) {
    if (key === 'in' || key === 'out') return zoom(key === 'in' ? 10 : -10);
    if (key === 'back') return back();
    steer(key, true);
  }
  /** Moves the highlight in menus, and the camera while the board is on show. */
  function steer(key: PadKey, fromPhone = false) {
    if (room.phase === 'playing' && !openSettings && !view?.ranking && !view?.paused) return board?.nudge(key);
    const before = document.activeElement;
    moveFocus(key, fromPhone);
    if (document.activeElement !== before) play('focus');
    void showFocus();
  }
  /** Closes what is open. With nothing open, a running game shows its menu, as on a console. */
  function back() {
    if (full.now === 'touch') leaveFull();
    else if (openSettings || (room.phase === 'playing' && !view?.ranking)) void toggleSettings();
  }
  async function toggleSettings() {
    openSettings = !openSettings;
    ending = false;
    await tick();
    (document.activeElement as HTMLElement | null)?.blur();
    const first = document.querySelector<HTMLElement>('.scroll [data-nav]');
    if (first) first.focus();
    else moveFocus('down', true);
    void showFocus();
  }
  function endGame() {
    if (!ending) return (ending = true);
    openSettings = ending = false;
    host.lobby();
  }
  function newRoom() {
    if (!clearing && room.seats.some((seat) => seat.online)) {
      clearing = true;
      setTimeout(() => (clearing = false), 5000);
      return;
    }
    clearing = openSettings = false;
    host.newRoom();
  }
  function command(run: TvCommand) {
    if (run === 'full') void goFull(false);
    if (run === 'window') leaveFull();
    if (run === 'settings') void toggleSettings();
    if (run === 'whole') board?.overview();
    if (run === 'reload') location.reload();
  }
  const onShow = $derived(room.phase === 'playing' && !!view && !openSettings && !view.ranking);
  $effect(() => host.setTv({ board: onShow, moved }));
  $effect(() => {
    host.setTv({ full: full.now });
    if (full.now === 'never') say('This browser has no full screen');
  });
  /** Works in the lobby and in the middle of a game. */
  function zoom(by: number) {
    host.changeSettings({ boardScale: room.settings.boardScale + by });
  }
  function onkeydown(event: KeyboardEvent) {
    if (!event.metaKey && !event.ctrlKey && (event.key === '+' || event.key === '=')) zoom(10);
    if (!event.metaKey && !event.ctrlKey && event.key === '-') zoom(-10);
    if (event.key === 'f') void (full.now === 'on' ? leaveFull() : goFull(true));
    if (event.key === 'Escape') back();
    if (event.key === '0') board?.overview();
    const key = padKeyFrom(event);
    if (!key) return;
    event.preventDefault();
    steer(key);
  }

  const link = $derived(joinLink(room.code));
  const qr = $derived.by(() => {
    const code = qrcode(0, 'M');
    code.addData(link);
    code.make();
    const size = code.getModuleCount();
    let path = '';
    for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) if (code.isDark(y, x)) path += `M${x} ${y}h1v1h-1z`;
    return { path, size };
  });
  const slots = $derived(Array.from({ length: MAX_PLAYERS }, (_, index) => room.seats[index]));
</script>

<svelte:window {onkeydown} />

{#snippet code()}<svg viewBox="-2 -2 {qr.size + 4} {qr.size + 4}" role="img" aria-label="QR code to join room {room.code}" shape-rendering="crispEdges"><path d={qr.path} fill="#14110f" /></svg>{/snippet}

<main style="--scale: {room.settings.textScale / 100}">
  {#if room.phase === 'lobby'}<div class="street"></div>{/if}
  {#if room.phase === 'lobby'}<div class="tape"></div>{/if}
  {#if room.phase === 'playing'}
    <section class="game">
      <canvas bind:this={canvas}></canvas>
      {#if view}
        {@const game = view}
        <Hud bind:this={hud} {game} {live} {nets} seats={room.seats} code={room.code} rentOf={(place) => rentFor(game, place)} again={() => host.again()} lobby={() => host.lobby()} />
      {/if}
      {#if surprise && view}{#key surprise.n}<EggShow egg={surprise.egg} who={surprise.who} game={view} done={() => (surprise = null)} />{/key}{/if}
      {#if joke}{#key joke.n}<Joke place={joke.place} n={joke.n} done={() => (joke = null)} />{/key}{/if}
      {#if openSettings}
        <div class="sheet">
          <div class="invite">
            <div class="mini">{@render code()}</div>
            <div><b class="plate">{room.code}</b><p>Scan to join or come back</p></div>
            <Share code={room.code} />
          </div>
          <div class="scroll"><SettingsPanel settings={room.settings} live change={(patch) => host.changeSettings(patch)} /></div>
          <div class="actions">
            <button class="slab" data-nav onclick={() => (openSettings = false)}>Close</button>
            <button class="slab" style="--face: var(--cobalt)" data-nav onclick={() => host.runner?.setPaused(!view?.paused)}>{view?.paused ? 'Resume game' : 'Pause game'}</button>
            <button class="slab" style="--face: var(--ink-3)" data-nav onclick={endGame}>{ending ? 'Sure? End for everyone' : 'End game'}</button>
          </div>
        </div>
      {:else if view && !view.ranking}
        <button class="menu" aria-label="Menu" onclick={toggleSettings}><Glyph id="settings" /></button>
        {#if moved}<button class="menu whole" onclick={() => board?.overview()}><Glyph id="whole" />Whole board</button>{/if}
      {/if}
    </section>
  {:else}
    <section class="lobby">
      <div class="join">
        <h1>PAKOPLY</h1>
        <div class={['qr', { dim: status !== 'open' }]}>
          {@render code()}
        </div>
        <div class="plate" aria-label="Room code">{room.code}</div>
        <p class="how">{status === 'open' ? 'Scan with your phone' : status === 'opening' ? 'Opening room' : 'No internet, trying again'}</p>
        <Share code={room.code} label="Copy link" />
      </div>

      <div class="side">
        {#if openSettings}
          <div class="scroll"><SettingsPanel settings={room.settings} change={(patch) => host.changeSettings(patch)} /></div>
        {:else}
          <ol class="parking">
            {#each slots as seat, index (seat?.id ?? `empty${index}`)}
              <li class={{ here: seat, gone: seat && !seat.online, ready: seat?.ready || seat?.admin }}>
                {#if seat}
                  <i><VehiclePic id={seat.vehicle} /></i>
                  <b>{seat.name}</b>
                  <span class="meta">{#if seat.admin}<em>HOST</em>{:else if seat.ready}<em class="ok">READY</em>{/if}<Ping {...nets[seat.id]} online={seat.online} /></span>
                {:else}<span class="num">{index + 1}</span>{/if}
              </li>
            {/each}
          </ol>
        {/if}
        <div class="actions">
          <button class="slab" data-nav disabled={!room.canStart} onclick={() => host.start()}>Start</button>
          <button class="slab" style="--face: var(--ink-3)" data-nav onclick={() => (openSettings = !openSettings)}>{openSettings ? 'Players' : 'Settings'}</button>
          <button class="slab icon" style="--face: var(--ink-3)" data-nav="local" aria-label={full.now === 'on' ? 'Exit full screen' : 'Full screen'} onclick={() => (full.now === 'on' ? leaveFull() : goFull(true))}><Glyph id={full.now === 'on' ? 'window' : 'full'} /></button>
          <button class="slab" style="--face: {clearing ? 'var(--vermilion)' : 'var(--ink-3)'}" data-nav onclick={newRoom}>{clearing ? 'Sure? Everyone leaves' : 'New room'}</button>
          <a class="slab" style="--face: var(--ink-3)" data-nav="local" href="#/join">Join another room</a>
        </div>
      </div>
    </section>
  {/if}
  {#if room.phase === 'lobby'}<div class="tape"></div>{/if}
  {#if full.now === 'touch'}<div class="touch" role="alert"><i><Glyph id="full" /></i><b>Press any key or click once</b></div>{/if}
  {#if !sound && full.now !== 'touch'}<div class="silent"><Glyph id="mute" />Press any key for sound</div>{/if}
  {#if shout}<div class={['shout', { aside: room.phase === 'playing' }]} role="status">{shout}</div>{/if}
</main>

<style>
  main { height: 100%; min-height: 100%; display: flex; flex-direction: column; font-size: calc(clamp(14px, 1.45vmin + 0.35vw, 34px) * var(--scale)); background: radial-gradient(120% 90% at 22% 45%, var(--ink-3), var(--ink) 62%); }
  main > :global(*) { position: relative; }
  /* The picture drifts very slowly, so the lobby feels alive while people join. */
  main > .street { position: fixed; inset: -2%; background: linear-gradient(90deg, #0f232266, #0f232233 45%, #0f232299 62%, #0f232266), url('/lobby.webp') center / cover; animation: drift 40s ease-in-out infinite alternate; }
  @keyframes drift { from { transform: scale(1) translateX(-0.6%); } to { transform: scale(1.05) translateX(0.6%); } }
  h1 { font: 400 3.9em/1 var(--display); color: var(--marigold); text-shadow: 0 0.07em 0 var(--vermilion), 0 0.13em 0 #14110f; letter-spacing: 0.02em; }
  .lobby { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 3em; align-items: center; padding: 1.6em 3em; }
  .join { display: flex; flex-direction: column; align-items: center; gap: 1em; }
  .qr { width: min(30vw, 48vh); background: var(--cream); border-radius: 1.2em; border: 0.5em solid var(--vermilion); outline: 0.3em solid var(--marigold); transition: opacity 0.3s; }
  .qr.dim { opacity: 0.25; } .qr svg { display: block; }
  .plate { background: var(--marigold); color: #14110f; border: 0.09em solid #14110f; border-radius: 0.2em; font: 400 3.4em/1 var(--display); letter-spacing: 0.16em; padding: 0.18em 0.2em 0.18em 0.36em; }
  .how { font-size: 1.4em; font-weight: 800; }
  .side { min-height: 0; max-height: 100%; display: flex; flex-direction: column; gap: 1.6em; }
  .scroll { overflow-y: auto; max-height: 62vh; padding: 0.5em; }
  .parking { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.8em; }
  li { aspect-ratio: 4 / 5; min-width: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.2em; padding: 0.6em; border: 0.18em dashed #ffffff4d; border-radius: 0.8em; text-align: center; }
  li.here { border: 0; border-radius: 0.8em; background: var(--ink-2); animation: park 0.5s cubic-bezier(0.2, 1.5, 0.4, 1); }
  li.ready { box-shadow: inset 0 -0.35em 0 var(--parrot); } li.gone { opacity: 0.4; }
  li i { width: 58%; } li b { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 800; font-size: 1.05em; }
  .num { font: 400 2.4em/1 var(--display); color: #ffffff4d; }
  .meta { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5em; font-size: 0.86em; } em { font-style: normal; font-weight: 800; color: var(--marigold); } em.ok { color: #45d483; }
  @keyframes park { from { transform: translateX(60%) rotate(6deg); opacity: 0; } }
  .actions { display: flex; gap: 0.9em; flex-wrap: wrap; } .slab { font-size: 1.15em; text-decoration: none; } .side .actions .slab:first-child { flex: 1; }
  main > .game { position: fixed; inset: 0; } .game > canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; touch-action: none; }
  .sheet { position: absolute; z-index: 4; inset: 0; margin: auto; width: min(42em, 92vw); height: fit-content; max-height: 92vh; display: flex; flex-direction: column; gap: 1em; padding: 1.2em; border-radius: 1.2em; background: var(--ink); border: 0.3em solid var(--marigold); box-shadow: 0 1em 4em #000c; }
  .invite { display: flex; align-items: center; gap: 1em; } .invite > div:nth-child(2) { flex: 1; font-weight: 800; } .invite .plate { display: inline-block; font-size: 1.7em; margin-bottom: 0.2em; }
  .mini { width: 7.4em; flex-shrink: 0; border-radius: 0.6em; background: var(--cream); } .mini svg { display: block; }
  .menu { position: absolute; z-index: 3; left: 0.7em; top: 3.2em; display: grid; place-items: center; width: 2.9em; height: 2.9em; min-width: 44px; min-height: 44px; border-radius: 0.8em; background: #0f2322d9; color: var(--cream); }
  .menu.whole { left: 4.2em; display: flex; align-items: center; gap: 0.4em; width: auto; padding: 0 0.8em; font-weight: 800; animation: pop 0.25s; }
  main > .shout { position: fixed; left: 50%; bottom: 0.9em; translate: -50%; background: var(--rani); color: #fff; font-weight: 800; font-size: 1.5em; padding: 0.5em 1.1em; border-radius: 0.8em; animation: pop 0.3s cubic-bezier(0.2, 1.6, 0.4, 1); }
  /* During a game the bottom belongs to the players' money. */
  main > .aside { left: 0.5em; top: 4.7em; bottom: auto; translate: none; font-size: 1.3em; max-width: 24vw; }
  main :global([data-nav]:focus) { outline: 0.28em solid var(--marigold); outline-offset: 0.22em; }
  main > .silent { position: fixed; left: 1.2em; bottom: 1.9em; display: flex; align-items: center; gap: 0.5em; font-weight: 800; opacity: 0.75; pointer-events: none; }
  .icon { padding-inline: 0.8em; }
  main > .touch { position: fixed; inset: 0; z-index: 5; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.5em; background: #081514e6; font-size: 3em; cursor: pointer; } .touch i { font-size: 2.4em; color: var(--marigold); animation: pop 0.6s infinite alternate; }
  @keyframes pop { from { transform: scale(0.6); opacity: 0; } }
  @media (max-aspect-ratio: 1/1) {
    main { height: auto; } .lobby { grid-template-columns: 1fr; padding: 1.4em 1.2em; gap: 1.6em; } .qr { width: min(70vw, 40vh); }
  }
</style>
