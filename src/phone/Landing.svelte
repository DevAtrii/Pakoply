<script lang="ts">
  import { cleanCode } from '../net/protocol';
  import { phoneMemory } from '../net/storage';
  let code = $state('');
  const last = phoneMemory().lastCode;
  const go = (to: string) => (location.hash = `#/j/${to}`);
</script>

<main>
  <h1>PAKOPLY</h1>
  <div class="tape"></div>
  {#if last}
    <button class="slab" style="--face: var(--vermilion)" onclick={() => go(last)}>Join last screen <b>{last}</b></button>
  {/if}
  <label>
    <span>Code on the screen</span>
    <input value={code} oninput={(event) => {
        code = event.currentTarget.value = cleanCode(event.currentTarget.value);
        if (code.length === 4) go(code);
      }} autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="4" placeholder="ABCD" />
  </label>
  <a href="#/screen">Create a room here</a>
</main>

<style>
  main { min-height: 100%; display: flex; flex-direction: column; justify-content: center; gap: 1.6rem; padding: 1.5rem; }
  h1 { font: 400 clamp(2.6rem, 14vw, 5rem) / 1 var(--display); color: var(--marigold); text-shadow: 0 0.07em 0 var(--vermilion); text-align: center; }
  .slab { font-size: 1.3rem; } .slab b { font-family: var(--display); font-weight: 400; letter-spacing: 0.1em; margin-left: 0.4em; }
  label span { display: block; font-weight: 800; margin-bottom: 0.4rem; text-align: center; }
  input { width: 100%; border: 5px solid #14110f; border-radius: 16px; background: var(--marigold); color: #14110f; text-align: center; font: 400 3.4rem/1.3 var(--display); letter-spacing: 0.18em; padding-left: 0.18em; }
  input::placeholder { color: #14110f33; }
  a { color: var(--cream); font-weight: 800; text-align: center; padding: 0.8rem; }
</style>
