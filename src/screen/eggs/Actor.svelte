<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { Attachment } from 'svelte/attachments';
  /** A drawing in ink and flat paint. One unit in it is a tenth of an em, which is one pixel on a 1280 x 720 screen. */
  let { w, h, at = '', ink = 5, layer = true, children, ...moves }: { w: number; h: number; at?: string; ink?: number; layer?: boolean; children: Snippet; [move: symbol]: Attachment } = $props();
</script>

<svg viewBox="0 0 {w} {h}" style="width: {w / 10}em; height: {h / 10}em; {at}" class={{ layer }} stroke-width={ink} aria-hidden="true" {...moves}>{@render children()}</svg>

<style>
  svg { position: absolute; overflow: visible; stroke: #14110f; stroke-linejoin: round; stroke-linecap: round; fill: none; }
  .layer { will-change: transform; }
</style>
