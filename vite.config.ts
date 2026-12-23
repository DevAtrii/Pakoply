import { networkInterfaces } from 'node:os';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

const lanAddress = (): string =>
  Object.values(networkInterfaces())
    .flat()
    .find((item) => item && item.family === 'IPv4' && !item.internal && /^(192\.168|10|172\.(1[6-9]|2\d|3[01]))\./.test(item.address))?.address ?? '';

export default defineConfig(({ command }) => ({
  // Relative paths, so the build works at /Pakoply/ and at a site root.
  base: './',
  plugins: [svelte()],
  // Only while running locally. A published build must not carry anyone's address.
  define: { __LAN_ADDRESS__: JSON.stringify(command === 'serve' ? lanAddress() : '') },
  build: { target: 'es2022' },
}));
