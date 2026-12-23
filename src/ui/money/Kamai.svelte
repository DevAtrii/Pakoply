<script lang="ts">
  import { kamaiArt } from './art';
  import { kamai } from './plan';
  /** Badge for back-to-back rents. Bigger and louder at x3 and again from x4. Its box sets the size. */
  let { streak }: { streak: number } = $props();
  const level = $derived(kamai(streak) || 1);
</script>

<div class="badge l{level}">
  <img src={kamaiArt(`${level as 1}`)} alt="" decoding="sync" />
  <img class="spin" src={kamaiArt(`spin${level as 1}`)} alt="" decoding="sync" />
  <p><span>KAMAI</span><b>x{streak}</b></p>
</div>

<style>
  .badge { position: relative; width: 100%; aspect-ratio: 1; container-type: inline-size; }
  img { position: absolute; inset: 0; width: 100%; height: 100%; }
  .spin { animation: spin 5s linear infinite; }
  .l2 .spin { animation-duration: 3.4s; }
  .l3 .spin { animation-duration: 2.4s; scale: 0.8; top: 6%; }
  .l3 { scale: 1.06; }
  p { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; font-family: var(--display); line-height: 0.95; color: #fff; text-shadow: 0 0.05em 0 #10211f, 0.05em 0 0 #10211f, -0.05em 0 0 #10211f, 0 -0.05em 0 #10211f, 0 0.13em 0 #10211f; }
  span { font-size: 15cqw; }
  b { font-size: 30cqw; font-weight: 400; color: #ffe27a; }
  .l1 b { color: var(--cream); }
  .l3 p { top: 6%; }
  @keyframes spin { to { rotate: 1turn; } }
  @media (prefers-reduced-motion: reduce) { .badge .spin { animation: none !important; } }
</style>
