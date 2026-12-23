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
          '@tactile/contracts',
          '@tactile/contracts/*',
          '@tactile/client',
          '@tactile/client/*',
          '@tactile/rendering',
          '@tactile/rendering/*',
        ],
        message: 'packages/ui may only depend on @tactile/tokens (ARCHITECTURE.md).',
      },
    ],
  }),
];
