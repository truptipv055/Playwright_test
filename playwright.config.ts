
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  use: {
    channel: 'msedge',
    headless: false
  },

  projects: [
    {
      name: 'MicrosoftEdge',
      use: {
        browserName: 'chromium'
      }
    }
  ]
});
