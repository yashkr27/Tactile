import { baseConfig, createBoundaryRule } from '@tactile/config/eslint/base';

export default [
  ...baseConfig,
  createBoundaryRule({
    patterns: [
      {
        group: ['@tactile/*'],
        message:
          'packages/contracts has zero allowed internal workspace dependencies (ARCHITECTURE.md).',
      },
    ],
  }),
];
