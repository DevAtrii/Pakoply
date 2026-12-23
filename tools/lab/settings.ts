import '@fontsource/baloo-2/500.css';
import '@fontsource/baloo-2/800.css';
import '@fontsource/bowlby-one/400.css';
import { mount } from 'svelte';
import { unlock } from '../../src/audio/engine';
import { installUiSounds } from '../../src/audio/ui';
import '../../src/ui/theme.css';
import Settings from './Settings.svelte';

/**
 * ?where=tv|phone &live=1 &wait=60 (ms until the room answers) &set={"minutes":null,"board":"city:lahore"}
 * `window.settings` holds the current settings, `window.patches` every change that was sent.
 */
installUiSounds();
for (const press of ['pointerdown', 'pointerup', 'keydown']) addEventListener(press, unlock, true);
const ask = new URLSearchParams(location.search);
mount(Settings, {
  target: document.getElementById('app')!,
  props: { where: ask.get('where') === 'phone' ? 'phone' : 'tv', live: ask.has('live'), start: JSON.parse(ask.get('set') ?? '{}'), wait: Number(ask.get('wait') ?? 60) },
});
