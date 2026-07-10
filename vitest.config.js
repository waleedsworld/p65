import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Unit tests run against a jsdom DOM built from the real index.html.
    environment: 'node',
    include: ['tests/unit/**/*.test.js'],
    globals: false,
  },
});
