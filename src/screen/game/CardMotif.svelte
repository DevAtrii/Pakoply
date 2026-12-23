<script lang="ts">
  import CityArt from './CityArt.svelte';
  /** The picture in the middle of a city card. One for every card in src/content/cards.ts. */
  let { id }: { id: string } = $props();
</script>

{#snippet laugh(x: number, y: number, r: number, fill: string)}
  <g transform="translate({x} {y}) scale({r / 30})">
    <circle r="30" {fill} /><path d="M-17-5q5-9 11 0M6-5q6-9 11 0" fill="none" stroke-width="4.5" /><path d="M-19 5h38q0 21-19 21T-19 5z" fill="#14110f" /><path d="M-14 6h28v5h-28z" fill="#fff" stroke="none" /><path d="M-8 22q8-8 16 0-8 6-16 0z" fill="#e5408b" stroke="none" />
    <path d="M-25-3q-9 9-5 13 5 2 5-13zM25-3q9 9 5 13-5 2-5-13z" fill="#6fd0ff" stroke-width="2" />
  </g>
{/snippet}
{#snippet car(x: number, y: number, fill: string)}
  <g transform="translate({x} {y})"><path d="M0 16V9l7-1 6-8h16l7 8 7 2v6z" {fill} /><path d="M15 3h5v5h-8zM23 3h5l4 5h-9z" fill="#d5f0ff" stroke-width="1.5" /><circle cx="10" cy="17" r="5" fill="#14110f" /><circle cx="33" cy="17" r="5" fill="#14110f" /></g>
{/snippet}
{#snippet mango(x: number, y: number, size: number, turn = 0)}
  <g transform="translate({x} {y}) rotate({turn}) scale({size})"><path d="M4-16q18-1 18 16 0 18-20 19T-19 2q0-7 7-8t9-5q3-4 7-5z" fill="#f7a81b" /><path d="M4-16q18-1 18 16 0 8-6 13 0-20-19-26 3-3 7-3z" fill="#ff7a3c" stroke="none" /><path d="M4-17Q12-28 22-20 14-12 4-17z" fill="#1fa35a" /></g>
{/snippet}

<svg viewBox="0 0 100 100" aria-hidden="true">
  <g stroke="#14110f" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">
    {#if id === 'lahore-nihari'}
      <path d="M6 58h72q0 30-26 34H32Q6 88 6 58z" fill="#2a5bd7" /><path d="M14 72q28 9 56 0" fill="none" stroke="#f7a81b" stroke-width="5" /><ellipse cx="42" cy="58" rx="36" ry="10" fill="#c23a1c" /><path d="M24 58q7-6 14 0t14-2" fill="none" stroke="#f7a81b" stroke-width="4" /><path d="M58 55l12-3M52 61l4-5" stroke="#1fa35a" stroke-width="4" />
      <path d="M22 42q-7-9 0-18M38 38q-7-9 0-18" fill="none" stroke="#fff3da" stroke-width="5" /><g fill="none"><path d="M54 24h13L54 40h13M74 6h17L74 26h17" stroke-width="10" /><path d="M54 24h13L54 40h13M74 6h17L74 26h17" stroke="#f7a81b" stroke-width="5" /></g>
    {:else if id === 'lahore-dil'}
      <path d="M50 94Q4 62 8 36q4-20 22-20 14 0 20 14 6-14 20-14 18 0 22 20 4 26-42 58z" fill="#e4382b" /><path d="M20 34q2-8 10-8" fill="none" stroke="#ff9c85" stroke-width="6" /><path d="M36 46q4-6 9 0M56 46q4-6 9 0" fill="none" stroke-width="4" /><path d="M36 58h28q0 15-14 15T36 58z" fill="#14110f" />
      <path d="M22 18Q26 2 50 2t28 16q-28-9-56 0z" fill="#f7a81b" /><path d="M20 17q30-10 60 0v8q-30-10-60 0z" fill="#1fa35a" />
    {:else if id === 'lahore-patang'}
      <g transform="rotate(24 40 40)"><path d="M40 70l-10 13h20z" fill="#1fa35a" /><path d="M40 8l31 31-31 31L9 39z" fill="#e5408b" /><path d="M40 8l31 31H40z" fill="#f7a81b" /><path d="M40 8v62M9 39q31-22 62 0" fill="none" /></g>
      <path d="M46 62q8 8 4 14" fill="none" stroke="#fff3da" stroke-width="3.5" /><path d="M66 98q-12-6-6-14" fill="none" stroke="#fff3da" stroke-width="3.5" /><path d="M66 64l22 26M88 64L66 90" stroke-width="7" /><path d="M66 64l22 26M88 64L66 90" stroke="#c8d0d8" stroke-width="3" /><circle cx="64" cy="94" r="5" fill="none" stroke-width="4" /><circle cx="90" cy="94" r="5" fill="none" stroke-width="4" />
    {:else if id === 'lahore-smog'}
      <circle cx="62" cy="34" r="22" fill="#f7831b" /><circle cx="48" cy="52" r="25" fill="#dc9a62" /><path d="M24 44q24-22 48 0v-8Q48 14 24 36z" fill="#2b1a14" /><circle cx="39" cy="48" r="3" fill="#14110f" /><circle cx="57" cy="48" r="3" fill="#14110f" /><path d="M28 56q20-8 40 0v14q-20 14-40 0z" fill="#d5f0ff" /><path d="M32 62h32M32 68h32" stroke-width="2" />
      <g fill="#b9b2a3"><path d="M2 84q-2-12 10-12 4-10 16-4 8-6 14 4 12 0 10 12z" /><path d="M50 94q-2-12 10-12 5-9 15-4 9-4 12 5 12 0 10 11z" fill="#d6cfbf" /></g>
    {:else if id === 'lahore-rasta'}
      <path d="M46 12h8v86h-8z" fill="#a85a2a" /><path d="M14 18h54l14 11-14 11H14z" fill="#1fa35a" /><path d="M86 44H34L20 55l14 11h52z" fill="#e4382b" /><path d="M24 29h32M48 23l9 6-9 6M76 55H46M54 49l-9 6 9 6" fill="none" stroke="#fff3da" stroke-width="5" /><path d="M20 98h60" stroke-width="6" /><circle cx="50" cy="8" r="6" fill="#f7a81b" />
    {:else if id === 'lahore-mehmaan'}
      <path d="M26 6h48v72H26z" fill="#2a5bd7" /><path d="M32 12h36v66H32z" fill="#ffe36b" /><circle cx="50" cy="34" r="11" fill="#dc9a62" /><path d="M33 78q0-30 17-30t17 30z" fill="#e5408b" /><path d="M45 37q5 5 10 0" fill="none" /><path d="M4 64h26v26H4z" fill="#17a3b8" /><path d="M12 64v-6h10v6" fill="none" stroke-width="4" /><path d="M70 60h26v30H70z" fill="#e4382b" /><path d="M78 60v-6h10v6" fill="none" stroke-width="4" /><path d="M36 86h12v8H34zM54 86h12l2 8H54z" fill="#1fa35a" /><path d="M4 77h26M70 75h26" stroke="#f7a81b" stroke-width="4" />
    {:else if id === 'karachi-bijli'}
      <path d="M22 8h10v90H22z" fill="#a85a2a" /><path d="M6 18h42v7H6zM10 34h34v7H10z" fill="#a85a2a" /><path d="M44 18q30 8 26 34" fill="none" stroke-width="5" /><path d="M66 52l-6 8M72 52l1 10M77 50l7 7" stroke="#f7a81b" stroke-width="4" /><path d="M72 62q18 0 18 16 0 8-7 13H61q-7-5-7-13 0-16 18-16z" fill="#7d929a" /><path d="M56 62l34 36" stroke-width="9" /><path d="M56 62l34 36" stroke="#e4382b" stroke-width="5" />
    {:else if id === 'karachi-aloo'}
      <ellipse cx="50" cy="78" rx="46" ry="15" fill="#fff3da" /><path d="M14 74q2-34 36-34t36 34q-36 14-72 0z" fill="#f7a81b" /><g stroke="#fff" stroke-width="4"><path d="M24 66l7-4M38 72l8-2M60 70l7 3M72 62l6 4M30 54l6 3M66 52l6-2" /></g><path d="M30 64l5 3M62 60l5-3M50 74l5 1" stroke="#c23a1c" stroke-width="4" />
      <path d="M32 40q-4-24 18-24t20 22q0 15-19 15T32 40z" fill="#e8c26a" /><circle cx="43" cy="34" r="2.6" fill="#14110f" /><circle cx="59" cy="34" r="2.6" fill="#14110f" /><path d="M44 42q7 6 14 0" fill="none" /><path d="M50 16L46 4M50 16l7-10" stroke="#f7a81b" stroke-width="4" />
    {:else if id === 'karachi-traffic'}
      {@render car(4, 74, '#e4382b')}{@render car(52, 74, '#1fa35a')}{@render car(16, 50, '#f7a81b')}{@render car(56, 26, '#17a3b8')}{@render car(54, 50, '#e5408b')}<path d="M12 4h22v44H12z" fill="#24504c" /><circle cx="23" cy="13" r="6" fill="#e4382b" /><circle cx="23" cy="26" r="6" fill="#5d5326" /><circle cx="23" cy="39" r="6" fill="#1d4a30" />
    {:else if id === 'karachi-kashti'}
      <path d="M50 6v40" stroke-width="5" /><path d="M53 8q26 10 26 32H53z" fill="#fff3da" /><g transform="translate(12 26) scale(1.3)"><path d="M0 24V14l10-2 8-11h18l9 12 9 3v8z" fill="#e4382b" /><path d="M20 4h7v9H14zM31 4h5l6 9H31z" fill="#d5f0ff" stroke-width="2" /></g><path d="M4 56h92q-6 24-26 24H28Q10 80 4 56z" fill="#f7a81b" /><path d="M9 64h82" stroke="#e5408b" stroke-width="5" />
      <path d="M0 84q12-10 25 0t25 0 25 0 25 0v14H0z" fill="#2f9be0" /><path d="M6 92q8-5 16 0M44 93q8-5 16 0M80 92q7-4 14 0" fill="none" stroke="#fff" stroke-width="3.5" />
    {:else if id === 'karachi-tanker'}
      <path d="M2 34q0-12 14-12h38q14 0 14 12v34H2z" fill="#2a5bd7" /><path d="M2 42h66v9H2z" fill="#f7a81b" /><path d="M68 40h16l12 16v18H68z" fill="#e4382b" /><path d="M73 45h9l8 11H73z" fill="#d5f0ff" /><path d="M0 68h96v8H0z" fill="#fff3da" /><circle cx="18" cy="80" r="10" fill="#14110f" /><circle cx="42" cy="80" r="10" fill="#14110f" /><circle cx="80" cy="80" r="10" fill="#14110f" /><path d="M35 22q14 14 0 14t0-14z" fill="#6fd0ff" /><path d="M24 14h22v8H24z" fill="#c8d0d8" /><path d="M4 86q-7 11 0 11t0-11z" fill="#6fd0ff" />
    {:else if id === 'karachi-scene'}
      <path d="M8 44h84v42q0 8-8 8H16q-8 0-8-8z" fill="#e5408b" /><path d="M24 44q0-26 26-26t26 26" fill="none" stroke-width="9" /><circle cx="28" cy="70" r="15" fill="#14110f" /><circle cx="72" cy="70" r="15" fill="#14110f" /><circle cx="28" cy="70" r="6" fill="#f7a81b" /><circle cx="72" cy="70" r="6" fill="#f7a81b" /><path d="M40 50h20v9H40z" fill="#6fd0ff" /><path d="M20 12v16q-9-3-9 4t9 3 6-7V16l12-4v12q-9-3-9 4" fill="none" stroke="#f7a81b" stroke-width="5" /><path d="M78 6v18q-9-3-9 4t9 3 6-7V12l10 4" fill="none" stroke="#45d483" stroke-width="5" />
    {:else if id === 'faisalabad-jugat'}
      {@render laugh(50, 56, 40, '#ffc75a')}<path d="M8 4h26q8 0 8 8t-8 8H26l-9 10V20H8q-7 0-7-8t7-8z" fill="#fff" /><path d="M10 12h22" stroke-width="4" stroke-dasharray="1 8" />
    {:else if id === 'faisalabad-order'}
      <g><path d="M10 74h74v18H10z" fill="#e4382b" /><circle cx="84" cy="83" r="9" fill="#ff9c85" /><path d="M16 56h70v18H16z" fill="#1fa35a" /><circle cx="86" cy="65" r="9" fill="#8fe0ae" /><path d="M8 38h74v18H8z" fill="#2a5bd7" /><circle cx="82" cy="47" r="9" fill="#9dbbff" /><path d="M18 20h68v18H18z" fill="#e5408b" /><circle cx="86" cy="29" r="9" fill="#ffa3cb" /></g><g stroke="none" fill="#f7a81b"><circle cx="30" cy="83" r="4" /><circle cx="50" cy="83" r="4" /><circle cx="34" cy="65" r="4" /><circle cx="54" cy="65" r="4" /><circle cx="28" cy="47" r="4" /><circle cx="50" cy="47" r="4" /><circle cx="38" cy="29" r="4" /><circle cx="60" cy="29" r="4" /></g><path d="M86 20q-26-20-50-14" fill="none" stroke="#e5408b" stroke-width="7" />
    {:else if id === 'faisalabad-chakkar'}
      <svg x="24" y="14" width="52" height="62" viewBox="0 0 100 100"><CityArt city="faisalabad" /></svg><path d="M16 38Q-6 60 24 78t62-2 6-42" fill="none" stroke="#14110f" stroke-width="13" /><path d="M16 38Q-6 60 24 78t62-2 6-42" fill="none" stroke="#fff3da" stroke-width="7" /><path d="M80 38l10-20 12 18z" fill="#fff3da" />
    {:else if id === 'faisalabad-ulti'}
      {@render laugh(26, 34, 22, '#8fe0ae')}<g transform="translate(66 66)"><circle r="28" fill="#ffc75a" /><path d="M-16-6l9 4-9 4M16-6l-9 4 9 4" fill="none" stroke-width="4" /><path d="M-10 16q10-9 20 0" fill="none" stroke-width="4.5" /><path d="M-22-18q10-22 34-10l-6 10q-12-8-20 2z" fill="#e4382b" /></g><path d="M52 14q30-6 34 16" fill="none" stroke-width="10" /><path d="M52 14q30-6 34 16" fill="none" stroke="#f7a81b" stroke-width="5" /><path d="M76 28h20L86 42z" fill="#f7a81b" />
    {:else if id === 'faisalabad-loom'}
      <path d="M8 12h10v82H8zM82 12h10v82H82z" fill="#a85a2a" /><path d="M4 8h92v12H4zM4 80h92v12H4z" fill="#c98148" /><g stroke-width="3.5"><path d="M28 20v26" stroke="#e4382b" /><path d="M38 20v22" stroke="#f7a81b" /><path d="M48 20v28" stroke="#1fa35a" /><path d="M58 20v20" stroke="#e5408b" /><path d="M68 20v26" stroke="#2a5bd7" /></g><path d="M22 56h56v24H22z" fill="#e4382b" /><path d="M22 62l7 6 7-6 7 6 7-6 7 6 7-6 7 6 7-6" fill="none" stroke="#f7a81b" stroke-width="4" /><circle cx="50" cy="46" r="19" fill="#fff3da" /><path d="M40 36l20 20M60 36L40 56" stroke="#e4382b" stroke-width="8" />
    {:else if id === 'faisalabad-hans'}
      {@render laugh(26, 34, 23, '#ff9c85')}{@render laugh(74, 34, 23, '#8fe0ae')}{@render laugh(50, 66, 30, '#ffc75a')}
    {:else if id === 'multan-garmi'}
      <circle cx="60" cy="42" r="27" fill="#ffc93a" /><g stroke="#f7831b" stroke-width="7"><path d="M60 4v5M88 14l-4 4M98 42h-5M88 70l-4-4M60 80v-5" /></g><path d="M44 36h14v9H46zM62 36h14l-2 9H62z" fill="#14110f" /><path d="M50 56q10 8 20 0" fill="none" stroke-width="4" /><path d="M12 14q0-8 9-8t9 8v48q8 6 8 16 0 17-17 17T4 78q0-10 8-16z" fill="#fff" /><path d="M21 24v44" stroke="#e4382b" stroke-width="7" /><circle cx="21" cy="78" r="10" fill="#e4382b" /><path d="M30 24h7M30 36h7M30 48h7" stroke-width="3.5" />
    {:else if id === 'multan-halwa'}
      <path d="M6 46l44-18 44 18-44 20z" fill="#ffd27a" /><path d="M6 46v26l44 22V66z" fill="#e5408b" /><path d="M94 46v26L50 94V66z" fill="#17a3b8" /><path d="M18 46l32-13 32 13-32 14z" fill="#a8521c" /><g fill="#fff3da" stroke-width="1.8"><ellipse cx="38" cy="45" rx="5" ry="3" /><ellipse cx="52" cy="40" rx="5" ry="3" /><ellipse cx="62" cy="47" rx="5" ry="3" /><ellipse cx="50" cy="51" rx="5" ry="3" /></g><path d="M60 14q18-10 28 4L70 34q-14-6-10-20z" fill="#a8521c" /><ellipse cx="74" cy="20" rx="5" ry="3" fill="#fff3da" stroke-width="1.8" /><path d="M14 60l28 14M86 60L58 74" stroke="#f7a81b" stroke-width="5" />
    {:else if id === 'multan-aam'}
      {@render mango(28, 40, 1.15, -14)}{@render mango(70, 36, 1.2, 12)}<path d="M8 60h84l-10 34H18z" fill="#a85a2a" />{@render mango(50, 52, 1.25)}<path d="M8 62h84l-3 10H11zM14 82h72" fill="#c98148" /><path d="M28 62v32M50 62v32M72 62v32" stroke-width="2.5" />
    {:else if id === 'multan-aaram'}
      <path d="M72 88V40" stroke-width="13" /><path d="M72 88V40" stroke="#a85a2a" stroke-width="8" /><path d="M40 30q0-14 14-14Q62 0 78 6q18-2 18 16 8 16-8 22-12 8-22 0-26 4-26-14z" fill="#1fa35a" />{@render mango(58, 40, 0.42)}{@render mango(86, 42, 0.42)}<path d="M4 70h62v7H4z" fill="#a85a2a" /><path d="M8 77h6v17H8zM56 77h6v17h-6z" fill="#a85a2a" /><path d="M8 60h54v10H8z" fill="#fff3da" /><circle cx="20" cy="50" r="10" fill="#dc9a62" /><path d="M14 50q4 4 7 0" fill="none" /><path d="M10 46Q20 32 31 46z" fill="#e4382b" /><path d="M29 60q4-16 18-14t15 14z" fill="#17a3b8" /><path d="M0 95h100" stroke-width="5" />
    {:else if id === 'multan-mehmaan'}
      <ellipse cx="50" cy="82" rx="46" ry="12" fill="#c8d0d8" /><path d="M24 40h28q8 0 8 10v20q0 12-12 12H30q-14 0-14-12V50q0-10 8-10z" fill="#17a3b8" /><path d="M58 50q16-2 14-18l8 2q0 26-20 30z" fill="#17a3b8" /><path d="M16 52Q2 50 4 64t14 8" fill="none" stroke-width="6" /><path d="M28 40q0-8 10-8t10 8z" fill="#fff3da" /><circle cx="38" cy="28" r="4" fill="#f7a81b" /><path d="M18 58h42M20 68h40" stroke="#fff3da" stroke-width="4" /><path d="M64 66h24l-3 15q-9 5-18 0z" fill="#fff3da" /><path d="M66 72h20" stroke="#e4382b" stroke-width="4" /><path d="M72 58q-5-6 0-12M81 58q-5-6 0-12" fill="none" stroke="#fff3da" stroke-width="4.5" /><path d="M50 4l4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1z" fill="#f7a81b" />
    {:else if id === 'multan-aandhi'}
      <g fill="none" stroke="#14110f" stroke-width="15"><path d="M12 22h62q14 0 14-9M20 42h50q18 2 14 14M34 62h30M42 80h14" /></g><g fill="none" stroke="#ffd27a" stroke-width="9"><path d="M12 22h62q14 0 14-9M20 42h50q18 2 14 14M34 62h30M42 80h14" /></g><g transform="translate(2 60) rotate(-18) scale(0.7)"><path d="M0 16V9l7-1 6-8h16l7 8 7 2v6z" fill="#e4382b" /><circle cx="10" cy="17" r="5" fill="#14110f" /><circle cx="33" cy="17" r="5" fill="#14110f" /></g><g transform="translate(66 74) rotate(20) scale(0.7)"><path d="M0 16V9l7-1 6-8h16l7 8 7 2v6z" fill="#2a5bd7" /><circle cx="10" cy="17" r="5" fill="#14110f" /><circle cx="33" cy="17" r="5" fill="#14110f" /></g><path d="M88 34l8 3-7 6zM8 34l-6 6 9 2z" fill="#1fa35a" />
    {:else if id === 'islamabad-protocol'}
      <path d="M4 74V56l14-4 14-20h38l14 18 12 5v19z" fill="#22282f" /><path d="M36 38h13v14H27zM54 38h13l10 13H54z" fill="#9fc4d8" /><path d="M4 62h92" stroke="#c8d0d8" stroke-width="3" /><circle cx="24" cy="76" r="11" fill="#14110f" /><circle cx="76" cy="76" r="11" fill="#14110f" /><circle cx="24" cy="76" r="4" fill="#c8d0d8" /><circle cx="76" cy="76" r="4" fill="#c8d0d8" /><path d="M42 24h9v8h-9z" fill="#e4382b" /><path d="M51 24h9v8h-9z" fill="#2f7bff" /><path d="M36 18l-7-6M51 14V4M66 18l7-6" stroke="#f7a81b" stroke-width="5" /><path d="M90 52V26" stroke-width="4" /><path d="M90 26H72l5 6-5 6h18z" fill="#1fa35a" />
    {:else if id === 'islamabad-sector'}
      <path d="M46 44h8v54h-8z" fill="#8b98a5" /><path d="M8 6h84v46H8z" fill="#1fa35a" /><path d="M14 12h72v34H14z" fill="none" stroke="#fff" stroke-width="3" /><text x="50" y="40" font-family="'Bowlby One', sans-serif" font-size="27" text-anchor="middle" fill="#fff" stroke="none">G-?</text><circle cx="50" cy="76" r="16" fill="#dc9a62" /><path d="M34 72q2-14 16-14t16 14q-16-8-32 0z" fill="#2b1a14" /><path d="M42 74l6 3M58 74l-6 3" stroke-width="3.5" /><path d="M44 85q6-5 12 0" fill="none" /><path d="M24 70q-6-10 2-12 8 0 5 7-3 3-3 6M28 79v1" fill="none" stroke="#f7a81b" stroke-width="5" />
    {:else if id === 'islamabad-file'}
      <path d="M10 76h72v14H10z" fill="#1fa35a" /><path d="M16 62h72v14H16z" fill="#e4382b" /><path d="M8 48h72v14H8z" fill="#f7a81b" /><path d="M16 34h72v14H16z" fill="#2a5bd7" /><path d="M20 80h54M26 66h54M18 52h54M26 38h54" stroke="#fff3da" stroke-width="4" /><path d="M44 30h12v64H44z" fill="#c8d0d8" stroke-width="2.5" /><g transform="rotate(16 74 20)"><circle cx="74" cy="8" r="8" fill="#a85a2a" /><path d="M70 14h8l2 10H68z" fill="#a85a2a" /><path d="M60 24h28v9H60z" fill="#14110f" /></g><path d="M4 26q8-10 20-8M8 36Q2 30 4 26" fill="none" stroke="#fff3da" stroke-width="3.5" />
    {:else if id === 'islamabad-hike'}
      <path d="M0 90L30 24l18 30L64 20l36 70z" fill="#1fa35a" /><path d="M30 24l11 18-10 5-9-6zM64 20l10 20-11 5-8-7z" fill="#fff3da" /><path d="M10 90q20-14 36-8t16-16-8-12" fill="none" stroke="#f7a81b" stroke-width="5" stroke-dasharray="6 7" /><path d="M64 20V2" stroke-width="4" /><path d="M64 2h20l-6 7 6 7H64z" fill="#e4382b" /><g><circle cx="26" cy="62" r="7" fill="#dc9a62" /><path d="M20 70h13l3 18H18z" fill="#e5408b" /><path d="M14 68h7v14h-7z" fill="#2a5bd7" /><path d="M40 66v26" stroke-width="4" /></g><path d="M0 92h100" stroke-width="6" />
    {:else if id === 'islamabad-khali'}
      <path d="M34 4h32l34 92H0z" fill="#4a5560" /><path d="M50 8v12M50 30v14M50 78v18" stroke="#fff3da" stroke-width="5" /><path d="M20 96L40 4M80 96L60 4" stroke="#f7a81b" stroke-width="4" /><path d="M28 66q-2-16 20-16 24 0 24 16 0 10-20 10T28 66z" fill="#f7a81b" /><path d="M30 60l-4-14 10 6 8-6v14z" fill="#f7a81b" /><path d="M30 60q3 3 5 0M39 60q3 3 5 0" fill="none" stroke-width="2.2" /><path d="M72 66q14 2 12-12" fill="none" stroke-width="8" /><path d="M72 66q14 2 12-12" fill="none" stroke="#f7a81b" stroke-width="4" /><path d="M54 50l3 9M62 52l1 9" stroke="#c4713a" stroke-width="4" /><g fill="none" stroke="#fff3da" stroke-width="4"><path d="M10 26h9l-9 10h9M4 6h11L4 18h11" /></g>
    {:else}
      <path d="M12 14h68l-4 76H18z" fill="#fff3da" /><path d="M20 26h54v13H20z" fill="#e4382b" /><path d="M27 32.5h40" stroke="#fff3da" stroke-width="4" /><path d="M26 50h42M26 60h42M26 70h24" stroke-width="4.5" /><circle cx="64" cy="76" r="11" fill="none" stroke="#2a5bd7" stroke-width="5" /><path d="M58 76l5 5 8-10" fill="none" stroke="#2a5bd7" stroke-width="4" /><circle cx="46" cy="12" r="8" fill="#c8d0d8" /><path d="M86 34l2 22M89 68v2" stroke-width="15" /><path d="M86 34l2 22M89 68v2" stroke="#f7a81b" stroke-width="9" />
    {/if}
  </g>
</svg>

<style>
  svg { display: block; width: 100%; height: 100%; overflow: visible; }
</style>
