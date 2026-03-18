---
name: react-hooks-guide
description: React Hooks best practices. When to use which hook, dependency array gotchas, custom hook patterns, performance optimization.
---

# React Hooks Guide

Comprehensive guide to using React Hooks correctly and avoiding common pitfalls.

## When to Use

Use this skill when:
- Writing React components with hooks
- Debugging infinite re-renders
- Optimizing React performance
- Creating custom hooks
- Migrating from class components

## Quick Reference

See `references/hooks-cheatsheet.md` for a quick comparison of all hooks.

## Common Hooks

### useState
```javascript
const [count, setCount] = useState(0)
// Good: Functional updates for derived state
setCount(prev => prev + 1)
```

### useEffect
```javascript
useEffect(() => {
  // Good: Cleanup function
  const timer = setInterval(() => {}, 1000)
  return () => clearInterval(timer)
}, []) // Good: Empty array = run once
```

### useMemo
```javascript
// Good: Memoize expensive calculations
const expensiveResult = useMemo(() => {
  return heavyComputation(data)
}, [data])
```

### useCallback
```javascript
// Good: Stable function reference
const handleClick = useCallback(() => {
  doSomething(id)
}, [id])
```

## Gotchas

### Missing dependencies in useEffect
❌ **Bad**: `useEffect(() => { console.log(count) }, [])`
✅ **Good**: `useEffect(() => { console.log(count) }, [count])`

**Why**: Stale closures - you'll see old values

### Unnecessary useMemo/useCallback
❌ **Bad**: Wrapping every value/function
✅ **Good**: Only for expensive operations or child props

**Why**: Premature optimization - adds complexity for no benefit

### setState in render
❌ **Bad**: `if (something) setState(value)`
✅ **Good**: Use `useEffect` or derived state

**Why**: Causes infinite re-renders

### Object/array as useEffect dependency
❌ **Bad**: `useEffect(() => {}, [{ id: 1 }])`
✅ **Good**: `useEffect(() => {}, [id])`

**Why**: New object every render = infinite loop

### Creating functions inside render for props
❌ **Bad**: `<Child onClick={() => doSomething()} />`
✅ **Good**: `const handleClick = useCallback(() => doSomething(), [])`

**Why**: Child re-renders unnecessarily

## Progressive Disclosure

- `references/hooks-cheatsheet.md` - Quick reference for all hooks
- `references/dependency-arrays.md` - Deep dive on dependency management
- `references/custom-hooks-patterns.md` - Patterns for custom hooks
- `references/performance-optimization.md` - When and how to optimize
- `assets/custom-hook-template.js` - Template for new custom hooks

## Configuration

`config.json` controls:
- ESLint rules strictness
- Auto-fix preferences
- Performance budgets
