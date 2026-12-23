<script lang="ts">
  /** The neelami man: hennaed moustache, thick glasses, never stops shouting. `call`: ek, do, teen. `heat`: how fast the bids come, 0 to 3. */
  let { call, heat, end }: { call: number; heat: number; end: 'sold' | 'nobody' | 'withdrawn' | null } = $props();
</script>

<svg viewBox="0 0 350 262" class={[`heat${heat}`, end ?? `call${call}`]} aria-hidden="true">
  <g stroke="#14110f" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">
    <g class="body">
      <g class="point"><path d="M112 138Q76 146 58 108" fill="none" stroke-width="28" /><path d="M112 138Q76 146 58 108" fill="none" stroke="#1fa35a" stroke-width="19" /><circle cx="56" cy="100" r="12" fill="#b97b4c" /><path d="M54 92L48 66" stroke-width="14" /><path d="M54 92L48 66" stroke="#b97b4c" stroke-width="6" /></g>
      <path d="M92 192q-8-72 40-82h44q48 10 40 82z" fill="#1fa35a" />
      <path d="M96 190q-6-60 30-76l22 76zM212 190q6-60-30-76l-22 76z" fill="#e5408b" /><path d="M126 114l22 76M182 114l-22 76" stroke="#ffd34d" stroke-width="4" /><path d="M106 150l7 7-7 7-7-7zM202 150l7 7-7 7-7-7z" fill="#ffd34d" stroke-width="2.5" />
      <path d="M126 104q28 18 56 0l8 14-20 14 4 36-16 2-4-34-32-10z" fill="#fff3da" /><path d="M134 116l44 8M138 108l10 18M158 112l4 24M172 108l-4 20M158 150l14-2" stroke="#e4382b" stroke-width="3" />
      <g class="head">
        <circle cx="112" cy="62" r="12" fill="#b97b4c" /><circle cx="196" cy="62" r="12" fill="#b97b4c" />
        <path d="M154 10q36 0 38 46 0 58-38 58t-38-58q2-46 38-46z" fill="#b97b4c" />
        <path d="M117 58q-10-8-6-22 4-12 14-14-2 14-4 20zM191 58q10-8 6-22-4-12-14-14 2 14 4 20z" fill="#ff7a1c" /><path d="M140 14q-6-12 6-12M152 11q0-13 12-10M164 13q6-10 14-4" fill="none" stroke="#ff7a1c" stroke-width="5" /><path d="M136 26q8-6 18-6" fill="none" stroke="#fff" stroke-width="4" opacity="0.6" />
        <g class="jaw"><path d="M136 88q18-7 36 0 3 27-18 27t-18-27z" fill="#7d1a14" /><path d="M141 90h26v5h-26z" fill="#fff" stroke="none" /><path d="M143 108q11-9 22 0-4 6-11 6t-11-6z" fill="#ff7a8a" stroke="none" /></g>
        <g class="brows"><path d="M124 36l20 3M184 36l-20 3" stroke="#ff7a1c" stroke-width="7" /></g>
        <circle cx="137" cy="56" r="16" fill="#fff" /><circle cx="171" cy="56" r="16" fill="#fff" /><g class="pupils" stroke="none"><circle cx="139" cy="57" r="6.5" fill="#14110f" /><circle cx="173" cy="57" r="6.5" fill="#14110f" /><circle cx="141" cy="54" r="2" fill="#fff" /><circle cx="175" cy="54" r="2" fill="#fff" /></g>
        <g class="lids"><path d="M121 56a16 16 0 0 1 32 0zM155 56a16 16 0 0 1 32 0z" fill="#b97b4c" /></g>
        <path d="M121 56h-8M187 56h8M153 54q1-3 2 0" fill="none" /><path d="M154 60q12 14 0 18-12-4 0-18z" fill="#a4683c" stroke-width="3.5" />
        <path class="mooch" d="M154 82q-12-7-24 3-12 8-24-6 2 24 26 19 14-2 22-9 8 7 22 9 24 5 26-19-12 14-24 6-12-10-24-3z" fill="#ff7a1c" stroke-width="3.5" />
      </g>
    </g>
    <path d="M14 192h326v66H14z" fill="#2a5bd7" /><path d="M6 178h340v18H6z" fill="#f7a81b" />
    <path d="M28 204h30v42H28zM296 204h30v42h-30z" fill="#e5408b" stroke-width="3" /><path d="M43 212l9 13-9 13-9-13zM311 212l9 13-9 13-9-13z" fill="#ffd34d" stroke-width="3" />
    <!-- Three lamps: once, twice, gone. -->
    {#each [1, 2, 3] as lamp (lamp)}<circle class={['lamp', { on: call >= lamp }]} cx={86 + lamp * 45.5} cy="226" r="17" />{/each}
    <path d="M280 166h50v14h-50z" fill="#7a3f1d" />
    <g class="arm">
      <path d="M264 66l-20 60" stroke-width="15" /><path d="M264 66l-20 60" stroke="#c98a58" stroke-width="7" />
      <g transform="rotate(15 262 48)"><path d="M232 30h60v36h-60z" fill="#a85a2a" /><path d="M244 30v36M280 30v36" stroke="#ffd34d" stroke-width="6" /></g>
      <path d="M200 138q26 10 44-20" fill="none" stroke-width="29" /><path d="M200 138q26 10 44-20" fill="none" stroke="#1fa35a" stroke-width="20" /><circle cx="248" cy="110" r="14" fill="#b97b4c" />
    </g>
  </g>
  {#if (call > 0 && call < 3 && !end) || end === 'sold'}<g class="hit" stroke="#ffd34d" stroke-width="6" stroke-linecap="round"><path d="M270 156l-16-14M286 148l-4-20M312 146l2-20M332 154l14-14" /></g>{/if}
</svg>

<style>
  svg { display: block; width: 100%; height: 100%; overflow: visible; }
  .arm { transform-origin: 200px 138px; transform: rotate(4deg); transition: transform 0.25s; }
  .call1 .arm, .call2 .arm { animation: knock 0.62s; } .call3 .arm { transform: rotate(-30deg); animation: shiver 0.1s linear infinite alternate; }
  @keyframes knock { 0% { transform: rotate(4deg); } 30% { transform: rotate(-20deg); } 45%, 56% { transform: rotate(75deg); } } @keyframes shiver { from { transform: rotate(-32deg); } to { transform: rotate(-28deg); } }
  .sold .arm { transform: rotate(75deg); animation: slam 0.38s linear; } @keyframes slam { 0% { transform: rotate(-20deg); } 60% { transform: rotate(-46deg); animation-timing-function: ease-in; } 100% { transform: rotate(75deg); } }
  .nobody .arm { transform: rotate(66deg); transition: transform 1.1s ease-in; }
  .hit { opacity: 0; animation: hit 0.3s 0.28s ease-out; } .sold .hit { animation-delay: 0.36s; } @keyframes hit { 0% { opacity: 1; transform: none; } 100% { opacity: 0; transform: translateY(-14px); } }

  .head { transform-origin: 154px 112px; animation: shout 0.5s ease-in-out infinite alternate; } @keyframes shout { from { transform: rotate(-5deg); } to { transform: rotate(6deg) translateY(-3px); } }
  .jaw { transform-origin: 154px 88px; animation: talk 0.17s ease-in-out infinite alternate; } @keyframes talk { from { transform: scaleY(0.35); } to { transform: scaleY(1.1); } }
  .point { transform-origin: 112px 138px; animation: point 0.42s ease-in-out infinite alternate; } @keyframes point { from { transform: rotate(-10deg); } to { transform: rotate(12deg); } }
  .mooch { transform-box: fill-box; transform-origin: 50% 30%; animation: twitch 0.17s ease-in-out infinite alternate; } @keyframes twitch { to { transform: scale(1.06, 0.92); } }
  .pupils { animation: scan 1.6s ease-in-out infinite; } @keyframes scan { 0%, 100% { transform: translateX(-5px); } 45%, 55% { transform: translateX(5px); } }
  .heat2 .head, .heat3 .head { animation-duration: 0.26s; } .heat2 .point, .heat3 .point { animation-duration: 0.2s; } .heat3 .body { animation: leap 0.3s ease-out infinite alternate; } @keyframes leap { to { transform: translateY(-9px); } }
  .lids { transform-box: fill-box; transform-origin: 50% 0; transform: scaleY(0); transition: transform 0.4s; }
  .call3 .pupils, .call3 .head, .call3 .point { animation-play-state: paused; } .call3 .jaw { animation: none; transform: scaleY(1.2); }
  .nobody :is(.head, .jaw, .point, .mooch, .pupils) { animation: none; } .nobody .head { transform: rotate(-9deg) translateY(9px); transition: transform 0.8s; } .nobody .jaw { transform: scaleY(0.3); } .nobody .point { transform: rotate(-62deg); transition: transform 0.8s ease-in; } .nobody .lids { transform: none; } .nobody .pupils { transform: translate(-6px, 4px); }
  .sold .brows { transform: translateY(-8px); }
  .lamp { fill: #16305f; transition: fill 0.12s; } .on { fill: #ff5a3c; } .on:nth-of-type(n) { filter: drop-shadow(0 0 8px #ff8a4c); }
</style>
