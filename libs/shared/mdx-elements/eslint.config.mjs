import baseConfig from '../../../eslint.config.mjs';
import nx from '@nx/eslint-plugin';

const eslintConfig = [...baseConfig, ...nx.configs['flat/react']];

export default eslintConfig;
