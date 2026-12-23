import { createBoundaryRule } from '@tactile/config/eslint/base';
import { nextConfig } from '@tactile/config/eslint/next';

export default [
  ...nextConfig,
  {
    ignores: ['next-env.d.ts'],
  },
  createBoundaryRule({
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/app/admin/**'],
    patterns: [
      {
        group: ['@tactile/admin', '@tactile/admin/*', '../admin/*', '../../admin/*'],
        message:
          'Public web code must never import from @tactile/admin. Only apps/web/src/app/admin/** may mount @tactile/admin (ADR-0001).',
      },
    ],
  }),
  createBoundaryRule({
    files: ['src/app/admin/**/*.{ts,tsx}'],
    patterns: [
      {
        group: ['@tactile/admin/src/*', '@tactile/admin/features/*', '../admin/*', '../../admin/*'],
        message:
          'Admin App Router mount adapters may only import public exports from @tactile/admin (ADR-0001).',
      },
    ],
  }),
];
