## Why

The current UI crams book listing, search, sort, and the add-book form onto a single page, making it cluttered. Separating into dedicated routes improves usability. Additionally, the responsive-ui spec requires a multi-column grid on desktop (currently it is single-column).

## What Changes

- Split single `LibraryView` into two route views: `BooksView` (list, search, sort, delete) and `AddBookView` (add form)
- Configure Vue Router with `/books` and `/books/add` routes
- Add navigation (header links + redirect from `/` to `/books`)
- Update desktop layout to use a multi-column grid (per responsive-ui spec)

## Capabilities

### New Capabilities
- `separate-views`: Routing for distinct book listing and book creation pages

### Modified Capabilities
- `responsive-ui`: Desktop layout changed from single-column to multi-column grid

## Impact

- `src/router/index.ts`: new routes added
- `src/components/LibraryView.vue`: split into `src/views/BooksView.vue` and `src/views/AddBookView.vue`
- `src/App.vue`: updated to use `<router-view>` with nav links
- New `src/views/` directory
