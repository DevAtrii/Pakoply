<script lang="ts">
  import { tick } from 'svelte';
  import type { BoardShape } from '../../content/boards';
  import { CITIES, CITY_IDS } from '../../content/cities';
  import type { CityId } from '../../content/types';
  import CityArt from '../../screen/game/CityArt.svelte';
  import BoardPic from './BoardPic.svelte';
  import { boardsOf, cityOf, mayBe, readChoice } from './boards';
  import Dice from './Dice.svelte';
  import { calm } from './held.svelte';
  import RoadLine from './RoadLine.svelte';
  /** First a city or a surprise, then a board of that city or a surprise. Every tap already counts, so nobody has to finish. */
  let { board, shape, pick, reshape }: { board: string; shape: BoardShape; pick: (board: string) => void; reshape: (shape: BoardShape) => void } = $props();

  const choice = $derived(readChoice(board));
  const all = $derived(mayBe(board));
  /** The city whose boards are on show. Follows the choice, also when it is made on another device. */
  let city = $derived(cityOf(board));

  // A surprise keeps dealing its boards on top of each other.
  let turn = $state(0);
  $effect(() => {
    if (all.length < 2 || calm()) return;
    const deal = setInterval(() => (turn += 1), 1700);
    return () => clearInterval(deal);
  });
  const title = $derived(choice.kind === 'one' ? choice.board.name : choice.kind === 'city' ? `Any ${CITIES[choice.city].name} board` : 'Any board');

  let cards = $state<HTMLElement>();
  /** The cards change under the highlight, so it moves on to the first new one. */
  async function step(to: CityId | null, value?: string) {
    const from = city;
    city = to;
    if (value) pick(value);
    await tick();
    cards?.querySelector<HTMLElement>(to ? '[data-first]' : `[data-city="${from}"]`)?.focus({ preventScroll: true });
  }
</script>

<div class="board">
  <div class="stage" role="img" aria-label="Board: {title}">
    {#if all.length > 1 && calm()}
      <div class="slices">{#each all as item (item.id)}<span><BoardPic board={item} {shape} /></span>{/each}</div>
    {:else}
      {#each all.length > 1 ? [turn - 1, turn] : [0] as at (at)}
        <div class={{ deal: at > 0 }}><BoardPic board={all[Math.max(0, at) % all.length]} {shape} /></div>
      {/each}
    {/if}
    <span class="plate">{#if choice.kind !== 'one'}<i><Dice /></i>{/if}{title}</span>
  </div>

  {#key city}
    <div class={['cards', city ? 'two' : 'one']} bind:this={cards} role="group" aria-label={city ? `Boards of ${CITIES[city].name}` : 'Board'}>
      {#if city}
        <button class="back" data-nav data-sfx="back" onclick={() => step(null)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4l-8 8 8 8M7 12h13" /></svg><span>All cities</span></button>
        <button class="card" style="--c: {CITIES[city].color}" data-nav data-first aria-pressed={board === `city:${city}`} onclick={() => pick(`city:${city}`)}>
          <span class="shot art"><i><CityArt {city} /></i><i><Dice roll={board === `city:${city}`} /></i></span><b>Surprise</b>
        </button>
        {#each boardsOf(city) as item (item.id)}
          <button class="card" style="--c: {CITIES[city].color}" data-nav aria-pressed={board === item.id} onclick={() => pick(item.id)}>
            <span class="shot"><BoardPic board={item} {shape} /></span><b>{item.name}</b>
          </button>
        {/each}
      {:else}
        <button class="card" style="--c: #8a3ffc" data-nav aria-pressed={board === 'random'} onclick={() => pick('random')}><span class="shot art"><i><Dice roll={board === 'random'} /></i></span><b>Surprise</b></button>
        {#each CITY_IDS as id (id)}
          <button class="card" style="--c: {CITIES[id].color}" data-nav data-city={id} aria-pressed={cityOf(board) === id} onclick={() => step(id, cityOf(board) === id ? undefined : `city:${id}`)}><span class="shot art"><i><CityArt city={id} /></i></span><b>{CITIES[id].name}</b></button>
        {/each}
      {/if}
    </div>
  {/key}

  <div class="shapes" role="group" aria-label="Board shape">
    {#each [['winding', 'Winding road'], ['rectangle', 'Rectangle']] as const as [id, name] (id)}
      <button data-nav aria-pressed={shape === id} onclick={() => reshape(id)}>
        <svg viewBox="-22 -13 44 26" aria-hidden="true"><RoadLine id={all[0].id} shape={id} drive={shape === id} /></svg><b>{name}</b>
      </button>
    {/each}
  </div>
</div>

<style>
  .board { display: grid; gap: 0.6em; }
  .stage { position: relative; aspect-ratio: 16 / 8.2; overflow: hidden; border-radius: 14px; border: 0.24em solid #14110f; outline: 0.2em solid var(--marigold); margin: 0.2em; background: var(--ink-3); }
  .stage > div { position: absolute; inset: 0; }
  .slices { display: flex; } .slices span { flex: 1; min-width: 0; border-right: 0.2em solid #14110f; }
  .plate { position: absolute; left: 0.5em; bottom: 0.45em; max-width: calc(100% - 1em); display: flex; align-items: center; gap: 0.35em; padding: 0.26em 0.6em 0.2em; font: 400 1.15em/1.15 var(--display); color: #14110f; background: var(--marigold); border: 0.14em solid #14110f; border-radius: 0.4em; } .plate i { width: 1.5em; height: 1.5em; margin-block: -0.2em; }

  .cards { display: grid; gap: 0.5em; } .one { grid-template-columns: repeat(3, minmax(0, 1fr)); } .two { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .card { min-width: 0; padding: 0; overflow: hidden; border-radius: 14px; background: var(--ink-3); border: 0.2em solid #14110f; transition: transform 0.12s; }
  .card:active { transform: scale(0.95); }
  .shot { display: block; aspect-ratio: 16 / 9; overflow: hidden; border-bottom: 0.2em solid #14110f; }
  .art { display: flex; align-items: center; justify-content: center; gap: 0.4em; background: radial-gradient(circle at 50% 120%, #fff3da66, transparent 70%), var(--c); }
  .one .art { aspect-ratio: 1.75; } .art i { height: 76%; aspect-ratio: 1; }
  .card b { display: block; padding: 0.24em 0.2em 0.14em; line-height: 1.15; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .card[aria-pressed='true'] { border-color: var(--marigold); background: var(--marigold); color: #14110f; }
  .back { grid-column: 1 / -1; justify-self: start; display: flex; align-items: center; gap: 0.5em; min-height: 44px; padding: 0 1em 0 0.7em; border-radius: 12px; background: var(--ink-3); font-weight: 800; } .back svg { width: 1.5em; fill: none; stroke: currentColor; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }

  .shapes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.5em; }
  .shapes button { min-width: 0; display: flex; align-items: center; justify-content: center; gap: 0.6em; padding: 0.4em; min-height: 3.6em; border-radius: 14px; background: var(--ink-2); line-height: 1.05; text-align: left; } .shapes svg { flex: none; width: 5em; height: 3em; }
  .shapes button[aria-pressed='true'] { background: var(--marigold); color: #14110f; }

  @media (prefers-reduced-motion: no-preference) {
    .deal { animation: deal 0.5s cubic-bezier(0.2, 1.1, 0.4, 1); }
    .cards { animation: in 0.2s ease-out; }
  }
  @keyframes deal { from { transform: translate(70%, 30%) rotate(16deg); } }
  @keyframes in { from { transform: translateY(0.6em); opacity: 0; } }

  @container panel (max-width: 20em) { .card b { font-size: 0.88em; } .plate { font-size: 0.95em; } .shapes button { flex-direction: column; gap: 0.2em; text-align: center; } }
  @container panel (min-width: 36em) {
    .board { grid-template: 'stage shapes' auto 'cards cards' auto / minmax(0, 1fr) 12.5em; gap: 0.7em; }
    .stage { grid-area: stage; aspect-ratio: 16 / 9; } .cards { grid-area: cards; }
    .shapes { grid-area: shapes; grid-template: 1fr 1fr / 1fr; } .shapes button { flex-direction: column; gap: 0.2em; text-align: center; } .shapes svg { width: 8.6em; height: 5em; }
    .one { grid-template-columns: repeat(6, minmax(0, 1fr)); } .two { grid-template-columns: 4.6em repeat(4, minmax(0, 1fr)); } .two .shot { aspect-ratio: 16 / 8.4; }
    .back { grid-column: auto; justify-self: stretch; flex-direction: column; justify-content: center; gap: 0.2em; padding: 0.3em; line-height: 1.1; }
  }
</style>
