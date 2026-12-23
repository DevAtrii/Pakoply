<script lang="ts" module>
  export type GlyphId = 'full' | 'window' | 'settings' | 'mute' | 'quieter' | 'louder' | 'reload' | 'sound' | 'pause' | 'play' | 'leave' | 'share' | 'tick' | 'hand' | 'pinch' | 'whole' | 'arrows';
  const SPEAKER = 'M3 9h4l5-4v14l-5-4H3z';
  const PATHS: Record<GlyphId, string> = {
    full: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
    window: 'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5',
    settings: 'M4 7h9M19 7h1M4 17h1M11 17h9M16 4.5v5M8 14.5v5',
    mute: `${SPEAKER}M16 9l5 6M21 9l-5 6`,
    quieter: `${SPEAKER}M16 12h5`,
    louder: `${SPEAKER}M16 12h5M18.5 9.5v5`,
    sound: `${SPEAKER}M15.5 9.5a4 4 0 0 1 0 5M18 7a8 8 0 0 1 0 10`,
    pause: 'M8 5v14M16 5v14',
    play: 'M7 4l12 8-12 8z',
    leave: 'M14 4H5v16h9M10 12h11M17 8l4 4-4 4',
    share: 'M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.6-5.8l-1.2 1.2M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.6 5.8l1.2-1.2',
    tick: 'M4 13l5 5L20 6',
    hand: 'M9 12V5.5a1.6 1.6 0 0 1 3.2 0V11l5 1a2.2 2.2 0 0 1 1.8 2.4L18.3 19a3 3 0 0 1-3 2.5h-3a4 4 0 0 1-3.2-1.6L5.5 15.2a1.5 1.5 0 0 1 2.3-1.9L9 14.5',
    pinch: 'M14 10l6-6M15 4h5v5M10 14l-6 6M4 15v5h5',
    whole: 'M12 5c5 0 9 3 9 7s-4 7-9 7-9-3-9-7 4-7 9-7zM12 10c1.8 0 3 .9 3 2s-1.2 2-3 2-3-.9-3-2 1.2-2 3-2z',
    arrows: 'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3',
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
