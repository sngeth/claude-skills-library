# Playwright Best Practices Skill

A comprehensive, production-ready skill for Playwright following all best practices from the Anthropic skills article.

## Structure

This skill demonstrates all the patterns mentioned in the article:

### 1. **Progressive Disclosure**
- Main `skill.md` provides overview and gotchas
- `references/` contains detailed guides on specific topics
- Agent reads these files only when needed

### 2. **Gotchas Section**
- Each anti-pattern explained with examples
- Common failure modes documented
- Why the pattern is wrong, not just what to do instead

### 3. **Helper Scripts**
- `scripts/setup.js` - One-time setup and browser installation
- `scripts/save-session.js` - Reusable authentication helper
- Scripts can be composed together

### 4. **Setup Pattern with config.json**
- Stores setup state to avoid re-running
- Can be updated programmatically
- Tracks browser paths and preferences

### 5. **Templates in assets/**
- `scraper-template.js` - Copy-paste starting point
- Includes all best practices built-in
- Ready to customize

### 6. **Memory Pattern**
- Could extend to store commonly used selectors
- Could log successful patterns for reuse
- `${CLAUDE_PLUGIN_DATA}` for persistent storage

## Usage

When an agent uses this skill:

1. **First time**: Runs `setup.js` to install browsers
2. **Writing code**: References `skill.md` for gotchas
3. **Specific questions**: Reads detailed `references/*.md`
4. **Starting new script**: Copies from `assets/scraper-template.js`
5. **Saving session**: Uses `scripts/save-session.js`

## Why This Works

Following the article's principles:

- ✅ **Don't state the obvious** - Focuses on Playwright-specific gotchas, not generic JavaScript
- ✅ **Build a Gotchas section** - 8 specific anti-patterns with explanations
- ✅ **Use file system** - Progressive disclosure through references/
- ✅ **Avoid railroading** - Gives principles, not rigid steps
- ✅ **Think through setup** - config.json pattern for initialization
- ✅ **Store scripts** - Composable helper utilities
- ✅ **Description for model** - Clear when to trigger the skill

## Distribution

This skill is **general-purpose** and can be:
- Checked into any repo's `.claude/skills/`
- Published to a Claude Code plugin marketplace
- Shared with teams working on web automation
- Extended with company-specific patterns

## Extending

To customize for your org:

1. Add company-specific selectors to `references/selectors.md`
2. Add helper scripts for your sites to `scripts/`
3. Update `assets/` templates with your patterns
4. Add `references/company-patterns.md` for internal best practices
5. Store frequently-used selectors in skill data directory
