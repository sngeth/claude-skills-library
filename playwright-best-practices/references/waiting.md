# Waiting Strategies

## The Golden Rule

**Never use `waitForTimeout()` except for debugging**

## Navigation Waits

### Basic navigation
```javascript
await page.goto(url, { waitUntil: 'networkidle' })
```

Wait options:
- `load` - DOM loaded (fast, may miss dynamic content)
- `domcontentloaded` - DOM ready (faster, good for SPAs)
- `networkidle` - No network activity for 500ms (slower, most reliable)

### Navigation with action
```javascript
await Promise.all([
  page.waitForNavigation({ waitUntil: 'networkidle' }),
  page.click('[data-testid="submit"]')
])
```

## Element Waits

### Wait for visibility
```javascript
await page.locator('[data-testid="modal"]').waitFor({ state: 'visible' })
```

### Wait for specific state
```javascript
await page.locator('[data-testid="button"]').waitFor({
  state: 'visible',
  timeout: 5000
})
```

States:
- `attached` - In DOM
- `detached` - Not in DOM
- `visible` - Visible and not hidden
- `hidden` - Not visible

### Wait for condition
```javascript
await page.waitForFunction(() => {
  return document.querySelectorAll('.item').length >= 10
})
```

## Auto-Waiting

Playwright auto-waits for most actions. These don't need manual waits:
- `click()` - waits for element to be visible and enabled
- `fill()` - waits for element to be visible
- `selectOption()` - waits for element

## Custom Waits

### Wait for API response
```javascript
const responsePromise = page.waitForResponse(
  response => response.url().includes('/api/data') && response.status() === 200
)
await page.click('[data-testid="load-more"]')
const response = await responsePromise
const data = await response.json()
```

### Wait for request
```javascript
const requestPromise = page.waitForRequest(request =>
  request.url().includes('/api/submit')
)
await page.click('[data-testid="submit"]')
await requestPromise
```

### Wait for multiple conditions
```javascript
await Promise.all([
  page.waitForSelector('[data-testid="success"]'),
  page.waitForResponse(r => r.url().includes('/api/confirm')),
  page.waitForLoadState('networkidle')
])
```

## Polling Pattern

For complex conditions:
```javascript
async function waitForCondition(page, checkFn, timeout = 10000) {
  const start = Date.now()
  while (Date.now() - start < timeout) {
    if (await checkFn(page)) return true
    await page.waitForTimeout(100)
  }
  throw new Error('Condition not met within timeout')
}

await waitForCondition(page, async (p) => {
  const count = await p.locator('.item').count()
  const visible = await p.locator('.loading').isHidden()
  return count > 5 && visible
})
```

## Common Patterns

### Wait for loading to disappear
```javascript
await page.locator('[data-testid="loading"]').waitFor({ state: 'hidden' })
```

### Wait for specific count
```javascript
await page.waitForFunction(() => {
  return document.querySelectorAll('[data-testid="item"]').length === 20
})
```

### Retry pattern
```javascript
let attempts = 0
while (attempts < 3) {
  try {
    await page.locator('[data-testid="submit"]').click({ timeout: 5000 })
    break
  } catch (e) {
    attempts++
    if (attempts === 3) throw e
    await page.waitForTimeout(1000)
  }
}
```
