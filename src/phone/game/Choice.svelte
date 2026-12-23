<script lang="ts">
  import type { ArtId } from './art';
  import Art from './Art.svelte';
  /** A big picture to press, with its name under it. For choosing between two ways. */
  let { art, label, face, disabled = false, onclick }: { art: ArtId; label: string; face: string; disabled?: boolean; onclick: () => void } = $props();
</script>

<button class="slab" style="--face:{face}" {disabled} {onclick}><i><Art id={art} /></i><b>{label}</b></button>

<style>
  button { flex: 1 1 0; min-width: 0; min-height: max(64px, 5.4em); display: grid; justify-items: center; align-content: center; gap: 0.25em; padding: 0.4em 0.3em 0.35em; border-radius: 1.05em; box-shadow: 0 0 0 0.17em #14110f, 0 0.42em 0 0.17em #14110f; }
  button:active:not(:disabled) { translate: 0 0.3em; transform: none; box-shadow: 0 0 0 0.17em #14110f, 0 0.1em 0 0.17em #14110f; }
  i { width: 3.1em; } b { font: 400 1.08em/1.05 var(--display); text-shadow: 0 0.09em 0 #14110f; white-space: nowrap; }
  :global(.wide) i { width: 2.7em; }
</style>
