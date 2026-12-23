<script lang="ts">
  import qrcode from 'qrcode-generator';
  import { RoomHost } from '../net/host';
  import { joinLink, type PadKey } from '../net/protocol';
  import { MAX_PLAYERS, type RoomView, type Route } from '../net/room';
  import { moveFocus, padKeyFrom } from '../ui/nav';
  import Ping from '../ui/Ping.svelte';
  import SettingsPanel from '../ui/SettingsPanel.svelte';
  import VehicleIcon from '../ui/VehicleIcon.svelte';

  let room = $state.raw<RoomView>(null!);
  let nets = $state.raw<Record<string, { rtt: number | null; route: Route }>>({});
  let status = $state<RoomHost['status']>('opening');
  let shout = $state('');
  let openSettings = $state(false);
  let quiet: ReturnType<typeof setTimeout> | undefined;

  function say(text: string) {
    shout = text;
    clearTimeout(quiet);
    quiet = setTimeout(() => (shout = ''), 3500);
  }
  const host = new RoomHost({
    changed: refresh,
    pad,
    joined: (seat, again, first) => say(again ? `${seat.name} is back` : first ? `${seat.name} is the host` : `${seat.name} joined`),
    farAway: (seat) => say(`${seat.name}: same Wi-Fi is faster`),
    started: () => (openSettings = false),
  });
  function refresh() {
    room = host.room.view();
    status = host.status;
    nets = Object.fromEntries(room.seats.map((seat) => [seat.id, host.net(seat.id)]));
  }
  refresh();
  $effect(() => {
    host.open();
    return () => host.close();
  });

  function pad(key: PadKey) {
    if (key === 'back') openSettings = false;
    if (key === 'in' || key === 'out') return host.changeSettings({ boardScale: room.settings.boardScale + (key === 'in' ? 10 : -10) });
    moveFocus(key);
  }
  function onkeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') openSettings = false;
    const key = padKeyFrom(event);
    if (!key) return;
    event.preventDefault();
    moveFocus(key);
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

<main style="--scale: {room.settings.textScale / 100}">
  <div class="tape"></div>
  {#if room.phase === 'playing'}
    <section class="soon">
      <h1>PAKOPLY</h1>
      <div class="convoy">{#each room.seats as seat (seat.id)}<i><VehicleIcon id={seat.vehicle} /></i>{/each}</div>
      <p>Everyone is connected. The board arrives in the next build.</p>
      <button class="slab" data-nav onclick={() => host.lobby()}>Back to lobby</button>
    </section>
  {:else}
    <section class="lobby">
      <div class="join">
        <h1>PAKOPLY</h1>
        <div class={['qr', { dim: status !== 'open' }]}>
          <svg viewBox="-2 -2 {qr.size + 4} {qr.size + 4}" role="img" aria-label="QR code to join room {room.code}" shape-rendering="crispEdges"><path d={qr.path} fill="#14110f" /></svg>
        </div>
        <div class="plate" aria-label="Room code">{room.code}</div>
        <p class="how">{status === 'open' ? 'Scan with your phone' : status === 'opening' ? 'Opening room' : 'No internet, trying again'}</p>
      </div>

      <div class="side">
        {#if openSettings}
          <div class="scroll"><SettingsPanel settings={room.settings} change={(patch) => host.changeSettings(patch)} /></div>
        {:else}
          <ol class="parking">
            {#each slots as seat, index (seat?.id ?? `empty${index}`)}
              <li class={{ here: seat, gone: seat && !seat.online, ready: seat?.ready || seat?.admin }}>
                {#if seat}
                  <i><VehicleIcon id={seat.vehicle} /></i>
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
          <a class="slab" style="--face: var(--ink-3)" data-nav href="#/join">Join another room</a>
        </div>
      </div>
    </section>
  {/if}
  <div class="tape"></div>
  {#if shout}<div class="shout" role="status">{shout}</div>{/if}
</main>

<style>
  main { height: 100%; min-height: 100%; display: flex; flex-direction: column; font-size: calc(clamp(14px, 1.45vmin + 0.35vw, 34px) * var(--scale)); background: radial-gradient(120% 90% at 22% 45%, var(--ink-3), var(--ink) 62%); }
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
  li { aspect-ratio: 4 / 5; min-width: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.2em; padding: 0.6em; border: 0.18em dashed #ffffff33; border-bottom: 0; border-radius: 0.8em 0.8em 0 0; text-align: center; }
  li.here { border: 0; border-radius: 0.8em; background: var(--ink-2); animation: park 0.5s cubic-bezier(0.2, 1.5, 0.4, 1); }
  li.ready { box-shadow: inset 0 -0.35em 0 var(--parrot); } li.gone { opacity: 0.4; }
  li i { width: 58%; } li b { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 800; font-size: 1.05em; }
  .num { font: 400 2.4em/1 var(--display); color: #ffffff2b; }
  .meta { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5em; font-size: 0.86em; } em { font-style: normal; font-weight: 800; color: var(--marigold); } em.ok { color: #45d483; }
  @keyframes park { from { transform: translateX(60%) rotate(6deg); opacity: 0; } }
  .actions { display: flex; gap: 0.9em; flex-wrap: wrap; } .slab { font-size: 1.15em; text-decoration: none; } .actions .slab:first-child { flex: 1; }
  .soon { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1.4em; text-align: center; } .soon p { font-size: 1.4em; } .convoy { display: flex; gap: 1em; } .convoy i { width: 6em; }
  .shout { position: fixed; left: 50%; bottom: 0.9em; translate: -50%; background: var(--rani); color: #fff; font-weight: 800; font-size: 1.5em; padding: 0.5em 1.1em; border-radius: 0.8em; animation: pop 0.3s cubic-bezier(0.2, 1.6, 0.4, 1); }
  @keyframes pop { from { transform: scale(0.6); opacity: 0; } }
  @media (max-aspect-ratio: 1/1) {
    main { height: auto; } .lobby { grid-template-columns: 1fr; padding: 1.4em 1.2em; gap: 1.6em; } .qr { width: min(70vw, 40vh); }
  }
</style>
