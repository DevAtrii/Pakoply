<script lang="ts">
  import type { CityId } from '../../content/types';
  /** Each city's own sign: kite, boat, clock tower, mango and pine hills. */
  let { city }: { city: CityId } = $props();
</script>

<svg viewBox="0 0 100 100" aria-hidden="true">
  <g stroke="#14110f" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
    {#if city === 'lahore'}
      <path d="M50 76l-14 19h28z" fill="#1fa35a" /><path d="M50 4l38 37-38 37-38-37z" fill="#ff7a5c" /><path d="M50 4l38 37H50z" fill="#f7a81b" /><path d="M50 78L12 41h38z" fill="#e5408b" /><path d="M50 4v74M12 41q38-28 76 0" fill="none" />
    {:else if city === 'karachi'}
      <path d="M52 6v56" stroke-width="5" /><path d="M56 10q30 20 28 48H56z" fill="#f7a81b" /><path d="M48 16Q26 36 22 58h26z" fill="#e4382b" /><path d="M8 62h84q-6 24-24 24H32Q14 86 8 62z" fill="#fff3da" /><path d="M12 70h76" stroke="#e5408b" stroke-width="6" /><path d="M2 88q12-9 24 0t24 0 24 0 24 0" fill="none" stroke="#14110f" stroke-width="12" /><path d="M2 88q12-9 24 0t24 0 24 0 24 0" fill="none" stroke="#6fd0ff" stroke-width="6" />
    {:else if city === 'faisalabad'}
      <path d="M50 2v8" stroke-width="5" /><path d="M36 24q0-15 14-15t14 15z" fill="#1fa35a" /><path d="M30 24h40l3 26H27z" fill="#e4382b" /><path d="M34 50h32l6 42H28z" fill="#ff9c5c" /><circle cx="50" cy="39" r="13" fill="#fff3da" /><path d="M50 39v-8M50 39l6 4" stroke-width="3.5" /><path d="M43 92V76q0-7 7-7t7 7v16z" fill="#14110f" /><path d="M16 92h68v6H16z" fill="#fff3da" />
    {:else if city === 'multan'}
      <path d="M58 24q34 0 36 32 0 38-40 38Q8 92 8 56q0-14 14-16 12-1 18-9 6-7 18-7z" fill="#f7a81b" /><path d="M58 24q34 0 36 32 0 22-15 32 2-40-40-54 7-10 19-10z" fill="#ff7a3c" stroke="none" /><path d="M56 25l2-13" stroke-width="6" /><path d="M58 14Q78-4 94 14 76 26 58 14z" fill="#1fa35a" /><path d="M20 58q2-7 11-9" fill="none" stroke="#fff3da" stroke-width="5" />
    {:else}
      <path d="M2 86L34 24l18 32 14-18 32 48z" fill="#1fa35a" /><path d="M34 24l10 18-9 5-9-6z" fill="#fff3da" /><path d="M66 38l9 13-8 4-8-8z" fill="#fff3da" /><path d="M74 94V80" stroke-width="7" /><path d="M74 42l17 26h-8l12 17H53l12-17h-8z" fill="#0f7a40" /><path d="M2 94h96" stroke-width="5" />
    {/if}
  </g>
</svg>

<style>
  svg { display: block; width: 100%; height: 100%; overflow: visible; }
</style>
