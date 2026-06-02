## Context

The Library Manager API (`library-api/src/index.ts`) currently mounts only the `/api/books` router and has no root or health check endpoints. Adding these requires minimal changes to the entry point file.

## Goals / Non-Goals

**Goals:**
- Add `GET /health` returning `{ "status": "ok" }`
- Add `GET /` returning `{ "name": "Library Manager", "status": "running" }`

**Non-Goals:**
- No database or service health checks (in-memory storage, always available)
- No authentication on health endpoints
- No changes to the existing books router

## Decisions

| Decision | Rationale |
|----------|-----------|
| Define routes inline in `index.ts` | Simple enough that a separate router file adds unnecessary indirection |
| JSON responses with consistent shape | Follows existing API conventions |
| No auth required | Health/root endpoints are public by convention |

## Risks / Trade-offs

- None significant — this is a straightforward additive change with no breaking modifications.
