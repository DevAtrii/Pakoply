<script lang="ts">
  import type { Tone } from './paint';
  /** An arm, a leg or a sleeve: one line drawn thick, with an ink edge and a shadow along one side. */
  let { d, w, tone, cap = 'round', ink = 5 }: { d: string; w: number; tone: Tone; cap?: 'round' | 'butt'; ink?: number } = $props();
</script>

<path {d} stroke-width={w + ink * 2} stroke-linecap={cap} /><path {d} stroke={tone[0]} stroke-width={w} stroke-linecap={cap} />
<path {d} stroke={tone[1]} stroke-width={w * 0.3} stroke-linecap={cap} transform="translate({w * 0.3} {w * 0.12})" />
