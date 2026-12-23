<script lang="ts">
  import { type Component, untrack } from 'svelte';
  import type { Attachment } from 'svelte/attachments';
  import type { Egg } from '../../content/eggs';
  import type { GameView } from '../../engine/types';
  import '../game/hud.css';
  import { begin, once } from './kit';
  import { SHOWS, type ShowProps } from './shows';

  /** A hidden surprise over the board. The game goes on underneath. Calls `done` once, at the end. */
  let { egg, who, game, done }: { egg: Egg; who: string | null; game: GameView; done: () => void } = $props();
  const show = untrack(() => SHOWS[egg.id]);
  const Show = show?.Show as Component<ShowProps> | undefined;
  /** The game as it was when this began, so the cast does not change halfway when money moves. */
  const cast = untrack(() => ({ game: $state.snapshot(game) as GameView, who }));
  /** One still picture instead of the show. */
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CALM_FOR = 2000;
  const long = calm ? CALM_FOR : (show?.long ?? 0);
  untrack(() => begin(calm && show ? show.still : null));

  $effect(() => {
    const end = setTimeout(done, long);
    return () => clearTimeout(end);
  });
  /** Whatever is left at the end goes softly. The still picture also comes softly. */
  const leave: Attachment<HTMLElement> = calm
    ? (node) => {
        const fade = node.animate({ opacity: [0, 1, 1, 0], offset: [0, 0.12, 0.88, 1] }, { duration: long, fill: 'both' });
        return () => fade.cancel();
      }
    : once({ fade: [[0, 1], [long - 220, 1], [long, 0]] });
</script>

{#if Show}
  <div class="egg" aria-hidden="true"><div class="field" {@attach leave}><Show {...cast} /></div></div>
{/if}

<style>
  .egg { position: absolute; inset: 0; z-index: 4; overflow: hidden; pointer-events: none; user-select: none; container-type: size; contain: strict; }
  /* 1em is ten pixels of a 1280 x 720 screen and grows with it. --floor is the top edge of the player cards, so feet can stand on them. --hud is the text size of those cards (see Hud.svelte). */
  .field { position: absolute; inset: 0; font-size: min(0.78125cqw, 1.38889cqh); --hud: calc(clamp(10px, 1.45vmin + 0.35vw, 64px) * var(--scale, 1)); --floor: calc(var(--hud) * 8.1); }
  /* For things that rise from behind the player cards. */
  .field :global(.behind) { position: absolute; inset: 0 0 var(--floor); overflow: hidden; }
  .field :global(canvas) { position: absolute; inset: 0; width: 100%; height: 100%; }
</style>
