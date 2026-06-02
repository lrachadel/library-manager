## 1. Backend Setup

- [x] 1.1 Initialize Node.js + TypeScript project in `/library-api` with package.json and tsconfig
- [x] 1.2 Install dependencies: express, cors, nanoid, and their type definitions
- [x] 1.3 Create entry point (`src/index.ts`) with Express server on port 3001

## 2. Backend Book CRUD API

- [x] 2.1 Define TypeScript interfaces for Book (`src/types.ts`)
- [x] 2.2 Implement in-memory book store service (`src/services/books.ts`)
- [x] 2.3 Implement POST /api/books route (`src/routes/books.ts`)
- [x] 2.4 Implement GET /api/books route
- [x] 2.5 Implement DELETE /api/books/:id route
- [x] 2.6 Add CORS middleware to allow frontend origin

## 3. Frontend Setup

- [x] 3.1 Scaffold Vue.js + TypeScript project in `/library-web` using Vite
- [x] 3.2 Install dependencies (axios or fetch for API calls)
- [x] 3.3 Create API client module (`src/api/books.ts`)

## 4. Frontend Book CRUD UI

- [x] 4.1 Create BookList component displaying all books
- [x] 4.2 Create BookForm component for adding new books
- [x] 4.3 Add delete button to each book in the list
- [x] 4.4 Wire components to API client (fetch, create, delete)

## 5. Frontend Search and Sort

- [x] 5.1 Add search input that filters books by title in real-time
- [x] 5.2 Add sort toggle for ascending/descending by year

## 6. Frontend UI States and Responsiveness

- [x] 6.1 Add loading spinner while fetching books
- [x] 6.2 Add empty state message when no books exist
- [x] 6.3 Add error handling with retry option on API failure
- [x] 6.4 Apply responsive layout using CSS Grid and Flexbox
