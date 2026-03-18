#!/usr/bin/env node

/**
 * Playwright Setup Script
 *
 * Checks if Playwright browsers are installed and config is set up.
 * Run this before using Playwright for the first time.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const CONFIG_PATH = path.join(__dirname, '..', 'config.json');

async function checkPlaywrightInstalled() {
  try {
    require.resolve('playwright');
    console.log('✓ Playwright package found');
    return true;
  } catch (e) {
    console.log('✗ Playwright not installed');
    return false;
  }
}

async function checkBrowsersInstalled() {
  try {
    execSync('npx playwright --version', { stdio: 'pipe' });
    console.log('✓ Playwright CLI available');
    return true;
  } catch (e) {
    console.log('✗ Playwright browsers not installed');
    return false;
  }
}

async function installBrowsers() {
  console.log('\nInstalling Playwright browsers...');
  try {
    execSync('npx playwright install chromium', { stdio: 'inherit' });
    console.log('✓ Chromium installed');
    return true;
  } catch (e) {
    console.error('✗ Failed to install browsers:', e.message);
    return false;
  }
}

async function updateConfig() {
  const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
  config.setup_complete = true;
  config.browser_path = process.env.HOME + '/.cache/ms-playwright';
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2));
  console.log('✓ Config updated');
}

async function main() {
  console.log('Playwright Setup Check\n');

  const hasPackage = await checkPlaywrightInstalled();
  if (!hasPackage) {
    console.log('\nInstalling Playwright package...');
    execSync('npm install playwright', { stdio: 'inherit' });
  }

  const hasBrowsers = await checkBrowsersInstalled();
  if (!hasBrowsers) {
    const installed = await installBrowsers();
    if (!installed) {
      console.error('\nSetup incomplete. Please install manually:');
      console.error('  npm install playwright');
      console.error('  npx playwright install chromium');
      process.exit(1);
    }
  }

  await updateConfig();

  console.log('\n✓ Setup complete! Playwright is ready to use.');
  console.log('\nNext steps:');
  console.log('  - Use the templates in assets/ to start writing tests');
  console.log('  - Read references/ for best practices');
  console.log('  - Run scripts/debug-selector.js to test selectors');
}

main().catch(console.error);
