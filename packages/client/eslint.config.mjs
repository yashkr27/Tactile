import { baseConfig, createBoundaryRule } from '@tactile/config/eslint/base';

export default [
  ...baseConfig,
  createBoundaryRule({
    patterns: [
      {
        group: [
          '@tactile/web',
          '@tactile/web/*',
          '@tactile/admin',
          '@tactile/admin/*',
          '@tactile/ui',
          '@tactile/ui/*',
          '@tactile/tokens',
          '@tactile/tokens/*',
          '@tactile/rendering',
          '@tactile/rendering/*',
        ],
        message: 'packages/client may only depend on @tactile/contracts (ARCHITECTURE.md).',
      },
    ],
  }),
];
