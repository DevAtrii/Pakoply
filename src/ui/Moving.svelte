<script lang="ts">
  import { wantJoke } from './jokes';
  /** The painting of a place coming alive, once. It lies on top of the still one, which stays when this one cannot load. */
  let { place }: { place: string } = $props();
  /** A picture file cannot see this setting by itself, so it is asked for its last frame. */
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let src = $state('');

  $effect(() => {
    const name = place;
    let url = '';
    let gone = false;
    // An address of its own each time. Otherwise the browser shows the finished animation again.
    wantJoke(name).then((file) => {
      if (gone) return;
      url = URL.createObjectURL(file);
      src = still ? `${url}#${name}-still` : url;
    }, () => {});
    return () => {
      gone = true;
      src = '';
      if (url) URL.revokeObjectURL(url);
    };
  });
</script>

{#if src}<img {src} alt="" draggable="false" />{/if}

<style>
  img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; user-select: none; -webkit-user-drag: none; }
</style>
