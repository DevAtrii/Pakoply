<script lang="ts">
  import { untrack } from 'svelte';
  import { play } from '../../audio/mixer';
  import Wallet from '../../ui/money/Wallet.svelte';
  import Puff from './Puff.svelte';
  /** The first time all rents go up: the tag bursts a button, your wallet faints and a moth moves out. Taps go straight through it. */
  let { percent, done }: { percent: number; done: () => void } = $props();
  const FAINTS = 1000;
  const END = 2100;
  let fainted = $state(false);

  $effect(() =>
    untrack(() => {
      const faint = setTimeout(() => { fainted = true; play('wallet-sob', { gain: 0.7 }); navigator.vibrate?.([40, 60, 160]); }, FAINTS);
      const end = setTimeout(done, END);
      return () => { clearTimeout(faint); clearTimeout(end); };
    }),
  );
</script>

<div class="mehngai" aria-hidden="true">
  <div class="tag"><Puff {percent} slow /></div>
  <h2>Mehngai!</h2>
  <div class="floor">
    <div class={['batwa', { fainted }]}><Wallet mood={fainted ? 'cry' : 'worry'} /></div>
    {#if fainted}<svg class="moth" viewBox="0 0 60 50"><g stroke="#14110f" stroke-width="3" stroke-linejoin="round"><path class="wing" d="M28 24C14 2 2 8 4 20s14 16 24 8z" fill="#cbb490" /><path class="wing right" d="M32 24C46 2 58 8 56 20s-14 16-24 8z" fill="#cbb490" /><path d="M30 14v26" stroke-width="8" stroke-linecap="round" /><path d="M29 14l-6-9M31 14l6-9" fill="none" stroke="#fff3da" stroke-linecap="round" /></g></svg>{/if}
  </div>
</div>

<style>
  .mehngai { position: absolute; z-index: 8; inset: 0; pointer-events: none; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.5em; overflow: hidden; border-radius: 1.5em; background: repeating-conic-gradient(from 4deg at 50% 38%, #ffffff12 0 10deg, transparent 0 20deg) #b3246bf2; animation: come 0.18s ease-out, go 0.2s ease-in 1.9s forwards; }
  .tag { width: min(17em, 70cqw, 48cqh); aspect-ratio: 200 / 180; }
  h2 { font: 400 2.6em/1 var(--display); color: var(--cream); text-shadow: 0 0.09em 0 #14110f; rotate: -3deg; }
  .floor { position: relative; width: min(11em, 30cqh); margin-top: 1em; }
  .batwa { transform-origin: 50% 62%; animation: sway 0.25s ease-in-out infinite alternate; }
  .fainted { animation: faint 0.5s cubic-bezier(0.5, 0, 0.7, 1) forwards; }
  .moth { position: absolute; width: 3.4em; left: 45%; top: -0.6em; animation: flee 0.95s ease-out forwards; }
  .wing { transform-origin: 30px 25px; animation: flap 0.12s linear infinite alternate; }
  :global(.wide) .mehngai { flex-flow: row wrap; column-gap: 2em; }
  @keyframes come { from { opacity: 0; scale: 1.05; } } @keyframes go { to { opacity: 0; } }
  @keyframes sway { from { rotate: -3deg; } to { rotate: 3deg; } }
  @keyframes faint { 0% { rotate: 0deg; } 25% { rotate: 9deg; } 75% { rotate: -96deg; translate: 0 1.1em; } 88% { rotate: -82deg; translate: 0 0.7em; } 100% { rotate: -90deg; translate: 0 1em; } }
  @keyframes flee { 30% { translate: 2.6em -3em; rotate: 25deg; } 60% { translate: 0.6em -6em; rotate: -20deg; } 100% { translate: 6em -11em; rotate: 30deg; opacity: 0; } }
  @keyframes flap { to { transform: scaleX(0.35); } }
</style>
