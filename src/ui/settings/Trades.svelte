<script lang="ts">
  import type { Settings } from '../../net/room';
  import { held } from './held.svelte';
  /** Two hands that shake while trading is allowed. Below them: how many deals, when the game asks, buying from others, and the wait that stops spam. */
  let { settings, change }: { settings: Settings; change: (patch: Partial<Settings>) => void } = $props();
  const open = held(() => settings.trades, (trades) => change({ trades }));
  const most = held(() => settings.tradeLimit, (tradeLimit) => change({ tradeLimit }));
  const asks = held(() => settings.tradeAfterBuy, (tradeAfterBuy) => change({ tradeAfterBuy }));
  const buys = held(() => settings.buyOffers, (buyOffers) => change({ buyOffers }));
  const rest = held(() => settings.tradeRest, (tradeRest) => change({ tradeRest }));
  const LIMITS = [1, 3, 5, 10, null];
  const rounds = (count: number) => `${count} ${count === 1 ? 'round' : 'rounds'}`;
</script>

<!-- The sign for a trade: two arrows that swap, in a speech bubble. -->
{#snippet bubble()}
  <path d="M-16-13h32q5 0 5 5V8q0 5-5 5H-4l-8 8v-8h-4q-5 0-5-5V-8q0-5 5-5z" fill="#fff3da" />
  <path d="M-13-4H9M4-9l6 5-6 5" fill="none" stroke="#1fa35a" stroke-width="4" /><path d="M13 6H-9M-4 1l-6 5 6 5" fill="none" stroke="#e4382b" stroke-width="4" />
{/snippet}
<!-- A place card with a house on it. -->
{#snippet place(color: string)}
  <rect x="-14" y="-19" width="28" height="38" rx="3" fill="#fff3da" /><path d="M-14-9v-7q0-3 3-3h22q3 0 3 3v7z" fill={color} /><path d="M-9 3L0-5 9 3v11H-9z" fill="#f7a81b" /><path d="M-3 14V6h6v8z" fill="#7a3420" />
{/snippet}

<div class="set-card">
  <div class="all">
    <button class="top" data-nav role="switch" aria-checked={open.now} aria-label="Trades" onclick={() => (open.now = !open.now)}>
      <svg viewBox="-16 0 164 62" class={{ off: !open.now }} aria-hidden="true">
        <g class="shake" stroke="#14110f" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
          <g class="left"><path d="M2 14h34v34H2z" fill="#2a5bd7" /><path d="M34 11h10v40H34z" fill="#fff3da" /><path d="M44 17h22q14 1 16 13-1 13-14 15H44z" fill="#c98a5a" /></g>
          <g class="right"><path d="M96 14h34v34H96z" fill="#e5408b" /><path d="M88 11h10v40H88z" fill="#fff3da" /><path d="M88 17H70q-9 0-14 6l-5 6q0 5 6 4l7-4 6 1v14q2 2 6 2h12z" fill="#8a5533" /><path d="M70 44h-9q-5-1-5-5h12M60 39q-6-1-6-5h12" fill="#8a5533" /></g>
        </g>
      </svg>
      <span class="set-name">Trades</span><i class="set-pill"></i>
    </button>

    <div class={['limit', { off: !open.now }]}>
      <span class="set-hint" id="trades-each">Trades each</span>
      <div class="tokens" role="group" aria-labelledby="trades-each">
        {#each LIMITS as count (count)}
          <button class="set-chip" data-nav disabled={!open.now} aria-label={count === null ? 'No trade limit' : `${count} ${count === 1 ? 'trade' : 'trades'} each`} aria-pressed={most.now === count} onclick={() => (most.now = count)}>
            {#if count === null}<svg viewBox="0 0 40 20" aria-hidden="true"><path d="M20 10C14 2 5 2 5 10s9 8 15 0 15-8 15 0-9 8-15 0z" /></svg>{:else}{count}{/if}
          </button>
        {/each}
      </div>
    </div>

    <div class={['when', { off: !open.now }]} role="group" aria-labelledby="trades-when">
      <span class="set-name" id="trades-when">Ask to trade</span>
      <button data-nav disabled={!open.now} aria-pressed={asks.now} onclick={() => (asks.now = true)}>
        <svg viewBox="0 0 110 56" aria-hidden="true"><g stroke="#14110f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
          <g transform="translate(34 32) rotate(-6)">{@render place('#e4382b')}</g>
          <path d="M46 44l5 6 11-13" fill="none" stroke-width="10" /><path d="M46 44l5 6 11-13" fill="none" stroke="#45d483" stroke-width="5" />
          <g transform="translate(74 19)"><g class="soon">{@render bubble()}</g></g>
        </g></svg>Right after buying
      </button>
      <button data-nav disabled={!open.now} aria-pressed={!asks.now} onclick={() => (asks.now = false)}>
        <svg viewBox="0 0 110 56" aria-hidden="true"><g stroke="#14110f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
          <g transform="translate(20 34) rotate(-16)">{@render place('#1fa35a')}</g><g transform="translate(32 32)">{@render place('#e4382b')}</g>
          <circle cx="60" cy="38" r="12" fill="#6fd0ff" /><path d="M60 31v7l5 3" fill="none" /><g transform="translate(86 18) scale(0.86)"><g class="late">{@render bubble()}</g></g>
        </g></svg>Later
      </button>
    </div>

    <button class={['offers', { off: !open.now }]} data-nav role="switch" disabled={!open.now} aria-checked={buys.now} aria-label="Offers to buy" onclick={() => (buys.now = !buys.now)}>
      <svg viewBox="0 0 110 56" class={{ no: !buys.now }} aria-hidden="true"><g stroke="#14110f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
        <g transform="translate(88 30)">{@render place('#e5408b')}<g transform="translate(12 12)"><g class="lock"><path d="M-5-3v-4q0-6 5-6t5 6v4" fill="none" stroke-width="7" /><path d="M-5-3v-4q0-6 5-6t5 6v4" fill="none" stroke="#fff3da" stroke-width="2.6" /><rect x="-8" y="-4" width="16" height="13" rx="3" fill="#f7a81b" /><path d="M0 1v3" /></g></g></g>
        <g class="pay"><path d="M22 14h36v20H22z" fill="#1fa35a" transform="rotate(-8 40 24)" /><path d="M24 18h36v20H24z" fill="#45d483" /><circle cx="44" cy="28" r="5.5" fill="#fff3da" /><path d="M0 24h16q12 0 18 8l6 3q3 5-4 6l-10-2q-6 9-14 9H0z" fill="#c98a5a" /><path d="M-6 21h11v30H-6z" fill="#2a5bd7" /></g>
      </g></svg>
      <span class="words"><span class="set-name">Offers to buy</span><span class="set-hint">{buys.now ? "Ask for a friend's place" : 'Only owners can sell'}</span></span><i class="set-pill"></i>
    </button>

    <div class={['rest', { off: !open.now }]}>
      <div class="set-head">
        <div class="set-pic">
          {#key rest.now}
            <svg class="set-pop" viewBox="0 0 100 100" aria-hidden="true"><g stroke="#14110f" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
              {#if rest.now === 0}
                <g transform="translate(66 28) scale(1.15)">{@render bubble()}</g><g transform="translate(34 46) scale(1.15)">{@render bubble()}</g><g transform="translate(62 70) scale(1.25)"><g class="again">{@render bubble()}</g></g>
              {:else}
                <!-- One lap of road for every round the hand has to wait. -->
                {#each { length: rest.now }, i (i)}<circle cx="50" cy="50" r={44 - i * 9} fill="none" stroke-width="8" /><circle cx="50" cy="50" r={44 - i * 9} fill="none" stroke="#f7a81b" stroke-width="2.4" stroke-dasharray="7 6" />{/each}
                <g transform="translate(50 52) scale({1.16 - rest.now * 0.2})"><path d="M-17 4V-13q0-4 4-4t4 4V-19q0-4 4-4t4 4v-2q0-4 4-4t4 4V-15q0-4 4-4t4 4V8q0 16-16 16-9 0-14-8L-26 5q-3-5 1-7t8 6z" fill="#c98a5a" transform="translate(3 0)" /><path d="M-6-13V-2M2-15V-2M10-13V-2" fill="none" stroke-width="3" /></g>
                <g class="lap"><rect x="40" y="0" width="20" height="13" rx="5" fill="#e4382b" stroke-width="3.4" /><path d="M50 1v11" stroke-width="3" /></g>
              {/if}
            </g></svg>
          {/key}
        </div>
        <div><span class="set-name" id="trades-rest">Wait before next trade</span><span class="set-big">{rest.now ? rounds(rest.now) : 'No wait'}</span><span class="set-hint">{rest.now === 0 ? 'Trade again and again' : rest.now === 1 ? 'One trade every round' : `One trade every ${rounds(rest.now)}`}</span></div>
      </div>
      <div class="set-chips" role="group" aria-labelledby="trades-rest">
        {#each [0, 1, 2, 3] as count (count)}<button class="set-chip" data-nav disabled={!open.now} aria-label={count ? `Wait ${rounds(count)}` : 'No wait'} aria-pressed={rest.now === count} onclick={() => (rest.now = count)}>{count || 'No wait'}</button>{/each}
      </div>
    </div>
  </div>
</div>

<style>
  .all { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.6em; }
  .top { display: flex; align-items: center; gap: 0.8em; width: 100%; min-height: 44px; padding: 0; background: none; border-radius: 12px; text-align: left; } .top .set-name { flex: 1; font-size: 1.1em; } .top svg { flex: none; width: 8.4em; overflow: visible; }
  .left, .right { transition: transform 0.35s cubic-bezier(0.3, 1.5, 0.5, 1); } .off .left { transform: translateX(-15px) rotate(7deg); } .off .right { transform: translateX(16px) rotate(-7deg); }
  svg { transition: filter 0.25s, opacity 0.25s; } .top .off { filter: grayscale(0.85); opacity: 0.65; }
  .left, .right, .shake { transform-box: fill-box; transform-origin: center; }
  .limit { display: flex; align-items: center; gap: 0.8em; } .limit .set-hint { flex: none; font-weight: 800; }
  .limit, .when, .offers, .rest { transition: opacity 0.2s; } .all > .off { opacity: 0.4; }
  .tokens { flex: 1; display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.3em; }
  .set-chip { display: grid; place-items: center; } .set-chip svg { width: 1.9em; fill: none; stroke: currentColor; stroke-width: 4; } button:disabled { opacity: 1; } .offers.off:disabled { opacity: 0.4; }

  /* Each question about trades has its own hollow in the card. */
  .when, .offers, .rest { padding: 0.55em; border-radius: 14px; background: #0b1a1973; }
  .when { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.5em; } .when .set-name { grid-column: 1 / -1; padding-left: 0.2em; }
  .when button { min-width: 0; min-height: 44px; padding: 0.4em 0.3em 0.3em; border-radius: 12px; background: var(--ink-3); font-weight: 800; line-height: 1.1; } .when button[aria-pressed='true'] { background: var(--marigold); color: #14110f; }
  .when svg { display: block; width: 100%; max-width: 8em; margin: 0 auto 0.25em; overflow: visible; }
  .offers { display: flex; align-items: center; gap: 0.7em; width: 100%; text-align: left; } .offers svg { flex: none; width: 7em; overflow: hidden; } .words { flex: 1; min-width: 0; }
  .pay { transition: transform 0.35s cubic-bezier(0.3, 1.4, 0.5, 1); } .no .pay { transform: translateX(-24px); opacity: 0.45; } .lock { transition: transform 0.3s cubic-bezier(0.3, 1.6, 0.5, 1); transform: scale(0); } .no .lock { transform: none; }
  .rest .set-chips { grid-template-columns: 1.5fr repeat(3, 1fr); }

  @media (prefers-reduced-motion: no-preference) {
    svg:not(.off) .shake { animation: shake 0.24s 0.3s ease-in-out 5 alternate; }
    [aria-pressed='true'] .soon { animation: soon 1.8s cubic-bezier(0.2, 1.7, 0.4, 1) infinite; } [aria-pressed='true'] .late { animation: late 4s ease-in-out infinite; }
    .again { animation: again 0.45s ease-in-out infinite alternate; }
    .lap { animation: lap 3.4s linear infinite; transform-origin: 50px 50px; }
    .off .lap, .off .again, .off .soon, .off .late { animation: none; }
  }
  @keyframes shake { from { transform: translateY(3px) rotate(-1.5deg); } to { transform: translateY(-4px) rotate(1.5deg); } }
  @keyframes soon { 0% { transform: scale(0); } 22%, 100% { transform: none; } } @keyframes late { 0%, 55% { transform: scale(0); } 66%, 100% { transform: none; } }
  @keyframes again { from { transform: scale(0.82) rotate(-6deg); } to { transform: scale(1.05) rotate(5deg); } } @keyframes lap { to { transform: rotate(360deg); } }

  @container card (max-width: 20.4em) { .limit { display: grid; gap: 0.2em; } .offers svg { width: 5.4em; } .offers { gap: 0.5em; } }
  @container card (min-width: 32em) {
    .all { grid-template: 'top limit' auto 'when rest' auto 'offers rest' auto / minmax(0, 1fr) minmax(0, 1fr); column-gap: 1em; }
    .top { grid-area: top; } .limit { grid-area: limit; } .when { grid-area: when; } .offers { grid-area: offers; }
    .rest { grid-area: rest; display: flex; flex-direction: column; justify-content: space-evenly; } .rest .set-pic { width: 7em; height: 7em; }
  }
  @media (pointer: coarse) { @container card (max-width: 40em) and (min-width: 32em) { .limit { display: grid; gap: 0.2em; } } }
</style>
