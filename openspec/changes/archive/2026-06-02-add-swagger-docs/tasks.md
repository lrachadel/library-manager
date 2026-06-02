## 1. Install Dependencies

- [x] 1.1 Install `swagger-jsdoc` and `swagger-ui-express`
- [x] 1.2 Install `@types/swagger-jsdoc` as dev dependency

## 2. Create Swagger Configuration

- [x] 2.1 Create `src/swagger.ts` with OpenAPI metadata and options
- [x] 2.2 Add JSDoc annotations to routes in `src/index.ts` (GET `/`, GET `/health`)
- [x] 2.3 Add JSDoc annotations to routes in `src/routes/books.ts`

## 3. Wire Swagger UI into App

- [x] 3.1 Import and mount Swagger UI at `/api-docs` in `src/index.ts`
- [x] 3.2 Serve raw OpenAPI spec at `/api-docs.json`
- [x] 3.3 Verify Swagger UI loads at `/api-docs` with all routes documented
