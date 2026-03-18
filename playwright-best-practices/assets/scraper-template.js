/**
 * Playwright Scraper Template
 *
 * A robust template for web scraping with Playwright.
 * Includes error handling, session management, and anti-flake patterns.
 */

const { chromium } = require('playwright');
const fs = require('fs');

async function scrape() {
  const browser = await chromium.launch({
    headless: !process.env.DEBUG // Run headed when DEBUG=1
  });

  const context = await browser.newContext();

  // Optional: Load saved session
  const sessionFile = './session.json';
  if (fs.existsSync(sessionFile)) {
    const sessionData = JSON.parse(fs.readFileSync(sessionFile, 'utf8'));
    if (sessionData.cookies) {
      await context.addCookies(sessionData.cookies);
    }
    if (sessionData.localStorage) {
      await context.addInitScript((storage) => {
        for (const [key, value] of Object.entries(storage)) {
          localStorage.setItem(key, value);
        }
      }, sessionData.localStorage);
    }
    console.log('✓ Session loaded');
  }

  const page = await context.newPage();

  try {
    console.log('Navigating...');
    await page.goto('https://example.com', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    // Wait for critical content
    await page.locator('[data-testid="content"]').waitFor({
      state: 'visible',
      timeout: 10000
    });

    console.log('Extracting data...');

    // Extract data using evaluate
    const data = await page.evaluate(() => {
      const items = document.querySelectorAll('.item');
      const results = [];

      items.forEach((item) => {
        try {
          const title = item.querySelector('.title')?.textContent?.trim();
          const link = item.querySelector('a')?.getAttribute('href');
          const date = item.querySelector('time')?.getAttribute('datetime');

          if (title && link) {
            results.push({ title, link, date });
          }
        } catch (e) {
          // Skip malformed items
        }
      });

      return results;
    });

    console.log(`Extracted ${data.length} items`);

    // Save results
    fs.writeFileSync('results.json', JSON.stringify(data, null, 2));
    console.log('✓ Results saved to results.json');

    return data;

  } catch (error) {
    console.error('Error during scraping:', error.message);

    // Optional: Save screenshot for debugging
    if (process.env.DEBUG) {
      await page.screenshot({ path: 'error-screenshot.png', fullPage: true });
      console.log('Screenshot saved to error-screenshot.png');
    }

    throw error;

  } finally {
    await browser.close();
  }
}

// Run if called directly
if (require.main === module) {
  scrape().catch(console.error);
}

module.exports = { scrape };
