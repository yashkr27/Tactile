import { createBoundaryRule } from '@tactile/config/eslint/base';
import { reactConfig } from '@tactile/config/eslint/react';

export default [
  ...reactConfig,
  createBoundaryRule({
    patterns: [
      {
        group: ['@tactile/web', '@tactile/web/*', '../web/*', '../../apps/web/*'],
        message: 'apps/admin must never import from apps/web (ARCHITECTURE.md).',
      },
    ],
  }),
];
