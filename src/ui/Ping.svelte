<script lang="ts">
  import type { Route } from '../net/room';
  let { rtt, route = 'unknown', online = true }: { rtt: number | null; route?: Route; online?: boolean } = $props();
  const level = $derived(!online || rtt === null ? 0 : rtt < 60 ? 3 : rtt < 150 ? 2 : 1);
</script>

<span class="ping l{level}" title={route === 'lan' ? 'Same network' : 'Connection speed'}>
  <i></i><i></i><i></i><b>{!online ? 'Gone' : rtt === null ? '...' : `${rtt} ms`}</b>
</span>

<style>
  .ping { --c: #8aa; display: inline-flex; align-items: flex-end; gap: 0.16em; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .l1 { --c: var(--vermilion); } .l2 { --c: var(--marigold); } .l3 { --c: #45d483; }
  .ping i { width: 0.26em; border-radius: 1px; background: #ffffff30; }
  .ping i:nth-child(1) { height: 0.4em; } .ping i:nth-child(2) { height: 0.65em; } .ping i:nth-child(3) { height: 0.9em; }
  .ping.l1 i:nth-child(-n + 1), .ping.l2 i:nth-child(-n + 2), .ping.l3 i { background: var(--c); }
  .ping b { margin-left: 0.3em; font-weight: 800; line-height: 0.95; color: var(--c); }
</style>
