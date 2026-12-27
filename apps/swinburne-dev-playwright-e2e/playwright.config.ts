import type { PlaywrightTestConfig } from '@playwright/test';
import { baseConfig } from '../../playwright.config.base';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// require('dotenv').config();

/**
 * See https://playwright.dev/docs/test-configuration.
 */

const config: PlaywrightTestConfig = {
  ...baseConfig,
  testDir: './src/e2e',
  webServer: {
    command: 'npx nx run swinburne-dev:serve:development',
    cwd: '../..',
    url: baseConfig.use?.baseURL,
    reuseExistingServer: !process.env.CI,
  },
  reporter: [
    [
      'html',
      {
        outputFolder:
          '../../dist/apps/swinburne-dev-playwright-e2e/playwright-report',
      },
    ],
    [
      'json',
      {
        outputFile:
          '../../dist/apps/swinburne-dev-playwright-e2e/playwright-report/test-results.json',
      },
    ],
  ],
};

export default config;
