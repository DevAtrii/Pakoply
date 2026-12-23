<script lang="ts">
  import { VEHICLES, type VehicleId } from '../content/vehicles';
  import { RoomClient } from '../net/client';
  import type { ToHost } from '../net/protocol';
  import type { RoomView } from '../net/room';
  import { rememberPhone } from '../net/storage';
  import { full, goFull, leaveFull } from '../ui/fullscreen.svelte';
  import Glyph from '../ui/Glyph.svelte';
  import Ping from '../ui/Ping.svelte';
  import SettingsPanel from '../ui/SettingsPanel.svelte';
  import Vehicle3D from '../ui/Vehicle3D.svelte';
  import VehicleIcon from '../ui/VehicleIcon.svelte';
  import VehiclePic from '../ui/VehiclePic.svelte';
  import Console from './Console.svelte';

  let { code }: { code: string } = $props();
  let tab = $state<'me' | 'game' | 'remote'>('me');
  let room = $state.raw<RoomView | null>(null);
  let link = $state.raw<Pick<RoomClient, 'status' | 'refusal' | 'you' | 'rtt' | 'route' | 'tv'>>({ status: 'connecting', refusal: null, you: null, rtt: null, route: 'unknown', tv: { full: 'off', focus: '' } });
  let hideTip = $state(false);
  const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent);
  const installed = matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;

  // svelte-ignore state_referenced_locally
  const client = new RoomClient(code, () => {
    room = client.room;
    link = { status: client.status, refusal: client.refusal, you: client.you, rtt: client.rtt, route: client.route, tv: client.tv };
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
  const REFUSED = {
    full: ['Room is full', 'Ask the host for a new game.'],
    started: ['Game already started', 'Ask the host for a new game.'],
    removed: ['The host removed you', 'You can join again.'],
    blocked: ['The host blocked you', 'Only the host can let you back in.'],
  };
</script>

{#if link.status === 'refused' || link.status === 'notfound'}
  <main class="note">
    <h1>{link.refusal ? REFUSED[link.refusal][0] : `No room ${code}`}</h1>
    <p>{link.refusal ? REFUSED[link.refusal][1] : 'Check the code on the screen.'}</p>
    {#if link.refusal === 'removed'}<button class="slab big" onclick={() => client.rejoin()}>Join again</button>{/if}
    <a class={link.refusal === 'removed' ? 'quiet' : 'slab'} href="#/join">Enter code</a>
  </main>
{:else if !room || !me}
  <main class="note"><div class="spin"><VehicleIcon id="rickshaw" /></div><h1>{code}</h1><p>Connecting</p></main>
{:else}
  <main class={{ sideways: tab === 'remote' }}>
    <header>
      <span class="plate">{room.code}</span>
      <Ping rtt={link.rtt} route={link.route} online={link.status === 'joined'} />
      {#if !installed}
        <button class="fill" aria-label={full.now === 'on' ? 'Exit full screen' : 'Full screen'} onclick={() => (full.now === 'on' ? leaveFull() : goFull(true))}><Glyph id={full.now === 'on' ? 'window' : 'full'} /></button>
      {/if}
    </header>
    {#if full.now === 'never'}
      <button class="bar tip" onclick={leaveNote}>{iphone ? 'iPhone: Share, then Add to Home Screen' : 'This browser has no full screen'} <b>OK</b></button>
    {/if}
    {#if link.status === 'retrying'}<p class="bar warn">Reconnecting, your seat is safe</p>{/if}
    {#if (link.route === 'internet' || link.route === 'relay') && !hideTip}
      <button class="bar tip" onclick={() => (hideTip = true)}>Same Wi-Fi as the screen is faster <b>OK</b></button>
    {/if}

    {#if room.phase === 'playing' && tab === 'me'}
      <section class="note grow">
        <div class="hero"><Vehicle3D id={me.vehicle} driving /></div>
        <h1>You are in</h1>
        <p>The board arrives in the next build.</p>
        {#if me.admin}<button class="slab" onclick={() => send({ t: 'lobby' })}>Back to lobby</button>{/if}
      </section>
    {:else if tab === 'me'}
      <section class="grow">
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
        {#each room.phase === 'lobby' ? others : [] as seat (seat.id)}
          <div class="seat"><i><VehiclePic id={seat.vehicle} /></i><b>{seat.name}</b><button aria-label="Remove {seat.name}" onclick={() => send({ t: 'remove', id: seat.id })}>Remove</button>{#if !seat.owner}<button class="block" aria-label="Block {seat.name}" onclick={() => send({ t: 'block', id: seat.id })}>Block</button>{/if}</div>
        {/each}
        {#each room.blocked as item (item.id)}
          <div class="seat out"><i><VehiclePic id={item.vehicle} /></i><b>{item.name}</b><span>Blocked</span><button aria-label="Unblock {item.name}" onclick={() => send({ t: 'unblock', id: item.id })}>Unblock</button></div>
        {/each}
        <button class="quiet" onclick={() => send({ t: 'forget' })}>Forget this phone as host</button>
      </section>
    {:else}
      <section class="grow"><Console tv={link.tv} settings={room.settings} {send} /></section>
    {/if}

    {#if room.phase === 'lobby'}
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
  main { height: 100%; display: flex; flex-direction: column; gap: 0.7rem; padding: max(0.8rem, env(safe-area-inset-top)) 1rem max(0.8rem, env(safe-area-inset-bottom)); max-width: 34rem; margin: 0 auto; }
  header { display: flex; align-items: center; gap: 0.7rem; font-size: 1.1rem; }
  .fill { display: grid; place-items: center; width: 2.8rem; height: 2.8rem; border-radius: 12px; background: var(--ink-2); }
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
  @media (orientation: landscape) and (max-height: 520px) {
    main.sideways { max-width: none; display: grid; grid-template: auto auto 1fr auto / minmax(0, 1fr) 12.5rem; gap: 0.5rem 1rem; padding-inline: max(1rem, env(safe-area-inset-left)); }
    .sideways > * { grid-column: 2; } .sideways > section { grid-column: 1; grid-row: 1 / -1; }
    .sideways header { gap: 0.4rem; font-size: 1rem; } .sideways .plate { font-size: 0.95rem; }
    .sideways .big { font-size: 1.05rem; align-self: end; min-height: 3.2rem; } .sideways nav { grid-template-columns: 1fr; }
  }
  .spin { width: 7rem; animation: drive 0.9s ease-in-out infinite alternate; } @keyframes drive { from { translate: -1.6rem; } to { translate: 1.6rem; } }
</style>
