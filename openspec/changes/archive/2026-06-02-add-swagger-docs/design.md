## Context

The Library Manager API has 5 routes (GET `/`, GET `/health`, GET `/api/books`, POST `/api/books/add-book`, DELETE `/api/books/:id`) with no documentation. The project uses Express 5 with TypeScript and has no OpenAPI/Swagger tooling installed.

## Goals / Non-Goals

**Goals:**
- Serve interactive Swagger UI at `GET /api-docs`
- Document all existing routes with request/response schemas
- Use JSDoc annotations inline with route handlers for spec generation
- Keep spec auto-generated from code to avoid drift

**Non-Goals:**
- No authentication on the docs endpoint (local dev tool)
- No code generation from OpenAPI (docs-only)

## Decisions

| Decision | Rationale |
|----------|-----------|
| `swagger-jsdoc` + `swagger-ui-express` | Most mature combo; JSDoc annotations stay close to route code |
| Inline JSDoc annotations on route handlers | Avoids maintaining a separate spec file that drifts from implementation |
| Separate `src/swagger.ts` config module | Keeps OpenAPI metadata (title, version, server URL) out of the entry point |

## Risks / Trade-offs

- [Drift] Annotations can fall out of sync with implementation → Mitigation: annotations sit directly above route handlers, making it visible during code review
