<script lang="ts">
  import { play } from '../audio/mixer';
  import { jokeOf } from '../content/art';
  import { CAPTIONS } from '../content/captions';
  import { placeById } from '../content/places';

  /** The hidden joke behind a place's painting. `n` must differ each time, or the browser shows the finished animation again. */
  let { place, n, done }: { place: string; n: number; done: () => void } = $props();
  const SHOWN = 4200;
  /** A picture file cannot see this setting by itself, so it is asked for its last frame. */
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ready = $state(false);
  let leave: ReturnType<typeof setTimeout> | undefined;

  function begin() {
    ready = true;
    play('open');
    leave = setTimeout(done, SHOWN);
  }
  $effect(() => () => clearTimeout(leave));
</script>

<button class={['joke', { ready }]} aria-label={placeById(place).name} onclick={done}>
  <img src="{jokeOf(place)}?{n}{still ? `#${place}-still` : ''}" alt="" onload={begin} onerror={done} />
  {#if CAPTIONS[place]}<b>{CAPTIONS[place]}</b>{/if}
</button>

<style>
  .joke { position: absolute; z-index: 5; inset: 0; margin: auto; width: min(84vw, 96vh); height: fit-content; padding: 0; background: none; border: 0; visibility: hidden; }
  .ready { visibility: visible; animation: slam 0.45s cubic-bezier(0.2, 1.5, 0.4, 1), leave 0.3s 3.9s ease-in forwards; }
  img { display: block; width: 100%; aspect-ratio: 4 / 3; border: 0.45em solid var(--marigold); outline: 0.2em dashed #14110f; outline-offset: -0.33em; border-radius: 1.4em; box-shadow: 0 0 0 0.22em #14110f, 0 1.2em 0 #081514; background: var(--ink-2); }
  b { position: absolute; inset: auto 0 -0.55em; width: fit-content; max-width: 94%; margin: auto; padding: 0.15em 0.7em 0.2em; font: 400 min(2.6em, 6vw) / 1.15 'Bowlby One', sans-serif; color: #fff3da; background: var(--vermilion); border: 0.11em solid #14110f; border-radius: 0.5em; rotate: -2deg; animation: slam 0.4s 1.5s cubic-bezier(0.2, 1.6, 0.4, 1) backwards; }
  @keyframes slam { from { scale: 0.3; opacity: 0; rotate: -8deg; } }
  @keyframes leave { to { scale: 0.7; opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .ready, b { animation: none; } }
</style>
