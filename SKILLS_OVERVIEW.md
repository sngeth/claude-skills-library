# Skills Overview

Complete coverage of all 9 skill categories from [Anthropic's guide](https://x.com/trq212/status/2033949937936085378).

## 📚 Category 1: Library & API Reference
**Explain how to correctly use libraries, CLIs, or SDKs**

- **playwright-best-practices** ⭐ (Most complete)
  - Selectors, waiting, error handling, anti-flake patterns
  - Full structure: scripts/, references/, assets/, config.json
  
- **react-hooks-guide**
  - Hook selection, dependency arrays, custom hooks, performance

## ✅ Category 2: Product Verification
**Test and verify that code is working**

- **api-test-driver**
  - Generate/run API tests with setup/teardown
  - Validates responses, handles auth, error cases

## 📊 Category 3: Data Fetching & Analysis
**Connect to data and monitoring stacks**

- **log-analyzer**
  - Parse logs, find patterns, correlate events
  - Anomaly detection, metrics extraction

## 🤖 Category 4: Business Process & Team Automation
**Automate repetitive workflows**

- **pr-description-generator**
  - Analyze git diff → comprehensive PR description
  - Summary, testing notes, breaking changes

## 🏗️ Category 5: Code Scaffolding & Templates
**Generate framework boilerplate**

- **api-endpoint-scaffold**
  - Generate REST/GraphQL endpoints
  - Includes validation, error handling, tests, docs

## 🔍 Category 6: Code Quality & Review
**Enforce code quality**

- **code-review-adversarial**
  - Fresh-eyes code review from multiple angles
  - Security, performance, correctness, maintainability

## 🚀 Category 7: CI/CD & Deployment
**Build, deploy, and manage releases**

- **github-actions-debugger**
  - Debug failed workflows
  - Common fixes: timeouts, caching, permissions

## 📖 Category 8: Runbooks
**Investigation and incident response**

- **incident-response**
  - Systematic incident investigation workflow
  - Symptom → investigation → root cause → remediation

## 🏢 Category 9: Infrastructure Operations
*(Not yet implemented - can add kubernetes-troubleshooter, cost-optimization)*

---

## Skill Patterns

Every skill follows best practices:

✅ **Frontmatter** - Name + description for triggering
✅ **Gotchas Section** - Anti-patterns with examples
✅ **Progressive Disclosure** - Overview → detailed references
✅ **Helper Scripts** - Composable utilities
✅ **Templates** - Ready-to-use starting points
✅ **Configuration** - Setup state tracking

## File Structure Example

```
skill-name/
├── skill.md              # Main entry, gotchas
├── config.json           # Setup configuration
├── references/           # Detailed guides
│   └── topic.md
├── scripts/              # Helper utilities
│   └── helper.js
└── assets/               # Templates
    └── template.js
```

## Usage

Skills trigger automatically when relevant. Example:

```
Developer: "Help me write a Playwright script"
→ Uses: playwright-best-practices

Developer: "Debug this failing GitHub Action"
→ Uses: github-actions-debugger

Developer: "Production is down with 500 errors"
→ Uses: incident-response + log-analyzer
```

## Statistics

- **9 skills** across **8 categories** (9th category reserved for future)
- **8 markdown files** (skill documentation)
- **3 JavaScript files** (helper scripts)
- **2 JSON configs** (setup configuration)
- **~2,500 lines** of documentation and code
