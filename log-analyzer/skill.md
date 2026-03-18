---
name: log-analyzer
description: Parse logs, find error patterns, correlate events, identify anomalies. Handles structured and unstructured logs from various sources.
---

# Log Analyzer

Systematically analyze logs to find patterns, correlate events, and identify root causes.

## When to Use

Use this skill when:
- Debugging production issues
- Investigating errors or anomalies
- Analyzing application behavior
- Finding performance bottlenecks
- Correlating events across services

## Quick Start

```bash
# Analyze log file
node scripts/analyze.js app.log

# Find errors in last hour
node scripts/analyze.js --since="1h" --level=error

# Correlate by request ID
node scripts/correlate.js --request-id=abc123

# Find patterns
node scripts/pattern-detection.js logs/
```

## Common Patterns

### Error Rate Spike
```bash
# Detect sudden increase in errors
node scripts/detect-spike.js --metric=errors --threshold=2x
```

### Slow Query Detection
```bash
# Find queries taking >1s
node scripts/slow-queries.js --threshold=1000ms
```

### Request Correlation
```bash
# Trace request through microservices
node scripts/trace-request.js --id=req_abc123
```

## Gotchas

### Don't analyze without time bounds
❌ **Bad**: Analyze entire 100GB log file
✅ **Good**: Filter to relevant time window first

**Why**: Massive files cause memory issues and slow analysis

### Don't ignore log structure
❌ **Bad**: Treat all logs as plain text
✅ **Good**: Parse JSON/structured logs properly

**Why**: Structured data enables better filtering and analysis

### Don't miss multi-line errors
❌ **Bad**: Match only first line of stack trace
✅ **Good**: Group multi-line log entries

**Why**: Incomplete error context

### Don't forget timezone conversion
❌ **Bad**: Compare UTC logs with local time incident
✅ **Good**: Normalize all timestamps to same timezone

**Why**: Off-by-hours errors in correlation

### Don't analyze in isolation
❌ **Bad**: Look at single service logs only
✅ **Good**: Correlate across all related services

**Why**: Root cause often in different service

### Don't skip sampling for huge logs
❌ **Bad**: Try to process TB of logs locally
✅ **Good**: Sample or use distributed processing

**Why**: Performance and resource limits

## Analysis Types

### Pattern Detection
- Error signatures (stack traces, error codes)
- Common request paths
- Repeated warnings
- Anomalous user agents

### Correlation
- By request/trace ID
- By user ID
- By timestamp proximity
- By error type

### Metrics Extraction
- Request rates
- Error rates
- Response times (p50, p95, p99)
- Resource usage

### Anomaly Detection
- Unusual error rates
- Abnormal patterns
- Missing expected events
- Timing violations

## Progressive Disclosure

- `references/log-formats.md` - Common log formats and parsing
- `references/regex-patterns.md` - Useful regex for log parsing
- `references/correlation-strategies.md` - How to correlate events
- `scripts/analyze.js` - Main analysis tool
- `scripts/correlate.js` - Event correlation
- `scripts/pattern-detection.js` - Find recurring patterns
- `assets/query-templates.md` - Common analysis queries

## Configuration

`config.json` controls:
- Log format (JSON, plain text, syslog)
- Timestamp format
- Field mappings
- Sampling rate
- Output format

## Example Output

```
Log Analysis Report - app.log
Time range: 2026-03-18 10:00 - 12:00 (2 hours)

📊 Summary:
  Total entries: 145,823
  Errors: 234 (0.16%)
  Warnings: 1,456 (1.0%)
  Unique request IDs: 12,456

🔥 Error Spike Detected:
  11:23 - 11:28: 156 errors (5 minutes)
  Normal rate: ~2 errors/min
  Spike rate: 31 errors/min (15.5x increase)

❌ Top Errors:
  1. DatabaseConnectionError: 89 occurrences
     - Peak: 11:25 (34 errors/min)
     - Affected: 76 unique users
     - Sample: ERROR [11:25:43] Connection timeout to db-primary

  2. ValidationError: 67 occurrences
     - Pattern: Missing required field 'email'
     - First seen: 11:23:15
     - Related endpoint: POST /api/users

🔗 Correlated Events (Request: req_abc123):
  11:24:12.123 [API Gateway] Received POST /api/users
  11:24:12.145 [Auth Service] Token validated for user_456
  11:24:12.156 [User Service] Creating user...
  11:24:12.167 [Database] Connection attempt 1 failed
  11:24:12.678 [Database] Connection attempt 2 failed
  11:24:13.189 [Database] Connection attempt 3 failed
  11:24:13.190 [User Service] ERROR: Database unavailable
  11:24:13.191 [API Gateway] Returned 503 Service Unavailable

💡 Recommendations:
  - Database connection pool exhausted at 11:23
  - Check database server health around that time
  - Review connection pool configuration
  - Consider adding circuit breaker
```

## Integration

Combines with:
- **incident-response** - Root cause analysis
- **metrics-dashboard** - Correlate logs with metrics
- **database-recovery** - Identify database issues
