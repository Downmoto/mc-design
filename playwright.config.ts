import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4175/design/library/';
export default defineConfig({
  testDir: './visual',
  workers: 1,
  use: {
    baseURL,
    viewport: { width: 1240, height: 1450 },
    reducedMotion: 'reduce',
  },
  expect: {
    toHaveScreenshot: {
      animations: 'disabled',
      threshold: 0.025,
      maxDiffPixels: 24,
    },
  },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 4175 --strictPort',
    url: baseURL,
  },
});
