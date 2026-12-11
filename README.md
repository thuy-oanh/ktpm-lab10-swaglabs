# COMP1307 – Buổi 10: Smoke test Swag Labs

- `playwright/` – bộ 8 kiểm thử Playwright (TypeScript) + Page Object (LoginPage, InventoryPage, CartPage, CheckoutPage)
- `java/discount/` – hàm giảm giá và kiểm thử JUnit 5 tham số hóa (câu 4 ôn tập)
- `docs/cfg-discount.png` – đồ thị luồng điều khiển của hàm giảm giá
- Workflow CI: `.github/workflows/ui-api-tests.yml` (đã có trong kho của lớp; job `playwright` chạy thư mục `playwright/`)

## Chạy bộ smoke
```bash
cd playwright
npm ci
npx playwright install            # tải Chromium, Firefox, WebKit
npx playwright test               # 8 kiểm thử x 3 trình duyệt
npx playwright show-report        # báo cáo HTML
SAUCE_USER=problem_user npx playwright test   # chạy lại với problem_user
npx playwright show-trace test-results/<thu-muc-test>/trace.zip
```
Tài khoản/mật khẩu đọc từ biến môi trường `SAUCE_USER`, `SAUCE_PASS` (mặc định `standard_user` / `secret_sauce`).

## Chạy kiểm thử JUnit
```bash
cd java/discount && mvn -B test
```
