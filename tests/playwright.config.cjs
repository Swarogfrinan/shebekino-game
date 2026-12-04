const path = require('node:path');
const { defineConfig, devices } = require('@playwright/test');

const root = path.resolve(__dirname, '..');
const baseURL = 'http://127.0.0.1:4173';
const chromeArgs = process.platform === 'linux'
  ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']
  : process.platform === 'darwin'
    ? ['--use-angle=metal']
    : [];

module.exports = defineConfig({
  testDir: __dirname,
  timeout: 180_000,
  expect: { timeout: 12_000 },
  workers: 1,
  forbidOnly: Boolean(process.env.CI),
  outputDir: path.join(root, 'build', 'browser-results'),
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: path.join(root, 'build', 'browser-report') }],
  ],
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chrome',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
        viewport: { width: 900, height: 600 },
        launchOptions: { args: chromeArgs },
      },
    },
    { name: 'webkit-iphone', use: { ...devices['iPhone 13'] } },
  ],
  webServer: {
    command: 'python3 -m http.server 4173 --bind 127.0.0.1 --directory build/site',
    cwd: root,
    url: `${baseURL}/index.html`,
    reuseExistingServer: false,
    timeout: 15_000,
  },
});
