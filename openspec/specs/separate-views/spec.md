## ADDED Requirements

### Requirement: Book listing route
The system SHALL provide a `/books` route that displays the book list with search, sort, and delete functionality.

#### Scenario: Navigate to /books
- **WHEN** a user visits `/books`
- **THEN** the book listing page is displayed with search input, sort button, and book cards

### Requirement: Add book route
The system SHALL provide a `/books/add` route that displays the add-book form.

#### Scenario: Navigate to /books/add
- **WHEN** a user visits `/books/add`
- **THEN** the add-book form is displayed with title, author, and year fields

### Requirement: Root redirect
The system SHALL redirect `/` to `/books`.

#### Scenario: Root redirects to books
- **WHEN** a user visits `/`
- **THEN** they are redirected to `/books`

### Requirement: Navigation links
The system SHALL provide navigation links in the header to switch between listing and add-book pages.

#### Scenario: Header contains navigation
- **WHEN** a user views any page
- **THEN** the header shows links to "Books" and "Add Book"
