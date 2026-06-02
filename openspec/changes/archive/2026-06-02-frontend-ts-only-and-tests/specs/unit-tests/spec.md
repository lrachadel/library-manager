## ADDED Requirements

### Requirement: BookForm component test
The test suite SHALL verify that BookForm emits the correct payload on submission.

#### Scenario: BookForm emits submit event with form data
- **WHEN** the form fields are filled and the form is submitted
- **THEN** the component emits a `submit` event with `{ title, author, year }`

### Requirement: BookList component test
The test suite SHALL verify that BookList renders book data correctly.

#### Scenario: BookList renders book cards
- **WHEN** a list of books is passed as props
- **THEN** each book's title, author, and year are displayed

### Requirement: API client error test
The test suite SHALL verify that the API client throws on non-ok responses.

#### Scenario: fetchBooks throws on error response
- **WHEN** the fetch response is not ok
- **THEN** the function throws an error

### Requirement: App component test updated
The test suite SHALL verify that App mounts with the correct heading.

#### Scenario: App mounts with title
- **WHEN** App component is mounted
- **THEN** it displays "Library Manager" heading
