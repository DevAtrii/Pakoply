<script lang="ts">
  import type { CityId } from '../../content/types';
  /** The painted view behind a city card's picture. Fills any box. */
  let { city }: { city: CityId } = $props();
</script>

<svg viewBox="0 0 200 180" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  {#if city === 'lahore'}
    <path fill="#ffb03a" d="M0 0h200v180H0z" /><path fill="#ffc865" d="M0 0h200v60H0z" /><circle cx="152" cy="52" r="24" fill="#fff0b8" />
    <path fill="#e8683a" d="M0 180V92h20V78h24v16h16V70h30v26h18V82h28v18h18V74h26v16h20v90z" />
    <path fill="#b8332a" d="M0 180v-58h28v-12h34v16h30v-20h40v22h32v-14h36v66z" />
    <g fill="#ffd97a">{#each [10, 38, 48, 74, 104, 118, 144, 174, 186] as x, i (x)}<path d="M{x} {150 + (i % 2) * 6}v-13q5-9 10 0v13z" />{/each}</g>
    <path d="M0 108q50 22 100 0t100 0" fill="none" stroke="#5a1a1a" stroke-width="1.5" />{#each Array(13) as _, i (i)}<circle cx={8 + i * 15.4} cy={112 + 8 * Math.sin((i / 13) * Math.PI * 2)} r="3.6" fill={['#1fa35a', '#f7a81b', '#e5408b', '#2a5bd7'][i % 4]} />{/each}
    <path fill="#e5408b" d="M34 26l11 12-11 12-11-12z" /><path fill="#1fa35a" d="M88 14l8 9-8 9-8-9z" />
  {:else if city === 'karachi'}
    <path fill="#5fd0e6" d="M0 0h200v180H0z" /><path fill="#8be3ee" d="M0 0h200v50H0z" /><circle cx="44" cy="46" r="22" fill="#ffe36b" />
    <path fill="#3a7fc4" d="M96 120V70h16V52h18v18h8V44h20v40h12V62h18v18h12v40z" /><g fill="#ffe9a8">{#each [102, 118, 143, 150, 178] as x, i (x)}<path d="M{x} {76 + (i % 3) * 10}h6v6h-6zM{x} {92 + (i % 2) * 8}h6v6h-6z" />{/each}</g>
    <path fill="#2a5bd7" d="M0 116q17-10 34 0t34 0 34 0 34 0 34 0 34 0v64H0z" /><path fill="#3f86f0" d="M0 136q17-10 34 0t34 0 34 0 34 0 34 0 34 0v44H0z" /><path fill="#ffd98a" d="M0 180v-16q50-14 100-2t100-6v24z" />
    <path d="M70 34q6-8 12 0 6-8 12 0M112 22q5-6 10 0 5-6 10 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" />
  {:else if city === 'faisalabad'}
    <path fill="#ffd34d" d="M0 0h200v180H0z" /><path fill="#ffe488" d="M0 0h200v46H0z" />
    <g fill="#fff6da"><circle cx="38" cy="30" r="13" /><circle cx="54" cy="24" r="16" /><circle cx="148" cy="20" r="12" /><circle cx="164" cy="26" r="15" /></g>
    <path fill="#d9622b" d="M28 180V50h18v130zM138 180V44h18v136z" /><path fill="#fff3da" d="M28 62h18v9H28zM138 56h18v9h-18z" /><path fill="#e8843a" d="M0 180v-66l25-18v18l25-18v18l25-18v18l25-18v18l25-18v18l25-18v18l25-18v18l25-18v84z" />
    {#each ['#e4382b', '#1fa35a', '#2a5bd7', '#e5408b', '#17a3b8', '#fff3da'] as fill, i (fill)}<path {fill} d="M{4 + i * 33} 128h26v40q-6 6-13 0t-13 0z" />{/each}<path d="M0 128h200" stroke="#7a2f14" stroke-width="3" />
  {:else if city === 'multan'}
    <path fill="#ff8f5a" d="M0 0h200v180H0z" /><path fill="#ffb27a" d="M0 0h200v56H0z" /><circle cx="100" cy="72" r="50" fill="#ffe27a" /><circle cx="100" cy="72" r="36" fill="#fff2b8" />
    <path fill="#c4562e" d="M0 180v-60h14v-9h12v9h12v-9h12v9h12v-9h12v9h52v-9h12v9h12v-9h12v9h12v-9h12v9h26v60z" /><path fill="#17a3b8" d="M0 134h200v14H0z" /><g fill="#fff3da">{#each Array(12) as _, i (i)}<path d="M{8 + i * 17} 136l5 5-5 5-5-5z" />{/each}</g>
    <path fill="#14804a" d="M0 180v-20q20-14 40-2t40-2 44 2 40-4 36 4v22z" />
  {:else}
    <path fill="#a8ecd0" d="M0 0h200v180H0z" /><path fill="#cdf6e4" d="M0 0h200v50H0z" /><g fill="#fff"><circle cx="40" cy="34" r="11" /><circle cx="54" cy="29" r="14" /><circle cx="68" cy="35" r="10" /></g>
    <path fill="#4fc487" d="M0 180V96l34-36 28 28 36-50 36 48 28-30 38 40v84z" /><path fill="#1fa35a" d="M0 180v-52l44-28 38 28 44-30 40 28 34-20v74z" /><path fill="#0f7f45" d="M0 180v-24q50-18 100-4t100-4v32z" />
    <g fill="#0a5f34">{#each [14, 34, 168, 186] as x, i (x)}<path d="M{x} {118 + (i % 2) * 8}l11 20h-6l9 18h-28l9-18h-6z" />{/each}</g>
  {/if}
</svg>

<style>
  svg { display: block; width: 100%; height: 100%; }
</style>
