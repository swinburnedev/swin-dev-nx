import type { StorybookConfig } from '@storybook/nextjs';

// Shared Storybook settings, spread into each project's .storybook/main.ts.
// Not called main.ts, so Nx doesn't treat the workspace root as a Storybook project.
const config: Omit<StorybookConfig, 'stories'> = {
  addons: [
    '@storybook/addon-a11y',
    '@storybook/addon-designs',
    '@storybook/addon-docs',
    '@etchteam/storybook-addon-status',
  ],
  framework: {
    name: '@storybook/nextjs',
    options: {},
  },
  typescript: {
    reactDocgen: 'react-docgen-typescript',
  },
};

export default config;
