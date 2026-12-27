import nextVitals from 'eslint-config-next/core-web-vitals';
import baseConfig from '../../eslint.config.mjs';
import nx from '@nx/eslint-plugin';
import globals from 'globals';

const eslintConfig = [
  ...baseConfig,
  ...nx.configs['flat/react-typescript'],
  ...nextVitals,
  { languageOptions: { globals: { ...globals.jest } } },
  {
    rules: {
      '@next/next/no-html-link-for-pages': 'off',
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    rules: {
      '@next/next/no-html-link-for-pages': [
        'error',
        'apps/swinburne-dev/pages',
      ],
    },
  },
  {
    ignores: ['.next/**/*'],
  },
];

export default eslintConfig;
