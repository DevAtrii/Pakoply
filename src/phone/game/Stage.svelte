<script lang="ts">
  import type { Snippet } from 'svelte';
  /** The painted panel every decision sits on. Its colours tell the decisions apart before anything is read. */
  let { face, ray, dark = false, label, children, foot }: { face: string; ray: string; dark?: boolean; label: string; children: Snippet; foot?: Snippet } = $props();
</script>

<section class={['stage', { dark }]} style="--face:{face};--ray:{ray}" aria-label={label}>
  <i class="rays"></i>
  <i class="bunting"></i>
  <div class="body">{@render children()}</div>
  {#if foot}<div class="foot">{@render foot()}</div>{/if}
</section>

<style>
  .stage { position: relative; isolation: isolate; overflow: hidden; flex: 1; min-height: 0; min-width: 0; display: flex; flex-direction: column; border-radius: 1.5em; background: var(--face); color: #14110f; box-shadow: inset 0 0 0 0.22em var(--cream), inset 0 0 0 0.42em #14110f; }
  .dark { color: var(--cream); }
  .rays { position: absolute; z-index: -1; inset: 0.4em; border-radius: 1.15em; background: repeating-conic-gradient(from 6deg at 50% 44%, var(--ray) 0 12deg, transparent 12deg 24deg); }
  /* Cloth flags along the top, as on a truck's crown. */
  .bunting { position: absolute; z-index: -1; inset: 0.42em 1.2em auto; height: 0.8em; background: repeating-linear-gradient(90deg, var(--vermilion) 0 1.4em, var(--cream) 0 2.8em, var(--parrot) 0 4.2em, var(--marigold) 0 5.6em, var(--cobalt) 0 7em, var(--rani) 0 8.4em); mask: conic-gradient(from -45deg at 50% 100%, #000 90deg, transparent 0) 50% 0 / 1.4em 100% repeat-x; }
  .body { flex: 1; min-height: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.7em; padding: 1.5em 1em 0.6em; text-align: center; }
  .foot { display: flex; gap: 0.6em; padding: 0.2em 0.95em 1.25em; }
</style>
