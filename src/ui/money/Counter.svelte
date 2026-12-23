<script lang="ts">
  import { untrack } from 'svelte';
  import { play } from '../../audio/mixer';
  import { rupees } from '../../content/money';
  import { calm, wheels } from './plan';

  /**
   * Rolls to every new `value`. Up is quick at first and ticks higher and higher. Down falls and hits the floor.
   * `time` is the length of the roll in milliseconds, and `quiet` leaves the sound to someone else.
   */
  let { value, size = 'normal', quiet = false, time }: { value: number; size?: 'normal' | 'big'; quiet?: boolean; time?: number } = $props();

  const clean = (money: number) => Math.max(0, Math.round(money));
  let from = $state(untrack(() => clean(value)));
  let to = $state(untrack(() => from));
  let t = $state(1);
  let digits: HTMLElement;

  const places = $derived(t === 1 ? wheels(to, to, 1) : wheels(from, to, t));
  /** A new first digit grows in as its wheel leaves zero, instead of showing 09,800. */
  const seen = (i: number) => (i === places.length - 1 || Math.max(from, to) === 0 ? 1 : Math.min(1, places[i]!));

  $effect(() => {
    const goal = clean(value);
    const start = untrack(() => Math.round(from + (to - from) * t));
    if (goal === start) {
      from = to = goal;
      t = 1;
      return;
    }
    const up = goal > start;
    const long = time ?? (up ? 900 : 420);
    const ticks = Math.max(4, Math.min(16, Math.round(long / 60)));
    const begun = performance.now();
    let ticked = 0;
    let frame = 0;
    from = start;
    to = goal;
    t = 0;
    const step = () => {
      const part = calm() ? 1 : Math.min(1, (performance.now() - begun) / long);
      t = part === 1 ? 1 : up ? 1 - (1 - part) ** 2.4 : part ** 2.6;
      if (up && !quiet && part * ticks >= ticked) {
        play('count', { pitch: 0.85 + 0.95 * part, gain: 0.55 + 0.35 * part });
        ticked = Math.floor(part * ticks) + 1;
      }
      if (part < 1) {
        frame = requestAnimationFrame(step);
        return;
      }
      if (!up && !quiet) play('thud');
      if (calm()) return;
      const squash = up ? 'translateY(-6%) scale(1.07)' : 'translateY(9%) scale(1.09, 0.8)';
      digits.animate([{ transform: 'none' }, { transform: squash, offset: 0.3 }, { transform: up ? 'none' : 'translateY(-3%) scale(0.98, 1.05)', offset: 0.65 }, { transform: 'none' }], { duration: up ? 220 : 300, easing: 'ease-out' });
    };
    step();
    return () => cancelAnimationFrame(frame);
  });
</script>

<span class={['counter', size]} role="img" aria-label={rupees(to)}>
  <span class="digits" bind:this={digits} aria-hidden="true">
    <span class="rs">Rs</span>
    {#each places as place, i (places.length - i)}
      <span class="wheel" style:width="{seen(i) * 0.79}em" style:opacity={seen(i)}>
        <span class="strip" style:transform="translateY({-(place % 10) * (100 / 11)}%)">{#each '01234567890' as digit, n (n)}<span>{digit}</span>{/each}</span>
      </span>
      {#if (places.length - i) % 3 === 1 && i < places.length - 1}<span class="comma" style:opacity={seen(i)}>,</span>{/if}
    {/each}
  </span>
</span>

<style>
  .counter { display: inline-block; font-family: var(--display); font-weight: 400; line-height: 1; white-space: nowrap; font-size: 1.6rem; }
  /* A page with little room beside it can set its own size. */
  .big { font-size: var(--counter, clamp(2rem, min(12cqw, 14cqh), 8rem)); }
  .digits { display: inline-flex; align-items: center; transform-origin: 50% 100%; }
  .rs { font-size: 0.5em; margin-right: 0.3em; align-self: flex-end; line-height: 1.75; }
  .wheel { display: block; height: 1.04em; overflow: hidden; overflow: clip; }
  .strip { display: block; }
  .strip span { display: block; height: 1.04em; line-height: 1.04em; text-align: center; width: 0.79em; }
  .comma { width: 0.3em; text-align: center; line-height: 1.04; }
</style>
