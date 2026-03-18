---
name: api-endpoint-scaffold
description: Generate API endpoints with validation, error handling, tests, and docs. Supports REST and GraphQL with customizable templates.
---

# API Endpoint Scaffold

Quickly scaffold production-ready API endpoints with all the boilerplate you need.

## When to Use

Use this skill when:
- Creating new API endpoints
- Following team API patterns
- Ensuring consistent error handling
- Including validation and tests
- Generating API documentation

## Quick Start

```bash
# Create REST endpoint
node scripts/create-endpoint.js --type=rest --method=POST --path=/api/users

# Create GraphQL resolver
node scripts/create-endpoint.js --type=graphql --operation=query --name=getUser

# Interactive mode
node scripts/create-endpoint.js --interactive
```

## What Gets Generated

### 1. Route/Handler
```javascript
// Endpoint with validation, auth, error handling
router.post('/api/users',
  authenticate,
  validate(createUserSchema),
  async (req, res, next) => {
    try {
      const user = await userService.create(req.body)
      res.status(201).json(user)
    } catch (error) {
      next(error) // Handled by error middleware
    }
  }
)
```

### 2. Validation Schema
```javascript
const createUserSchema = {
  body: {
    type: 'object',
    required: ['email', 'name'],
    properties: {
      email: { type: 'string', format: 'email' },
      name: { type: 'string', minLength: 1, maxLength: 100 },
      role: { type: 'string', enum: ['user', 'admin'] }
    }
  }
}
```

### 3. Tests
```javascript
describe('POST /api/users', () => {
  it('creates user with valid data', async () => {
    const res = await request(app)
      .post('/api/users')
      .send({ email: 'test@example.com', name: 'Test' })
      .expect(201)

    expect(res.body).toMatchObject({
      email: 'test@example.com',
      name: 'Test'
    })
  })

  it('returns 400 for invalid email', async () => {
    await request(app)
      .post('/api/users')
      .send({ email: 'invalid', name: 'Test' })
      .expect(400)
  })
})
```

### 4. OpenAPI Documentation
```yaml
/api/users:
  post:
    summary: Create new user
    requestBody:
      required: true
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/CreateUserRequest'
    responses:
      201:
        description: User created successfully
      400:
        description: Validation error
      401:
        description: Unauthorized
```

## Gotchas

### Don't skip input validation
❌ **Bad**: Trust client input directly
✅ **Good**: Validate all inputs with schema

**Why**: Security vulnerabilities and data corruption

### Don't forget error handling
❌ **Bad**: Unhandled promise rejections
✅ **Good**: try/catch with proper error middleware

**Why**: Crashes and leaked stack traces

### Don't hardcode business logic in routes
❌ **Bad**: Complex logic in endpoint handler
✅ **Good**: Delegate to service layer

**Why**: Untestable and not reusable

### Don't skip authentication/authorization
❌ **Bad**: Public endpoint by default
✅ **Good**: Explicit auth middleware

**Why**: Security holes

### Don't forget response types
❌ **Bad**: Inconsistent response format
✅ **Good**: Typed responses matching docs

**Why**: Breaking API contracts

### Don't skip idempotency for mutations
❌ **Bad**: POST duplicates data on retry
✅ **Good**: Idempotency key for safe retries

**Why**: Duplicate charges/data from network retries

## Template Customization

Templates in `assets/` can be customized:
- `rest-endpoint.js` - REST endpoint template
- `graphql-resolver.js` - GraphQL resolver template
- `validation-schema.js` - Validation template
- `test-suite.js` - Test template
- `openapi-spec.yaml` - OpenAPI doc template

## Progressive Disclosure

- `references/api-patterns.md` - REST best practices
- `references/validation-guide.md` - Input validation strategies
- `references/error-handling.md` - Error response patterns
- `scripts/create-endpoint.js` - Main scaffolding script
- `assets/` - Customizable templates

## Configuration

`config.json` controls:
- Framework (Express, Fastify, Koa)
- Validation library (Joi, Ajv, Zod)
- Test framework (Jest, Mocha)
- Auth strategy (JWT, sessions, API keys)
- Database ORM (Prisma, TypeORM, Sequelize)

## Example Usage

```bash
$ node scripts/create-endpoint.js --interactive

? Endpoint type: REST
? HTTP method: POST
? Path: /api/posts
? Description: Create blog post
? Requires auth? Yes
? Request body fields:
  - title (string, required, 1-200 chars)
  - content (string, required)
  - tags (array of strings, optional)
? Generate tests? Yes
? Generate OpenAPI docs? Yes

✓ Created src/routes/posts.js
✓ Created src/validation/posts.js
✓ Created tests/routes/posts.test.js
✓ Updated docs/openapi.yaml

Next steps:
1. Implement business logic in src/services/posts.js
2. Run tests: npm test
3. Start server: npm start
```

## Integration

Combines with:
- **api-test-driver** - Test generated endpoints
- **code-review-adversarial** - Review generated code
- **openapi-validator** - Validate API docs
