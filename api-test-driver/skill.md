---
name: api-test-driver
description: Generate and run API test scenarios with proper setup/teardown. Tests endpoints, validates responses, handles auth, checks error cases.
---

# API Test Driver

Systematically test API endpoints with proper setup, teardown, and comprehensive validation.

## When to Use

Use this skill when:
- Testing REST/GraphQL APIs
- Validating API contracts
- Writing integration tests
- Debugging API behavior
- Setting up CI test suites

## Quick Start

```bash
# Run all tests
node scripts/run-tests.js

# Test specific endpoint
node scripts/test-endpoint.js /api/users

# Generate test from OpenAPI spec
node scripts/generate-from-spec.js openapi.yaml
```

## Test Structure

```javascript
// Example test
{
  name: "Create user - success",
  setup: async () => {
    // Clean database, create test data
  },
  request: {
    method: "POST",
    url: "/api/users",
    headers: { "Authorization": "Bearer token" },
    body: { name: "Test User", email: "test@example.com" }
  },
  assertions: {
    status: 201,
    body: {
      id: expect.any(String),
      name: "Test User",
      email: "test@example.com"
    },
    headers: {
      "content-type": "application/json"
    }
  },
  teardown: async (response) => {
    // Cleanup created user
  }
}
```

## Gotchas

### Don't skip cleanup
❌ **Bad**: Tests leave data in database
✅ **Good**: Always cleanup in teardown, even on failure

**Why**: Polluted state causes flaky tests

### Don't use production credentials
❌ **Bad**: Testing against production API
✅ **Good**: Use test environment with test credentials

**Why**: Risk of data corruption, rate limiting

### Don't ignore error cases
❌ **Bad**: Only test happy path
✅ **Good**: Test 4xx/5xx responses, validation errors, edge cases

**Why**: Most bugs are in error handling

### Don't make tests order-dependent
❌ **Bad**: Test B depends on data from Test A
✅ **Good**: Each test is independent with own setup

**Why**: Tests fail when run in isolation or parallel

### Don't hardcode IDs
❌ **Bad**: `GET /api/users/123`
✅ **Good**: Create user, use returned ID

**Why**: IDs change between environments

### Don't skip response validation
❌ **Bad**: Just check status code
✅ **Good**: Validate response schema, types, values

**Why**: API can return 200 with wrong data

## Test Categories

### Happy Path Tests
- Valid inputs
- Expected responses
- Successful operations

### Error Case Tests
- Invalid inputs (malformed, wrong types)
- Missing required fields
- Unauthorized requests
- Not found scenarios

### Edge Case Tests
- Boundary values (min/max)
- Empty arrays/objects
- Very long strings
- Special characters
- Concurrent requests

### Integration Tests
- Multiple endpoints together
- State changes across requests
- Transaction rollbacks
- Cache invalidation

## Progressive Disclosure

- `references/assertion-patterns.md` - Common validation patterns
- `references/auth-strategies.md` - Handling different auth types
- `references/mock-data.md` - Generating test data
- `scripts/run-tests.js` - Test runner
- `scripts/generate-from-spec.js` - Auto-generate from OpenAPI
- `assets/test-template.js` - Starter template

## Configuration

`config.json` controls:
- Base URL for API
- Default headers
- Timeout settings
- Retry configuration
- Test data location

## Example Output

```
API Test Suite - /api/users

✓ Create user - success (245ms)
✓ Create user - missing email (123ms)
✓ Get user - success (89ms)
✓ Get user - not found (76ms)
✓ Update user - success (198ms)
✗ Update user - concurrent modification (234ms)
  Expected: 409 Conflict
  Received: 200 OK

✓ Delete user - success (145ms)

Results: 6 passed, 1 failed, 7 total
Time: 1.2s
```

## Integration

Combines with:
- **code-review-adversarial** - Review test coverage
- **github-actions-debugger** - Debug CI test failures
- **incident-response** - Reproduce production issues
