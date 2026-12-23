<script lang="ts">
  import SoundIcon from './settings/SoundIcon.svelte';
  /** One kind of sound: a picture of how loud it is, a slider and its own on/off switch. `sample` lets people hear the level they picked. */
  let { label, kind, on, level, flip, slide, sample }: {
    label: string;
    kind: 'music' | 'sounds' | 'voices';
    on: boolean;
    level: number;
    flip: (on: boolean) => void;
    slide: (level: number) => void;
    sample?: () => void;
  } = $props();

  /** What the finger shows while dragging. The room answers a moment later. */
  let held = $state<number | null>(null);
  let wait: ReturnType<typeof setTimeout> | undefined;
  let letGo: ReturnType<typeof setTimeout> | undefined;
  let trial: ReturnType<typeof setTimeout> | undefined;
  const shown = $derived(on ? (held ?? level) : 0);

  function move(value: number) {
    held = value;
    clearTimeout(letGo);
    letGo = setTimeout(() => (held = null), 600);
    if (!on) flip(true);
    // A drag fires far more often than anyone can hear.
    wait ??= setTimeout(send, 70);
  }
  function send() {
    clearTimeout(wait);
    wait = undefined;
    if (held !== null) slide(held);
  }
  /** Let go. The arrow keys let go after every press, so the sample waits until the last one. */
  function done() {
    send();
    clearTimeout(trial);
    if (sample) trial = setTimeout(sample, 320);
  }
  $effect(() => () => clearTimeout(trial));
</script>

<div class={['row', { on }]}>
  <i class="icon"><SoundIcon {kind} level={shown} /></i>
  <span class="set-name">{label}</span>
  <button data-nav role="switch" aria-checked={on} aria-label="{label} on or off" onclick={() => flip(!on)}><i class="set-pill"></i></button>
  <input type="range" data-nav aria-label="{label} volume" min="0" max="100" step="5" value={shown} style="--at: {shown}%" oninput={(event) => move(event.currentTarget.valueAsNumber)} onchange={done} {...{ onpress: () => flip(!on) }} />
</div>

<style>
  .row { display: grid; grid-template: 'icon name switch' auto 'icon input input' auto / 4em 1fr auto; align-items: center; column-gap: 0.8em; }
  .icon { grid-area: icon; width: 4em; height: 4em; } .set-name { grid-area: name; } .row > button { grid-area: switch; } input { grid-area: input; }
  input { appearance: none; -webkit-appearance: none; width: 100%; min-width: 0; height: 2.75em; margin: 0; background: none; cursor: pointer; touch-action: pan-y; border-radius: 1em; }
  input::-webkit-slider-runnable-track { height: 0.8em; border-radius: 1em; background: linear-gradient(90deg, var(--marigold) var(--at), #ffffff26 var(--at)); }
  input::-moz-range-track { height: 0.8em; border-radius: 1em; background: linear-gradient(90deg, var(--marigold) var(--at), #ffffff26 var(--at)); }
  input::-webkit-slider-thumb { -webkit-appearance: none; width: 1.9em; height: 1.9em; margin-top: -0.55em; border: 0.2em solid #14110f; border-radius: 50%; background: radial-gradient(circle, var(--vermilion) 32%, var(--cream) 34% 60%, var(--marigold) 62%); }
  input::-moz-range-thumb { width: 1.5em; height: 1.5em; border: 0.2em solid #14110f; border-radius: 50%; background: radial-gradient(circle, var(--vermilion) 32%, var(--cream) 34% 60%, var(--marigold) 62%); }
  .row:not(.on) input, .row:not(.on) .icon { opacity: 0.5; }
  button { display: grid; place-items: center; min-height: 44px; padding: 0 0.3em; background: none; border: 0; border-radius: 1em; margin-block: -0.3em; }
</style>
