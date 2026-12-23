<script lang="ts" module>
  export type GlyphId = 'full' | 'window' | 'settings' | 'mute' | 'quieter' | 'louder' | 'reload';
  const SPEAKER = 'M3 9h4l5-4v14l-5-4H3z';
  const PATHS: Record<GlyphId, string> = {
    full: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
    window: 'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5',
    settings: 'M4 7h9M19 7h1M4 17h1M11 17h9M16 4.5v5M8 14.5v5',
    mute: `${SPEAKER}M16 9l5 6M21 9l-5 6`,
    quieter: `${SPEAKER}M16 12h5`,
    louder: `${SPEAKER}M16 12h5M18.5 9.5v5`,
    reload: 'M20 12a8 8 0 1 1-2.6-5.9M20 3v5h-5',
  };
</script>

<script lang="ts">
  let { id }: { id: GlyphId } = $props();
</script>

<svg viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[id]} fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg>

<style>
  svg { display: block; width: 1.5em; height: 1.5em; }
</style>
