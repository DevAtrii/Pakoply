<script lang="ts">
  import { onMount, untrack } from 'svelte';
  import { levels, music, mute, preload } from '../audio/mixer';
  import { LOBBY_MUSIC } from '../content/sfx';
  import { VEHICLES, type VehicleId } from '../content/vehicles';
  import { rentFor, sellValue, upgradePrice } from '../engine/game';
  import { RoomClient } from '../net/client';
  import { NO_TV, type ToHost } from '../net/protocol';
  import { mixOf, type RoomView } from '../net/room';
  import { phoneMemory, rememberPhone } from '../net/storage';
  import { say as speakLine, setVoiceSpeed, tradeLine } from '../screen/voice';
  import { full, goFull, leaveFull } from '../ui/fullscreen.svelte';
  import Glyph from '../ui/Glyph.svelte';
  import Ping from '../ui/Ping.svelte';
  import SettingsPanel from '../ui/SettingsPanel.svelte';
  import Share from '../ui/Share.svelte';
  import Vehicle3D from '../ui/Vehicle3D.svelte';
  import VehicleIcon from '../ui/VehicleIcon.svelte';
  import VehiclePic from '../ui/VehiclePic.svelte';
  import Console from './Console.svelte';
  import GamePhone from './game/GamePhone.svelte';

  let { code }: { code: string } = $props();
  let tab = $state<'me' | 'game' | 'remote'>('me');
  let room = $state.raw<RoomView | null>(null);
  let link = $state.raw<Pick<RoomClient, 'status' | 'refusal' | 'next' | 'you' | 'rtt' | 'route' | 'tv' | 'game' | 'live' | 'event'>>({ status: 'connecting', refusal: null, next: null, you: null, rtt: null, route: 'unknown', tv: NO_TV, game: null, live: false, event: null });
  let hideTip = $state(false);
  const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent);
  const installed = matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;

  // svelte-ignore state_referenced_locally
  const client = new RoomClient(code, () => {
    room = client.room;
    link = { status: client.status, refusal: client.refusal, next: client.next, you: client.you, rtt: client.rtt, route: client.route, tv: client.tv, game: client.game, live: client.live, event: client.event };
  });
  const send = (message: ToHost) => client.send(message);

  $effect(() => {
    client.start();
    let lock: WakeLockSentinel | undefined;
    const awake = () => document.visibilityState === 'visible' && navigator.wakeLock?.request('screen').then((held) => (lock = held)).catch(() => {});
    awake();
    document.addEventListener('visibilitychange', awake);
    return () => {
      document.removeEventListener('visibilitychange', awake);
      void lock?.release();
      client.stop();
    };
  });

  const me = $derived(room?.seats.find((seat) => seat.id === link.you));
  const others = $derived(room?.seats.filter((seat) => seat.id !== link.you) ?? []);
  const taken = $derived(new Set(others.map((seat) => seat.vehicle)));
  $effect(() => {
    if (me && !me.admin) tab = 'me';
  });

  function pick(vehicle: VehicleId) {
    rememberPhone({ vehicle });
    send({ t: 'me', vehicle });
    navigator.vibrate?.(15);
  }
  function rename(name: string) {
    rememberPhone({ name });
    send({ t: 'me', name });
  }
  const leaveNote = () => (full.now = 'off');

  // This phone's own sound switches. They never change anything for anyone else.
  const saved = phoneMemory();
  let own = $state({ music: saved.music ?? true, sfx: saved.sfx ?? true });
  let soundOpen = $state(false);
  let leaving = $state(false);
  /** Asking whether this room should really go. */
  let deleting = $state(false);
  const far = $derived(link.route === 'internet' || link.route === 'relay');
  function setOwn(patch: Partial<typeof own>) {
    own = { ...own, ...patch };
    rememberPhone(patch);
  }
  $effect(() => mute({ music: !own.music, sfx: !own.sfx }));
  $effect(() => {
    if (room) levels(mixOf(room.settings));
  });
  // People in the same room hear the TV, so only phones that are far away play music.
  $effect(() => music(far && room?.settings.music ? (room.phase === 'playing' && link.game ? link.game.board : LOBBY_MUSIC) : null));
  onMount(() => () => music(null));
  // Both traders hear the deal on their own phone. An auction is for everyone, so phones that cannot hear the TV join in.
  let heard: typeof link.event = null;
  $effect(() => {
    const event = link.event;
    if (!event || event === heard) return;
    heard = event;
    untrack(() => {
      const mine = 'trade' in event ? [event.trade.from, event.trade.to].includes(link.you ?? '') : 'auction' in event && (far || event.auction.from === link.you);
      const ids = mine ? tradeLine(event) : null;
      if (!ids || !room) return;
      setVoiceSpeed(room.settings.voiceSpeed / 100);
      speakLine(ids, 1, 4000);
    });
  });
  const playing = $derived(room?.phase === 'playing' && link.game !== null);
  $effect(() => {
    if (playing) preload();
  });
  /** Joined while a game was running, so there is no place on the board for this phone yet. */
  const watching = $derived(playing && !link.game!.players.some((player) => player.id === link.you));
  const free = $derived(watching ? room!.seats.filter((seat) => !seat.online && !seat.admin && link.game!.players.some((player) => player.id === seat.id && !player.out)) : []);
  function quit() {
    leaving = false;
    client.quit();
  }
  function endGame() {
    leaving = false;
    send({ t: 'lobby' });
  }
  const REFUSED = {
    full: ['Room is full', 'Ask the host for a new game.'],
    removed: ['The host removed you', 'You can join again.'],
    blocked: ['The host blocked you', 'Only the host can let you back in.'],
    closed: ['This room is closed', 'Scan the new code on the TV.'],
  };
  // The host asked for a new room, so this phone goes along.
  $effect(() => {
    if (link.next) location.replace(`#/j/${link.next}`);
  });
</script>

{#if link.status === 'left'}
  <main class="note">
    <div class="spin"><VehicleIcon id="rickshaw" /></div>
    <h1>Khuda hafiz!</h1>
    <p>{playing ? 'Your seat and money are safe. The game plays for you until you are back.' : 'Come back any time.'}</p>
    <button class="slab big" onclick={() => client.rejoin()}>Rejoin {code}</button>
    <a class="quiet" href="#/join">Another room</a>
  </main>
{:else if link.status === 'refused' || link.status === 'notfound'}
  <main class="note">
    <h1>{link.refusal ? REFUSED[link.refusal][0] : `No room ${code}`}</h1>
    <p>{link.refusal ? REFUSED[link.refusal][1] : 'Check the code on the screen.'}</p>
    {#if link.refusal === 'removed'}<button class="slab big" onclick={() => client.rejoin()}>Join again</button>{/if}
    <a class={link.refusal === 'removed' ? 'quiet' : 'slab'} href="#/join">Enter code</a>
  </main>
{:else if !room || !me}
  <main class="note"><div class="spin"><VehicleIcon id="rickshaw" /></div><h1>{code}</h1><p>Connecting</p></main>
{:else}
  <main class={{ playing }}>
    <header>
      <span class="plate">{room.code}</span>
      <Ping rtt={link.rtt} route={link.route} online={link.status === 'joined'} />
      <button class={['fill', { off: !own.music && !own.sfx }]} aria-label="Sound on this phone" aria-expanded={soundOpen} onclick={() => (soundOpen = !soundOpen)}><Glyph id={own.sfx || own.music ? 'sound' : 'mute'} /></button>
      {#if !installed}
        <button class="fill" aria-label={full.now === 'on' ? 'Exit full screen' : 'Full screen'} onclick={() => (full.now === 'on' ? leaveFull() : goFull(true))}><Glyph id={full.now === 'on' ? 'window' : 'full'} /></button>
      {/if}
      <button class="fill" aria-label="Leave" aria-haspopup="dialog" onclick={() => (leaving = true)}><Glyph id="leave" /></button>
    </header>
    {#if leaving}
      <div class="cover">
        <div class="ask" role="dialog" aria-modal="true" aria-labelledby="leave-title">
          <h2 id="leave-title">{playing ? 'Leave the game?' : 'Leave the room?'}</h2>
          <button class="slab" style="--face: var(--vermilion)" onclick={quit}>Leave</button>
          <p>{playing ? 'You can rejoin. Your seat, money and places stay yours.' : 'You can join again with the same code.'}</p>
          {#if me.admin && room.phase === 'playing'}
            <button class="slab" style="--face: var(--ink-3)" onclick={endGame}>End game for everyone</button>
          {/if}
          <button class="slab" onclick={() => (leaving = false)}>Stay</button>
        </div>
      </div>
    {/if}
    {#if deleting}
      <div class="cover">
        <div class="ask" role="dialog" aria-modal="true" aria-labelledby="new-title">
          <h2 id="new-title">Delete this room?</h2>
          <p>{others.length || playing ? 'Everyone leaves' : 'Nobody else is here'}{playing ? ' and the game is lost' : ''}. The TV shows a new code, and you go there as the host.</p>
          <button class="slab" style="--face: var(--vermilion)" onclick={() => send({ t: 'newroom' })}>Delete, open new room</button>
          <button class="slab" onclick={() => (deleting = false)}>Keep this room</button>
        </div>
      </div>
    {/if}
    {#if soundOpen}
      <div class="sound" role="group" aria-label="Sound on this phone">
        <button role="switch" aria-checked={own.sfx} onclick={() => setOwn({ sfx: !own.sfx })}>Sounds<i></i></button>
        <button role="switch" aria-checked={own.music} onclick={() => setOwn({ music: !own.music })}>Music<i></i></button>
        <p>{room.settings.music ? (far ? 'Only changes this phone.' : 'Music plays on the TV when you share its Wi-Fi.') : 'The host turned music off.'}</p>
      </div>
    {/if}
    {#if full.now === 'never'}
      <button class="bar tip" onclick={leaveNote}>{iphone ? 'iPhone: Share, then Add to Home Screen' : 'This browser has no full screen'} <b>OK</b></button>
    {/if}
    {#if link.status === 'retrying'}<p class="bar warn">Reconnecting, your seat is safe</p>{/if}
    {#if (link.route === 'internet' || link.route === 'relay') && !hideTip}
      <button class="bar tip" onclick={() => (hideTip = true)}>Same Wi-Fi as the screen is faster <b>OK</b></button>
    {/if}

    {#if room.phase === 'playing' && tab === 'me'}
      <section class="grow table">
        {#if watching}
          <div class="wait">
            <i><VehiclePic id={me.vehicle} /></i>
            <h2>Game is on</h2>
            <p>You play in the next one.</p>
            {#if free.length}
              <p class="was">Were you playing? Tap your seat.</p>
              {#each free as seat (seat.id)}
                <button class="seat" onclick={() => send({ t: 'claim', id: seat.id })}><i><VehiclePic id={seat.vehicle} /></i><b>{seat.name}</b><span>That's me</span></button>
              {/each}
            {/if}
          </div>
        {:else if link.game}
          {@const game = link.game}
          <GamePhone
            {game}
            you={me.id}
            live={link.live && link.status === 'joined'}
            event={link.event}
            admin={me.admin}
            boardOnPhones={room.settings.boardOnPhones}
            look={room.settings.look}
            clarity={room.settings.clarity}
            road={room.settings.roadScale}
            send={(action) => send({ t: 'play', action })}
            react={(what) => send({ t: 'react', what })}
            touch={(what) => send({ t: 'touch', what })}
            rentOf={(place) => rentFor(game, place)}
            upgradePrice={(place) => upgradePrice(game, place)}
            sellValue={(place) => sellValue(game, place)}
          />
        {/if}
      </section>
    {:else if tab === 'me'}
      <section class="grow pick">
        <div class="hero"><Vehicle3D id={me.vehicle} driving={me.ready} /></div>
        <input class="name" aria-label="Your name" value={me.name} maxlength="16" onchange={(event) => rename(event.currentTarget.value)} />
        <div class="garage">
          {#each VEHICLES as vehicle (vehicle.id)}
            <button aria-label={vehicle.label} aria-pressed={me.vehicle === vehicle.id} disabled={taken.has(vehicle.id)} onclick={() => pick(vehicle.id)}><VehiclePic id={vehicle.id} /></button>
          {/each}
        </div>
      </section>
    {:else if tab === 'game'}
      <section class="grow">
        <SettingsPanel settings={room.settings} live={room.phase === 'playing'} change={(patch) => send({ t: 'settings', patch })} />
        {#if room.phase === 'playing' && link.game && !link.game.ranking}
          <button class="slab" style="--face: var(--cobalt)" onclick={() => send({ t: 'pause', on: !link.game?.paused })}>{link.game.paused ? 'Resume game' : 'Pause game'}</button>
        {/if}
        {#if room.phase === 'playing'}
          <button class="slab" style="--face: var(--ink-3)" onclick={() => (leaving = true)}>End or leave game</button>
        {/if}
        <Share code={room.code} label="Share link" />
        {#each others as seat (seat.id)}
          <div class="seat"><i><VehiclePic id={seat.vehicle} /></i><b>{seat.name}</b><button aria-label="Remove {seat.name}" onclick={() => send({ t: 'remove', id: seat.id })}>Remove</button>{#if !seat.owner}<button class="block" aria-label="Block {seat.name}" onclick={() => send({ t: 'block', id: seat.id })}>Block</button>{/if}</div>
        {/each}
        {#each room.blocked as item (item.id)}
          <div class="seat out"><i><VehiclePic id={item.vehicle} /></i><b>{item.name}</b><span>Blocked</span><button aria-label="Unblock {item.name}" onclick={() => send({ t: 'unblock', id: item.id })}>Unblock</button></div>
        {/each}
        <button class="slab" style="--face: var(--ink-3)" onclick={() => (deleting = true)}>New room</button>
        <button class="quiet" onclick={() => send({ t: 'forget' })}>Forget this phone as host</button>
      </section>
    {:else}
      <section class="grow"><Console tv={link.tv} settings={room.settings} game={link.game} {send} /></section>
    {/if}

    {#if room.phase === 'lobby'}
      {#if tab === 'me'}<div class="invite"><Share code={room.code} label="Invite friends" face="var(--ink-3)" /></div>{/if}
      {#if me.admin}
        <button class="slab big" disabled={!room.canStart} onclick={() => send({ t: 'start' })}>{room.canStart ? 'Start game' : others.length ? 'Waiting for players' : 'Need 1 more player'}</button>
      {:else}
        <button class="slab big" style="--face: {me.ready ? 'var(--ink-3)' : 'var(--parrot)'}" onclick={() => send({ t: 'me', ready: !me.ready })}>{me.ready ? 'Ready! Tap to change' : 'Ready'}</button>
      {/if}
    {/if}
    {#if me.admin}
      <nav>
        {#each [['me', 'Me'], ['game', 'Game'], ['remote', 'TV remote']] as const as [id, label] (id)}
          <button aria-current={tab === id} onclick={() => (tab = id)}>{label}</button>
        {/each}
      </nav>
    {/if}
  </main>
{/if}

<style>
  main { height: 100%; position: relative; display: flex; flex-direction: column; gap: 0.7rem; padding: max(0.8rem, env(safe-area-inset-top)) 1rem max(0.8rem, env(safe-area-inset-bottom)); max-width: 34rem; margin: 0 auto; }
  header { display: flex; align-items: center; gap: 0.7rem; font-size: 1.1rem; }
  .fill { display: grid; place-items: center; width: 2.8rem; height: 2.8rem; border-radius: 12px; background: var(--ink-2); }
  .fill.off { color: var(--marigold); }
  @media (max-width: 350px) { header { gap: 0.3rem; font-size: 1rem; } .fill { width: 2.4rem; } .plate { font-size: 0.9rem; letter-spacing: 0.06em; padding-inline: 0.5em; } }
  .sound { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; padding: 0.6rem; border-radius: 16px; background: var(--ink-2); }
  .sound button { display: flex; align-items: center; justify-content: space-between; gap: 0.6rem; min-height: 2.9rem; padding: 0 0.9rem; border-radius: 12px; background: var(--ink-3); font-weight: 800; }
  .sound i { width: 1.3rem; height: 1.3rem; border-radius: 50%; border: 3px solid var(--cream); } .sound [aria-checked='true'] i { background: var(--parrot); }
  .sound p { grid-column: 1 / -1; font-size: 0.92rem; padding-inline: 0.3rem; }
  .plate { margin-right: auto; background: var(--marigold); color: #14110f; font: 400 1.1rem/1 var(--display); letter-spacing: 0.12em; padding: 0.4em 0.6em; border: 3px solid #14110f; border-radius: 8px; }
  .bar { border-radius: 12px; padding: 0.6rem 0.9rem; font-weight: 800; text-align: left; }
  .warn { background: var(--vermilion); } .tip { background: var(--cobalt); display: flex; justify-content: space-between; gap: 1rem; }
  .grow { flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 0.8rem; }
  .hero { width: min(62vw, 27vh); aspect-ratio: 1; margin: -0.6rem auto; flex-shrink: 0; }
  .name { width: 100%; background: none; border: 0; border-bottom: 3px dashed var(--ink-3); text-align: center; font-weight: 800; font-size: 1.6rem; padding: 0.1rem; }
  .garage { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; }
  .garage button { aspect-ratio: 1; padding: 14%; border-radius: 16px; background: var(--ink-2); }
  .garage button[aria-pressed='true'] { background: var(--cobalt); box-shadow: inset 0 0 0 4px var(--marigold); }
  .garage button:disabled { opacity: 0.18; }
  .big { font-size: 1.5rem; min-height: 4.2rem; margin-bottom: 7px; flex-shrink: 0; }
  .seat { display: flex; align-items: center; gap: 0.7rem; } .seat i { width: 2.4rem; } .seat b { flex: 1; }
  .seat button { padding: 0 0.9rem; min-height: 2.8rem; border-radius: 12px; background: var(--ink-3); font-weight: 800; } .seat .block { background: var(--vermilion); }
  .seat.out b, .seat.out i { opacity: 0.5; } .seat.out span { color: var(--vermilion); font-weight: 800; }
  .quiet { background: none; color: inherit; text-decoration: underline; padding: 0.7rem; min-height: 2.8rem; }
  nav { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.4rem; background: var(--ink-2); padding: 0.35rem; border-radius: 16px; flex-shrink: 0; }
  nav button { background: none; border-radius: 12px; min-height: 2.9rem; font-weight: 800; } nav button[aria-current='true'] { background: var(--cream); color: var(--ink); }
  .note { justify-content: center; align-items: center; text-align: center; } .note h1 { font: 400 2rem/1.1 var(--display); color: var(--marigold); } .note a, .note .big { margin-top: 1rem; } .note .slab { text-decoration: none; }
  .table { overflow: hidden; }
  .invite { display: grid; flex-shrink: 0; margin-bottom: 7px; }
  .cover { position: absolute; z-index: 20; inset: 0; display: grid; place-items: center; padding: 1.2rem; background: #081514d9; }
  .ask { width: min(100%, 24rem); max-height: 100%; overflow-y: auto; display: grid; gap: 0.9rem; padding: 1.3rem 1.2rem 1.6rem; border-radius: 22px; background: var(--ink-2); border: 4px solid var(--marigold); text-align: center; animation: rise 0.22s cubic-bezier(0.2, 1.5, 0.4, 1); } @keyframes rise { from { transform: translateY(2rem) scale(0.94); opacity: 0; } }
  .ask h2, .wait h2 { font: 400 1.5rem/1.15 var(--display); color: var(--marigold); } .ask p { margin-top: -0.2rem; }
  .wait { height: 100%; overflow-y: auto; display: flex; flex-direction: column; align-items: center; justify-content: safe center; gap: 0.7rem; text-align: center; } .wait > i { width: 9rem; } .was { margin-top: 0.8rem; font-weight: 800; }
  .wait .seat { width: 100%; max-width: 24rem; min-height: 4rem; padding: 0.4rem 1rem; border-radius: 16px; background: var(--ink-2); text-align: left; } .wait .seat span { color: var(--marigold); font-weight: 800; }
  main.playing { max-width: 48rem; }
  @media (orientation: landscape) { main.playing { max-width: none; } }
  @media (min-width: 700px) and (min-height: 521px) { main { max-width: 44rem; } .garage { grid-template-columns: repeat(6, 1fr); } }

  /* Phone held sideways: content on the left, everything else in a narrow column on the right. */
  @media (orientation: landscape) and (max-height: 520px) {
    main:not(.note) { max-width: none; display: grid; grid-template: auto auto 1fr auto / minmax(0, 1fr) 11.5rem; gap: 0.4rem 0.9rem; padding: max(0.5rem, env(safe-area-inset-top)) max(0.8rem, env(safe-area-inset-right)) max(0.5rem, env(safe-area-inset-bottom)) max(0.8rem, env(safe-area-inset-left)); }
    main.playing:not(.note) { grid-template-columns: minmax(0, 1fr) 5.6rem; }
    main:not(.note) > :global(*) { grid-column: 2; } main:not(.note) > .cover { grid-area: 1 / 1 / -1 / -1; } .ask { gap: 0.55rem; padding: 0.8rem 1rem 1rem; } .ask h2 { font-size: 1.2rem; } main:not(.note) > section { grid-column: 1; grid-row: 1 / -1; }
    header { gap: 0.4rem; font-size: 1rem; flex-wrap: wrap; justify-content: space-between; } .plate { font-size: 0.95rem; margin: 0; }
    .big { font-size: 1.05rem; align-self: end; min-height: 3rem; } nav { grid-template-columns: 1fr; align-self: end; } nav button { min-height: 2.75rem; }
    .bar { font-size: 0.8rem; padding: 0.35rem 0.6rem; }
    .sound { position: absolute; z-index: 6; inset: 0.5rem 12.6rem auto auto; width: 19rem; box-shadow: 0 0.6rem 2rem #000a; } .playing .sound { right: 6.8rem; }
    .pick { display: grid; grid-template: 1fr auto / minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 0.4rem 0.8rem; }
    .pick .hero { width: min(100%, 60vh); align-self: center; justify-self: center; margin: 0; } .pick .name { grid-column: 1; font-size: 1.2rem; }
    .pick .garage { grid-column: 2; grid-row: 1 / -1; align-content: center; gap: 0.35rem; } .pick .garage button { aspect-ratio: 1.25; padding: 4% 12%; min-height: 44px; }
    .playing .big { display: none; }
  }
  .spin { width: 7rem; animation: drive 0.9s ease-in-out infinite alternate; } @keyframes drive { from { translate: -1.6rem; } to { translate: 1.6rem; } }
</style>
