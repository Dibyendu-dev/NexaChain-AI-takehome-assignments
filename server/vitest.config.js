import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    setupFiles: ['./src/test/setup.js'],
    testTimeout: 15000,
    fileParallelism: false,
  },
});
