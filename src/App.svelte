<script lang="ts">
  import { cleanCode } from './net/protocol';
  import Landing from './phone/Landing.svelte';
  import Phone from './phone/Phone.svelte';
  import Screen from './screen/Screen.svelte';
  import Garage from './ui/Garage.svelte';

  let hash = $state(location.hash);
  const code = $derived(hash.startsWith('#/j/') ? cleanCode(hash.slice(4)) : '');
  const handheld = matchMedia('(pointer: coarse) and (max-width: 820px), (pointer: coarse) and (max-height: 500px)').matches;
</script>

<svelte:window onhashchange={() => (hash = location.hash)} />

{#if code.length === 4}
  {#key code}<Phone {code} />{/key}
{:else if hash === '#/garage'}
  <Garage />
{:else if hash === '#/screen' || (hash !== '#/join' && !handheld)}
  <Screen />
{:else}
  <Landing />
{/if}
