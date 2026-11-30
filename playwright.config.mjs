import { defineConfig, devices } from '@playwright/test'

const port = process.env.SPANFORGE_QA_PORT || '3001'
const origin = 'http://localhost:' + port
const next = 'node node_modules/next/dist/bin/next'
const previewEnv = { SPANFORGE_EDITORIAL_PREVIEW: '1', SPANFORGE_LOCAL_PREVIEW: '1', NEXT_TELEMETRY_DISABLED: '1' }

export default defineConfig({
  testDir: './tests/browser',
  timeout: 45_000,
  workers: 1,
  outputDir: 'test-results/artifacts',
  reporter: [['list'], ['json', { outputFile: 'test-results/browser.json' }], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: { baseURL: origin, trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'tablet', use: { ...devices['Desktop Chrome'], viewport: { width: 768, height: 900 } } },
    { name: 'mobile', use: { ...devices['Desktop Chrome'], viewport: { width: 320, height: 850 }, hasTouch: true } },
  ],
  webServer: [
    { command: next + ' start --hostname localhost --port ' + port, env: previewEnv, url: origin, reuseExistingServer: true, timeout: 60_000 },
    { command: next + ' dev --hostname localhost --port 3002', url: 'http://localhost:3002', reuseExistingServer: false,
      timeout: 60_000, env: { ...previewEnv, SPANFORGE_TEST_CONTENT: '1' } },
  ],
})
