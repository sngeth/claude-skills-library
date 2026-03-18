---
name: github-actions-debugger
description: Debug failed GitHub Actions workflows. Analyzes logs, suggests fixes for common issues like timeouts, caching, permissions.
---

# GitHub Actions Debugger

Systematically debug failed GitHub Actions workflows with common solutions for typical issues.

## When to Use

Use this skill when:
- GitHub Actions workflow fails
- Workflow is slow or timing out
- Cache not working as expected
- Permission/credential issues
- Intermittent failures (flaky tests)

## Quick Diagnosis

```bash
# Check recent workflow runs
gh run list --limit 10

# View failed run logs
gh run view <run-id> --log-failed

# Re-run failed jobs
gh run rerun <run-id> --failed
```

## Common Issues & Fixes

### Issue: Workflow timeout
**Symptoms**: "The job running on runner has exceeded the maximum execution time"

**Fixes**:
- Reduce work (parallel jobs, smaller test suites)
- Increase timeout: `timeout-minutes: 30`
- Use faster runners: `runs-on: ubuntu-latest-4-cores`

### Issue: Cache not working
**Symptoms**: Dependencies reinstalled every run

**Fixes**:
- Check cache key uniqueness
- Verify paths are correct
- Use `restore-keys` for fallback

**Example**:
```yaml
- uses: actions/cache@v3
  with:
    path: ~/.npm
    key: ${{ runner.os }}-node-${{ hashFiles('**/package-lock.json') }}
    restore-keys: |
      ${{ runner.os }}-node-
```

### Issue: Permission denied
**Symptoms**: "Resource not accessible by integration"

**Fixes**:
- Add required permissions to job
- Use PAT instead of GITHUB_TOKEN for sensitive ops

**Example**:
```yaml
permissions:
  contents: write
  pull-requests: write
```

### Issue: Flaky tests
**Symptoms**: Tests pass locally, fail randomly in CI

**Fixes**:
- Increase timeouts
- Add retries with `continue-on-error`
- Fix race conditions in tests
- Use `wait-for-it` for service dependencies

## Gotchas

### Don't use `always()` without condition
❌ **Bad**: `if: always()`
✅ **Good**: `if: failure() && steps.test.outcome == 'failure'`

**Why**: Wastes resources running on cancelled workflows

### Don't hardcode secrets in workflow
❌ **Bad**: `PASSWORD: "my-secret-123"`
✅ **Good**: `PASSWORD: ${{ secrets.DB_PASSWORD }}`

**Why**: Security violation

### Don't skip dependency caching
❌ **Bad**: `npm install` without cache
✅ **Good**: Use `actions/setup-node` with caching

**Why**: Slow, wastes bandwidth

### Don't ignore exit codes
❌ **Bad**: `run: command || true`
✅ **Good**: Fix the command or use `continue-on-error: true`

**Why**: Hides failures

## Progressive Disclosure

- `references/common-errors.md` - Catalog of error messages and fixes
- `references/workflow-optimization.md` - Speed up workflows
- `references/caching-strategies.md` - Effective caching patterns
- `scripts/debug-workflow.sh` - Interactive debugging helper

See skill library for complete details.
