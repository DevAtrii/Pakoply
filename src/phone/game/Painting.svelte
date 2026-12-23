<script lang="ts">
  import { artOf } from '../../content/art';
  import Moving from '../../ui/Moving.svelte';
  /**
   * The painting of a place. It takes no room until it has really loaded, so a missing file leaves the card as it was.
   * With `joke` it comes alive when its card opens, each time `joke` changes, and on every tap.
   */
  let { place, ready = $bindable(false), joke }: { place: string; ready?: boolean; joke?: unknown } = $props();
  let loaded = $state('');
  let taps = $state(0);
  $effect(() => {
    ready = loaded === place;
  });
</script>

{#snippet picture()}<img src={artOf(place)} alt="" width="240" height="180" decoding="async" draggable="false" hidden={loaded !== place} onload={() => (loaded = place)} onerror={() => (loaded = '')} />{/snippet}

{#if joke}
  <!-- Only for fun, so it is not announced as a button. -->
  <!-- svelte-ignore a11y_no_static_element_interactions, a11y_click_events_have_key_events -->
  <span class={{ on: loaded === place }} onclick={() => (taps += 1)}>{@render picture()}{#if loaded === place}{#key `${taps} ${joke}`}<Moving {place} />{/key}{/if}</span>
{:else}{@render picture()}{/if}

<style>
  span { display: contents; } .on { position: relative; display: block; width: 100%; height: 100%; }
  img { display: block; width: 100%; height: 100%; object-fit: cover; user-select: none; -webkit-user-drag: none; }
  img[hidden] { display: none; }
</style>
