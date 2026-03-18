---
name: code-review-adversarial
description: Spawn fresh-eyes agent to critique code, find edge cases, suggest improvements. Reviews from security, performance, maintainability angles.
---

# Adversarial Code Review

Spawns a fresh agent to review code with critical eyes, finding edge cases and suggesting improvements you might have missed.

## When to Use

Use this skill:
- Before submitting pull requests
- After implementing complex features
- When debugging subtle bugs
- For security-critical code
- To learn better patterns

## How It Works

1. **Spawns fresh agent** - No context bias from implementation
2. **Multi-angle review** - Security, performance, maintainability, correctness
3. **Finds edge cases** - Inputs/states you didn't test
4. **Suggests improvements** - Better patterns, libraries, approaches
5. **Iterates** - Can fix issues and re-review until quality is high

## Usage

```bash
# Review specific files
node scripts/review.js path/to/file.js

# Review git diff
node scripts/review-diff.js

# Review with specific focus
node scripts/review.js --focus=security path/to/auth.js
```

## Review Angles

The reviewer checks from multiple perspectives (see `references/review-angles.md`):

1. **Security** - SQL injection, XSS, auth bypasses, secrets in code
2. **Performance** - N+1 queries, unnecessary re-renders, memory leaks
3. **Correctness** - Edge cases, race conditions, off-by-one errors
4. **Maintainability** - Code clarity, naming, comments, patterns
5. **Testing** - Untested paths, missing assertions, flaky tests

## Gotchas

### Don't review too much code at once
❌ **Bad**: Review entire codebase
✅ **Good**: Review specific feature or changed files

**Why**: Better signal-to-noise ratio, more actionable feedback

### Don't just accept all suggestions
❌ **Bad**: Blindly implement every suggestion
✅ **Good**: Evaluate trade-offs, ask clarifying questions

**Why**: Some suggestions may not fit your context

### Don't skip the iteration
❌ **Bad**: One-shot review, move on
✅ **Good**: Fix issues, re-review until findings degrade to nitpicks

**Why**: Ensures high quality, catches bugs introduced by fixes

### Don't ignore patterns
❌ **Bad**: Fix this instance only
✅ **Good**: Search for similar patterns across codebase

**Why**: Same bug likely exists elsewhere

### Don't review in isolation
❌ **Bad**: Review code without understanding requirements
✅ **Good**: Include context about what the code should do

**Why**: Can't find logic bugs without knowing expected behavior

## Progressive Disclosure

- `references/review-angles.md` - Detailed checklist for each angle
- `references/common-bugs.md` - Catalog of frequently missed bugs
- `scripts/review.js` - Main review script
- `scripts/review-diff.js` - Review only changed code
- `assets/review-template.md` - Format for review output

## Configuration

Edit `config.json` to customize:
- Review depth (quick/thorough/exhaustive)
- Focus areas (security/performance/all)
- Strictness level
- Auto-fix preferences

## Example Output

```
🔍 Adversarial Code Review - auth.js

⚠️  SECURITY - High Priority
Line 45: SQL query uses string interpolation
  Risk: SQL injection vulnerability
  Fix: Use parameterized queries
  Example: db.query('SELECT * FROM users WHERE id = ?', [userId])

⚠️  CORRECTNESS - Medium Priority
Line 78: Race condition in token validation
  Edge case: Token expires between check and use
  Fix: Use atomic check-and-set operation

💡 PERFORMANCE - Low Priority
Line 120: N+1 query in user lookup loop
  Impact: 100 users = 101 queries
  Fix: Use JOIN or batch lookup

✅ No issues found in: error handling, input validation, logging
```

## Best Practices

1. **Review early** - Catch issues before they compound
2. **Iterate** - Fix and re-review until clean
3. **Learn patterns** - Study suggestions to improve future code
4. **Automate** - Run on pre-commit hook or CI
5. **Balance** - Don't let perfect be enemy of good

## Integration

Can be combined with other skills:
- **testing-practices** - Generate test cases for found edge cases
- **security-audit** - Deep-dive on security findings
- **performance-profiler** - Measure performance claims
