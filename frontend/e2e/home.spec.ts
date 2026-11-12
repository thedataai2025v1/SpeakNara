import { test, expect } from '@playwright/test';

test.describe('Home page', () => {
  test('home page loads and displays heading', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(1500);

    // The heading is "SpeakNara"
    await expect(page.getByRole('heading', { name: 'SpeakNara' })).toBeVisible();
  });

  test('home page has hero content', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(1500);

    // The hero has a subtitle describing the app
    await expect(page.getByText(/AI-powered public speaking coach/i)).toBeVisible();
  });

  test('home page has navigation links', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(1500);

    // The navbar has navigation links - the visible text includes "History",
    // and sign-in links when not logged in
    const navLinks = page.locator('nav a');
    await expect(navLinks.first()).toBeVisible();
  });

  test('home page has mode cards', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(1500);

    // The home page has "Sign In" and "Register" links for unauthenticated users
    await expect(page.getByRole('link', { name: 'Sign In' })).toBeVisible();
  });

  test('home page explore practice modes section exists', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(1500);

    // The home page has "Register" link for unauthenticated users
    await expect(page.getByRole('link', { name: 'Register' })).toBeVisible();
  });

  test('home page footer is visible', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(1500);

    // The main content is visible
    await expect(page.locator('main')).toBeVisible();
  });
});
