---
name: pr-description-generator
description: Analyzes git diff and generates comprehensive PR description with summary, testing notes, breaking changes, and review guidance.
---

# PR Description Generator

Automatically generates high-quality pull request descriptions by analyzing your changes.

## When to Use

Use this skill when:
- Creating a new pull request
- Your PR description is empty or vague
- You want consistent PR formatting
- Reviewing complex changes

## What It Generates

A complete PR description including:
- **Summary** - What changed and why
- **Changes** - Categorized list (features, fixes, refactors)
- **Testing** - How to test/verify the changes
- **Breaking Changes** - API changes that affect users
- **Review Notes** - Areas needing extra attention
- **Screenshots** - Checklist for UI changes

## Usage

```bash
# Generate from current branch
node scripts/generate.js

# Generate and copy to clipboard
node scripts/generate.js --copy

# Generate for specific commit range
node scripts/generate.js main..feature-branch

# Dry run (print only, don't update PR)
node scripts/generate.js --dry-run
```

## Template Structure

See `assets/pr-template.md` for the template. Customize sections in `config.json`.

## Gotchas

### Don't generate for every tiny change
❌ **Bad**: "Fixed typo" → 5 paragraph description
✅ **Good**: Simple changes get simple descriptions

**Why**: Overhead isn't worth it for trivial PRs

### Don't skip manual review
❌ **Bad**: Auto-generate and submit without reading
✅ **Good**: Review generated description, add context

**Why**: AI doesn't know business context or motivations

### Don't omit testing instructions
❌ **Bad**: Description without "How to test"
✅ **Good**: Clear steps to verify the changes

**Why**: Reviewers need to know how to validate

### Don't forget breaking changes
❌ **Bad**: API changes buried in diff
✅ **Good**: Call out breaking changes prominently

**Why**: Prevents surprises for library users

### Don't ignore related issues
❌ **Bad**: No link to tracking issue
✅ **Good**: "Fixes #123" or "Related to #456"

**Why**: Connects code to context

## Configuration

Edit `config.json` to customize:
- Included sections
- Verbosity level
- Template style
- Auto-linking patterns

## Example Output

```markdown
## Summary

Adds rate limiting to API endpoints to prevent abuse. Implements token bucket algorithm with Redis backend for distributed rate limiting across instances.

## Changes

### Features
- ✨ Add rate limiting middleware with configurable limits
- ✨ Redis-backed rate limit store for multi-instance support
- ✨ Per-endpoint and per-user rate limit configuration

### Infrastructure
- 🔧 Add Redis connection pool
- 🔧 Add rate limit configuration to environment variables

### Tests
- ✅ Add rate limiting unit tests
- ✅ Add integration tests for distributed scenarios

## Breaking Changes

None - this is purely additive.

## Testing

1. Start Redis: `docker-compose up redis`
2. Run server: `npm start`
3. Make requests: `curl http://localhost:3000/api/endpoint`
4. Verify rate limit headers in response
5. Exceed limit and verify 429 status

## Review Notes

- **Redis connection handling** - Please review error handling in `src/redis-client.js`
- **Rate limit configuration** - Check if default limits in `config.js` are appropriate
- **Performance impact** - Redis calls add ~2ms per request

## Screenshots

N/A - Backend only

---

Fixes #234
Related to #189

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

## Progressive Disclosure

- `references/pr-best-practices.md` - What makes a good PR description
- `assets/pr-template.md` - Customizable template
- `scripts/generate.js` - Main generation script
- `scripts/update-pr.js` - Updates existing PR via GitHub API

## Integration

Works with:
- **github-actions-debugger** - Link to failed CI runs
- **changelog-generator** - Consistent change categorization
- **code-review-adversarial** - Include review findings
