import { defineConfig } from 'vitest/config';

export default defineConfig({ define: { __LAN_ADDRESS__: '""' }, test: { include: ['tests/unit/**/*.test.ts'] } });
