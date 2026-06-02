## Why

The API has no documentation — consumers must read source code to understand endpoints, request bodies, and response shapes. Adding Swagger UI provides interactive, always-up-to-date API documentation that makes the backend immediately usable by other developers and services.

## What Changes

- Add `swagger-jsdoc` and `swagger-ui-express` dependencies
- Create an OpenAPI spec with JSDoc annotations describing all routes
- Serve Swagger UI at `GET /api-docs`

## Capabilities

### New Capabilities
- `swagger-docs`: Interactive Swagger UI documentation for the REST API

### Modified Capabilities

None.

## Impact

- New dependencies: `swagger-jsdoc`, `swagger-ui-express`, `@types/swagger-jsdoc`
- JSDoc annotations added to all route handlers in `src/routes/books.ts` and `src/index.ts`
- New `src/swagger.ts` module for OpenAPI configuration
- New route: `GET /api-docs` serving Swagger UI
