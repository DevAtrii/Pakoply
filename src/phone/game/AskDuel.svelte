<script lang="ts">
  import { PLAYER_COLORS } from '../../content/colors';
  import type { DiceSkinId } from '../../content/dice';
  import { placeById } from '../../content/places';
  import type { Player } from '../../engine/types';
  import Art from './Art.svelte';
  import Die from './Die.svelte';
  import Rider from './Rider.svelte';
  import Stage from './Stage.svelte';
  import Throw from './Throw.svelte';
  /** Two dice, one place. Your side is always the lower one, next to your thumb. */
  let { me, rival, place, rolls, skin, won = null, canThrow, sent, onthrow }: { me: Player; rival: Player; place: string; rolls: Record<string, number | null>; won?: boolean | null; skin: DiceSkinId; canThrow: boolean; sent: boolean; onthrow: () => void } = $props();
  const mine = $derived(rolls[me.id] ?? null);
  const theirs = $derived(rolls[rival.id] ?? null);
</script>

{#snippet side(player: Player, roll: number | null)}
  <div class="side" style="--c:{PLAYER_COLORS[player.color]}">
    <Rider {player} size="3.8em" name you={player.id === me.id} />
    <i class={{ wait: roll === null }}>{#if roll === null}<Art id="wait" />{:else}<Die n={roll} {skin} flat />{/if}</i>
  </div>
{/snippet}

<Stage face="#7a1fa2" ray="#8c2eb6" dark label="Qabza on {placeById(place).name}">
  <h2><i><Art id="qabza" /></i>{placeById(place).name}</h2>
  <div class="ring">
  {@render side(rival, theirs)}
  {#if won !== null}<b class={['end', { won }]}>{won ? 'You win!' : 'You lose'}</b>{/if}
  {#if canThrow && mine === null}<Throw {skin} one {sent} {onthrow} />{:else}{@render side(me, mine)}{/if}
  </div>
</Stage>

<style>
  h2 { display: flex; align-items: center; gap: 0.35em; font: 400 1.45em/1.02 var(--display); text-shadow: 0 0.1em 0 #14110f; text-align: left; } h2 i { width: 1.9em; flex: none; }
  .ring { flex: 0 1 auto; min-height: 0; width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.7em; } .ring:has(:global(.throw)) { flex-grow: 1; }
  :global(.wide) .ring { flex-direction: row; } :global(.wide) .ring > :global(.throw) { align-self: stretch; } :global(.wide) .side { width: auto; flex: 0 0 auto; flex-direction: column; min-width: 7em; }
  .side { display: flex; align-items: center; justify-content: space-between; gap: 0.8em; width: min(100%, 20em); padding: 0.5em 0.9em; border-radius: 1.2em; background: #14110f; box-shadow: inset 0 0 0 0.2em var(--c); }
  .side > i { width: 4.4em; height: 4.4em; display: grid; place-items: center; }
  .wait { padding: 0.7em; animation: tip 1s ease-in-out infinite alternate; }
  .end { padding: 0.2em 0.9em; border-radius: 0.5em; background: var(--vermilion); color: #fff; font: 400 1.7em/1.1 var(--display); box-shadow: 0 0.14em 0 #14110f; rotate: -3deg; } .won { background: var(--parrot); }
  @keyframes tip { from { rotate: -14deg; } to { rotate: 14deg; } }
</style>
