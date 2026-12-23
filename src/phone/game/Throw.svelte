<script lang="ts">
  import type { Snippet } from 'svelte';
  import { loop, play } from '../../audio/mixer';
  import type { DiceSkinId } from '../../content/dice';
  import Art from './Art.svelte';
  import Die from './Die.svelte';
  import { allowedBefore, askMotion, feelShakes, motion } from './motion.svelte';
  /** The dice in your hand. Press and let go, or shake the phone and stop. Holding fills the ring, but a quick tap throws just as well. */
  let { skin, one = false, sent, onthrow, extra }: { skin: DiceSkinId; one?: boolean; sent: boolean; onthrow: () => void; /** Stands with the hint: below the dice, or beside them when the space is wide. */ extra?: Snippet } = $props();
  let power = $state(0);
  let held = $state(false);
  let hush: (() => void) | null = null;
  let filling: ReturnType<typeof setInterval> | undefined;

  function rattle(on: boolean) {
    if (on === (hush !== null)) return;
    if (on) hush = loop('shake');
    else {
      hush?.();
      hush = null;
    }
  }
  function down(event: PointerEvent) {
    if (sent || event.button > 0) return;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    held = true;
    rattle(true);
    clearInterval(filling);
    filling = setInterval(() => (power = Math.min(1, power + 0.05)), 40);
  }
  function calm() {
    held = false;
    clearInterval(filling);
    rattle(false);
    power = 0;
  }
  function release() {
    if (!held) return;
    calm();
    fling();
  }
  function fling() {
    if (sent) return;
    if (allowedBefore()) void askMotion();
    play('throw');
    navigator.vibrate?.(30);
    onthrow();
  }
  $effect(() => {
    const stop = feelShakes(
      (step) => {
        if (step === 'start') rattle(true);
        else {
          calm();
          if (step === 'throw') fling();
        }
      },
      (now) => {
        if (!held) power = now;
      },
    );
    return () => {
      stop();
      calm();
    };
  });
</script>

<div class="throw"><div class="inner">
  <!-- Keyboards and screen readers send a click without a pointer, so `detail` is 0. -->
  <button class={['plate', { held, sent, loose: power > 0 }]} style="--p:{power}" aria-label="Throw the dice" disabled={sent} onpointerdown={down} onpointerup={release} onpointercancel={calm} onclick={(event) => event.detail === 0 && fling()} oncontextmenu={(event) => event.preventDefault()}>
    <i class="ring"></i>
    <span class={['dice', { one }]}>
      <i><Die n={one ? 6 : 5} {skin} /></i>
      {#if !one}<i><Die n={3} {skin} /></i>{/if}
    </span>
  </button>
  <div class="side">
  {#if motion.now === 'on'}
    <p class="hint"><i><Art id="phone" /></i>Shake or press</p>
  {:else if motion.now === 'ask' && !allowedBefore()}
    <button class="hint ask" onclick={() => void askMotion()}><i><Art id="phone" /></i>Turn on shaking</button>
  {:else}
    <p class="hint">Press the dice</p>
  {/if}
  {@render extra?.()}
  </div>
</div></div>

<style>
  .throw { flex: 1; min-height: 0; min-width: 0; width: 100%; container-type: size; }
  .inner { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1.1em; }
  .plate { --d: min(92cqw, calc(100cqh - 5.2em), 26em); position: relative; flex: none; width: var(--d); height: var(--d); border-radius: 50%; display: grid; place-items: center; background: var(--vermilion); touch-action: none; animation: beat 1.1s ease-in-out infinite alternate;
    box-shadow: inset 0 0 0 calc(var(--d) * 0.028) #14110f, inset 0 0 0 calc(var(--d) * 0.1) var(--cream), inset 0 0 0 calc(var(--d) * 0.115) #14110f, 0 calc(var(--d) * 0.045) 0 #14110f; transition: translate 80ms, box-shadow 80ms; }
  .plate:disabled { opacity: 1; }
  .held { translate: 0 calc(var(--d) * 0.03); box-shadow: inset 0 0 0 calc(var(--d) * 0.028) #14110f, inset 0 0 0 calc(var(--d) * 0.1) var(--cream), inset 0 0 0 calc(var(--d) * 0.115) #14110f, 0 calc(var(--d) * 0.015) 0 #14110f; animation: none; }
  /* Painted studs all around. The green sweep shows how full of energy the throw is. */
  .ring { position: absolute; inset: calc(var(--d) * 0.028); border-radius: 50%; mask: radial-gradient(closest-side, transparent 84.5%, #000 85%); background: conic-gradient(var(--parrot) calc(var(--p) * 360deg), transparent 0), repeating-conic-gradient(var(--marigold) 0 9deg, transparent 9deg 18deg); }
  .dice { position: relative; width: 66%; height: 66%; }
  .dice i { position: absolute; width: 60%; left: 1%; top: 2%; rotate: -10deg; }
  .dice i + i { left: 42%; top: 36%; rotate: 12deg; }
  .dice.one i { width: 78%; left: 11%; top: 9%; }
  .loose .dice i { animation: rattle 0.13s linear infinite alternate; }
  .loose .dice i + i { animation-delay: -0.07s; animation-direction: alternate-reverse; }
  .sent .dice i { animation: fly 0.45s ease-in forwards; }
  .sent .dice i + i { animation-delay: 0.06s; }
  .sent { animation: none; }
  .side { display: flex; align-items: center; justify-content: center; gap: 0.9em; max-width: 100%; font-size: 0.96em; } .side > :global(.slab) { flex: none; min-width: 8em; }
  .hint { display: flex; align-items: center; white-space: nowrap; gap: 0.4em; min-height: 2.6em; font-weight: 800; font-size: 1.1em; }
  .hint i { width: 2em; }
  .ask { min-height: max(44px, 2.4em); padding: 0 1em 0 0.6em; border-radius: 0.8em; background: #14110f; color: var(--cream); }
  @container (max-width: 20.5em) { .side { gap: 0.6em; } .hint { white-space: normal; line-height: 1.05; font-size: 1em; text-align: left; } .side > :global(.slab) { min-width: 7em; } }
  @container (min-aspect-ratio: 5 / 4) and (min-width: 26em) { .inner { flex-direction: row; gap: 1.6em; } .side { flex-direction: column; } .plate { --d: min(calc(100cqw - 11.5em), calc(100cqh - 1em), 24em); } }
  @keyframes beat { to { scale: 1.035; } }
  @keyframes rattle { from { translate: -7% 5%; } to { translate: 7% -6%; } }
  @keyframes fly { to { translate: 30% -420%; rotate: 260deg; } }
  @media (prefers-reduced-motion: reduce) { .loose .dice i { animation: none; } .sent .dice { opacity: 0.35; } }
</style>
