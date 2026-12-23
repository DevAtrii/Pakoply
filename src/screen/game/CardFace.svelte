<script lang="ts">
  import { CITIES } from '../../content/cities';
  import type { Card, CityId } from '../../content/types';
  import Art from './Art.svelte';
  import CardMotif from './CardMotif.svelte';
  import CardScene from './CardScene.svelte';
  import CityArt from './CityArt.svelte';
  /** One side of a city card. Without `card` it is the back. `text` is the rule with the amounts of this game. Fills its box, sizes follow the font size. */
  let { city, card, text }: { city: CityId; card?: Card; text?: string } = $props();
  const MOOD = { good: '#1fa35a', bad: '#e4382b', odd: '#f7a81b' };
</script>

<div class={['card', city, card?.mood]} style="--city: {CITIES[city].color}; --mood: {card ? MOOD[card.mood] : 'var(--marigold)'}">
  {#if card}
    <div class="view"><CardScene {city} /><i class="rays"></i><i class="motif"><CardMotif id={card.id} /></i></div>
    <b>{card.title}</b>
    <p>{text ?? card.text}</p>
  {:else}
    <div class="back">{#each [0, 1, 2, 3] as corner (corner)}<i class="petal c{corner}"><Art id="flower" /></i>{/each}<i class="ring"></i><i class="sign"><CityArt {city} /></i><b>{CITIES[city].name}</b></div>
  {/if}
</div>

<style>
  .card { width: 100%; height: 100%; display: flex; flex-direction: column; border: 0.32em solid #14110f; border-radius: 1.5em; padding: 0.85em; background-color: var(--city); overflow: hidden; color: #14110f; text-align: center; }
  /* Every city paints its border its own way: kite diamonds, waves, woven cloth, pottery dots and hill lines. */
  .lahore { background-image: conic-gradient(from 45deg at 50% 50%, #f7a81b 90deg, transparent 0 180deg, #e5408b 0 270deg, transparent 0); background-size: 1.1em 1.1em; }
  .karachi { background-image: radial-gradient(circle at 50% 100%, transparent 0.24em, #8be3ee 0.26em 0.42em, transparent 0.44em); background-size: 1em 0.55em; }
  .faisalabad { background-image: repeating-linear-gradient(90deg, #e4382b 0 0.25em, transparent 0 0.55em), repeating-linear-gradient(0deg, #fff3da 0 0.14em, transparent 0 0.55em); }
  .multan { background-image: radial-gradient(circle, #fff3da 0.17em, transparent 0.19em), radial-gradient(circle, #1c3fa8 0.2em, transparent 0.22em); background-size: 0.9em 0.9em; background-position: 0 0, 0.45em 0.45em; }
  .islamabad { background-image: repeating-radial-gradient(circle at 50% 120%, #ffffff66 0 0.13em, transparent 0 0.8em); }
  .view { position: relative; flex: 1; min-height: 0; border: 0.24em solid #14110f; border-radius: 0.9em 0.9em 0 0; overflow: hidden; }
  .view :global(> svg) { position: absolute; inset: 0; }
  .rays { position: absolute; inset: -40%; background: repeating-conic-gradient(#ffffff55 0 9deg, transparent 0 18deg); mask: radial-gradient(circle, #000 12%, transparent 58%); }
  .motif { position: absolute; inset: 7% 8% 5%; }
  .motif :global(svg) { position: static; }
  .card > b { position: relative; margin: 0 -0.25em; padding: 0.4em 0.45em 0.34em; background: var(--mood); color: #fff; border: 0.18em solid #14110f; font: 400 2em/1.04 var(--display); text-wrap: balance; }
  .odd > b { color: #14110f; }
  p { background: var(--cream); border: 0.16em solid #14110f; border-top: 0; border-radius: 0 0 0.6em 0.6em; padding: 0.42em 0.4em 0.34em; font-weight: 800; font-size: 1.75em; line-height: 1.05; text-wrap: balance; }
  .back { position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.8em; border: 0.24em solid #14110f; border-radius: 0.9em; background: radial-gradient(circle at 50% 44%, #fff3da 0 7.2em, #14110f 7.25em 7.5em, transparent 7.55em), var(--city); overflow: hidden; }
  .ring { position: absolute; left: 50%; top: 44%; width: 21em; height: 21em; translate: -50% -50%; border-radius: 50%; border: 0.95em dotted var(--cream); }
  .sign { position: relative; width: 9.5em; height: 9.5em; margin-top: 0.6em; }
  .back b { position: relative; margin-top: 1.5em; padding: 0.3em 0.7em 0.2em; background: var(--vermilion); border: 0.13em solid #14110f; border-radius: 0.3em; color: var(--cream); font: 400 2.3em/1 var(--display); }
  .petal { position: absolute; width: 4.6em; height: 4.6em; } .c0 { left: 0.6em; top: 0.6em; } .c1 { right: 0.6em; top: 0.6em; } .c2 { left: 0.6em; bottom: 0.6em; } .c3 { right: 0.6em; bottom: 0.6em; }
</style>
