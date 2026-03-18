# Claude Code Skills Library

A collection of production-ready skills for Claude Code and agentic coding systems. Each skill follows best practices from [Anthropic's skills guide](https://x.com/trq212/status/2033949937936085378).

## What Are Skills?

Skills are specialized knowledge modules that help AI agents perform specific tasks better. They're not just markdown files - they're folders containing:
- **Instructions** (skill.md) - When and how to use the skill
- **References** - Detailed guides on specific topics
- **Scripts** - Executable helper utilities
- **Assets** - Templates and examples
- **Config** - Setup and preferences

## Available Skills

### 1. Library & API Reference

**playwright-best-practices** ⭐
- Robust selectors, waiting strategies, error handling
- Anti-flake patterns for reliable automation
- Helper scripts for session management, debugging
- Full folder structure with scripts/, references/, assets/
- [View skill →](./playwright-best-practices/)

**react-hooks-guide**
- When to use which hook, dependency array gotchas
- Custom hook patterns, performance optimization
- Common mistakes with examples
- [View skill →](./react-hooks-guide/)

### 2. Product Verification

**api-test-driver**
- Generate and run API test scenarios
- Proper setup/teardown, comprehensive validation
- Tests endpoints, handles auth, checks error cases
- [View skill →](./api-test-driver/)

### 3. Data Fetching & Analysis

**log-analyzer**
- Parse logs, find error patterns, correlate events
- Handles structured and unstructured logs
- Anomaly detection, metrics extraction
- [View skill →](./log-analyzer/)

### 4. Business Process & Automation

**pr-description-generator**
- Analyze git diff, generate comprehensive PR description
- Includes: summary, testing notes, breaking changes
- Consistent formatting across team
- [View skill →](./pr-description-generator/)

### 5. Code Scaffolding & Templates

**api-endpoint-scaffold**
- Generate API endpoints with validation, error handling, tests
- Supports REST and GraphQL with customizable templates
- OpenAPI documentation auto-generated
- [View skill →](./api-endpoint-scaffold/)

### 6. Code Quality & Review

**code-review-adversarial**
- Spawn fresh-eyes agent to critique code
- Multi-angle review (security, performance, correctness)
- Find edge cases you missed
- Iterative improvement until quality is high
- [View skill →](./code-review-adversarial/)

### 7. CI/CD & Deployment

**github-actions-debugger**
- Debug failed workflows systematically
- Common issues & fixes (timeouts, caching, permissions)
- Workflow optimization strategies
- [View skill →](./github-actions-debugger/)

### 8. Runbooks

**incident-response**
- Systematic incident investigation workflow
- Takes symptoms, runs investigation, produces report
- Includes root cause analysis and remediation steps
- [View skill →](./incident-response/)

## Installation

### Option 1: Clone specific skill

```bash
# Add to your project's .claude/skills/ directory
cd /your/project/.claude/skills/
git clone --depth 1 --filter=blob:none --sparse \
  https://github.com/sngeth/claude-skills-library
cd claude-skills-library
git sparse-checkout set playwright-best-practices
```

### Option 2: Clone entire library

```bash
# Clone all skills
cd /your/project/.claude/skills/
git clone https://github.com/sngeth/claude-skills-library
```

### Option 3: Copy manually

Download the skill folder you want and place it in `.claude/skills/` in your project.

## Usage

Once installed, skills are automatically available to your Claude Code agent. The agent will use them when relevant based on the skill's description.

### Example

```
You: "Help me write a Playwright script to scrape a website"
Agent: [Uses playwright-best-practices skill]
       "I'll help you create a robust Playwright scraper.
        Based on best practices, let's use these patterns..."
```

## Skill Structure

Each skill follows this pattern:

```
skill-name/
├── skill.md                 # Main entry point
│   ├── Frontmatter         # Name, description (for triggering)
│   ├── When to Use         # Clear triggering conditions
│   ├── Quick Start         # Get started fast
│   └── Gotchas            # Common mistakes with examples
├── config.json             # Setup configuration
├── references/             # Detailed guides (progressive disclosure)
│   ├── topic-1.md
│   └── topic-2.md
├── scripts/                # Helper utilities
│   ├── setup.js
│   └── helper.js
└── assets/                 # Templates and examples
    └── template.js
```

## Best Practices

Following [Anthropic's research](https://x.com/trq212/status/2033949937936085378), these skills:

✅ **Focus on gotchas** - Common failure modes with clear examples
✅ **Progressive disclosure** - Overview → details only when needed
✅ **Include scripts** - Composable helper utilities
✅ **Store setup state** - config.json tracks installation
✅ **Provide templates** - Ready-to-use starting points
✅ **Clear descriptions** - AI knows when to trigger the skill

## Contributing

Want to add a skill? Follow the pattern:

1. Create folder with skill-name
2. Add `skill.md` with frontmatter (name + description)
3. Include gotchas section with anti-patterns
4. Add references/, scripts/, assets/ as needed
5. Create `config.json` for setup state
6. Test that description triggers appropriately

See existing skills for examples.

## Skill Categories

Based on Anthropic's taxonomy:

1. **Library & API Reference** - How to use frameworks/libraries correctly
2. **Product Verification** - Testing and validation strategies
3. **Data Fetching & Analysis** - Querying and analyzing data
4. **Business Process** - Team workflows and automation
5. **Code Scaffolding** - Templates and boilerplate
6. **Code Quality** - Review and quality enforcement
7. **CI/CD & Deployment** - Build and deploy automation
8. **Runbooks** - Debugging and incident response
9. **Infrastructure** - Ops and resource management

## License

MIT - Use these skills freely in your projects.

## Credits

Skills designed following [Anthropic's best practices for Claude Code](https://x.com/trq212/status/2033949937936085378).

Created by [@sngeth](https://github.com/sngeth)
