import '@fontsource/baloo-2/500.css';
import '@fontsource/baloo-2/800.css';
import '@fontsource/bowlby-one/400.css';
import { mount } from 'svelte';
import App from './App.svelte';
import './ui/theme.css';

export default mount(App, { target: document.getElementById('app')! });
