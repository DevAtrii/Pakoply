<script lang="ts" module>
  export type Pose = 'fist' | 'open' | 'point' | 'flat' | 'pinch';
</script>

<script lang="ts">
  import { SKIN } from './paint';
  /** A cartoon hand with the wrist at 0 0 and the fingers going up, about 40 high. */
  let { pose = 'fist', skin = 'tan', turn = 0, x = 0, y = 0, flip = false, size = 1 }: { pose?: Pose; skin?: keyof typeof SKIN; turn?: number; x?: number; y?: number; flip?: boolean; size?: number } = $props();
  const [base, dark] = $derived(SKIN[skin]);
</script>

<g transform="translate({x} {y}) rotate({turn}) scale({flip ? -size : size} {size})" stroke-width={4.5 / size}>
  {#if pose === 'fist'}
    <path d="M-13 2q-7-14-5-22 3-10 18-10t18 9q2 12-6 23z" fill={base} /><path d="M15-20q2 10-6 21H2q10-10 8-24z" fill={dark} stroke="none" /><path d="M-9-29v11M0-30v12M9-28v10" stroke-width={3 / size} /><path d="M-18-13q10-6 22 0 4 7-3 9-10 0-17 1z" fill={base} />
  {:else if pose === 'open'}
    <path d="M-13 2l-4-18-13-10q-5-5-1-9t10 0l9 7-6-25q0-6 5-6t6 5l5 18 1-23q1-6 6-5t5 6l0 22 7-19q3-5 7-3t2 8l-8 27q-2 14-10 25z" fill={base} /><path d="M20-30l-6 14q-2 10-10 17h7q8-12 10-25z" fill={dark} stroke="none" />
  {:else if pose === 'point'}
    <path d="M-13 2q-7-13-5-22l3-6 1-28q1-7 7-7t7 7l1 22q17-2 17 12 1 12-7 22z" fill={base} /><path d="M15-20q2 10-6 21H2q9-9 8-22z" fill={dark} stroke="none" /><path d="M1-31v14M10-29v11" stroke-width={3 / size} /><path d="M-18-13q10-6 20 0 4 7-3 9-10 0-15 1z" fill={base} />
  {:else if pose === 'flat'}
    <path d="M-12 2q-9-7-8-17 2-8 16-9l34 1q7 1 6 6t-8 5q5 1 4 5t-8 4L10 2z" fill={base} /><path d="M8-12h22M8-5h14" stroke-width={3 / size} />
  {:else}
    <path d="M-12 2q-8-12-6-22 4-9 14-10l6-13q3-6 7-3t2 8l-5 13q10 1 11 9 1 11-6 18z" fill={base} /><path d="M-4-30l-10-9q-5-3-7 1t2 7l11 11" fill={base} /><path d="M12-14q0 9-5 16" stroke={dark} stroke-width={5 / size} />
  {/if}
</g>
