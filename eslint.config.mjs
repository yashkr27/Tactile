import { baseConfig } from './tooling/config/eslint/base.mjs';

export default [
  ...baseConfig,
  {
    ignores: ['apps/**', 'packages/**', 'tooling/**', 'docs/**'],
  },
];
