## Why

A simple library management tool is needed to demonstrate a full-stack application with REST API and modern frontend patterns. This project serves as a foundation for learning and experimentation with Node.js + TypeScript backend and Vue.js + TypeScript frontend in a monorepo structure.

## What Changes

- Create a `/library-api` backend with Node.js + TypeScript providing REST API for book CRUD
- Create a `/library-web` frontend with Vue.js + TypeScript consuming the API
- Implement in-memory book storage with full CRUD operations
- Add search-by-title and sort-by-year (ascending/descending) capabilities
- Implement responsive UI with loading, empty, and error states

## Capabilities

### New Capabilities
- `book-crud`: REST API endpoints for creating, listing, and deleting books with in-memory persistence
- `book-search`: Search books by title with real-time filtering
- `book-sort`: Sort books by year in ascending or descending order
- `responsive-ui`: Responsive layout using Flexbox/Grid with loading, empty, and error states

### Modified Capabilities

None.

## Impact

- New `/library-api` directory with Node.js + TypeScript backend
- New `/library-web` directory with Vue.js + TypeScript frontend
- Shared book data model: `{ id: string, title: string, author: string, year: number }`
- API base URL: `/api/books`
