import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

// Tài khoản/mật khẩu lấy từ biến môi trường (mặc định standard_user).
// Chạy với problem_user:  SAUCE_USER=problem_user npx playwright test
// Với ứng dụng thật: không ghi mật khẩu trong mã - dùng GitHub Secrets.
const USER = process.env.SAUCE_USER ?? 'standard_user';
const PASS = process.env.SAUCE_PASS ?? 'secret_sauce';

const BACKPACK = 'sauce-labs-backpack';
const BIKE_LIGHT = 'sauce-labs-bike-light';

let login: LoginPage;
let inventory: InventoryPage;
let cart: CartPage;
let checkout: CheckoutPage;

test.beforeEach(async ({ page }) => {
  login = new LoginPage(page);
  inventory = new InventoryPage(page);
  cart = new CartPage(page);
  checkout = new CheckoutPage(page);
  await login.goto();
});

/** Đăng nhập bằng tài khoản đang chọn rồi chắc chắn đã vào trang sản phẩm. */
async function loginOk() {
  await login.loginAs(USER, PASS);
  await inventory.expectLoaded();
}

test.describe('Smoke test Swag Labs', () => {
  test('TC01 - Đăng nhập thành công', async () => {
    await loginOk();
  });

  test('TC02 - Tài khoản bị khóa bị từ chối', async ({ page }) => {
    await login.loginAs('locked_out_user', PASS);
    await login.expectError('Sorry, this user has been locked out');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('TC03 - Sai mật khẩu bị từ chối', async ({ page }) => {
    await login.loginAs('standard_user', 'sai_mat_khau');
    await login.expectError('Username and password do not match any user in this service');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('TC04 - Sắp xếp giá thấp → cao', async () => {
    await loginOk();
    await inventory.sortBy('lohi');
    const prices = await inventory.getPrices();
    expect(prices.length).toBeGreaterThan(1);
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('TC05 - Thêm 2 sản phẩm, giỏ hiện 2', async () => {
    await loginOk();
    await inventory.addToCart(BACKPACK);
    await inventory.addToCart(BIKE_LIGHT);
    await inventory.expectCartCount(2);
    await inventory.openCart();
    await cart.expectItemCount(2);
  });

  test('TC06 - Xóa sản phẩm khỏi giỏ', async () => {
    await loginOk();
    await inventory.addToCart(BACKPACK);
    await inventory.addToCart(BIKE_LIGHT);
    await inventory.openCart();
    await cart.expectItemCount(2);
    await cart.remove(BACKPACK);
    await cart.expectItemCount(1);
  });

  test('TC07 - Thanh toán thiếu Postal Code báo lỗi', async () => {
    await loginOk();
    await inventory.addToCart(BACKPACK);
    await inventory.openCart();
    await cart.checkout();
    await checkout.fillInfo('An', 'Nguyen', '');
    await checkout.expectError('Postal Code is required');
  });

  test('TC08 - Mua hàng đầu–cuối, kiểm tra tổng tiền', async () => {
    await loginOk();
    await inventory.addToCart(BACKPACK);
    await inventory.addToCart(BIKE_LIGHT);
    await inventory.openCart();
    await cart.expectItemCount(2);
    await cart.checkout();
    await checkout.fillInfo('An', 'Nguyen', '70000');
    // 29.99 + 9.99 = 39.98 ; thuế 8% = 3.20 ; tổng 43.18
    await checkout.expectTotals('$39.98', '$3.20', '$43.18');
    await checkout.finish();
    await checkout.expectOrderComplete();
  });
});
