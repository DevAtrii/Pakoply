import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths, so the build works at /Pakoply/ and at a site root.
  base: './',
  plugins: [svelte()],
  build: { target: 'es2022' },
});
