import baseConfig from '../../eslint.config.mjs';
import * as jsoncEslintParser from 'jsonc-eslint-parser';

const eslintConfig = [
  ...baseConfig,
  {
    files: ['./package.json', './generators.json'],
    rules: {
      '@nx/nx-plugin-checks': 'error',
    },
    languageOptions: {
      parser: jsoncEslintParser,
    },
  },
];

export default eslintConfig;
