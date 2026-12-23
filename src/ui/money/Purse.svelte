<script lang="ts">
  import Counter from './Counter.svelte';
  import NoteFan from './NoteFan.svelte';
  import Wallet from './Wallet.svelte';
  /** The calm wallet between turns. As wide as its box. It rolls without a sound, because the effects already made theirs, and looks worried when it is nearly empty. */
  let { money }: { money: number } = $props();
</script>

<div class="purse">
  <Wallet mood={money < 500 ? 'worry' : 'calm'}>
    <div class="fan"><NoteFan amount={money} max={10} /></div>
  </Wallet>
  <div class="tag"><Counter value={money} quiet /></div>
</div>

<style>
  .purse { position: relative; width: 100%; padding-top: 3%; container-type: inline-size; }
  .fan { position: absolute; left: 0; top: 0; width: 100%; }
  .tag { position: absolute; left: 50%; bottom: 3.5%; translate: -50% 0; padding: 0.3em 0.9em 0.22em; border-radius: 0.6em; background: #081514; color: var(--cream); font-size: 5cqw; box-shadow: inset 0 0 0 0.12em #081514, inset 0 0 0 0.26em var(--marigold), 0 0 0 0.16em #10211f; }
  .tag :global(.counter) { font-size: 11.5cqw; }
</style>
