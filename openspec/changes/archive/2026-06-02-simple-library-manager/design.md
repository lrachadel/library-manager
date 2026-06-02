## Context

The project is a full-stack library manager with a Node.js + TypeScript backend (`/library-api`) and a Vue.js + TypeScript frontend (`/library-web`) in a monorepo. The backend provides a REST API for book CRUD with in-memory storage. The frontend consumes the API and provides a responsive UI with search and sort capabilities.

## Goals / Non-Goals

**Goals:**
- REST API with endpoints for creating, listing, and deleting books
- In-memory book storage
- Vue.js frontend consuming the API with search and sort
- Responsive layout with loading, empty, and error states

**Non-Goals:**
- Authentication/authorization
- Database persistence (e.g., PostgreSQL, SQLite)
- Pagination
- Update book endpoint (PUT/PATCH)
- Unit or integration tests
- Dockerization or deployment

## Decisions

- **Monorepo layout**: Backend and frontend in separate directories under the repo root for clear separation of concerns.
- **Express.js** for the HTTP server: Lightweight, widely adopted, sufficient for this scope.
- **Vite** as the Vue.js build tool: Fast dev server and modern defaults.
- **No state management library**: Component-local state and props are sufficient given the app's simplicity.
- **CSS Grid** for layout and Flexbox for component-level alignment: Modern, responsive, and well-supported.
- **Nanoid** for generating book IDs: Simple, collision-resistant, no database auto-increment needed.
- **Books stored in a plain array** in a service module: Appropriate for in-memory persistence with no concurrent access concerns.

## Risks / Trade-offs

- **[Risk] In-memory storage loses data on server restart** → Acceptable for this demo; documentation notes ephemeral storage.
- **[Risk] No input validation on API** → Acceptable for demo scope; basic type coercion at controller level.
- **[Risk] CORS** → Backend must enable CORS for the frontend dev server origin.
