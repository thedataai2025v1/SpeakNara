# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: youtube.spec.ts >> YouTube page >> YouTube page shows feedback after analysis
- Location: e2e\youtube.spec.ts:20:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByLabel('YouTube URL')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e4]:
      - link "🎤 SpeakNara" [ref=e5] [cursor=pointer]:
        - /url: /
        - generic [ref=e6]: 🎤
        - generic [ref=e7]: SpeakNara
      - generic [ref=e8]:
        - link "🎤 Table Topics" [ref=e9] [cursor=pointer]:
          - /url: /table-topics
          - generic [ref=e10]: 🎤
          - generic [ref=e11]: Table Topics
        - link "📖 Storytelling" [ref=e12] [cursor=pointer]:
          - /url: /storytelling
          - generic [ref=e13]: 📖
          - generic [ref=e14]: Storytelling
        - link "✨ Impromptu" [ref=e15] [cursor=pointer]:
          - /url: /impromptu
          - generic [ref=e16]: ✨
          - generic [ref=e17]: Impromptu
        - link "🎯 Prepared Speech" [ref=e18] [cursor=pointer]:
          - /url: /prepared-speech
          - generic [ref=e19]: 🎯
          - generic [ref=e20]: Prepared Speech
        - generic [ref=e22]:
          - generic [ref=e23]:
            - generic [ref=e24]: 👤
            - generic [ref=e25]: test@example.com
          - button "🚪 Sign Out" [ref=e26] [cursor=pointer]:
            - generic [ref=e27]: 🚪
            - generic [ref=e28]: Sign Out
  - main [ref=e29]:
    - navigation [ref=e30]:
      - generic [ref=e32]:
        - link "🎤 SpeakNara" [ref=e33] [cursor=pointer]:
          - /url: /
          - generic [ref=e34]: 🎤
          - generic [ref=e35]: SpeakNara
        - generic [ref=e36]:
          - link "🎤 Table Topics" [ref=e37] [cursor=pointer]:
            - /url: /table-topics
            - generic [ref=e38]: 🎤
            - generic [ref=e39]: Table Topics
          - link "📖 Storytelling" [ref=e40] [cursor=pointer]:
            - /url: /storytelling
            - generic [ref=e41]: 📖
            - generic [ref=e42]: Storytelling
          - link "✨ Impromptu" [ref=e43] [cursor=pointer]:
            - /url: /impromptu
            - generic [ref=e44]: ✨
            - generic [ref=e45]: Impromptu
          - link "🎯 Prepared Speech" [ref=e46] [cursor=pointer]:
            - /url: /prepared-speech
            - generic [ref=e47]: 🎯
            - generic [ref=e48]: Prepared Speech
          - generic [ref=e50]:
            - generic [ref=e51]:
              - generic [ref=e52]: 👤
              - generic [ref=e53]: test@example.com
            - button "🚪 Sign Out" [ref=e54] [cursor=pointer]:
              - generic [ref=e55]: 🚪
              - generic [ref=e56]: Sign Out
    - generic [ref=e57]:
      - heading "YouTube Speech Analysis" [level=1] [ref=e58]
      - paragraph [ref=e59]: Paste a YouTube URL to analyze any speech or presentation.
      - generic [ref=e60]:
        - generic [ref=e61]:
          - generic [ref=e62]: YouTube URL
          - textbox "https://www.youtube.com/watch?v=..." [ref=e63]
        - button "▶ Analyze Speech" [ref=e64] [cursor=pointer]
        - generic [ref=e65]: Supports YouTube video URLs. The video will be transcribed and analyzed for speech quality.
  - alert [ref=e66]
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
  9  |     await expect(page.getByLabel('YouTube URL')).toBeVisible();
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
> 25 |     await page.getByLabel('YouTube URL').fill('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
     |                                          ^ Error: locator.fill: Test timeout of 30000ms exceeded.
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