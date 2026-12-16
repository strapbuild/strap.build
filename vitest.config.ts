import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.{unit,integration,mocked.e2e,hermetic.e2e,live.e2e,smoke}.test.ts'],
    allowOnly: false,
    fileParallelism: false,
  },
});
