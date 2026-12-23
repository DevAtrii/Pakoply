<script lang="ts">
  import type { Fair } from './logic';
  /** A bazaar tarazu. Left is what you give, right is what you get. The heavy side sinks, and the face says how you do. */
  let { fair }: { fair: Fair } = $props();
  const COLORS = { bad: '#e4382b', poor: '#f7a81b', even: '#1fa35a', good: '#1fa35a', great: '#1fa35a' };
  const SAYS = { bad: 'Bad for you', poor: 'You give more', even: 'Fair', good: 'Good for you', great: 'Great for you' };
  const MOUTH = { bad: 'M-6 6q6-7 12 0', poor: 'M-6 5h12', even: 'M-6 3q6 5 12 0', good: 'M-7 2q7 9 14 0', great: 'M-7 1h14q-1 9-7 9t-7-9z' };
  const lean = $derived(Math.max(-1, Math.min(1, fair.tilt)) * 16);
</script>

<div class="scales" style="--c:{COLORS[fair.tone]}" role="img" aria-label={SAYS[fair.tone]}>
  <svg viewBox="0 0 160 74" aria-hidden="true">
    <path d="M76 16h8v48h-8z" fill="#fff3da" /><path d="M56 64h48l6 8H50z" fill="#fff3da" />
    <g class="beam" style="rotate:{lean}deg"><path d="M22 14h116v7H22z" fill="var(--c)" />
      {#each [24, 136] as x (x)}<g class="pan" style="rotate:{-lean}deg;transform-origin:{x}px 18px"><path d="M{x} 18L{x - 19} 46M{x} 18L{x + 19} 46" stroke="#fff3da" stroke-width="2" /><path d="M{x - 22} 45h44q-3 13-22 13t-22-13z" fill="var(--c)" /></g>{/each}
    </g>
    <g transform="translate(80 18)"><circle r="17" fill="var(--c)" stroke="#14110f" stroke-width="3" /><circle cx="-5.5" cy="-4" r="2.5" fill="#14110f" /><circle cx="5.5" cy="-4" r="2.5" fill="#14110f" /><path d={MOUTH[fair.tone]} fill={fair.tone === 'great' ? '#14110f' : 'none'} stroke="#14110f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /></g>
  </svg>
  <b>{SAYS[fair.tone]}</b>
</div>

<style>
  .scales { flex: none; display: flex; align-items: center; justify-content: center; gap: 0.7em; }
  svg { width: 8em; overflow: visible; } .beam { transform-origin: 80px 18px; } .beam, .pan { transition: rotate 0.3s cubic-bezier(0.3, 1.6, 0.6, 1); }
  b { min-width: 6.6em; padding: 0.3em 0.6em; border-radius: 0.6em; background: var(--c); color: #14110f; font: 400 1.05em/1.1 var(--display); text-align: center; }
</style>
