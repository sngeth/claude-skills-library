---
name: incident-response
description: Systematic incident investigation workflow. Takes symptoms (alerts, errors), runs investigation, produces structured report with root cause and remediation.
---

# Incident Response

Systematic approach to investigating and resolving production incidents.

## When to Use

Use this skill when:
- Production is down or degraded
- Alerts are firing
- Users reporting issues
- Unusual errors or behavior
- Post-mortem investigation

## Investigation Workflow

### 1. Gather Context
- What's the symptom? (error, slowness, outage)
- When did it start?
- What changed recently? (deploys, config, traffic)
- Scope of impact? (all users, specific features, regions)

### 2. Check Common Suspects
- Recent deployments
- Infrastructure changes
- Traffic spikes
- Dependency failures (databases, APIs, queues)
- Resource exhaustion (memory, CPU, disk)

### 3. Collect Evidence
- Error logs
- Metrics/graphs
- Trace IDs
- Database slow query logs
- Network traffic

### 4. Form Hypothesis
- Based on evidence, what's the likely cause?
- What would we expect to see if this is correct?
- How can we test this hypothesis?

### 5. Test & Validate
- Check prediction against data
- Look for contradictions
- Refine or reject hypothesis

### 6. Remediate
- Immediate fix (rollback, restart, scale up)
- Verify resolution
- Monitor for recurrence

### 7. Document
- Timeline of events
- Root cause
- Resolution steps
- Follow-up actions

## Gotchas

### Don't skip the timeline
❌ **Bad**: Jump to fixing without understanding when
✅ **Good**: Build precise timeline of what changed when

**Why**: Correlation helps find causation

### Don't assume recent deploy is the cause
❌ **Bad**: Always blame the last deploy
✅ **Good**: Check if timing actually aligns

**Why**: Could be unrelated change (config, traffic, dependency)

### Don't fix without understanding
❌ **Bad**: "It's fixed now" without knowing why it broke
✅ **Good**: Identify root cause before declaring resolved

**Why**: Will happen again

### Don't forget to check dependencies
❌ **Bad**: Only look at your own service
✅ **Good**: Check databases, APIs, queues, DNS

**Why**: Most outages are dependency failures

### Don't skip verification
❌ **Bad**: Apply fix and assume it worked
✅ **Good**: Monitor metrics to confirm recovery

**Why**: Fix might not work or partially work

### Don't forget follow-up
❌ **Bad**: Resolve incident and move on
✅ **Good**: Schedule post-mortem, create action items

**Why**: Prevent recurrence

## Investigation Templates

See `references/` for checklists:
- `slow-api-runbook.md` - API response time degradation
- `database-runbook.md` - Database connection/query issues
- `memory-leak-runbook.md` - Memory exhaustion
- `5xx-errors-runbook.md` - Server error spike

## Tools & Commands

Common investigation commands in `scripts/`:
- `check-recent-deploys.sh` - List recent deployments
- `check-error-rate.sh` - Query error rate from logs
- `check-resource-usage.sh` - CPU/memory/disk usage
- `trace-request.sh` - Follow request through services
- `compare-metrics.sh` - Before/after comparison

## Incident Report Template

```markdown
# Incident Report - [Brief Description]

## Summary
One-line description of what happened

## Impact
- Duration: Start time → End time
- Affected users: % or count
- Severity: Critical/High/Medium/Low

## Timeline (all times UTC)
- 10:23: Alert fired: High error rate on /api/checkout
- 10:24: On-call engineer notified
- 10:25: Confirmed 500 errors in logs, database connection timeouts
- 10:27: Identified database connection pool exhaustion
- 10:30: Restarted application servers
- 10:32: Error rate returned to normal
- 10:35: Monitoring confirmed resolution

## Root Cause
Database connection pool size (10 connections) insufficient for traffic spike.
Traffic increased 3x due to promotional email sent at 10:20.

## Resolution
1. Immediate: Restarted app servers to clear stuck connections
2. Short-term: Increased connection pool to 50
3. Long-term: Implement connection pool monitoring alerts

## Lessons Learned
### What Went Well
- Alert detected issue quickly (1 min)
- Fast diagnosis (8 min to root cause)

### What Went Wrong
- No alerting on connection pool usage
- Connection pool size not scaled with traffic expectations

## Action Items
- [ ] Add connection pool usage alerts (@engineer, by 2026-03-20)
- [ ] Review connection pool settings for all services (@team, by 2026-03-25)
- [ ] Add load testing for email campaigns (@qa, by 2026-04-01)
```

## Progressive Disclosure

- `references/runbook-template.md` - Template for service-specific runbooks
- `references/common-causes.md` - Frequent root causes by symptom
- `references/investigation-checklist.md` - Don't-forget checklist
- `scripts/gather-context.sh` - Automated context collection
- `assets/incident-report-template.md` - Report format

## Configuration

`config.json` controls:
- Log locations
- Metrics endpoints
- Alert webhook URLs
- Escalation contacts
- SLA definitions

## Integration

Combines with:
- **log-analyzer** - Parse logs for errors
- **database-recovery** - Database-specific issues
- **github-actions-debugger** - CI/CD related incidents
- **metrics-dashboard** - Visualize impact
