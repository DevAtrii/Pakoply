<script lang="ts">
  /** A patakha with a burning fuse. The shorter the rope, the less time. Nothing to read. */
  let { left, full, live }: { left: number; /** Milliseconds that fill the whole rope. */ full: number; /** False: the fuse is not burning now. */ live: boolean } = $props();
  let rope: HTMLElement;
  let spark: HTMLElement;
  let now = $state(0);
  const seconds = $derived(Math.ceil(now / 1000));

  // The host counts. This burns on between its messages.
  $effect(() => {
    now = left;
    const part = Math.max(0, Math.min(1, left / full));
    const options: KeyframeAnimationOptions = { duration: Math.max(1, left), fill: 'both' };
    const burns = [
      rope.animate([{ clipPath: `inset(-20% ${(1 - part) * 100}% -20% 0)` }, { clipPath: 'inset(-20% 100% -20% 0)' }], options),
      spark.animate([{ transform: `translateX(${part * 100}%)` }, { transform: 'translateX(0)' }], options),
    ];
    if (!live) burns.forEach((burn) => burn.pause());
    const until = performance.now() + left;
    const timer = live ? setInterval(() => (now = Math.max(0, until - performance.now())), 200) : undefined;
    return () => {
      burns.forEach((burn) => burn.cancel());
      clearInterval(timer);
    };
  });
</script>

<div class={['fuse', { hurry: live && seconds <= 5 }]} role="timer" aria-label="{seconds} seconds left">
  <b><span>{seconds}</span></b>
  <div class="track">
    <i class="ash"></i><i class="rope" bind:this={rope}></i>
    <i class="run" bind:this={spark}><svg viewBox="-20 -20 40 40" class={{ live }} aria-hidden="true"><path d="M0-19L4-6 15-13 8-2 19 3 6 5 9 17 0 8-9 17-6 5-19 3-8-2-15-13-4-6z" fill="#e4382b" /><path d="M0-12L3-4 10-8 5-1 12 2 4 4 5 11 0 5-5 11-4 4-12 2-5-1-10-8-3-4z" fill="#f7a81b" /><circle r="4" fill="#fff3da" /></svg></i>
  </div>
</div>

<style>
  .fuse { flex: none; position: relative; display: flex; align-items: center; width: 100%; height: 2.7em; }
  /* The firecracker: red paper with a gold band at each end. */
  b { position: relative; z-index: 1; flex: none; display: grid; place-items: center; width: 3.4em; height: 100%; border-radius: 0.55em; background: linear-gradient(90deg, var(--marigold) 0 0.42em, transparent 0 calc(100% - 0.42em), var(--marigold) 0), var(--vermilion); color: #fff; box-shadow: 0 0 0 0.16em #14110f; }
  b span { font: 400 1.4em/1 var(--display); text-shadow: 0 0.09em 0 #14110f; }
  .track { position: relative; flex: 1; align-self: stretch; margin: 0 1.1em 0 -0.1em; }
  .track i { position: absolute; }
  .ash, .rope { left: 0; right: 0; top: 50%; height: 0.72em; margin-top: -0.36em; border-radius: 0.4em; }
  .ash { height: 0.24em; margin-top: -0.12em; background: #14110f55; }
  .rope { background: repeating-linear-gradient(-55deg, var(--cream) 0 0.4em, #c98148 0 0.8em); box-shadow: 0 0 0 0.14em #14110f; }
  .run { inset: 0; } svg { position: absolute; left: -1.2em; top: 50%; width: 2.4em; height: 2.4em; margin-top: -1.2em; overflow: visible; }
  .live { animation: fizz 0.36s ease-in-out infinite alternate; }
  .hurry b { animation: thump 1s ease-in-out infinite; }
  @keyframes fizz { from { rotate: -14deg; scale: 0.92; } to { rotate: 16deg; scale: 1.12; } }
  @keyframes thump { 12% { scale: 1.16; } 30% { scale: 1; } }
</style>
