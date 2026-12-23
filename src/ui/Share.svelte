<script lang="ts">
  import { joinLink } from '../net/lan.svelte';
  import Glyph from './Glyph.svelte';

  /** Hands the join link to friends: the phone's own share menu where there is one, otherwise a copy. */
  let { code, label = 'Share link', face = 'var(--cobalt)' }: { code: string; label?: string; face?: string } = $props();
  let state = $state<'idle' | 'copied' | 'show'>('idle');
  let later: ReturnType<typeof setTimeout> | undefined;
  const link = $derived(joinLink(code));
  const handheld = matchMedia('(pointer: coarse)').matches;

  async function copy(): Promise<boolean> {
    // The modern way needs https. Playing over the home network does not have that.
    if (navigator.clipboard && (await navigator.clipboard.writeText(link).then(() => true, () => false))) return true;
    const field = document.createElement('textarea');
    field.value = link;
    field.readOnly = true;
    field.style.cssText = 'position:fixed;opacity:0;font-size:16px';
    const back = document.activeElement as HTMLElement | null;
    document.body.append(field);
    field.select();
    field.setSelectionRange(0, link.length);
    const done = document.execCommand('copy');
    field.remove();
    back?.focus({ preventScroll: true });
    return done;
  }
  async function share() {
    if (handheld && navigator.share) {
      const result = await navigator.share({ title: 'Pakoply', text: `Aao Pakoply khelein! Room ${code}`, url: link }).then(() => 'done', (error: Error) => error.name);
      if (result === 'done' || result === 'AbortError') return;
    }
    state = (await copy()) ? 'copied' : 'show';
    clearTimeout(later);
    if (state === 'copied') later = setTimeout(() => (state = 'idle'), 2200);
  }
</script>

<button class={['slab share', state]} style="--face: {state === 'copied' ? 'var(--parrot)' : face}" data-nav onclick={share}><Glyph id={state === 'copied' ? 'tick' : 'share'} /><span aria-live="polite">{state === 'copied' ? 'Link copied' : label}</span></button>
{#if state === 'show'}<input class="link" readonly value={link} aria-label="Link to this room" onfocus={(event) => event.currentTarget.select()} />{/if}

<style>
  .share { display: inline-flex; align-items: center; justify-content: center; gap: 0.5em; }
  .copied { animation: hop 0.35s cubic-bezier(0.2, 1.8, 0.4, 1); } @keyframes hop { from { transform: scale(0.92); } }
  .link { width: 100%; font: 800 1rem/1.4 inherit; padding: 0.6em; border: 3px solid var(--marigold); border-radius: 12px; background: var(--ink); color: var(--cream); text-align: center; }
</style>
