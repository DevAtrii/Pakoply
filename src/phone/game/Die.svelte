<script lang="ts">
  import type { DiceSkinId } from '../../content/dice';
  import { DIE_LOOKS } from './dieLook';
  /** One painted die. `flat` shows a single side, for picking a number or reading a result. */
  let { n = 5, skin, flat = false }: { n?: number; skin: DiceSkinId; flat?: boolean } = $props();
  const look = $derived(DIE_LOOKS[skin]);
  const [L, M, H] = [0.26, 0.5, 0.74];
  const PIPS: [number, number][][] = [
    [],
    [[M, M]],
    [[L, L], [H, H]],
    [[L, L], [M, M], [H, H]],
    [[L, L], [H, L], [L, H], [H, H]],
    [[L, L], [H, L], [M, M], [L, H], [H, H]],
    [[L, L], [H, L], [L, M], [H, M], [L, H], [H, H]],
  ];
  /** Opposite sides of a die add up to 7, so the neighbours of `n` are never `n` or `7 - n`. */
  const beside = $derived([1, 2, 3, 4, 5, 6].filter((side) => side !== n && side !== 7 - n));
</script>

{#snippet side(value: number, face: string)}
  <rect x="0.015" y="0.015" width="0.97" height="0.97" rx="0.15" fill={face} />
  <rect x="0.075" y="0.075" width="0.85" height="0.85" rx="0.1" fill="none" stroke={look.trim} stroke-width="0.035" opacity="0.75" />
  {#each PIPS[value] as [x, y] (`${x}${y}`)}<circle cx={x} cy={y} r="0.095" fill={look.pip} />{/each}
{/snippet}

{#if flat}
  <svg viewBox="0 0 1 1" aria-hidden="true">{@render side(n, look.sides[0])}</svg>
{:else}
  <svg viewBox="0 0 100 108" aria-hidden="true">
    <path d="M50 7L92 28v51L50 101 8 79V28z" fill={look.sides[2]} stroke={look.sides[2]} stroke-width="8" stroke-linejoin="round" />
    <g transform="matrix(45 23 0 52 5 28)">{@render side(beside[0], look.sides[1])}</g>
    <g transform="matrix(45 -23 0 52 50 51)">{@render side(beside[2], look.sides[2])}</g>
    <g transform="matrix(45 -23 45 23 5 28)">{@render side(n, look.sides[0])}</g>
  </svg>
{/if}

<style>
  svg { display: block; width: 100%; height: 100%; overflow: visible; }
</style>
