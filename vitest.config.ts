import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Components compile with the automatic JSX runtime, as in Next, so tests can render them.
  esbuild: { jsx: 'automatic' },
  // The same `@/` alias as tsconfig, so tests can import components that use it.
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: {
    environment: 'node',
    include: ['tests/**/*.{unit,integration,mocked.e2e,hermetic.e2e,live.e2e,smoke}.test.ts'],
    allowOnly: false,
    fileParallelism: false,
  },
});
