# Selector Strategies

## Priority Order (Best to Worst)

### 1. Test IDs (Best)
```javascript
await page.locator('[data-testid="submit-button"]').click()
```
**Pros**: Semantic, resilient to UI changes
**Cons**: Requires adding to HTML

### 2. ARIA Labels
```javascript
await page.locator('[aria-label="Close dialog"]').click()
```
**Pros**: Semantic, good for accessibility
**Cons**: May not exist on all elements

### 3. Role + Name
```javascript
await page.getByRole('button', { name: 'Submit' }).click()
```
**Pros**: Semantic, readable
**Cons**: Breaks if text changes

### 4. Placeholder/Label Text
```javascript
await page.getByPlaceholder('Enter email').fill('user@example.com')
await page.getByLabel('Password').fill('secret')
```
**Pros**: Intuitive, matches user perspective
**Cons**: Breaks with text changes

### 5. Text Content (Use Sparingly)
```javascript
await page.getByText('Click here').click()
```
**Pros**: Easy to write
**Cons**: Fragile, breaks with copy changes

### 6. CSS Selectors (Last Resort)
```javascript
await page.locator('.modal-dialog .primary-button').click()
```
**Pros**: Works anywhere
**Cons**: Brittle, breaks with style refactors

## Anti-Patterns

❌ **nth-child selectors**
```javascript
// Bad - breaks when order changes
await page.locator('.list-item:nth-child(3)').click()
```

❌ **Too specific CSS**
```javascript
// Bad - fragile
await page.locator('div.container > div.row > div.col > button.btn-primary').click()
```

❌ **XPath**
```javascript
// Bad - hard to read and maintain
await page.locator('//div[@class="modal"]//button[text()="OK"]').click()
```

## Finding Elements

### Multiple Selectors (Fallback Pattern)
```javascript
const selectors = [
  '[data-testid="submit"]',
  '[aria-label="Submit form"]',
  'button:has-text("Submit")',
  '.submit-button'
]

for (const selector of selectors) {
  const element = page.locator(selector)
  if (await element.isVisible({ timeout: 2000 })) {
    await element.click()
    break
  }
}
```

### Filter by State
```javascript
// Get visible buttons only
await page.locator('button').filter({ hasText: 'Submit' })
  .filter({ has: page.locator('.active') }).click()
```

### Combine Strategies
```javascript
// Find by role, then filter by text
await page.getByRole('button').filter({ hasText: /submit/i }).click()
```

## Dynamic Content

### Wait for specific element
```javascript
await page.locator('[data-testid="results"]').waitFor({ state: 'visible' })
```

### Wait for count
```javascript
await page.locator('.result-item').count() >= 10
```

### Wait for specific content
```javascript
await page.locator('[data-testid="status"]').waitFor({
  state: 'visible',
  timeout: 10000
})
await expect(page.locator('[data-testid="status"]')).toContainText('Complete')
```
