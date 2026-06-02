## Context

The README was created during the initial `simple-library-manager` change and documents only the original state: a single `LibraryView` component containing both book listing and add-book form. Since then, six changes have been applied, introducing:

- Vue Router with separate `/books` and `/books/add` views
- A responsive multi-column grid layout on desktop
- Swagger/OpenAPI documentation at `/api-docs`
- A `/health` endpoint
- Unit tests for components and API client
- The `openspec/` spec-driven development framework

The README currently shows a flat project tree, no routing information, no architecture diagram, and no mention of responsive design or view separation.

## Goals / Non-Goals

**Goals:**
- Update project structure tree to reflect current directory layout
- Add architecture documentation: routing, component hierarchy, data flow
- Document responsive design behavior (desktop grid vs mobile single-column)
- Document the separate-views architecture (routed pages, header navigation)
- Preserve existing content (setup, testing, tech stack, bilingual English/Portuguese)

**Non-Goals:**
- No code changes to any application files
- No dependency or API changes
- No restructuring or rewriting of README sections

## Decisions

- **Architecture as a narrative diagram**: Use a text-based ASCII diagram to show the relationship between App.vue, router, views, components, and the backend API. This is more maintainable than an image and renderable in any terminal/browser.
- **Routing table**: Add a markdown table showing all routes (path, name, component, description) to make the navigation structure immediately obvious.
- **Component hierarchy**: Document the parent-child relationship: App.vue → router-view → (BooksView | AddBookView) → (BookList | BookForm). This clarifies the separation of concerns.
- **Inline with existing sections**: Add the new content under the existing project structure and tech stack sections rather than creating new top-level sections, to keep the README cohesive.

## Risks / Trade-offs

- **README drift**: Documentation may again fall out of date as new changes accumulate. → Mitigation: the openspec workflow now requires proposal documentation for each change, making README updates easier to track. Future changes should include README updates in their tasks.
