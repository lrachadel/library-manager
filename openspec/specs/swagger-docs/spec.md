## ADDED Requirements

### Requirement: Swagger UI served at /api-docs
The system SHALL serve an interactive Swagger UI page at `GET /api-docs` documenting all API routes.

#### Scenario: Swagger UI loads successfully
- **WHEN** a GET request is sent to `/api-docs`
- **THEN** the API returns HTML with Swagger UI interface

#### Scenario: OpenAPI spec is served
- **WHEN** a GET request is sent to `/api-docs.json`
- **THEN** the API returns a JSON OpenAPI specification

### Requirement: All routes documented
The OpenAPI spec SHALL document all existing API routes with their request parameters, request bodies, and response schemas.

#### Scenario: Books endpoints documented
- **WHEN** a developer views the Swagger UI
- **THEN** they see documentation for GET `/api/books`, POST `/api/books/add-book`, and DELETE `/api/books/:id`

#### Scenario: Health and root endpoints documented
- **WHEN** a developer views the Swagger UI
- **THEN** they see documentation for GET `/` and GET `/health`
