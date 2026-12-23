<script lang="ts">
  import Art from './Art.svelte';
  import Btn from './Btn.svelte';
  import type { TradeLine } from './line.svelte';
  import type { TradeRoom } from './logic';
  import NoTrade from './NoTrade.svelte';
  /** The one spot where trading starts. It holds the button, or the trade that waits its turn, or the reason there is none. Always about the same size, so nothing around it moves. */
  let { room, line, disabled = false, onclick }: { room: TradeRoom; line: TradeLine; disabled?: boolean; onclick: () => void } = $props();
</script>

{#if line.now === 'waiting'}
  <div class="line" role="status" aria-label="Your trade waits for a quiet moment">
    <i class="glass"><Art id="wait" /></i><b>Waiting</b>
    <button aria-label="Cancel" data-sfx="back" onclick={line.cancel}><Art id="no" /></button>
  </div>
{:else if line.now === 'lost'}
  <p class="line" role="status"><i><Art id="trade" /><u><Art id="no" /></u></i><b>Not possible</b></p>
{:else if room.ok}<Btn art="trade" label="Trade" {disabled} {onclick} />
{:else}<NoTrade {room} />{/if}

<style>
  .line { flex: 1.25 1 0; min-width: 0; display: flex; align-items: center; justify-content: center; gap: 0.5em; min-height: max(48px, 3.5em); padding: 0.2em 0.25em 0.2em 0.7em; border-radius: 1.05em; background: #14110f; color: var(--cream); line-height: 1.05; text-align: left; }
  b { flex: 0 1 auto; min-width: 0; font-weight: 800; }
  i { position: relative; flex: none; width: 1.8em; } u { position: absolute; right: -0.25em; bottom: -0.35em; width: 55%; padding: 0.12em; border-radius: 50%; background: var(--vermilion); }
  .glass { animation: turn 2.4s ease-in-out infinite; }
  button { flex: none; width: 44px; height: 44px; margin-left: auto; padding: 0.75em; border-radius: 0.8em; background: var(--vermilion); }
  @keyframes turn { 0%, 55% { rotate: 0deg; } 80%, 100% { rotate: 180deg; } }
</style>
