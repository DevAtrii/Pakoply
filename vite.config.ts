import { networkInterfaces } from 'node:os';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig, type Plugin } from 'vite';

const lanAddress = (): string =>
  Object.values(networkInterfaces())
    .flat()
    .find((item) => item && item.family === 'IPv4' && !item.internal && /^(192\.168|10|172\.(1[6-9]|2\d|3[01]))\./.test(item.address))?.address ?? '';

/** Tells the TV page this computer's address, so phones can reach it. A published build never carries or asks for one. */
const lan: Plugin = {
  name: 'lan-address',
  apply: 'serve',
  configureServer: ({ middlewares }) =>
    void middlewares.use('/__lan', (_request, response) => {
      response.setHeader('Cache-Control', 'no-store');
      response.end(lanAddress());
    }),
};

export default defineConfig({
  // Relative paths, so the build works at /Pakoply/ and at a site root.
  base: './',
  plugins: [svelte(), lan],
  build: { target: 'es2022' },
  // Pages load their parts late. Naming these packages keeps the local server from finding one in the middle of a game and reloading everybody.
  optimizeDeps: { include: ['peerjs', 'qrcode-generator', '@noble/ciphers/chacha.js', '@noble/hashes/scrypt.js', 'three', 'three/examples/jsm/utils/BufferGeometryUtils.js'] },
});
