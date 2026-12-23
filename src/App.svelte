<script lang="ts">
  import type { Component } from 'svelte';
  import { cleanCode } from './net/protocol';
  import Landing from './phone/Landing.svelte';
  import VehicleIcon from './ui/VehicleIcon.svelte';

  let hash = $state(location.hash);
  const code = $derived(hash.startsWith('#/j/') ? cleanCode(hash.slice(4)) : '');
  const handheld = matchMedia('(pointer: coarse) and (max-width: 820px), (pointer: coarse) and (max-height: 500px)').matches;
  const page = $derived(code.length === 4 ? 'phone' : hash === '#/garage' ? 'garage' : hash === '#/screen' || (hash !== '#/join' && !handheld) ? 'screen' : 'landing');

  // Every page is a download of its own, so a phone that scans the code never waits for the TV's 3D board.
  const PAGES: Record<'phone' | 'screen' | 'garage', () => Promise<{ default: Component<any> }>> = {
    phone: () => import('./phone/Phone.svelte'),
    screen: () => import('./screen/Screen.svelte'),
    garage: () => import('./ui/Garage.svelte'),
  };
  /** After an update of the site an open page may ask for files that are gone. Loading it again fixes that. */
  function again() {
    const last = Number(sessionStorage.getItem('pakoply.reload') ?? 0);
    if (Date.now() - last < 20_000) return;
    sessionStorage.setItem('pakoply.reload', String(Date.now()));
    location.reload();
  }
</script>

<svelte:window onhashchange={() => (hash = location.hash)} />

{#if page === 'landing'}
  <Landing />
{:else}
  {#await PAGES[page]()}
    <div class="wait"><VehicleIcon id="rickshaw" /></div>
  {:then { default: Page }}
    {#key code}<Page {code} />{/key}
  {:catch}
    <div class="wait" {@attach again}><button onclick={() => location.reload()}>Try again</button></div>
  {/await}
{/if}

<style>
  .wait { position: fixed; inset: 0; display: grid; place-items: center; }
  .wait :global(svg) { width: 7rem; }
  .wait button { padding: 0.8em 1.4em; border-radius: 1em; font-size: 1.2rem; }
  @media (prefers-reduced-motion: no-preference) { .wait :global(svg) { animation: ride 0.5s ease-in-out infinite alternate; } }
  @keyframes ride { from { transform: translateY(-4px) rotate(-3deg); } to { transform: translateY(3px) rotate(3deg); } }
</style>
