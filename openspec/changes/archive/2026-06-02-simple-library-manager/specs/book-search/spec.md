## ADDED Requirements

### Requirement: Search books by title
The frontend SHALL provide a text input that filters the displayed books by title in real-time.

#### Scenario: Search finds matching books
- **WHEN** the user types "Dom" in the search input
- **THEN** only books with "Dom" in their title are displayed

#### Scenario: Search with no matches
- **WHEN** the user types a title that does not match any book
- **THEN** the empty state message is displayed

#### Scenario: Empty search shows all books
- **WHEN** the user clears the search input
- **THEN** all books are displayed again
