<script lang="ts">
  /** A small swollen price tag beside a rent, so nobody wonders why it is higher than before. */
  let { percent = 0 }: { percent?: number } = $props();
</script>

{#if percent > 0}<em class="rise" aria-label="{percent} percent more now">+{percent}%</em>{/if}

<style>
  .rise { display: inline-block; vertical-align: 0.12em; padding: 0.28em 0.5em 0.22em; border-radius: 48% 48% 46% 46% / 58% 58% 52% 52%; background: radial-gradient(circle at 32% 26%, #fff6 0 14%, transparent 15%) var(--marigold); color: #14110f; box-shadow: 0 0 0 0.14em #14110f; font: 400 0.62em/1 var(--display); font-style: normal; white-space: nowrap; text-shadow: none; }
</style>
