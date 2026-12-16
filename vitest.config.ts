import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Components compile with the automatic JSX runtime, as in Next, so tests can render them.
  esbuild: { jsx: 'automatic' },
  test: {
    environment: 'node',
    include: ['tests/**/*.{unit,integration,mocked.e2e,hermetic.e2e,live.e2e,smoke}.test.ts'],
    allowOnly: false,
    fileParallelism: false,
  },
});
