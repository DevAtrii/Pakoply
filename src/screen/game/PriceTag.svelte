<script lang="ts">
  import { untrack } from 'svelte';
  /** Mehngai himself: a price tag in a waistcoat that gets fatter with every stroke of the pump, 0 to 5. `loose`: he is flying off like a balloon. */
  let { puff, loose = false }: { puff: number; loose?: boolean } = $props();
  /** One button gives up with every stroke after the first. */
  const gone = $derived(loose ? 4 : Math.max(0, Math.min(4, Math.ceil(puff) - 1)));
  /** Buttons lost before he came in do not fly again. */
  const before = untrack(() => gone);
  const BUTTONS = [172, 158, 144, 130];
  /** Where each button flies, always towards the people watching. */
  const SHOTS = ['-170px, -50px', '190px, -110px', '-130px, 90px', '150px, 60px'];
</script>

<svg viewBox="0 0 200 220" class={{ loose, tight: puff >= 5 && !loose }} style="--x: {(1 + puff * 0.18).toFixed(2)}; --y: {(1 + puff * 0.1).toFixed(2)}; --p: {puff}" aria-hidden="true">
  <g class="man" stroke="#14110f" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M100 34C88 8 112 -8 130 4s4 30-14 26" fill="none" stroke-width="9" /><path d="M100 34C88 8 112 -8 130 4s4 30-14 26" fill="none" stroke="#e4382b" stroke-width="4" />
    <g class="legs"><path d="M78 184v20M122 184v20" stroke-width="12" /><path d="M78 184v18M122 184v18" stroke="#fff3da" stroke-width="5" /><path d="M88 214H62q-12 0-14-14 8 5 16 2 6-6 24-2zM112 214h26q12 0 14-14-8 5-16 2-6-6-24-2z" fill="#e5408b" stroke-width="4" /></g>
    <g class="arm left"><path d="M48 128Q28 132 18 112" fill="none" stroke-width="13" /><path d="M48 128Q28 132 18 112" fill="none" stroke="#f7a81b" stroke-width="5" /><circle cx="17" cy="106" r="9" fill="#fff" stroke-width="4" /></g>
    <g class="arm right"><path d="M152 128q20 4 30-16" fill="none" stroke-width="13" /><path d="M152 128q20 4 30-16" fill="none" stroke="#f7a81b" stroke-width="5" /><circle cx="183" cy="106" r="9" fill="#fff" stroke-width="4" /></g>

    <!-- Tag and belly share one ink line: all of it first, the paint on top. -->
    <path d="M100 14q8 0 14 7l35 37q7 8 7 18v98q0 14-14 14H58q-14 0-14-14V76q0-10 7-18l35-37q6-7 14-7z" fill="#14110f" stroke-width="11" />
    <ellipse class="belly" cx="100" cy="134" rx="56" ry="54" fill="#14110f" stroke="none" />
    <path d="M100 14q8 0 14 7l35 37q7 8 7 18v98q0 14-14 14H58q-14 0-14-14V76q0-10 7-18l35-37q6-7 14-7z" fill="#ffc02e" stroke="none" />
    <path d="M100 20q5 0 9 4l33 36q5 6 6 12-24-22-48-22T52 72q1-6 6-12l33-36q4-4 9-4z" fill="#ffe07a" stroke="none" />
    <g class="belly" stroke="none">
      <ellipse cx="100" cy="134" rx="52" ry="50" fill="#ffc02e" />
      <path d="M49 126q51-14 102 0 5 58-51 58t-51-58z" fill="#fff3da" />
      <path d="M49 126q20-6 38-7l-6 63q-34-8-32-56zM151 126q-20-6-38-7l6 63q34-8 32-56z" fill="#e5408b" /><path d="M87 119l-6 63M113 119l6 63" stroke="#ffd34d" stroke-width="3.4" fill="none" />
      <path d="M62 138l5 5-5 5-5-5zM68 158l5 5-5 5-5-5zM138 138l5 5-5 5-5-5zM132 158l5 5-5 5-5-5z" fill="#ffd34d" />
      {#each BUTTONS as y, i (y)}
        {#if i < gone}<path d="M100 {y - 8}l7 8-7 8-7-8z" fill="#c98a58" stroke="#14110f" stroke-width="2" />{:else}<circle cx="100" cy={y} r="4.4" fill="#2a5bd7" stroke="#14110f" stroke-width="2" />{/if}
      {/each}
      <path d="M60 112q8-18 26-22" fill="none" stroke="#fff" stroke-width="6" opacity="0.7" />
    </g>
    <circle cx="100" cy="36" r="8" fill="#14110f" />

    <g class="face">
      <circle class="cheek" cx="66" cy="104" r="11" fill="#ff7a5c" stroke-width="3" /><circle class="cheek" cx="134" cy="104" r="11" fill="#ff7a5c" stroke-width="3" />
      <g class="eye"><circle cx="82" cy="80" r="13" fill="#fff" stroke-width="4" /><circle class="pupil" cx="84" cy="81" r="5" fill="#14110f" stroke="none" /></g>
      <g class="eye"><circle cx="118" cy="80" r="13" fill="#fff" stroke-width="4" /><circle class="pupil" cx="116" cy="81" r="5" fill="#14110f" stroke="none" /></g>
      <path class="brow" d="M68 62q12-10 24-2M132 62q-12-10-24-2" fill="none" stroke-width="5.5" />
      {#if loose}<path d="M78 102q22-10 44 0 2 28-22 28t-22-28z" fill="#7d1a14" stroke-width="4" /><path d="M86 120q14-10 28 0-4 10-14 10t-14-10z" fill="#ff7a8a" stroke="none" /><path d="M81 103q19-7 38 0v5H81z" fill="#fff" stroke="none" />
      {:else if puff < 1}<path d="M80 102q20 22 40 0z" fill="#7d1a14" stroke-width="4" /><path d="M84 104h32v4H84z" fill="#fff" stroke="none" />
      {:else}<ellipse cx="100" cy="108" rx={11 - puff * 0.9} ry={8 - puff * 0.5} fill="#7d1a14" stroke-width="4" /><path d="M82 102q4 6 0 12M118 102q-4 6 0 12" fill="none" stroke-width="3.5" />{/if}
    </g>
  </g>
  {#each BUTTONS.slice(before, gone) as y, i (y)}
    <g class="shot" style="--to: {SHOTS[before + i]}"><circle cx="100" cy={y} r="5" fill="#2a5bd7" stroke="#14110f" stroke-width="2" /><path d="M98 {y - 1.4}h.1M102 {y - 1.4}h.1M98 {y + 1.6}h.1M102 {y + 1.6}h.1" stroke="#fff3da" stroke-width="1.6" stroke-linecap="round" /></g>
  {/each}
</svg>

<style>
  svg { display: block; width: 100%; height: 100%; overflow: visible; }
  .belly, .cheek, .eye, .arm, .brow { transition: transform 0.34s cubic-bezier(0.2, 2.6, 0.45, 1); }
  /* The curve goes far past its end and back, so every stroke lands with a wobble. */
  .belly { transform-origin: 100px 140px; transform: scale(var(--x), var(--y)); }
  .cheek, .eye, .pupil { transform-box: fill-box; transform-origin: 50% 50%; } .cheek { transform: scale(calc(1 + var(--p) * 0.17)); } .eye { transform: scale(calc(1 + var(--p) * 0.09)); } .brow { transform: translateY(calc(var(--p) * -2.6px)); }
  .pupil { transform: scale(calc(1 - var(--p) * 0.09)); }
  .left { transform: translateX(calc(var(--p) * -8px)); } .right { transform: translateX(calc(var(--p) * 8px)); }
  .tight .man { animation: strain 0.09s linear infinite alternate; } @keyframes strain { from { transform: translate(-1.6px, 0.8px); } to { transform: translate(1.6px, -0.8px); } }
  .loose .belly, .loose .cheek, .loose .eye, .loose .arm { transition: transform 1s ease-in; }
  .loose .arm { animation: flap 0.16s ease-in-out infinite alternate; transform-box: fill-box; } .loose .left { transform-origin: 100% 100%; } .loose .right { transform-origin: 0 100%; } @keyframes flap { from { rotate: -26deg; } to { rotate: 26deg; } }
  .shot { transform-box: fill-box; transform-origin: 50% 50%; animation: shot 0.62s cubic-bezier(0.3, 0.2, 0.6, 1) forwards; }
  @keyframes shot { from { transform: none; } 78% { opacity: 1; } to { transform: translate(var(--to)) rotate(300deg) scale(11); opacity: 0; } }
</style>
