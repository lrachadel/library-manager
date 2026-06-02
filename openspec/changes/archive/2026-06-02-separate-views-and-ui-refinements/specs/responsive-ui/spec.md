## MODIFIED Requirements

### Requirement: Responsive layout
The UI SHALL adapt to different screen sizes using CSS Grid for page layout and Flexbox for component alignment.

#### Scenario: Desktop layout
- **WHEN** the viewport is wider than 768px
- **THEN** the book cards are displayed in a multi-column CSS Grid with adequate spacing

#### Scenario: Mobile layout
- **WHEN** the viewport is 768px or narrower
- **THEN** the layout stacks vertically in a single column
