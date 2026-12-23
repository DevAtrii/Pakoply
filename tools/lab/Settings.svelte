<script lang="ts">
  import { padKeyFrom, moveFocus } from '../../src/ui/nav';
  import { cleanSettings, DEFAULT_SETTINGS, type Settings } from '../../src/net/room';
  import SettingsPanel from '../../src/ui/SettingsPanel.svelte';
  /** The panel in the same boxes as in the game: the TV's lobby and its menu, and the host's phone. */
  let { where, live, start, wait }: { where: 'tv' | 'phone'; live: boolean; start: Partial<Settings>; wait: number } = $props();
  // svelte-ignore state_referenced_locally
  let settings = $state.raw(cleanSettings(start, DEFAULT_SETTINGS));
  const lab = window as unknown as { settings: Settings; patches: Partial<Settings>[] };
  lab.patches = [];
  $effect(() => void (lab.settings = settings));
  /** The answer comes back from the room a moment later, as over a real network. */
  function change(patch: Partial<Settings>) {
    lab.patches.push(patch);
    setTimeout(() => (settings = cleanSettings(patch, settings)), wait);
  }
  function key(event: KeyboardEvent) {
    const pad = event.key === 'Enter' ? 'ok' : padKeyFrom(event);
    if (where !== 'tv' || !pad) return;
    event.preventDefault();
    moveFocus(pad);
  }
</script>

<svelte:window onkeydown={key} />
{#if where === 'phone'}
  <main class="phone"><section class="grow"><SettingsPanel {settings} {live} {change} /><button class="slab">Share link</button></section></main>
{:else if live}
  <main class="tv"><div class="sheet"><div class="invite"></div><div class="scroll"><SettingsPanel {settings} live {change} /></div><div class="actions"><button class="slab" data-nav>Close</button><button class="slab" data-nav>Pause game</button></div></div></main>
{:else}
  <main class="tv"><section class="lobby"><div></div><div class="side"><div class="scroll"><SettingsPanel {settings} {change} /></div><div class="actions"><button class="slab" data-nav>Start</button><button class="slab" data-nav>Players</button></div></div></section></main>
{/if}

<style>
  main { height: 100%; }
  .phone { max-width: 34rem; margin: 0 auto; padding: 1rem; display: flex; flex-direction: column; } .grow { flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 0.8rem; }
  @media (orientation: landscape) and (max-height: 520px) { .phone { max-width: none; padding: 0.5rem calc(0.8rem + 12.4rem) 0.5rem 0.8rem; } }
  .tv { font-size: clamp(14px, 1.45vmin + 0.35vw, 34px); display: flex; } .tv :global([data-nav]:focus) { outline: 0.28em solid var(--marigold); outline-offset: 0.22em; }
  .lobby { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 3em; align-items: center; padding: 1.6em 3em; }
  .side { min-height: 0; max-height: 100%; display: flex; flex-direction: column; gap: 1.6em; } .scroll { overflow-y: auto; max-height: 62vh; padding: 0.5em; } .actions { display: flex; gap: 0.9em; }
  .sheet { position: absolute; inset: 0; margin: auto; width: min(42em, 92vw); height: fit-content; max-height: 92vh; display: flex; flex-direction: column; gap: 1em; padding: 1.2em; border-radius: 1.2em; background: var(--ink); border: 0.3em solid var(--marigold); } .invite { flex: none; height: 7.4em; border-radius: 0.6em; background: #ffffff0f; }
  .sheet .scroll { max-height: none; }
</style>
