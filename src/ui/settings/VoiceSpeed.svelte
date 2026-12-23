<script lang="ts">
  import VehiclePic from '../VehiclePic.svelte';
  /** From a snail to a rocket. Whatever stands on the road moves as fast as the voices will talk. */
  let { speed, off, set }: { speed: number; off: boolean; set: (speed: number) => void } = $props();
  const SPEEDS = [80, 100, 115, 125, 150, 175, 200];
  const RIDES: Partial<Record<number, 'gadha' | 'rickshaw' | 'phatphati' | 'gaari' | 'cooker'>> = { 100: 'gadha', 115: 'rickshaw', 125: 'phatphati', 150: 'gaari', 175: 'cooker' };

  let held = $state<number | null>(null);
  let letGo: ReturnType<typeof setTimeout> | undefined;
  /** An older saved speed between two stops counts as the nearest one. */
  const real = $derived(SPEEDS.reduce((best, item, i) => (Math.abs(item - speed) < Math.abs(SPEEDS[best] - speed) ? i : best), 0));
  const at = $derived(held ?? real);
  const now = $derived(SPEEDS[at]);
  const ride = $derived(RIDES[now]);
  function drop() {
    if (held !== null && SPEEDS[held] !== speed) set(SPEEDS[held]);
    clearTimeout(letGo);
    letGo = setTimeout(() => (held = null), 700);
  }
</script>

<div class={['set-card', { off }]}>
  <div class="head"><span class="set-name">Voice speed</span><span class="set-big">{now / 100}x</span></div>
  <div class="track" style="--at: {at / (SPEEDS.length - 1)}; --slow: {100 / now}">
    <span class="road"><i></i></span>
    {#each SPEEDS as stop, i (stop)}<b class={{ past: i <= at }} style="--stop: {i / (SPEEDS.length - 1)}"></b>{/each}
    <span class="ride" aria-hidden="true">
      <span class="wind"></span>
      {#key now}<span class="set-pop body">
        {#if ride}
          <VehiclePic id={ride} />
        {:else if now < 100}
          <svg class="set-draw" viewBox="0 0 100 100"><g stroke="#14110f" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
            <path d="M6 86q0-14 16-14h44q6-2 6-18 0-14 11-14t11 13q0 33-26 33z" fill="#c9d977" /><path d="M78 42l-6-16M88 42l6-16" /><circle cx="72" cy="25" r="4" fill="#fff3da" /><circle cx="94" cy="25" r="4" fill="#fff3da" />
            <circle cx="40" cy="52" r="27" fill="#e5408b" /><path d="M40 52q0-9 9-7 9 4 5 14-6 10-18 6-13-6-8-20 7-13 22-10" fill="none" stroke="#ffd34d" stroke-width="5" /><path d="M80 66q5 4 10 0" fill="none" />
          </g></svg>
        {:else}
          <svg class="set-draw" viewBox="0 0 100 100"><g stroke="#14110f" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
            <path class="fire" d="M20 38Q-4 44-2 52q4 8 22 8l-6-8z" fill="#ffd34d" /><path d="M24 34L10 14h22l14 18zM24 66L10 86h22l14-18z" fill="#2a5bd7" /><path d="M18 32h44q26 2 36 18-10 16-36 18H18q-6-18 0-36z" fill="#e4382b" /><path d="M70 33q18 4 28 17-10 13-28 17 8-17 0-34z" fill="#fff3da" />
            <circle cx="52" cy="50" r="9" fill="#6fd0ff" /><path d="M30 33q-4 17 0 34" fill="none" stroke="#f7a81b" stroke-width="5" />
          </g></svg>
        {/if}
      </span>{/key}
    </span>
    <input type="range" data-nav min="0" max={SPEEDS.length - 1} step="1" value={at} disabled={off} aria-label="Voice speed" aria-valuetext="{now / 100} times" oninput={(event) => (held = event.currentTarget.valueAsNumber)} onchange={drop} />
  </div>
</div>

<style>
  .set-card { transition: opacity 0.2s; } .off { opacity: 0.45; pointer-events: none; }
  .head { display: flex; align-items: center; justify-content: space-between; } .set-big { font-size: 1.35em; }
  .track { --ride: 4.4em; position: relative; height: 5em; overflow: hidden; border-radius: 10px; }
  .road { position: absolute; inset: auto 0 0.2em; height: 1.35em; overflow: hidden; background: #14110f; border-block: 0.16em solid var(--cream); border-radius: 0.3em; }
  .road i { position: absolute; inset: 0 -3em 0 0; margin-block: auto; height: 0.2em; background: repeating-linear-gradient(90deg, var(--marigold) 0 1.6em, transparent 0 3em); }
  b { position: absolute; bottom: 0.65em; left: calc(var(--ride) / 2 + (100% - var(--ride)) * var(--stop)); width: 0.5em; height: 0.5em; margin-left: -0.25em; border-radius: 50%; background: #ffffff59; } b.past { background: var(--vermilion); box-shadow: 0 0 0 0.12em var(--cream); }
  .ride { position: absolute; bottom: 0.7em; left: calc((100% - var(--ride)) * var(--at)); width: var(--ride); height: 4em; transition: left 0.18s ease-out; pointer-events: none; }
  .body { position: absolute; inset: 0; display: block; }
  .wind { position: absolute; right: 88%; top: 30%; width: 2.6em; height: 1.7em; opacity: calc((1 / var(--slow) - 1) * 0.95); background: linear-gradient(var(--cream), var(--cream)) 0 0 / 100% 0.16em no-repeat, linear-gradient(var(--cream), var(--cream)) 100% 50% / 65% 0.16em no-repeat, linear-gradient(var(--cream), var(--cream)) 40% 100% / 80% 0.16em no-repeat; }
  input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0.001; cursor: grab; touch-action: pan-y; }
  /* The slider itself cannot be seen, so its whole road is highlighted instead. */
  .track:has(input:focus-visible) { outline: 0.25em solid var(--marigold); outline-offset: 0.1em; }
  @media (prefers-reduced-motion: no-preference) {
    .road i { animation: roll calc(0.95s * var(--slow) * var(--slow)) linear infinite; }
    .ride { animation: bob calc(0.36s * var(--slow) * var(--slow)) ease-in-out infinite alternate; }
    .fire { animation: burn 0.09s infinite alternate; transform-origin: 20px 50px; }
  }
  @keyframes roll { to { transform: translateX(-3em); } } @keyframes bob { from { transform: translateY(0.12em) rotate(-1.4deg); } to { transform: translateY(-0.12em) rotate(1.4deg); } } @keyframes burn { from { transform: scaleX(0.6); } }
</style>
