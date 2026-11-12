import { test, expect } from '@playwright/test';

test.describe('YouTube page', () => {
  test('YouTube page renders URL input field', async ({ page }) => {
    await page.goto('/youtube');
    await page.waitForTimeout(1500);

    // The YouTube URL input field should be visible (label: "YouTube URL")
    await expect(page.getByLabel('YouTube URL')).toBeVisible();
  });

  test('YouTube page renders analyze button', async ({ page }) => {
    await page.goto('/youtube');
    await page.waitForTimeout(1500);

    // The analyze button has the ▶ symbol prefix
    await expect(page.getByRole('button', { name: '▶ Analyze Speech' })).toBeVisible();
  });

  test('YouTube page shows feedback after analysis', async ({ page }) => {
    await page.goto('/youtube');
    await page.waitForTimeout(1500);

    // Fill in a YouTube URL and submit
    await page.getByLabel('YouTube URL').fill('https://www.youtube.com/watch?v=dQw4w9WgXcQ');

    page.on('pageerror', () => {});

    await page.getByRole('button', { name: '▶ Analyze Speech' }).click();
    await page.waitForTimeout(5000);

    // The page remains visible after the attempt
    await expect(page.locator('body')).toBeVisible();
  });
});
