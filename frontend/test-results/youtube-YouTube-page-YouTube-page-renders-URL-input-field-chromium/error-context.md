# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: youtube.spec.ts >> YouTube page >> YouTube page renders URL input field
- Location: e2e\youtube.spec.ts:4:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByLabel('YouTube URL')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByLabel('YouTube URL') with timeout 5000ms
  - waiting for getByLabel('YouTube URL')

```

```yaml
- navigation:
  - link "🎤 SpeakNara":
    - /url: /
  - link "🎤 Table Topics":
    - /url: /table-topics
  - link "📖 Storytelling":
    - /url: /storytelling
  - link "✨ Impromptu":
    - /url: /impromptu
  - link "🎯 Prepared Speech":
    - /url: /prepared-speech
  - text: 👤 test@example.com
  - button "🚪 Sign Out"
- main:
  - navigation:
    - link "🎤 SpeakNara":
      - /url: /
    - link "🎤 Table Topics":
      - /url: /table-topics
    - link "📖 Storytelling":
      - /url: /storytelling
    - link "✨ Impromptu":
      - /url: /impromptu
    - link "🎯 Prepared Speech":
      - /url: /prepared-speech
    - text: 👤 test@example.com
    - button "🚪 Sign Out"
  - heading "YouTube Speech Analysis" [level=1]
  - paragraph: Paste a YouTube URL to analyze any speech or presentation.
  - text: YouTube URL
  - textbox "https://www.youtube.com/watch?v=..."
  - button "▶ Analyze Speech"
  - text: Supports YouTube video URLs. The video will be transcribed and analyzed for speech quality.
- alert
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('YouTube page', () => {
  4  |   test('YouTube page renders URL input field', async ({ page }) => {
  5  |     await page.goto('/youtube');
  6  |     await page.waitForTimeout(1500);
  7  | 
  8  |     // The YouTube URL input field should be visible (label: "YouTube URL")
> 9  |     await expect(page.getByLabel('YouTube URL')).toBeVisible();
     |                                                  ^ Error: expect(locator).toBeVisible() failed
  10 |   });
  11 | 
  12 |   test('YouTube page renders analyze button', async ({ page }) => {
  13 |     await page.goto('/youtube');
  14 |     await page.waitForTimeout(1500);
  15 | 
  16 |     // The analyze button has the ▶ symbol prefix
  17 |     await expect(page.getByRole('button', { name: '▶ Analyze Speech' })).toBeVisible();
  18 |   });
  19 | 
  20 |   test('YouTube page shows feedback after analysis', async ({ page }) => {
  21 |     await page.goto('/youtube');
  22 |     await page.waitForTimeout(1500);
  23 | 
  24 |     // Fill in a YouTube URL and submit
  25 |     await page.getByLabel('YouTube URL').fill('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  26 | 
  27 |     page.on('pageerror', () => {});
  28 | 
  29 |     await page.getByRole('button', { name: '▶ Analyze Speech' }).click();
  30 |     await page.waitForTimeout(5000);
  31 | 
  32 |     // The page remains visible after the attempt
  33 |     await expect(page.locator('body')).toBeVisible();
  34 |   });
  35 | });
  36 | 
```