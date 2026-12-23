import '@fontsource/baloo-2/500.css';
import '@fontsource/baloo-2/800.css';
import '@fontsource/bowlby-one/400.css';
import { mount } from 'svelte';
import App from './App.svelte';
import { unlock } from './audio/engine';
import { installUiSounds } from './audio/ui';
import './ui/theme.css';

// Any touch or key turns sound on, including the key press that starts full screen.
for (const kind of ['pointerup', 'click', 'keydown']) window.addEventListener(kind, unlock, true);
installUiSounds();

export default mount(App, { target: document.getElementById('app')! });
