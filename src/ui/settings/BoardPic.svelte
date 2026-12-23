<script lang="ts">
  import type { BoardDef, BoardShape } from '../../content/boards';
  import { CITIES } from '../../content/cities';
  import CityArt from '../../screen/game/CityArt.svelte';
  import { boardPic } from './boards';
  import RoadLine from './RoadLine.svelte';
  /** The board's photo. If it is missing, a painted map with the same road takes its place. */
  let { board, shape }: { board: BoardDef; shape: BoardShape } = $props();
  const src = $derived(boardPic(board.id, shape));
  let missing = $state('');
</script>

<div class="pic" style="--city: {CITIES[board.city].color}">
  {#if missing === src}
    <svg viewBox="-24 -13.5 48 27" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect x="-40" y="-24" width="80" height="48" fill="#fff3da" opacity="0.72" />
      <RoadLine id={board.id} {shape} />
    </svg>
    <i><CityArt city={board.city} /></i>
  {:else}
    <img {src} alt="" width="640" height="360" loading="lazy" decoding="async" draggable="false" onerror={() => (missing = src)} />
  {/if}
</div>

<style>
  .pic { position: relative; width: 100%; height: 100%; overflow: hidden; background: var(--city); }
  img, svg { display: block; width: 100%; height: 100%; object-fit: cover; }
  i { position: absolute; right: 4%; bottom: 6%; width: 17%; aspect-ratio: 1; }
</style>
