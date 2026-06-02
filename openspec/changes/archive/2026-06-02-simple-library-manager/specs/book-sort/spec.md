## ADDED Requirements

### Requirement: Sort books by year ascending
The frontend SHALL provide a sort toggle that orders books by year from oldest to newest.

#### Scenario: Sort ascending
- **WHEN** the user selects ascending sort order
- **THEN** books are displayed sorted by year from earliest to latest

### Requirement: Sort books by year descending
The frontend SHALL provide a sort toggle that orders books by year from newest to oldest.

#### Scenario: Sort descending
- **WHEN** the user selects descending sort order
- **THEN** books are displayed sorted by year from latest to earliest

### Requirement: Toggle between sort orders
The frontend SHALL allow switching between ascending and descending sort order.

#### Scenario: Toggle sort order
- **WHEN** the user clicks the sort toggle while ascending is active
- **THEN** the sort order changes to descending
