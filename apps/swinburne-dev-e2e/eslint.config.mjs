import cypress from 'eslint-plugin-cypress';
import baseConfig from '../../eslint.config.mjs';

const eslintConfig = [
  ...baseConfig,
  cypress.configs.recommended,
  {
    files: ['src/plugins/index.js'],
    rules: {
      '@typescript-eslint/no-var-requires': 'off',
      'no-undef': 'off',
    },
  },
];

export default eslintConfig;
