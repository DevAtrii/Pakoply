<script lang="ts">
  import './settings/kit.css';
  import { asset } from '../audio/engine';
  import { play, speak } from '../audio/mixer';
  import type { Settings } from '../net/room';
  import BoardColours from './settings/BoardColours.svelte';
  import BoardPicker from './settings/BoardPicker.svelte';
  import { mayBe } from './settings/boards';
  import GameTime from './settings/GameTime.svelte';
  import PhoneBoard from './settings/PhoneBoard.svelte';
  import PlaceLook from './settings/PlaceLook.svelte';
  import RentRise from './settings/RentRise.svelte';
  import Size from './settings/Size.svelte';
  import StartCash from './settings/StartCash.svelte';
  import Trades from './settings/Trades.svelte';
  import VoiceSpeed from './settings/VoiceSpeed.svelte';
  import SoundRow from './SoundRow.svelte';
  /** `live`: a game is running, so only comfort settings are offered. */
  let { settings, change, live = false }: { settings: Settings; change: (patch: Partial<Settings>) => void; live?: boolean } = $props();

  const TABS = [['board', 'Board'], ['rules', 'Rules'], ['sound', 'Sound'], ['easy', 'Easy to see']] as const;
  let tab = $state<(typeof TABS)[number][0]>('board');
  /** The small pictures need one real board. A surprise shows the first it may become. */
  const board = $derived(mayBe(settings.board)[0].id);
  const id = $props.id();
</script>

{#snippet rules()}
  <GameTime minutes={settings.minutes} set={(minutes) => change({ minutes })} />
  {#if settings.minutes === null}<RentRise after={settings.riseAfter} set={(riseAfter) => change({ riseAfter })} />{/if}
  <StartCash money={settings.startMoney} set={(startMoney) => change({ startMoney })} />
  <PhoneBoard on={settings.boardOnPhones} flip={(boardOnPhones) => change({ boardOnPhones })} />
  <Trades {settings} {change} />
{/snippet}
{#snippet sound()}
  <div class="set-card rows">
    <SoundRow label="Music" kind="music" on={settings.music} level={settings.musicVolume} flip={(music) => change({ music })} slide={(musicVolume) => change({ musicVolume })} />
    <SoundRow label="Sounds" kind="sounds" on={settings.sfx} level={settings.sfxVolume} flip={(sfx) => change({ sfx })} slide={(sfxVolume) => change({ sfxVolume })} sample={() => play('coins')} />
  </div>
  <div class="talk">
    <div class="set-card"><SoundRow label="Voices" kind="voices" on={settings.voices} level={settings.voiceVolume} flip={(voices) => change({ voices })} slide={(voiceVolume) => change({ voiceVolume })} sample={() => void speak(asset('voice/V34.mp3'), settings.voiceSpeed / 100)} /></div>
    <VoiceSpeed speed={settings.voiceSpeed} off={!settings.voices} set={(voiceSpeed) => change({ voiceSpeed })} />
  </div>
{/snippet}
{#snippet easy()}
  <div class="sizes">
    <Size label="Board size" what="board" percent={settings.boardScale} least={60} most={140} {board} shape={settings.shape} set={(boardScale) => change({ boardScale })} />
    <Size label="Road size" what="road" percent={settings.roadScale} least={80} most={130} {board} shape={settings.shape} set={(roadScale) => change({ roadScale })} />
    <Size label="Text size" what="text" percent={settings.textScale} least={80} most={160} {board} shape={settings.shape} set={(textScale) => change({ textScale })} />
  </div>
  <BoardColours clarity={settings.clarity} {board} shape={settings.shape} set={(clarity) => change({ clarity })} />
  <PlaceLook look={settings.look} set={(look) => change({ look })} />
{/snippet}

<div class="set-panel">
  {#if live}
    <h3>Easy to see</h3>
    <div class="part easy">{@render easy()}</div>
    <h3>Sound</h3>
    <div class="part">{@render sound()}</div>
  {:else}
    <div class="tabs" role="tablist" aria-label="Settings">
      {#each TABS as [name, label] (name)}
        <button data-nav role="tab" id="{id}-{name}" aria-selected={tab === name} aria-controls="{id}-part" onclick={() => (tab = name)}>
          <svg viewBox="0 0 48 32" aria-hidden="true"><g stroke="#14110f" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
            {#if name === 'board'}<path d="M3 5l13-3 16 4 13-3v24l-13 3-16-4-13 3z" fill="#1fa35a" /><path d="M10 22c0-12 9-2 14-8s8-6 12-2" fill="none" stroke="#fff3da" stroke-width="4" stroke-dasharray="4 5" /><path d="M38 21c-8-9-5-15 0-15s8 6 0 15z" fill="#e4382b" />
            {:else if name === 'rules'}<rect x="4" y="9" width="20" height="20" rx="4" fill="#fff3da" transform="rotate(-10 14 19)" /><path d="M10 15v.1M18 22v.1M14 18.6v.1" stroke-width="5" /><circle cx="33" cy="17" r="12.5" fill="#f7a81b" /><path d="M33 9v8l6 4" fill="none" stroke-width="3.4" />
            {:else if name === 'sound'}<path d="M5 11h7l11-9v28l-11-9H5z" fill="#e5408b" /><path d="M29 11q4 5 0 10M35 6q8 10 0 20" fill="none" stroke="#fff3da" stroke-width="4" />
            {:else}<path d="M2 16Q24-9 46 16 24 41 2 16z" fill="#fff3da" /><circle cx="24" cy="16" r="9" fill="#2a5bd7" /><circle cx="24" cy="16" r="4" fill="#14110f" /><path d="M27.5 12.5v.1" stroke="#fff" stroke-width="4" />{/if}
          </g></svg>{label}
        </button>
      {/each}
    </div>
    <div class={['part', tab]} role="tabpanel" id="{id}-part" aria-labelledby="{id}-{tab}">
      {#if tab === 'board'}
        <BoardPicker board={settings.board} shape={settings.shape} pick={(board) => change({ board })} reshape={(shape) => change({ shape })} />
      {:else if tab === 'rules'}{@render rules()}
      {:else if tab === 'sound'}{@render sound()}
      {:else}{@render easy()}{/if}
    </div>
  {/if}
</div>

<style>
  .set-panel { container: panel / inline-size; min-width: 0; flex: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.6em; }
  h3 { margin: 0.2em 0 -0.1em 0.2em; font: 400 1.15em/1.2 var(--display); color: var(--marigold); }
  .tabs { position: sticky; top: 0; z-index: 3; display: grid; grid-template-columns: 1fr 1fr 1fr 1.3fr; gap: 0.3em; padding: 0.3em; border-radius: 16px; background: #0b1a19; box-shadow: 0 0.4em 0.7em -0.3em #0009; }
  .tabs button { min-width: 0; min-height: 44px; padding: 0.3em 0.1em 0.15em; border-radius: 12px; background: none; font-weight: 800; font-size: 0.95em; line-height: 1.15; white-space: nowrap; transition: background 0.12s; }
  .tabs svg { display: block; width: 2.7em; height: 1.8em; margin: 0 auto 0.1em; }
  .tabs [aria-selected='true'] { background: var(--marigold); color: #14110f; }
  .part { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.6em; }
  .rows, .talk { display: grid; gap: 0.6em; } .rows { gap: 0.9em; }
  .sizes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.6em; }
  @media (prefers-reduced-motion: no-preference) { .tabs [aria-selected='true'] svg { animation: set-pop 0.34s cubic-bezier(0.2, 1.7, 0.4, 1); } }
  @container panel (max-width: 20em) { .tabs button { font-size: 0.88em; } }
  @container panel (min-width: 36em) {
    .part:not(.board) { grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }
    .tabs button { display: flex; align-items: center; justify-content: center; gap: 0.5em; font-size: 1.05em; } .tabs svg { margin: 0; }
    .sizes { grid-column: 1 / -1; grid-template-columns: repeat(3, minmax(0, 1fr)); }
    /* The trades take a whole row. With three cards above them, the first one is as tall as the other two. */
    .rules > :global(:last-child) { grid-column: 1 / -1; }
    .rules > :global(:first-child:nth-last-child(4)) { grid-row: span 2; }
  }
</style>
