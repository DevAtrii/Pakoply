<script lang="ts" module>
  export type ArtId =
    | 'dice' | 'deed' | 'paper' | 'hand' | 'wallet' | 'think' | 'lock' | 'unlock' | 'bulb' | 'bulbOff' | 'lantern' | 'gift' | 'guest'
    | 'cup' | 'officer' | 'aunty' | 'pot' | 'alarm' | 'zzz' | 'flame' | 'pagri' | 'handshake' | 'stop' | 'shutter' | 'kite'
    | 'building' | 'map' | 'coins' | 'suitcase' | 'tomato' | 'splat' | 'flower' | 'clap' | 'chappal' | 'plug' | 'note' | 'hourglass' | 'yes' | 'no' | 'gate';
</script>

<script lang="ts">
  /** `c` paints the part that belongs to a city or a player. `n` is the building level. */
  let { id, c = '#e4382b', n = 1 }: { id: ArtId; c?: string; n?: number } = $props();
</script>

{#snippet pips(points: number[][], r = 3.6)}
  {#each points as [x, y] (`${x} ${y}`)}<ellipse cx={x} cy={y} rx={r} ry={r * 0.8} fill="#14110f" stroke="none" />{/each}
{/snippet}
{#snippet mitt(turn: number, x: number, fill: string)}
  <g transform="translate({x} 0) rotate({turn} 50 60)">
    <path d="M34 50V26q0-5 4.5-5t4.5 5V16q0-5 5-5t5 5v9-5q0-5 4.5-5t4.5 5v10-3q0-4 4-4t4 4v30q0 24-19 24-17 0-23-14L20 52q-2-6 3-7t11 12z" {fill} />
  </g>
{/snippet}

<svg viewBox="0 0 100 100" aria-hidden="true">
  <g class="o">
    {#if id === 'dice'}
      <path d="M8 40l28-13 28 13-28 13z" fill="#fff" /><path d="M8 40v30l28 14V53z" fill="#f7a81b" /><path d="M64 40v30L36 84V53z" fill="#ffd27a" />
      {@render pips([[36, 40], [17, 56], [27, 72], [50, 63]])}
      <path d="M56 20l20-8 17 13-19 9z" fill="#fff" /><path d="M56 20l18 14v24L58 45z" fill="#e4382b" /><path d="M93 25L74 34v24l19-10z" fill="#ff7a5c" />{@render pips([[74, 23], [65, 39], [84, 41]], 3)}
    {:else if id === 'deed'}
      <path d="M18 8h52l14 14v70H18z" fill="#fff3da" /><path d="M70 8v14h14z" fill="#e8cf9c" /><path d="M18 24h52v14H18z" fill={c} /><path d="M28 50h44M28 60h32" stroke-width="5" />
      <circle cx="64" cy="76" r="11" fill="#e4382b" /><path d="M58 84l-3 12 9-5 9 5-3-12" fill="#e4382b" />
    {:else if id === 'paper'}
      <path d="M12 24l40-12 14 58-40 12z" fill="#e8cf9c" /><path d="M36 20h46v66H36z" fill="#fff3da" /><path d="M45 34h28M45 46h28M45 58h17" stroke-width="5" />
    {:else if id === 'hand'}
      <path d="M36 56V17q0-7 7-7t7 7v26q1-5 7-5t7 6q1-4 7-3t6 7v22q0 25-23 25-18 0-26-17l-9-18q-2-6 3-8t8 3z" fill="#e0a06a" /><path d="M34 88h36v8H34z" fill={c} />
    {:else if id === 'wallet'}
      <path d="M10 28q0-8 8-8h56q8 0 8 8v8H10z" fill="#7a3f1d" /><path d="M10 32h74q8 0 8 8v40q0 8-8 8H18q-8 0-8-8z" fill="#a85a2a" /><path d="M68 52h26v18H68q-8 0-8-9t8-9z" fill="#7a3f1d" /><circle cx="71" cy="61" r="4" fill="#f7a81b" />
      <path d="M20 54q5-6 10 0M36 54q5-6 10 0" fill="none" /><path d="M24 76q9-9 18 0" fill="none" /><path class="tear" d="M25 59q-5 8 0 9 5-1 0-9zM41 59q-5 8 0 9 5-1 0-9z" fill="#6fd0ff" stroke-width="1.5" />
    {:else if id === 'think' || id === 'hourglass'}
      <path d="M24 8h52v9H24zM24 83h52v9H24z" fill="#a85a2a" /><path d="M30 17h40q0 22-15 33 15 11 15 33H30q0-22 15-33-15-11-15-33z" fill="#d5f0ff" /><path d="M36 30h28q-3 11-14 18-11-7-14-18zM33 83q1-14 17-18 16 4 17 18z" fill="#f7a81b" stroke-width="1.5" />
    {:else if id === 'lock' || id === 'unlock'}
      <path class={id} d="M30 48V30q0-20 20-20t20 20v18h-10V31q0-10-10-10t-10 10v17z" fill="#c8d0d8" /><path d="M20 44h60v38q0 10-10 10H30q-10 0-10-10z" fill="#f7a81b" /><path d="M20 58h60v8H20z" fill="#e4382b" /><path d="M50 56q9 0 9 8 0 5-5 7l3 13H43l3-13q-5-2-5-7 0-8 9-8z" fill="#14110f" />
    {:else if id === 'bulb' || id === 'bulbOff'}
      <path d="M50 8q28 0 28 28 0 15-13 26v10H35V62Q22 51 22 36 22 8 50 8z" fill={id === 'bulb' ? '#ffe36b' : '#7d929a'} /><path d="M40 62V44l5 6 5-6 5 6 5-6v18" fill="none" /><path d="M36 72h28v8H36zM39 80h22v7q0 6-11 6t-11-6z" fill="#c8d0d8" />
      {#if id === 'bulbOff'}<path d="M12 12l76 76" stroke="#14110f" stroke-width="13" /><path d="M12 12l76 76" stroke="#e4382b" stroke-width="7.5" />{:else}<path d="M8 36H1M99 36h-7M18 10l-5-5M82 10l5-5" stroke="#f7a81b" stroke-width="5" />{/if}
    {:else if id === 'lantern'}
      <path d="M30 26q0-20 20-20t20 20" fill="none" stroke="#c8d0d8" stroke-width="5" /><path d="M34 20h32l6 10H28z" fill="#e4382b" /><path d="M30 30h40q8 22 0 42H30q-8-20 0-42z" fill="#ffe9a8" /><path class="flicker" d="M50 38q13 14 8 25-3 6-8 6t-8-6q-5-11 8-25z" fill="#f7831b" /><path d="M26 72h48l4 20H22z" fill="#e4382b" /><path d="M24 80h52" stroke="#f7a81b" stroke-width="5" />
    {:else if id === 'gift'}
      <path d="M6 30h88v16q-9 0-9 8t9 8v16H6V62q9 0 9-8t-9-8z" fill="#1fa35a" /><path d="M36 30v48" stroke-dasharray="5 6" stroke="#fff3da" stroke-width="3" /><path d="M64 40l5 9 10 2-7 7 1 10-9-4-9 4 1-10-7-7 10-2z" fill="#f7a81b" />
    {:else if id === 'guest'}
      <path d="M8 74h84l-10 14H18z" fill="#c8d0d8" /><path d="M16 74q0-34 34-34t34 34z" fill="#e8edf2" /><circle cx="50" cy="35" r="6" fill="#f7a81b" /><path class="steam" d="M32 28q-6-8 0-16M68 28q-6-8 0-16" fill="none" stroke="#fff3da" stroke-width="5" />
    {:else if id === 'cup'}
      <path class="steam" d="M36 28q-7-9 0-20M52 26q-7-10 0-22M67 28q-7-9 0-20" fill="none" stroke="#fff3da" stroke-width="5" /><ellipse cx="48" cy="86" rx="38" ry="8" fill="#e5408b" />
      <path d="M74 48q19-3 17 12-2 13-24 12" fill="none" stroke="#14110f" stroke-width="12" /><path d="M74 48q19-3 17 12-2 13-24 12" fill="none" stroke="#fff3da" stroke-width="6" />
      <path d="M18 38h60l-7 38q-2 9-11 9H36q-9 0-11-9z" fill="#fff3da" /><ellipse cx="48" cy="38" rx="30" ry="7.5" fill="#c4713a" /><path d="M22 56h52l-2 10H24z" fill="#1fa35a" stroke="none" /><g fill="#e4382b" stroke="none"><circle cx="34" cy="61" r="4" /><circle cx="48" cy="61" r="4" /><circle cx="62" cy="61" r="4" /></g>
    {:else if id === 'officer'}
      <path d="M8 100q0-26 38-26t38 26z" fill="#3f6fa8" /><path d="M36 74h20l-10 14z" fill="#2b4d78" /><path d="M46 88v12" stroke="#f7a81b" /><ellipse cx="46" cy="54" rx="22" ry="25" fill="#dc9a62" />
      <path d="M22 52q-6-1-5 6t7 5zM70 52q6-1 5 6t-7 5z" fill="#dc9a62" /><path d="M31 46q5-4 9 0M52 46q5-4 9 0" fill="none" stroke-width="4" /><circle cx="36" cy="53" r="2.6" fill="#14110f" /><circle cx="56" cy="53" r="2.6" fill="#14110f" />
      <path d="M46 62q-6-6-14-1-5 3-9 0 2 11 13 10 8-1 10-5 2 4 10 5 11 1 13-10-4 3-9 0-8-5-14 1z" fill="#14110f" /><path d="M40 74q6 4 12 0" fill="none" />
      <path d="M18 34Q16 12 46 10q30 2 28 24l-6 6H24z" fill="#1d3f6e" /><path d="M20 38q26-9 52 0l3 7q-29-9-58 0z" fill="#14110f" /><path d="M46 16l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#f7a81b" stroke-width="1.5" />
      <path d="M76 100V74l-4-22q0-4 3-4t4 4l3 11V42q0-4 3.5-4t3.5 4v18l1-14q0-4 3-4t3 4v24q0 12-6 17v13z" fill="#dc9a62" />
    {:else if id === 'aunty'}
      <path d="M10 100Q2 24 46 8q44 16 36 92z" fill="#e5408b" /><path d="M20 100Q14 34 46 20q32 14 26 80z" fill="#ff7ab5" /><path d="M26 52Q24 26 46 26t20 26z" fill="#2b1a14" /><ellipse cx="46" cy="54" rx="19" ry="22" fill="#e6ae7c" />
      <path d="M27 48q6-16 19-16t19 16q-8-10-19-10t-19 10z" fill="#2b1a14" /><g fill="#d5f0ff" stroke="#f7a81b" stroke-width="3.5"><circle cx="38" cy="53" r="7" /><circle cx="54" cy="53" r="7" /></g><path d="M45 53h2" stroke="#f7a81b" /><circle cx="39" cy="53" r="2.4" fill="#14110f" /><circle cx="55" cy="53" r="2.4" fill="#14110f" />
      <path d="M36 65q10 10 20 0-10 3-20 0z" fill="#e4382b" /><circle cx="27" cy="62" r="3.5" fill="#f7a81b" /><circle cx="65" cy="62" r="3.5" fill="#f7a81b" /><path d="M30 78q16 10 32 0l2 22H28z" fill="#17a3b8" />
      <path d="M72 100V72l-2-16q0-4 3-4t4 4l2 8V46q0-4 3.5-4t3.5 4v18l2-12q1-4 4-3t2 5l-3 22q-1 8-5 12v12z" fill="#e6ae7c" /><path d="M71 82h18M71 88h18M71 94h18" stroke="#f7a81b" stroke-width="4" />
    {:else if id === 'pot'}
      <path d="M26 14h48l-6 14q22 10 22 34 0 32-40 32T10 62q0-24 22-34z" fill="#c8622d" /><path d="M22 10h56v9H22z" fill="#e58a4a" /><path d="M12 54q38 13 76 0v12q-38 13-76 0z" fill="#f7a81b" /><g fill="#e4382b" stroke="none"><circle cx="30" cy="65" r="4" /><circle cx="50" cy="67" r="4" /><circle cx="70" cy="65" r="4" /></g>
      <path d="M36 12L30 1l14 2zM50 12L48 0l13 4z" fill="#45d483" />
    {:else if id === 'alarm'}
      <path d="M16 30q-8-16 8-20 10-2 16 6zM84 30q8-16-8-20-10-2-16 6z" fill="#f7a81b" /><path d="M26 84l-8 11M74 84l8 11" stroke-width="7" /><circle cx="50" cy="54" r="36" fill="#e4382b" /><circle cx="50" cy="54" r="27" fill="#fff3da" /><path d="M50 54V36M50 54l13 9" stroke-width="6" /><circle cx="50" cy="54" r="4" fill="#14110f" />
    {:else if id === 'zzz'}
      <path d="M4 66h92v9H4z" fill="#a85a2a" /><path d="M8 75h8v18H8zM84 75h8v18h-8z" fill="#a85a2a" /><path d="M8 54h84v12H8z" fill="#fff3da" /><path d="M20 54h12v12H20zM44 54h12v12H44zM68 54h12v12H68z" fill="#e4382b" stroke="none" />
      <path d="M12 46h22v10H12z" fill="#e5408b" /><circle cx="28" cy="42" r="11" fill="#dc9a62" /><path d="M22 42q4 4 7 0" fill="none" /><path d="M38 55q2-18 24-18t28 18z" fill="#2a5bd7" />
      <path class="steam" d="M46 8h13L46 23h13M68 1h17L68 19h17" fill="none" stroke="#14110f" stroke-width="10" /><path class="steam" d="M46 8h13L46 23h13M68 1h17L68 19h17" fill="none" stroke="#f7a81b" stroke-width="5" />
    {:else if id === 'flame'}
      <path d="M52 4q4 18 20 32 14 14 12 32-3 28-34 28T16 68q-1-18 13-32 1 12 8 16Q36 26 52 4z" fill="#e4382b" /><path d="M51 42q3 10 11 18 7 8 5 17-3 14-17 14T34 77q-1-9 7-16 1 6 5 7-1-15 5-26z" fill="#f7a81b" />
    {:else if id === 'pagri'}
      <path d="M70 34Q86 8 66 2q4 12-6 26z" fill="#f7a81b" /><path d="M10 60Q6 24 48 22q46 0 42 38-40-16-80 0z" fill="#e5408b" /><path d="M16 42Q50 20 84 40M12 52q38-20 76-2" fill="none" stroke="#f7a81b" stroke-width="5" /><path d="M8 58q42-16 84 0v12q-42-15-84 0z" fill="#e4382b" /><circle cx="50" cy="55" r="8" fill="#17c3d6" stroke="#f7a81b" stroke-width="4" /><path d="M84 64q14 8 12 30l-12-4q2-14-8-24z" fill="#e5408b" />
    {:else if id === 'handshake'}
      <path d="M0 36l16-10 14 38-14 12L0 70z" fill="#2a5bd7" /><path d="M100 36L84 26 70 64l14 12 16-6z" fill="#e4382b" /><path d="M20 34l22-8 16 8 20-4 6 32-12 6-24-18-14 10q-7 1-7-6z" fill="#e0a06a" /><path d="M24 60l26 24q5 4 9-1 5 3 8-3 6 1 7-5 6-1 3-8L54 50 40 61q-10 4-13-4z" fill="#c98148" /><path d="M50 84l-9-9M59 83L46 71M67 80L54 67" />
    {:else if id === 'stop'}
      <circle cx="50" cy="50" r="45" fill="#e4382b" /><path d="M32 54V30q0-5 4.5-5t4.5 5V22q0-5 4.5-5t4.5 5v4q0-5 4.5-5t4.5 5v5q0-4 4.5-4t4.5 4v32q0 18-17 18-13 0-19-11l-9-15q-2-5 2-6t8 5z" fill="#fff3da" />
    {:else if id === 'shutter'}
      <path d="M8 14h84v80H8z" fill="#8b98a5" /><path d="M8 28h84M8 41h84M8 54h84M8 67h84M8 80h84" stroke-width="3.5" /><path d="M4 6h92v13H4z" fill="#e4382b" /><path d="M41 74v-8q0-9 9-9t9 9v8" fill="none" stroke-width="6" /><path d="M36 72h28v18H36z" fill="#f7a81b" />
    {:else if id === 'kite'}
      <path d="M50 78l-13 18h26z" fill="#1fa35a" /><path d="M50 4l36 38-36 38-36-38z" fill="#e4382b" /><path d="M50 4l36 38H50z" fill="#f7a81b" /><path d="M50 80L14 42h36z" fill="#e5408b" /><path d="M50 4v76M14 42q36-28 72 0" fill="none" />
    {:else if id === 'building'}
      {#if n >= 3}
        <path d="M22 28h56v66H22z" fill={c} /><path d="M16 22h68v9H16z" fill="#f7a81b" /><path d="M34 22q0-15 16-15t16 15z" fill="#fff3da" /><g fill="#ffe36b"><path d="M30 38h11v13H30zM59 38h11v13H59zM30 57h11v13H30zM59 57h11v13H59z" /></g><path d="M44 94V68q0-7 6-7t6 7v26z" fill="#14110f" /><path d="M14 94h72" stroke-width="6" /><path d="M50 7V0h12v5H50" fill="#1fa35a" />
      {:else if n === 2}
        <path d="M18 40h64v54H18z" fill={c} /><path d="M12 32h76v10H12z" fill="#fff3da" /><g fill="#ffe36b"><path d="M27 49h14v13H27zM59 49h14v13H59z" /></g><path d="M20 66h60l6 11H14z" fill="#f7a81b" /><path d="M43 94V77h14v17z" fill="#14110f" /><path d="M10 94h80" stroke-width="6" />
      {:else}
        <path d="M20 54h60v32H20z" fill="#a85a2a" /><path d="M24 34v24M76 34v24" stroke-width="5" /><path d="M10 24h80l6 18q-7 7-15 0-8 7-16 0-7 7-15 0-8 7-15 0-8 7-16 0-8 7-15 0z" fill={c} /><path d="M35 24l-3 18M65 24l3 18" stroke="#fff3da" stroke-width="5" /><path d="M16 56h68v9H16z" fill="#f7a81b" /><circle cx="30" cy="88" r="8" fill="#14110f" /><circle cx="70" cy="88" r="8" fill="#14110f" />
      {/if}
    {:else if id === 'map'}
      <path d="M6 26l28-12 32 12 28-12v62L66 88 34 76 6 88z" fill="#8fdba8" /><path d="M34 14v62M66 26v62" /><path d="M16 68q14-20 30-10t32-14" fill="none" stroke="#e4382b" stroke-width="5" stroke-dasharray="7 7" /><path d="M78 14q14 0 14 13 0 9-14 22-14-13-14-22 0-13 14-13z" fill="#e4382b" /><circle cx="78" cy="27" r="5" fill="#fff3da" />
    {:else if id === 'coins'}
      {#each [[34, 78], [34, 66], [34, 54], [68, 80], [68, 68]] as [x, y] (`${x}${y}`)}<path d="M{x - 24} {y - 6}v7q0 9 24 9t24-9v-7z" fill="#d98d0b" /><ellipse cx={x} cy={y - 6} rx="24" ry="9" fill="#f7a81b" />{/each}
      <circle cx="66" cy="32" r="21" fill="#f7a81b" /><circle cx="66" cy="32" r="14" fill="#ffd27a" /><path d="M61 24h10M61 31h10M69 24q0 9-8 9l8 9" fill="none" stroke-width="3" />
    {:else if id === 'suitcase'}
      <path d="M36 28v-9q0-7 7-7h14q7 0 7 7v9" fill="none" stroke-width="7" /><path d="M8 28h84v58H8z" fill="#17a3b8" /><path d="M22 28h9v58h-9zM69 28h9v58h-9z" fill="#f7a81b" /><circle cx="50" cy="56" r="10" fill="#e5408b" /><circle cx="50" cy="56" r="4" fill="#fff3da" />
    {:else if id === 'tomato'}
      <path d="M50 24q38-12 42 24 0 42-42 44Q8 90 8 48q4-36 42-24z" fill="#e4382b" /><path d="M20 46q2-14 14-16" fill="none" stroke="#ff9c85" stroke-width="6" /><path d="M50 26L30 14l16 1 5-13 5 13 16-1z" fill="#1fa35a" />
    {:else if id === 'splat'}
      <path d="M50 14q9 12 20 4 12-5 10 9 0 10 13 12 10 5-1 13-11 5-5 16 4 15-10 11-10-4-12 8-4 18-13 5-6-12-17-3-14 9-12-7 1-13-13-14-14-4-3-13 11-5 4-17-6-15 10-13 14 2 18-7 5-11 9-4z" fill="#e4382b" /><path d="M36 82v10q0 5 4 5t4-5V80z" fill="#e4382b" /><g fill="#ffd27a" stroke="none"><circle cx="38" cy="42" r="4" /><circle cx="60" cy="38" r="4" /><circle cx="52" cy="58" r="4" /><circle cx="70" cy="58" r="3" /></g>
    {:else if id === 'flower'}
      {#each [0, 45, 90, 135, 180, 225, 270, 315] as turn (turn)}<ellipse cx="50" cy="22" rx="13" ry="20" fill={turn % 90 ? '#e5408b' : '#ff7ab5'} transform="rotate({turn} 50 50)" />{/each}<circle cx="50" cy="50" r="15" fill="#f7a81b" />
    {:else if id === 'clap'}
      {@render mitt(24, 12, '#c98148')}{@render mitt(-14, -8, '#e0a06a')}<path d="M80 14l8-9M90 28l10-4M12 14L6 5" stroke="#f7a81b" stroke-width="6" />
    {:else if id === 'chappal'}
      <path d="M52 4q26 0 26 28 0 10-5 22 3 12 1 24-3 20-22 20T29 78q-2-12 1-24-5-12-5-22Q25 4 52 4z" fill="#2a5bd7" /><path d="M52 10q19 0 19 22 0 10-5 22 3 11 1 22-2 16-15 16T36 76q-1-11 1-22-5-12-5-22 0-22 20-22z" fill="#8fb4ff" stroke="none" /><path d="M52 22L28 56M52 22l22 34" stroke="#14110f" stroke-width="13" /><path d="M52 22L28 56M52 22l22 34" stroke="#f7a81b" stroke-width="8" />
    {:else if id === 'plug'}
      <path d="M4 50h20" stroke-width="8" /><path d="M24 30h18v40H24q-8-6-8-20t8-20zM42 38h12M42 62h12" fill="#e4382b" stroke-width="6" /><path d="M96 50H80" stroke-width="8" /><path d="M80 30H66v40h14q8-6 8-20t-8-20z" fill="#8b98a5" stroke-width="6" />
    {:else if id === 'note'}
      <path d="M4 26h92v48H4z" fill={c} /><path d="M12 33h76v34H12z" fill="none" stroke="#fff3da" stroke-width="3" /><circle cx="50" cy="50" r="13" fill="#fff3da" /><path d="M45 44h10M45 50h10M53 44q0 7-8 7l8 7" fill="none" stroke-width="2.5" /><path d="M21 42v16M79 42v16" stroke="#fff3da" stroke-width="4" />
    {:else if id === 'yes'}
      <circle cx="50" cy="50" r="44" fill="#1fa35a" /><path d="M28 52l16 16 30-34" fill="none" stroke="#fff" stroke-width="13" />
    {:else if id === 'no'}
      <circle cx="50" cy="50" r="44" fill="#e4382b" /><path d="M32 32l36 36M68 32L32 68" stroke="#fff" stroke-width="13" />
    {:else if id === 'gate'}
      <path d="M6 96V30h18v66zM76 96V30h18v66z" fill={c} /><path d="M2 34q48-46 96 0v14Q50 8 2 48z" fill="#f7a81b" /><path d="M24 50q26-26 52 0v-8Q50 18 24 42z" fill={c} /><g fill="#fff3da"><circle cx="15" cy="58" r="5" /><circle cx="85" cy="58" r="5" /><circle cx="50" cy="19" r="6" /></g><path d="M0 96h28M72 96h28" stroke-width="7" />
    {/if}
  </g>
</svg>

<style>
  svg { display: block; width: 100%; height: 100%; overflow: visible; }
  .o { stroke: #14110f; stroke-width: 3; stroke-linejoin: round; stroke-linecap: round; }
  .steam { animation: steam 1.6s ease-in-out infinite alternate; }
  .tear { animation: tear 1.1s ease-in infinite; }
  .flicker { transform-origin: 50px 69px; animation: flicker 0.9s ease-in-out infinite alternate; }
  .unlock { transform: rotate(24deg) translateY(-7px); transform-origin: 70px 48px; }
  @keyframes steam { from { transform: translateY(3px); } to { transform: translateY(-4px); opacity: 0.6; } }
  @keyframes tear { from { transform: translateY(-2px); } to { transform: translateY(16px); opacity: 0; } }
  @keyframes flicker { from { transform: scale(0.92, 0.9) skewX(-3deg); } to { transform: scale(1.04, 1.08) skewX(4deg); } }
</style>
