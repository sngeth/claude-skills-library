---
name: playwright-best-practices
description: Write reliable Playwright automation. Covers selectors, waiting strategies, error handling, and anti-flake patterns. Use for web scraping, testing, or browser automation.
---

# Playwright Best Practices

Expert guidance for writing reliable, maintainable Playwright tests and web automation scripts.

## When to Use

Use this skill when:
- Writing new Playwright test scripts
- Debugging flaky tests
- Automating web interactions
- Scraping dynamic web content
- Setting up browser automation

## Quick Start

For first-time setup, check `config.json` and run the setup script if needed:

```bash
node scripts/setup.js
```

## Core Principles

1. **Use robust selectors** - See `references/selectors.md`
2. **Wait strategically** - See `references/waiting.md`
3. **Handle errors gracefully** - See `references/error-handling.md`
4. **Keep tests deterministic** - See `references/anti-flake.md`

## Common Scripts

The `scripts/` folder contains helper utilities:
- `setup.js` - Install browsers and check configuration
- `debug-selector.js` - Test selector patterns interactively
- `capture-network.js` - Record network traffic for debugging

## Gotchas

### Never use fixed waits
❌ **Bad**: `await page.waitForTimeout(3000)`
✅ **Good**: `await page.waitForSelector('[data-testid="content"]')`

**Why**: Fixed waits make tests slow and unreliable. Use condition-based waits.

### Don't chain .first() without checking visibility
❌ **Bad**: `await page.locator('.item').first().click()`
✅ **Good**: `await page.locator('.item').first().waitFor({ state: 'visible' }); await page.locator('.item').first().click()`

**Why**: The first element might be hidden or not the one you want.

### Avoid overly specific selectors
❌ **Bad**: `div.container > ul.list > li.item:nth-child(3) > span.text`
✅ **Good**: `[data-testid="third-item-text"]`

**Why**: Brittle selectors break when structure changes.

### Handle dynamic content carefully
❌ **Bad**: Assuming content loads instantly
✅ **Good**: Use `waitForLoadState('networkidle')` or specific element checks

**Why**: SPAs load content asynchronously.

### Don't ignore navigation promises
❌ **Bad**: `page.goto(url); await page.click(...)`
✅ **Good**: `await page.goto(url); await page.click(...)`

**Why**: Race conditions cause random failures.

### Use headless mode for CI, headed for debugging
❌ **Bad**: Always running headed locally
✅ **Good**: `const browser = await chromium.launch({ headless: !process.env.DEBUG })`

**Why**: Headed mode is slower but essential for debugging.

### Set reasonable timeouts
❌ **Bad**: Default 30s timeout everywhere
✅ **Good**: Adjust per action: `{ timeout: 60000 }` for goto, `{ timeout: 5000 }` for clicks

**Why**: Prevents false negatives and speeds up valid failures.

### Handle authentication once, reuse session
❌ **Bad**: Login before every test
✅ **Good**: Save authenticated state, reuse it

**Why**: Massive speed improvement. See `scripts/save-session.js`

## Progressive Disclosure

This skill contains:
- `references/` - Detailed guides on selectors, waiting, error handling
- `scripts/` - Executable helper utilities
- `assets/` - Templates and examples
- `config.json` - Setup configuration

Read the specific reference files when you need detailed guidance on a topic.

## File Structure

```
playwright-best-practices/
├── skill.md                    # This file
├── config.json                 # Setup configuration
├── references/
│   ├── selectors.md           # Selector patterns and strategies
│   ├── waiting.md             # Waiting strategies
│   ├── error-handling.md      # Error patterns and recovery
│   └── anti-flake.md          # Making tests reliable
├── scripts/
│   ├── setup.js               # Browser installation and config check
│   ├── debug-selector.js      # Interactive selector testing
│   ├── save-session.js        # Save authenticated session
│   └── capture-network.js     # Network traffic recorder
└── assets/
    ├── test-template.js       # Test file template
    └── scraper-template.js    # Scraper script template
```
