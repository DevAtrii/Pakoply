<script lang="ts">
  import { fair, rupees } from '../../content/money';
  import { PLACES } from '../../content/places';
  import Note from '../money/Note.svelte';
  import { held } from './held.svelte';
  import Steps from './Steps.svelte';
  /** Everyone's first hand of money: one Rs 5,000 note more or less with every tap. */
  let { money, set }: { money: number; set: (money: number) => void } = $props();
  const now = held(() => money, (value) => set(value));
  const [LEAST, MOST, NOTE] = [10_000, 100_000, 5000];
  const prices = PLACES.map(({ price }) => price);
  /** Prices follow the cash, so everyone sees at once that a rich game is not an easy one. */
  const places = $derived([Math.min(...prices), Math.max(...prices)].map((price) => rupees(fair(price, now.now))).join(' – '));
  const count = $derived(Math.round(now.now / NOTE));
  /** A thin hand is held loosely, a thick one is spread as wide as it goes. */
  const turn = (i: number) => (count < 2 ? 0 : (i / (count - 1) - 0.5) * Math.min(110, 16 + count * 7));
  const move = (by: number) => (now.now = Math.min(MOST, Math.max(LEAST, now.now + by * NOTE)));
</script>

<div class="set-card">
  <div class="set-head line"><span class="set-name">Start cash</span><span aria-live="polite" class="set-big">Rs {now.now.toLocaleString('en')}</span></div>
  <div class="hand">
    <Steps label="Start cash" {move} low={now.now <= LEAST} high={now.now >= MOST}>
      <div class="fan" aria-hidden="true">
        {#each { length: count }, i (i)}<i style="rotate: {turn(i)}deg"><span><Note value={5000} silent /></span></i>{/each}
      </div>
    </Steps>
  </div>
  <p class="cost"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z" fill="currentColor" /></svg><span>Places cost</span><b>{places}</b></p>
</div>

<style>
  .line { justify-content: space-between; } .line .set-big { flex: none; font-size: 1.35em; }
  .hand { display: flex; align-items: flex-end; justify-content: space-between; gap: 0.5em; }
  .fan { position: relative; flex: 1; height: 5em; overflow: hidden; }
  .fan i { position: absolute; left: 50%; bottom: -1.4em; width: 2.6em; height: 6.4em; margin-left: -1.3em; transform-origin: 50% 100%; transition: rotate 0.28s cubic-bezier(0.2, 1.4, 0.4, 1); }
  .cost { display: flex; align-items: center; gap: 0.4em; margin: 0.5em 0 0; font-size: 0.82em; } .cost svg { flex: none; width: 1.2em; } .cost b { margin-left: auto; white-space: nowrap; font-variant-numeric: tabular-nums; }
  /* The note stands on its short side, like cards in a hand. */
  .fan span { position: absolute; left: 50%; top: 50%; width: 5.8em; transform: translate(-50%, -50%) rotate(90deg); box-shadow: 0 1px 3px #0009; border-radius: 4px; }
  @media (prefers-reduced-motion: no-preference) { .fan span { animation: dealt 0.24s ease-out backwards; } }
  @keyframes dealt { from { transform: translate(-50%, 60%) rotate(90deg); } }
</style>
