import type { StorybookConfig } from '@storybook/nextjs';
import rootConfig from '../../../../.storybook/base';

const config: StorybookConfig = {
  ...rootConfig,
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|ts|tsx)'],
};

export default config;
