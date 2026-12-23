<script lang="ts">
  import { cardById } from '../../../content/cards';
  import CardFace from '../CardFace.svelte';
  import type { Table } from '../logic';
  let { id, table }: { id: string; table: Table } = $props();
  const card = $derived(cardById(id));
  const RAYS = { good: ['#1fa35a', '#ffd34d'], bad: ['#e4382b', '#7d1a14'], odd: ['#f7a81b', '#e5408b'] };
</script>

<div class="show">
  <i class="h-rays" style="--size: 54em; --ray: {RAYS[card.mood][0]}; --ray-2: {RAYS[card.mood][1]}"></i>
  <div class="turn">
    <div class="side back"><CardFace city={card.city} /></div>
    <div class="side front"><CardFace city={card.city} {card} text={table.fair(card.text)} /></div>
  </div>
</div>

<style>
  .show { position: relative; perspective: 70em; }
  .h-rays { animation: h-turn 14s linear infinite, h-pop 0.4s ease-out 0.62s backwards; }
  .turn { position: relative; width: 25em; height: 33em; transform-style: preserve-3d; animation: come 0.45s cubic-bezier(0.2, 1.3, 0.4, 1), flip 0.5s cubic-bezier(0.4, 0, 0.3, 1.25) 0.45s backwards; }
  .side { position: absolute; inset: 0; backface-visibility: hidden; filter: drop-shadow(0 0.5em 0 #081514); } .back { transform: rotateY(180deg); }
  @keyframes come { from { translate: 0 -120%; rotate: -20deg; scale: 0.4; } }
  @keyframes flip { from { transform: rotateY(180deg); } }
</style>
