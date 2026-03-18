#!/usr/bin/env node

/**
 * Save Authenticated Session
 *
 * Saves browser session (cookies + localStorage) after manual login.
 * Reuse this session to skip login in future runs.
 *
 * Usage:
 *   node save-session.js <url> <output-file>
 *
 * Example:
 *   node save-session.js https://example.com/login session.json
 */

const { chromium } = require('playwright');
const fs = require('fs');

async function saveSession(url, outputFile) {
  console.log(`Opening ${url} for manual login...`);

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(url);

  console.log('\nManual steps:');
  console.log('1. Log in to the site manually');
  console.log('2. Verify you are logged in');
  console.log('3. Press ENTER in this terminal to save session');

  await new Promise(resolve => {
    process.stdin.once('data', resolve);
  });

  // Save cookies
  const cookies = await context.cookies();

  // Save localStorage from all pages
  const localStorage = await page.evaluate(() => {
    const items = {};
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      items[key] = window.localStorage.getItem(key);
    }
    return items;
  });

  const sessionData = {
    url,
    cookies,
    localStorage,
    savedAt: new Date().toISOString()
  };

  fs.writeFileSync(outputFile, JSON.stringify(sessionData, null, 2));
  console.log(`\n✓ Session saved to ${outputFile}`);

  await browser.close();
}

async function loadSession(sessionFile, context) {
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

  console.log('✓ Session loaded from', sessionFile);
  return sessionData;
}

// CLI usage
if (require.main === module) {
  const [url, outputFile] = process.argv.slice(2);

  if (!url || !outputFile) {
    console.error('Usage: node save-session.js <url> <output-file>');
    console.error('Example: node save-session.js https://example.com/login session.json');
    process.exit(1);
  }

  saveSession(url, outputFile).catch(console.error);
}

// Export for programmatic use
module.exports = { saveSession, loadSession };
