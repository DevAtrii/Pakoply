<script lang="ts">
  /** A painted die with a question mark: whatever it stands on is a surprise. */
  let { roll = false }: { roll?: boolean } = $props();
</script>

<svg class={['set-draw', { roll }]} viewBox="0 0 100 100" aria-hidden="true">
  <g stroke="#14110f" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
    <path d="M50 6l40 21-40 21-40-21z" fill="#ffd34d" /><path d="M10 27l40 21v46L10 72z" fill="#e4382b" /><path d="M90 27L50 48v46l40-22z" fill="#e5408b" />
    <g fill="#fff3da" stroke-width="2.6"><ellipse cx="50" cy="27" rx="8" ry="4.6" /><ellipse cx="20" cy="42" rx="4.4" ry="6" /><ellipse cx="30" cy="60" rx="4.4" ry="6" /><ellipse cx="40" cy="78" rx="4.4" ry="6" /></g>
    <path d="M62 59q0-9 9-13 9-3 9 5 0 6-6 11-3 3-3 7M71 79v1" fill="none" stroke-width="11" /><path d="M62 59q0-9 9-13 9-3 9 5 0 6-6 11-3 3-3 7M71 79v1" fill="none" stroke="#fff3da" stroke-width="5.4" />
  </g>
</svg>

<style>
  @media (prefers-reduced-motion: no-preference) {
    .roll { animation: roll 1.5s ease-in-out infinite; transform-origin: 50% 90%; }
  }
  @keyframes roll { 0%, 55%, 100% { transform: none; } 12% { transform: translateY(-14%) rotate(-13deg); } 26% { transform: translateY(0) rotate(9deg); } 38% { transform: translateY(-6%) rotate(-5deg); } }
</style>
