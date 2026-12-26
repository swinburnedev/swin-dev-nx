import cypress from 'eslint-plugin-cypress';
import baseConfig from '../../../eslint.config.mjs';

const eslintConfig = [...baseConfig, cypress.configs.recommended];

export default eslintConfig;
