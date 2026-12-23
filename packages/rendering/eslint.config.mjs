import { createBoundaryRule } from '@tactile/config/eslint/base';
import { reactConfig } from '@tactile/config/eslint/react';

export default [
  ...reactConfig,
  createBoundaryRule({
    patterns: [
      {
        group: [
          '@tactile/web',
          '@tactile/web/*',
          '@tactile/admin',
          '@tactile/admin/*',
          '@tactile/client',
          '@tactile/client/*',
        ],
        message:
          'packages/rendering may only depend on @tactile/ui, @tactile/tokens and @tactile/contracts (ARCHITECTURE.md).',
      },
    ],
  }),
];
