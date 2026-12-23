<script lang="ts">
  import type { VehicleId } from '../content/vehicles';
  let { id }: { id: VehicleId } = $props();
</script>

{#snippet wheel(x: number, y = 50, r = 7)}
  <circle cx={x} cy={y} {r} fill="#14110f" /><circle cx={x} cy={y} r={r * 0.42} fill="#f7a81b" />
{/snippet}

<svg viewBox="0 0 64 64" aria-hidden="true">
  {#if id === 'rickshaw'}
    <path d="M10 46V24q0-10 12-10h18q6 0 9 8l5 14v10z" fill="#1fa35a" /><path d="M10 26q0-12 12-12h18q5 0 8 6H10z" fill="#f7a81b" />
    <path d="M36 24h9l4 11H36z" fill="#d5f0ff" /><path d="M16 26h14v11H16z" fill="#0f2322" /><path d="M10 40h44v3H10z" fill="#e4382b" />{@render wheel(20)}{@render wheel(48)}
  {:else if id === 'chingchi'}
    <path d="M6 18h34v5H6z" fill="#e4382b" /><path d="M8 23h3v20H8zM35 23h3v20h-3z" fill="#fff3da" /><path d="M8 34h30v12H8z" fill="#2a5bd7" />
    <path d="M40 42l6-16h6v3h-4l6 17H40z" fill="#e5408b" />{@render wheel(16)}{@render wheel(30)}{@render wheel(52)}
  {:else if id === 'phatphati'}
    <path d="M14 48l10-16h18l8 16" fill="none" stroke="#fff3da" stroke-width="4" /><path d="M22 26h20q6 0 6 7H26z" fill="#e4382b" /><path d="M12 28h14v5H12z" fill="#14110f" />
    <path d="M44 32l-3-12h7" fill="none" stroke="#fff3da" stroke-width="3" />{@render wheel(14, 48, 10)}{@render wheel(50, 48, 10)}
  {:else if id === 'truck'}
    <path d="M4 20h36v26H4z" fill="#2a5bd7" /><path d="M2 14q20-12 40 0v7H2z" fill="#f7a81b" /><path d="M40 24h12l8 11v11H40z" fill="#e4382b" /><path d="M44 27h7l5 8H44z" fill="#d5f0ff" />
    <g fill="#e5408b"><circle cx="13" cy="32" r="5" /><circle cx="31" cy="32" r="5" /></g><circle cx="22" cy="32" r="6" fill="#fff3da" />{@render wheel(14)}{@render wheel(30)}{@render wheel(51)}
  {:else if id === 'gaari'}
    <path d="M4 46V34l8-2 7-12h20l10 13 11 3v10z" fill="#fff3da" /><path d="M16 32l6-9h7v9zM32 23h6l7 9H32z" fill="#2a5bd7" /><path d="M4 39h56v3H4z" fill="#e4382b" />{@render wheel(17)}{@render wheel(47)}
  {:else if id === 'tonga'}
    <path d="M4 22q12-10 24 0v18H4z" fill="#e5408b" /><path d="M26 38h28" stroke="#f7a81b" stroke-width="3" /><path d="M38 50V34q0-6 8-6h4l4-10 6 6-4 6v20h-4V38H42v12z" fill="#a9673a" />
    <circle cx="16" cy="44" r="12" fill="none" stroke="#f7a81b" stroke-width="3" /><path d="M16 32v24M4 44h24" stroke="#f7a81b" stroke-width="2" />
  {:else if id === 'gadha'}
    <path d="M2 34h28v8H2z" fill="#1fa35a" /><path d="M5 25h22v9H5z" fill="#f7a81b" /><path d="M34 52V34q0-5 6-5h10l2-14 4 6 5-5-1 17-5 4v15h-4V41H38v11z" fill="#8b929c" />{@render wheel(15, 48, 8)}
  {:else if id === 'charpai'}
    <path d="M4 26h56v5H4z" fill="#a9673a" /><path d="M8 31h4v14H8zM52 31h4v14h-4z" fill="#a9673a" /><path d="M8 20h48v6H8z" fill="#fff3da" /><path d="M8 20h8v6H8zM24 20h8v6h-8zM40 20h8v6h-8z" fill="#e4382b" />
    <path d="M42 11h14v9H42z" fill="#e5408b" />{@render wheel(10, 50, 6)}{@render wheel(54, 50, 6)}
  {:else if id === 'chappal'}
    <path d="M4 44q18 8 44 4 12-2 12-10L50 32 28 40H6z" fill="#5a2f17" /><path d="M20 40l12-20 8 3 2 14z" fill="#a9673a" /><path d="M12 40l18-18 6 3-10 15z" fill="#c98148" /><path d="M29 24l9 11" stroke="#f7a81b" stroke-width="3" />
  {:else if id === 'lota'}
    <path d="M24 10h16l-2 9q16 6 16 20 0 15-22 15T10 39q0-14 16-20z" fill="#f7a81b" /><path d="M12 34L2 22l5-3 11 9z" fill="#d98d0b" /><path d="M10 37h44v5H10z" fill="#e4382b" /><path d="M23 8h18v4H23z" fill="#d98d0b" />
  {:else if id === 'cooker'}
    <path d="M10 28h38v20q0 6-6 6H16q-6 0-6-6z" fill="#c8d0d8" /><path d="M8 22h42v7H8z" fill="#8b929c" /><path d="M48 24h14v5H48z" fill="#14110f" /><path d="M26 15h6v7h-6z" fill="#e4382b" /><path d="M22 10q4-6 0-9M34 10q4-6 0-9" stroke="#fff3da" stroke-width="2.5" fill="none" />
  {:else}
    <path d="M12 54V36q0-7 9-7h15l5-9 11 5-3 8-6 3v18h-5V42H18v12z" fill="#c98148" /><path d="M42 20Q30 12 38 2M47 21Q42 10 52 3" stroke="#5a2f17" stroke-width="4" fill="none" /><path d="M47 33l1 12 5-11z" fill="#fff3da" />
  {/if}
</svg>

<style>
  svg { display: block; width: 100%; height: 100%; }
</style>
