<script lang="ts">
  import type { ArtId } from './art';
  import Art from './Art.svelte';
  /** Green says yes, red says no. The picture and the amount carry the meaning, the word only helps. */
  let { tone = 'plain', art, label, amount, disabled = false, busy = false, big = false, runs, onclick }: { tone?: 'yes' | 'no' | 'plain'; art: ArtId; label: string; amount?: string; disabled?: boolean; busy?: boolean; big?: boolean; /** The game presses this one by itself `by` then, `of` milliseconds after it asked. */ runs?: { by: number; of: number } | null; onclick: () => void } = $props();

  let bar = $state<HTMLElement>();
  // By script, because this bar says something and must also move for people who switched animations off.
  $effect(() => {
    if (!bar || !runs) return;
    const left = Math.max(0, runs.by - performance.now());
    const burn = bar.animate([{ scale: `${Math.min(1, left / runs.of)} 1` }, { scale: '0 1' }], { duration: Math.max(1, left), fill: 'both' });
    return () => burn.cancel();
  });
</script>

<button class={['slab', tone, { big, busy, sum: amount }]} {disabled} aria-busy={busy} {onclick}>
  <i><Art id={art} /></i>
  <span>{label}{#if amount}<b style="--n:{amount.length}">{amount}</b>{/if}</span>
  {#if runs}<u bind:this={bar}></u>{/if}
</button>

<style>
  button { position: relative; flex: 1 1 0; min-width: 0; min-height: max(48px, 3.5em); display: flex; align-items: center; justify-content: center; gap: 0.55em; padding: 0.35em 0.7em; border-radius: 1.05em; box-shadow: 0 0 0 0.17em #14110f, 0 0.42em 0 0.17em #14110f; }
  button:active:not(:disabled) { translate: 0 0.3em; transform: none; box-shadow: 0 0 0 0.17em #14110f, 0 0.1em 0 0.17em #14110f; }
  .yes { --face: var(--parrot); flex-grow: 1.7; }
  .no { --face: var(--vermilion); }
  .plain { --face: var(--cobalt); }
  i { width: 1.9em; flex: none; }
  span { font-size: 1.15em; line-height: 1.05; text-align: left; }
  /* A long amount gets smaller figures instead of running over the edge. */
  .sum { container-type: inline-size; }
  b { display: block; font: 400 1em/1.1 var(--display); font-size: min(1.12em, calc((100cqw - 2.2em) / (var(--n) * 0.67))); white-space: nowrap; }
  u { position: absolute; left: 1em; right: 1em; bottom: 0.38em; height: 0.3em; border-radius: 1em; background: #ffffff8c; transform-origin: 0 50%; }
  .big span { font-size: 1.4em; }
  .busy { animation: sent 0.7s ease-in-out infinite alternate; opacity: 0.85; }
  @keyframes sent { to { filter: brightness(1.25); } }
</style>
