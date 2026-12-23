<script lang="ts">
  import { rupees, type NoteValue } from '../../content/money';
  import { NOTE_HEIGHT, NOTE_WIDTH, noteArt } from './art';
  /** As wide as its box. Notes that only decorate an amount shown elsewhere are `silent` for screen readers. */
  let { value, silent = false }: { value: NoteValue; silent?: boolean } = $props();
</script>

<img src={noteArt(value)} width={NOTE_WIDTH} height={NOTE_HEIGHT} alt={silent ? '' : `${rupees(value)} note`} decoding="sync" draggable="false" />

<style>
  img { display: block; width: 100%; height: auto; user-select: none; -webkit-user-select: none; pointer-events: none; }
</style>
