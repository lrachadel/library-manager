## ADDED Requirements

### Requirement: Responsive layout
The UI SHALL adapt to different screen sizes using CSS Grid for page layout and Flexbox for component alignment.

#### Scenario: Desktop layout
- **WHEN** the viewport is wider than 768px
- **THEN** the book cards are displayed in a multi-column CSS Grid with adequate spacing

#### Scenario: Mobile layout
- **WHEN** the viewport is 768px or narrower
- **THEN** the layout stacks vertically in a single column

### Requirement: Loading state
The UI SHALL display a loading indicator while fetching data from the API.

#### Scenario: Loading state shown during fetch
- **WHEN** the page loads and the API request is in progress
- **THEN** a loading spinner or message is displayed

#### Scenario: Loading state disappears after fetch
- **WHEN** the API request completes
- **THEN** the loading indicator is replaced by the book list

### Requirement: Empty state
The UI SHALL display a friendly message when no books match the current filters or the collection is empty.

#### Scenario: Empty collection
- **WHEN** no books exist in the collection
- **THEN** a message such as "No books found" is displayed

#### Scenario: Search with no results
- **WHEN** the search filter yields no matching books
- **THEN** a message such as "No books match your search" is displayed

### Requirement: Error state
The UI SHALL display an error message when API requests fail.

#### Scenario: API error on fetch
- **WHEN** the GET /api/books request fails (network error or server error)
- **THEN** an error message is displayed with an option to retry

#### Scenario: API error on create
- **WHEN** the POST /api/books request fails
- **THEN** an error message is displayed and the book is not added to the list

#### Scenario: API error on delete
- **WHEN** the DELETE /api/books/:id request fails
- **THEN** an error message is displayed and the book is not removed from the list
