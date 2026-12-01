import { expect, test } from 'playwright/test';

test('Misc shows a dated chess rating snapshot', async ({ page }) => {
  await page.goto('/misc');
  const chess = page.getByRole('region', { name: 'Chess ratings' });
  await expect(chess).toContainText('Blitz');
  await expect(chess).toContainText('1,810');
  await expect(chess).toContainText('Bullet');
  await expect(chess).toContainText('1,873');
  await expect(chess.locator('time')).toHaveAttribute('datetime', '2026-11-30');
});

test('the ratings panel exposes no account link or browser request to Chess.com', async ({ page }) => {
  const chessRequests = [];
  await page.clock.install();
  await page.route(/^https:\/\/(?:[^/]+\.)?chess\.com\//i, (route) => {
    chessRequests.push(route.request().resourceType());
    return route.abort();
  });
  await page.goto('/misc#chess');
  const chess = page.getByRole('region', { name: 'Chess ratings' });
  await expect(chess).toContainText('1,810');
  await expect(chess.getByRole('link')).toHaveCount(0);
  await page.clock.fastForward(61_000);
  expect(chessRequests).toEqual([]);
});
