<script lang="ts">
  import { play } from '../../audio/mixer';
  import { rupees } from '../../content/money';
  import NoteFan from '../../ui/money/NoteFan.svelte';
  import Art from './Art.svelte';
  import { nudge } from './logic';
  /** An amount as real notes between a big minus and a big plus. Holding a button runs, and runs faster after a while. */
  let { value = $bindable(), step, least, most, label, purse }: { value: number; /** One press. */ step: number; least: number; most: number; label: string; /** The money this comes out of, shown small below. */ purse?: number } = $props();

  const HOLD = 380;
  const EVERY = 85;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let runs = 0;
  const move = (by: number) => (value = nudge(value, by, least, most));

  function hold(way: 1 | -1) {
    stop();
    runs = 0;
    const run = () => {
      const before = value;
      runs += 1;
      move(way * step * (runs > 12 ? 5 : 1));
      if (value === before) return;
      play('tick', { pitch: way > 0 ? 1.1 : 0.9 });
      timer = setTimeout(run, EVERY);
    };
    timer = setTimeout(run, HOLD);
  }
  const stop = () => clearTimeout(timer);
  /** The click that ends a long hold is not one more press. */
  function press(way: 1 | -1) {
    stop();
    if (!runs) move(way * step);
    runs = 0;
  }
  $effect(() => stop);
</script>

<div class="price" role="group" aria-label={label}>
  <button class="less" aria-label="Less" disabled={value <= least} onpointerdown={() => hold(-1)} onpointerup={stop} onpointerleave={stop} onpointercancel={stop} oncontextmenu={(event) => event.preventDefault()} onclick={() => press(-1)}>&minus;</button>
  <div class="money">
    <div class="fan"><NoteFan amount={value} max={8} /></div>
    <output style="--n:{rupees(value).length}">{rupees(value)}</output>
  </div>
  <button class="more" aria-label="More" disabled={value >= most} onpointerdown={() => hold(1)} onpointerup={stop} onpointerleave={stop} onpointercancel={stop} oncontextmenu={(event) => event.preventDefault()} onclick={() => press(1)}>+</button>
  {#if purse !== undefined}<p aria-label="You have {rupees(purse)}"><i><Art id="wallet" /></i>{rupees(purse)}</p>{/if}
</div>

<style>
  .price { flex: none; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 0.3em 0.6em; width: 100%; max-width: 25em; }
  button { width: max(56px, 4em); height: max(56px, 4em); padding: 0; border-radius: 1.1em; background: var(--cream); color: #14110f; font: 400 2.2em/1 var(--display); font-size: 2.2em; width: max(56px, 1.85em); height: max(56px, 1.85em); border-radius: 0.5em; box-shadow: 0 0 0 0.08em #14110f, 0 0.19em 0 0.08em #14110f; transition: translate 80ms; touch-action: manipulation; }
  .more { background: var(--marigold); }
  button:active:not(:disabled) { translate: 0 0.12em; box-shadow: 0 0 0 0.08em #14110f, 0 0.07em 0 0.08em #14110f; }
  .money { container-type: inline-size; min-width: 0; display: grid; justify-items: center; }
  .fan { width: min(100%, 11.5em); } output { position: relative; margin-top: -0.75em; padding: 0.16em 0.5em 0.1em; border-radius: 0.4em; background: #14110f; color: var(--marigold); font: 400 1em/1.15 var(--display); font-size: min(1.75em, calc(100cqw / (var(--n) * 0.67 + 1))); white-space: nowrap; }
  p { grid-column: 1 / -1; justify-self: center; display: flex; align-items: center; gap: 0.4em; font-weight: 800; line-height: 1; } p i { width: 1.5em; }
</style>
