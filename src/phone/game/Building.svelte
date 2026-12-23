<script lang="ts">
  /** How tall a place is: an empty plot, then one, two and three floors. */
  let { level, color }: { level: number; color: string } = $props();
  const floors = $derived(Array.from({ length: level }, (_, i) => ({ floor: i, y: 54 - i * 19, inset: 10 + i * 3 })));
</script>

<svg viewBox="0 0 64 84" aria-hidden="true">
  <ellipse cx="32" cy="76" rx="30" ry="7" fill="#1fa35a" />
  {#if level === 0}
    <path d="M20 74V46M44 74V46" stroke="#a9673a" stroke-width="4" /><path d="M10 36h44v18H10z" fill="#fff3da" stroke="#14110f" stroke-width="2.5" /><path d="M18 45h28" stroke={color} stroke-width="5" stroke-linecap="round" />
  {/if}
  {#each floors as { floor, y, inset } (floor)}
    <path d="M{inset} {y}h{64 - inset * 2}v20H{inset}z" fill={floor % 2 ? '#fff3da' : color} stroke="#14110f" stroke-width="2.5" />
    {#each [0, 1, 2] as n (n)}<rect x={inset + 5 + (n * (64 - inset * 2 - 17)) / 2} y={y + 6} width="7" height="9" rx="1.5" fill={floor % 2 ? color : '#ffe066'} />{/each}
    <path d="M{inset - 3} {y}h{70 - inset * 2}" stroke="#f7a81b" stroke-width="5" stroke-linecap="round" />
  {/each}
  {#if level === 3}<path d="M32 13V2l12 4-12 4" fill="#e4382b" stroke="#14110f" stroke-width="2" />{/if}
</svg>

<style>
  svg { display: block; width: 100%; height: 100%; }
</style>
