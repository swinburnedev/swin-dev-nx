import storybook from 'eslint-plugin-storybook';
import nx from '@nx/eslint-plugin';
import * as jsoncEslintParser from 'jsonc-eslint-parser';

const eslintConfig = [
  ...storybook.configs['flat/recommended'],
  ...nx.configs['flat/base'],
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          // shared config files at the workspace root (matched as regular expressions)
          allow: [
            '/tailwind.preset.js$',
            '/playwright.config.base$',
            '/.storybook/base$',
          ],
          depConstraints: [
            {
              sourceTag: '*',
              onlyDependOnLibsWithTags: ['*'],
            },
          ],
        },
      ],
    },
  },
  ...nx.configs['flat/typescript'],
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      'no-extra-semi': 'off',
    },
  },
  ...nx.configs['flat/javascript'],
  {
    files: ['**/*.js', '**/*.jsx'],
    rules: {
      'no-extra-semi': 'off',
    },
  },
  {
    files: ['**/*.json'],
    // Override or add rules here
    rules: {},
    languageOptions: {
      parser: jsoncEslintParser,
    },
  },
];

export default eslintConfig;
