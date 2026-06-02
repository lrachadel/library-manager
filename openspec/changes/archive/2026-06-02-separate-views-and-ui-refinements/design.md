## Context

The app currently has a single `LibraryView` component that contains both the add-book form and the book listing with search/sort. Vue Router is configured but has no routes. The responsive-ui spec requires a multi-column grid on desktop, but the current layout is single-column max-width 640px.

## Goals / Non-Goals

**Goals:**
- Configure Vue Router with `/books` (list) and `/books/add` (add form) routes
- Create `src/views/BooksView.vue` and `src/views/AddBookView.vue`
- Add header navigation between pages
- Update desktop layout to use CSS Grid multi-column for book cards

**Non-Goals:**
- No changes to backend API
- No changes to existing components' logic (BookForm, BookList)

## Decisions

| Decision | Rationale |
|----------|-----------|
| Route paths `/books` and `/books/add` | Semantic REST-like paths; `/` redirects to `/books` |
| `src/views/` directory for page components | Standard Vue convention; separates views from reusable components |
| `<router-link>` in App.vue header | Provides simple navigation without page reload |

## Risks / Trade-offs

- [Redirect] Users on the old single-page layout will hit `/` and redirect to `/books` → Transparent and intuitive
