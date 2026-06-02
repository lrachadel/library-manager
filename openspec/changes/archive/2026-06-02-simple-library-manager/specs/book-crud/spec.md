## ADDED Requirements

### Requirement: Create a book
The system SHALL allow creating a new book via POST /api/books.

#### Scenario: Successful book creation
- **WHEN** a POST request is sent to /api/books with valid JSON body `{ "title" (required): "Dom Casmurro", "author" (required): "Machado de Assis", "year": 1899 }`
- **THEN** the API returns HTTP 201 with the created book including a generated `id`

#### Scenario: Create book with missing fields
- **WHEN** a POST request is sent to /api/books with an empty JSON body
- **THEN** the API returns HTTP 400 with an error message

### Requirement: List all books
The system SHALL allow listing all books via GET /api/books.

#### Scenario: List books when collection has entries
- **WHEN** a GET request is sent to /api/books
- **THEN** the API returns HTTP 200 with a JSON array of all books

#### Scenario: List books when collection is empty
- **WHEN** a GET request is sent to /api/books and no books exist
- **THEN** the API returns HTTP 200 with an empty JSON array

### Requirement: Delete a book
The system SHALL allow deleting a book via DELETE /api/books/:id.

#### Scenario: Successful book deletion
- **WHEN** a DELETE request is sent to /api/books/existing-id
- **THEN** the API returns HTTP 204 with no content

#### Scenario: Delete non-existent book
- **WHEN** a DELETE request is sent to /api/books/non-existent-id
- **THEN** the API returns HTTP 404 with an error message

### Requirement: Frontend book list display
The frontend SHALL display all books fetched from GET /api/books.

#### Scenario: Books displayed on page load
- **WHEN** the page loads and the API returns a list of books
- **THEN** the books are rendered in a list on the page

### Requirement: Frontend book creation form
The frontend SHALL provide a form to create a new book via POST /api/books.

#### Scenario: Submit new book form
- **WHEN** the user fills in title, author, and year and submits the form
- **THEN** a POST request is sent to /api/books and the new book appears in the list

### Requirement: Frontend book deletion
The frontend SHALL provide a delete button for each book that calls DELETE /api/books/:id.

#### Scenario: Delete a book from the list
- **WHEN** the user clicks the delete button on a book
- **THEN** a DELETE request is sent and the book is removed from the list
