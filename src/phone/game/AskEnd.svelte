<script lang="ts">
  import { play } from '../../audio/mixer';
  import { CITIES } from '../../content/cities';
  import { rupees } from '../../content/money';
  import { placeById } from '../../content/places';
  import { QABZA_LOST, inGame, priceOf, rentFor } from '../../engine/game';
  import type { Action, GameView, Player } from '../../engine/types';
  import Art from './Art.svelte';
  import Btn from './Btn.svelte';
  import Building from './Building.svelte';
  import Chip from './Chip.svelte';
  import Choice from './Choice.svelte';
  import Deed from './Deed.svelte';
  import type { TradeLine } from './line.svelte';
  import { playerOf, type TradeRoom } from './logic';
  import Rider from './Rider.svelte';
  import Rise from './Rise.svelte';
  import Stage from './Stage.svelte';
  import TradeSpot from './TradeSpot.svelte';
  let { game, me, upgrades, qabza, sell, runs, upgradePrice, rentOf, sent, act, room, line, ontrade, onall, onone }: { game: GameView; me: Player; upgrades: string[]; qabza: string[]; /** Bought just now. It can go straight on to somebody else. */ sell?: string; /** When the TV goes on by itself, because selling is the only choice left. */ runs: { by: number; of: number } | null; upgradePrice: (place: string) => number; rentOf: (place: string) => number; sent: boolean; act: (action: Action) => void; room: TradeRoom; line: TradeLine; ontrade: () => void; onall: (place: string) => void; onone: (place: string) => void } = $props();

  let open = $state<{ a: 'upgrade' | 'qabza'; place: string } | null>(null);
  /** After buying, the new place comes first. What else can be done is one tap away. */
  let more = $state(false);
  const fresh = $derived(sell && !more && line.now === 'none' ? sell : null);
  const ground = $derived(fresh ? CITIES[placeById(fresh).city].color : '');
  /** The lists change as money and places do. A card that is no longer possible closes itself. */
  const card = $derived(open && (open.a === 'upgrade' ? upgrades : qabza).includes(open.place) ? open : null);
  const spot = $derived(card && placeById(card.place));
  const level = $derived(card ? (game.deeds[card.place]?.level ?? 0) : 0);
  const rival = $derived(card && playerOf(game, game.deeds[card.place]?.owner ?? null));
  const richer = $derived(card ? rentFor({ ...game, deeds: { ...game.deeds, [card.place]: { owner: me.id, level: Math.min(3, level + 1) as 1 | 2 | 3 } } }, card.place) : 0);

  function go() {
    if (!card) return;
    play(card.a === 'upgrade' ? 'build' : 'qabza');
    act({ a: card.a, place: card.place });
  }
</script>

{#if card && spot && card.a === 'upgrade'}
  <Stage face="#2a5bd7" ray="#3a6cec" dark label="Build on {spot.name}?">
    <h2>{spot.name}</h2>
    <div class="grow">
      <i><Building {level} color={CITIES[spot.city].color} /></i>
      <u><Art id="up" /></u>
      <i class="new"><Building level={level + 1} color={CITIES[spot.city].color} /></i>
    </div>
    <p class="name">{CITIES[spot.city].buildings[Math.min(2, level)]}</p>
    <p class="gain"><s>{rupees(rentOf(card.place))}</s><i><Art id="up" /></i><b>{rupees(richer)}</b><small>Rent</small><Rise percent={game.rise} /></p>
    {#snippet foot()}
      <Btn tone="no" art="back" label="Back" disabled={sent} onclick={() => (open = null)} />
      <Btn tone="yes" art="build" label="Build" amount={rupees(upgradePrice(card.place))} big disabled={sent} busy={sent} onclick={go} />
    {/snippet}
  </Stage>
{:else if card && spot && rival}
  <Stage face="#7a1fa2" ray="#8c2eb6" dark label="Qabza on {spot.name}?">
    <div class="versus"><Rider player={me} size="4.6em" /><i><Art id="qabza" /></i><Rider player={rival} size="4.6em" /></div>
    <h2>{spot.name}</h2>
    <p class="rule">Both throw 1 die. Only once a game.</p>
    <div class="odds">
      <div class="win"><i><Art id="dice" /></i><b>You throw more</b><span>It is yours<br />Pay {rupees(priceOf(game, card.place) * 2)}</span></div>
      <div class="lose"><i><Art id="no" /></i><b>You do not</b><span>No place<br />Pay {rupees(inGame(game, QABZA_LOST))}</span></div>
    </div>
    {#snippet foot()}
      <Btn tone="no" art="back" label="Back" disabled={sent} onclick={() => (open = null)} />
      <Btn tone="yes" art="qabza" label="Qabza!" big disabled={sent} busy={sent} onclick={go} />
    {/snippet}
  </Stage>
{:else if fresh}
  <Stage face="color-mix(in oklab, {ground} 82%, #14110f)" ray="color-mix(in oklab, {ground} 92%, #fff)" dark label="{placeById(fresh).name} is yours. Sell it on?">
    <div class="fresh">
      <Deed place={fresh} level={game.deeds[fresh]?.level} rent={rentOf(fresh)} rise={game.rise} />
      <div class="ways">
        <div class="two">
          <Choice art="crowd" label="Open for all" face="var(--rani)" disabled={sent} onclick={() => onall(fresh)} />
          <Choice art="shake" label="One player" face="var(--cobalt)" disabled={sent} onclick={() => onone(fresh)} />
        </div>
        {#if upgrades.length || qabza.length}
          <div class="two low">
            {#if upgrades.length}<Btn art="build" label="Build" disabled={sent} onclick={() => (more = true)} />{/if}
            {#if qabza.length}<Btn art="qabza" label="Qabza" disabled={sent} onclick={() => (more = true)} />{/if}
          </div>
        {/if}
      </div>
    </div>
    {#snippet foot()}<Btn tone="yes" art="yes" label="Keep it" big {runs} disabled={sent} busy={sent} onclick={() => act({ a: 'done' })} />{/snippet}
  </Stage>
{:else}
  <Stage face="#17a3b8" ray="#2bb4c8" label="End of your turn">
    <div class="lists">
      {#if upgrades.length}<section>
        <h3><i><Art id="build" /></i>Build</h3>
        <div class="row">{#each upgrades as place (place)}<Chip {place} level={game.deeds[place]?.level} note={rupees(upgradePrice(place))} art="build" disabled={sent} onclick={() => (open = { a: 'upgrade', place })} />{/each}</div></section>
      {/if}
      {#if qabza.length}<section>
        <h3><i><Art id="qabza" /></i>Qabza</h3>
        <div class="row">{#each qabza as place (place)}<Chip {place} note={rupees(priceOf(game, place) * 2)} owner={playerOf(game, game.deeds[place]?.owner ?? null)} disabled={sent} onclick={() => (open = { a: 'qabza', place })} />{/each}</div></section>
      {/if}
      {#if !upgrades.length && !qabza.length}<div class="calm"><Rider player={me} size="min(11em, 40cqh, 50cqw)" /><h2>All done?</h2></div>{/if}
    </div>
    {#snippet foot()}
      <TradeSpot {room} {line} disabled={sent} onclick={ontrade} />
      <Btn tone="yes" art="yes" label="Done" big {runs} disabled={sent} busy={sent} onclick={() => act({ a: 'done' })} />
    {/snippet}
  </Stage>
{/if}

<style>
  h2 { font: 400 1.75em/1.05 var(--display); text-wrap: balance; } :global(.dark) h2 { text-shadow: 0 0.1em 0 #14110f; }
  .lists { width: 100%; flex: 0 1 auto; min-height: 0; display: flex; justify-content: center; gap: 0.6em; text-align: left; }
  section { flex: 1; min-width: 0; min-height: 0; display: flex; flex-direction: column; gap: 0.5em; }
  h3 { display: flex; align-items: center; flex: none; gap: 0.4em; margin: 0.2em 0 0; font: 400 1.25em/1 var(--display); } h3 i { width: 1.7em; }
  .row { min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.45em; padding: 0.15em; } section:only-child .row { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .fresh { flex: 0 1 auto; min-height: 0; width: 100%; display: flex; flex-direction: column; align-items: center; gap: 0.9em; } .ways { flex: none; width: 100%; max-width: 24em; display: grid; gap: 0.85em; padding-bottom: 0.3em; } .two { display: flex; gap: 0.7em; }
  .low > :global(.slab) { --face: #14110f; min-height: max(44px, 3em); }
  :global(.wide) .fresh { flex-direction: row; justify-content: center; height: 100%; gap: 1.2em; } :global(.wide) .ways { flex: 1 1 0; } :global(.wide) .fresh > :global(.deed) { flex: 0 1 16em; }
  .calm { display: grid; justify-items: center; gap: 0.6em; }
  .grow { flex: 0 1 min(15em, 44cqw); min-height: 0; display: flex; align-items: flex-end; justify-content: center; gap: 0.8em; }
  .grow i { height: 100%; aspect-ratio: 64 / 84; } .grow i:first-child { scale: 0.8; transform-origin: 50% 100%; opacity: 0.85; } .grow u { width: 2.6em; align-self: center; rotate: 90deg; color: var(--marigold); }
  .new { animation: rise 0.8s ease-in-out infinite alternate; transform-origin: 50% 100%; }
  .name { font-weight: 800; font-size: 1.2em; }
  .gain { display: flex; align-items: center; gap: 0.5em; padding: 0.25em 0.9em; border-radius: 0.8em; background: var(--cream); color: #14110f; font: 400 1.25em/1.2 var(--display); white-space: nowrap; max-width: 100%; } .gain:has(:global(.rise)) { font-size: 1.1em; gap: 0.35em; }
  .gain s { opacity: 0.5; font-size: 0.8em; } .gain i { width: 1em; color: var(--parrot); } .gain b { color: #107a40; font-weight: 400; } .gain small { font: 800 0.8em var(--body); }
  .versus { display: flex; align-items: center; gap: 0.7em; } .versus i { width: 4em; animation: rise 0.6s ease-in-out infinite alternate; }
  .rule { font-weight: 800; font-size: 1.1em; }
  .odds { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6em; width: 100%; max-width: 24em; }
  .odds div { display: grid; justify-items: center; gap: 0.1em; padding: 0.55em 0.4em; border-radius: 0.9em; font-weight: 800; line-height: 1.15; }
  .odds i { width: 2.2em; } .win { background: var(--parrot); } .lose { background: var(--vermilion); } .odds b { font-size: 1.05em; }
  :global(.wide) .versus { font-size: 0.8em; } :global(.wide) .odds i { display: none; }
  @keyframes rise { to { scale: 1.06; } }
</style>
