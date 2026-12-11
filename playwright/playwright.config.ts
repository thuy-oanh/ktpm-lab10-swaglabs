import { defineConfig, devices } from '@playwright/test';

// Chạy 3 trình duyệt: Chromium, Firefox, WebKit (TH 10.1 bước 5).
// Tài khoản lấy từ biến môi trường (SAUCE_USER / SAUCE_PASS) -> chạy lại bộ smoke với problem_user:
//   SAUCE_USER=problem_user npx playwright test
export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',      // getByTestId() đọc thuộc tính data-test của Swag Labs
    trace: 'retain-on-failure',        // giữ trace.zip khi thất bại -> npx playwright show-trace
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit',   use: { ...devices['Desktop Safari'] } },
  ],
});
