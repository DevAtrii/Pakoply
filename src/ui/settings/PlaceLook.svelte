<script lang="ts">
  import { artOf, type TileLook } from '../../content/art';
  import { CITIES } from '../../content/cities';
  import { held } from './held.svelte';
  /** The same place on the board twice: painted, and with its name written large. */
  let { look, set }: { look: TileLook; set: (look: TileLook) => void } = $props();
  const now = held(() => look, (value) => set(value));
  const PLACE = 'lahore-anarkali-bazaar';
  let missing = $state(false);
</script>

<div class="set-card">
  <span class="set-name">Places show</span>
  <div class="pair" role="group" aria-label="Places show" style="--city: {CITIES.lahore.color}">
    <button data-nav aria-label="Pictures" aria-pressed={now.now === 'art'} onclick={() => (now.now = 'art')}>
      <span class="tile">
        {#if missing}<svg viewBox="0 0 80 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g stroke="#14110f" stroke-width="2.4" stroke-linejoin="round"><path d="M-2-2h84v64H-2z" fill="#ffd36b" /><circle cx="66" cy="12" r="6" fill="#e4382b" /><path d="M14 48V22h46v26z" fill="#fff3da" /><path d="M8 23l6-14h46l6 14c0 6-9 6-9 0 0 6-10 6-10 0 0 6-10 6-10 0 0 6-10 6-10 0 0 6-10 6-10 0 0 6-9 6-9 0z" fill="#e4382b" /><path d="M22 48V32h13v16z" fill="#2a5bd7" /></g></svg>
        {:else}<img src={artOf(PLACE)} alt="" width="240" height="180" decoding="async" draggable="false" onerror={() => (missing = true)} />{/if}
        <span class="ribbon"><b>ANARKALI BAZAAR</b><i>Rs 1,200</i></span>
      </span>Pictures
    </button>
    <button data-nav aria-label="Names" aria-pressed={now.now === 'names'} onclick={() => (now.now = 'names')}><span class="tile word"><b>ANARKALI<br />BAZAAR</b><i>Rs 1,200</i></span>Names</button>
  </div>
</div>

<style>
  .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6em; margin-top: 0.5em; container-type: inline-size; }
  button { min-width: 0; padding: 0.45em 0.45em 0.25em; border-radius: 14px; background: var(--ink-3); font-weight: 800; }
  button[aria-pressed='true'] { background: var(--marigold); color: #14110f; }
  .tile { position: relative; display: block; aspect-ratio: 4 / 3; margin-bottom: 0.25em; overflow: hidden; border: 0.22em solid #14110f; border-radius: 0.6em; color: #fff; font-size: 4.6cqw; line-height: 1.1; transition: rotate 0.2s, scale 0.2s; }
  [aria-pressed='true'] .tile { rotate: -1.5deg; } [aria-pressed='true'] .word { rotate: 1.5deg; }
  img, svg { display: block; width: 100%; height: 100%; object-fit: cover; } .tile i { font-style: normal; font-weight: 800; }
  .ribbon { position: absolute; inset: auto 0 0; display: grid; justify-items: center; padding: 0.35em 0.3em 0.15em; white-space: nowrap; background: var(--city); border-top: 0.2em solid var(--cream); } .ribbon b { font: 400 0.72em/1.25 var(--display); } .ribbon i { color: #ffe9b8; font-size: 1.05em; }
  .word { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.3em; background: var(--city); outline: 0.12em dashed #fff3da8c; outline-offset: -0.75em; } .word b { font: 400 1.24em/1.12 var(--display); } .word i { font-size: 1.3em; padding: 0.05em 0.6em 0; border-radius: 0.4em; background: #5b120d; color: #ffe9b8; }
</style>
