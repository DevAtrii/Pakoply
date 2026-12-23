<script lang="ts">
  import { CITIES } from '../../content/cities';
  import { placeById } from '../../content/places';
  import type { Player } from '../../engine/types';
  import Art from './Art.svelte';
  import Painting from './Painting.svelte';
  import Rider from './Rider.svelte';
  import Rise from './Rise.svelte';
  /** A place as a small ticket. Used wherever several must be compared or picked. */
  let { place, level = 0, note = '', rise, picked = false, art, owner, disabled = false, onclick }: { place: string; level?: number; note?: string; /** Shown beside a note that is a rent. */ rise?: number; picked?: boolean; art?: 'build'; owner?: Player; disabled?: boolean; onclick?: () => void } = $props();
  const spot = $derived(placeById(place));
  let painted = $state(false);
</script>

<button class={['chip', { picked }]} style="--city:{CITIES[spot.city].color}" aria-pressed={onclick ? picked : undefined} disabled={disabled || !onclick} {onclick}>
  <i class={['mark', { painted }]}><Art id={spot.city} /><Painting {place} bind:ready={painted} /></i>
  <span><b>{spot.name}</b>{#if note}<small>{note}</small>{/if}</span>
  {#if owner}<Rider player={owner} size="2.5em" />{:else if art}<i class="art"><Art id={art} /></i>{:else if level > 0 || rise}<i class={['side', { risen: rise }]}>{#if level > 0}<i class="levels" aria-label="Level {level}">{#each Array.from({ length: level }, (_, i) => i) as step (step)}<u></u>{/each}</i>{/if}<Rise percent={rise} /></i>{/if}
</button>

<style>
  .chip { container-type: inline-size; display: flex; align-items: center; gap: 0.45em; width: 100%; min-width: 0; min-height: max(44px, 3.75em); padding: 0 0.5em 0 0; border-radius: 0.75em; background: var(--cream); color: #14110f; text-align: left; overflow: hidden; box-shadow: inset 0 0 0 0.12em #14110f33; transition: translate 90ms; }
  .chip:disabled { opacity: 1; }
  .mark { flex: none; align-self: stretch; width: 2.5em; display: grid; place-items: center; padding: 0.42em; background: var(--city); color: #fff; }
  /* The city keeps its colour as a stripe beside the painting. */
  .painted { position: relative; width: 4.1em; padding: 0 0.32em 0 0; } .painted :global(svg) { display: none; } .painted :global(img) { position: absolute; inset: 0 0.32em 0 0; width: calc(100% - 0.32em); }
  span { flex: 1; min-width: 0; }
  b { display: block; font-weight: 800; font-size: 0.95em; line-height: 1.05; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; }
  small { display: block; font: 400 0.92em/1.15 var(--display); color: #107a40; white-space: nowrap; }
  .art { width: 1.9em; flex: none; }
  .side { flex: none; display: grid; justify-items: center; gap: 0.35em; } .risen .levels { flex-direction: row; } .risen u { width: 0.62em; }
  /* The swollen tag needs the room of half the painting. */
  .painted:has(~ .risen) { width: 2.7em; }
  .levels { display: flex; flex-direction: column-reverse; gap: 0.12em; }
  u { width: 1em; height: 0.55em; border-radius: 0.12em; background: var(--vermilion); box-shadow: inset 0 0.14em 0 #ffffff66; }
  /* Narrow tickets keep the words and give up the decoration. */
  @container (max-width: 10.9em) { .mark:not(.painted) { width: 1.75em; padding: 0.22em; } .painted { width: 2.7em; } small { font-size: 0.82em; } b { font-size: 0.88em; } .art { display: none; } .chip :global(.rider) { font-size: 0.72em; } .levels { margin-left: -0.3em; } u { width: 0.7em; } }
  @container (max-width: 8.9em) { .chip { gap: 0.3em; } .chip :global(.rider) { font-size: 0.56em; } .side:not(.risen) u { width: 0.42em; } .risen u { width: 0.5em; } .side { font-size: 0.92em; } b { font-size: 0.84em; } }
  /* No room for a painting beside the words, nor for the swollen tag. The full card shows both. */
  @container (max-width: 9.4em) { .side :global(.rise) { display: none; } .risen .levels { flex-direction: column-reverse; } .mark.painted { width: 1.75em; padding: 0.22em; } .painted :global(svg) { display: block; } .painted :global(img) { display: none; } }
  .picked { background: var(--marigold); box-shadow: inset 0 0 0 0.22em #14110f; translate: 0 -0.15em; }
  .picked small { color: #14110f; }
</style>
