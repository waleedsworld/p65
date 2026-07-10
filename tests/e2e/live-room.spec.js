import { test, expect } from '@playwright/test';

test.describe('interactive live-room sandbox', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  const openRoom = async (page, name) => {
    // Scope to visible triggers: the ?variant=b hero ships a hidden duplicate
    // room button, so an unscoped .first() could resolve to an off-screen node.
    const selector = name
      ? `[data-open-room][data-room-name="${name}"]:visible`
      : '[data-open-room]:visible';
    await page.locator(selector).first().click();
    await expect(page.locator('#live-sandbox')).toBeVisible();
  };

  test('opens the sandbox with the chosen room name + a pre-join check', async ({ page }) => {
    await openRoom(page, 'Humor & Coffee Club');
    await expect(page.locator('#sandbox-room-name')).toHaveText('Humor & Coffee Club');
    await expect(page.locator('#prejoin-popup')).toBeVisible();
  });

  test('full chat round-trip: user message -> typing -> host reply', async ({ page }) => {
    await openRoom(page);
    // Dismiss the pre-join popup to reach the chat.
    await page.locator('#prejoin-popup [data-dismiss-popup]').first().click();

    const input = page.locator('#demo-chat-input');
    await input.fill('Hello from the e2e test');
    await page.locator('#demo-chat-send').click();

    const feed = page.locator('#demo-chat-feed');
    await expect(feed).toContainText('Hello from the e2e test');
    // Host reply lands after the ~900ms typing delay.
    await expect(feed).toContainText('Elena P.');
    await expect(feed).toContainText('Thanks for saying hello');
    await expect(page.locator('#demo-chat-send')).toBeEnabled();
  });

  test('safety and help popups each open and dismiss', async ({ page }) => {
    await openRoom(page);
    await page.locator('#prejoin-popup [data-dismiss-popup]').first().click();

    // Safety popup opens from the top bar and covers the room until dismissed.
    await page.locator('#open-safety-popup').click();
    await expect(page.locator('#safety-popup')).toBeVisible();
    await expect(page.locator('#help-popup')).toBeHidden();
    await page.locator('#safety-popup [data-dismiss-popup]').first().click();
    await expect(page.locator('#safety-popup')).toBeHidden();

    // Help popup opens the same way.
    await page.locator('#open-help-popup').click();
    await expect(page.locator('#help-popup')).toBeVisible();
    await expect(page.locator('#safety-popup')).toBeHidden();
  });

  test('room control buttons pop a toast', async ({ page }) => {
    await openRoom(page);
    await page.locator('#prejoin-popup [data-dismiss-popup]').first().click();

    await page.locator('[data-room-action="Captions are on"]').click();
    await expect(page.locator('#room-toast')).toBeVisible();
    await expect(page.locator('#room-toast')).toHaveText('Captions are on');
  });

  test('Escape peels back popups then closes the sandbox', async ({ page }) => {
    await openRoom(page);
    await page.locator('#prejoin-popup [data-dismiss-popup]').first().click();

    await page.locator('#open-help-popup').click();
    await expect(page.locator('#help-popup')).toBeVisible();

    await page.keyboard.press('Escape'); // closes help, sandbox stays
    await expect(page.locator('#help-popup')).toBeHidden();
    await expect(page.locator('#live-sandbox')).toBeVisible();

    await page.keyboard.press('Escape'); // no popup open -> closes sandbox
    await expect(page.locator('#live-sandbox')).toBeHidden();
  });

  test('close button exits the sandbox', async ({ page }) => {
    await openRoom(page);
    // The pre-join popup overlays the room; dismiss it to reach the close button.
    await page.locator('#prejoin-popup [data-dismiss-popup]').first().click();
    await page.locator('#close-sandbox').click();
    await expect(page.locator('#live-sandbox')).toBeHidden();
  });
});
