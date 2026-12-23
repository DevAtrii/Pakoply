<script lang="ts">
  import type { DiceSkinId } from '../../content/dice';
  import type { Action, Player } from '../../engine/types';
  import Art from './Art.svelte';
  import type { TradeLine } from './line.svelte';
  import type { TradeRoom } from './logic';
  import Die from './Die.svelte';
  import Stage from './Stage.svelte';
  import Throw from './Throw.svelte';
  import TradeSpot from './TradeSpot.svelte';
  let { me, skin, choose, sent, act, room, line, ontrade }: { me: Player; skin: DiceSkinId; choose: boolean; sent: boolean; act: (action: Action) => void; room: TradeRoom; line: TradeLine; ontrade: () => void } = $props();
  let picked = $state(0);
</script>

{#if choose}
  <Stage face="#e5408b" ray="#d02a76" label="Pick your number">
    <h2>Pick your number</h2>
    <div class="six">
      {#each [1, 2, 3, 4, 5, 6] as n (n)}
        <button class={{ on: picked === n }} aria-label={String(n)} disabled={sent} onclick={() => { picked = n; act({ a: 'choose', n }); }}><Die {n} {skin} flat /></button>
      {/each}
    </div>
  </Stage>
{:else}
  <Stage face="#f7a81b" ray="#ffbe45" label="Your turn. Throw the dice">
    {#if me.oneDie || me.halfRoll}<p class="note"><i><Art id={me.oneDie ? 'dice' : 'road'} /></i>{me.oneDie ? 'Only 1 die now' : 'Counts half now'}</p>{/if}
    <Throw {skin} one={me.oneDie} {sent} onthrow={() => act({ a: 'roll' })}>
      {#snippet extra()}{#if room.why !== 'off'}<TradeSpot {room} {line} disabled={sent} onclick={ontrade} />{/if}{/snippet}
    </Throw>
  </Stage>
{/if}

<style>
  h2 { font: 400 1.7em/1.05 var(--display); color: #fff; text-shadow: 0 0.1em 0 #14110f; }
  .six { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.8em; width: min(100%, 21em); }
  .six button { aspect-ratio: 1; padding: 0; border-radius: 18%; background: none; filter: drop-shadow(0 0.35em 0 #14110f); transition: translate 80ms; }
  .six button:active, .six .on { translate: 0 0.25em; }
  .six button:disabled:not(.on) { opacity: 0.35; }
  .note { display: flex; align-items: center; gap: 0.5em; padding: 0.35em 0.9em; border-radius: 0.8em; background: #14110f; color: var(--cream); font-weight: 800; }
  .note i { width: 1.7em; }
  :global(.wide) .six { width: min(100%, 25em, 84cqh); }
</style>
