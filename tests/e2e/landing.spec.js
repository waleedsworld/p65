import { test, expect } from '@playwright/test';

test.describe('landing page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('loads with the Aging Successfully hero', async ({ page }) => {
    await expect(page).toHaveTitle(/Aging Successfully/i);
    await expect(page.locator('#home')).toBeVisible();
    // Core landing sections are present.
    for (const id of ['klatches', 'tutorials', 'articles']) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
  });

  test('lucide icons render (CDN + createIcons ran)', async ({ page }) => {
    // Lucide replaces <i data-lucide> placeholders with inline <svg class="lucide">.
    await expect(page.locator('#home svg.lucide').first()).toBeVisible();
    expect(await page.locator('svg.lucide').count()).toBeGreaterThan(5);
  });

  test('mobile menu toggles on a small viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload();

    const toggle = page.locator('#mobile-menu-toggle');
    const menu = page.locator('#mobile-menu');

    await expect(menu).toBeHidden();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await toggle.click();
    await expect(menu).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');

    // Tapping a nav link closes the menu.
    await menu.locator('[data-mobile-link]').first().click();
    await expect(menu).toBeHidden();
  });

  test('back-to-top button appears after scrolling and returns to top', async ({ page }) => {
    const btn = page.locator('#back-to-top');
    await expect(btn).toHaveClass(/pointer-events-none/);

    await page.evaluate(() => window.scrollTo(0, 1200));
    await expect(btn).not.toHaveClass(/pointer-events-none/);

    await btn.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(50);
  });
});
