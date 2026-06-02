## MODIFIED Requirements

### Requirement: Project structure overview
The README SHALL include a directory tree showing the project structure AND an architecture section describing the relationship between components, routing, and data flow.

#### Scenario: Structure documented
- **WHEN** a developer reads the README
- **THEN** they see an overview of the main directories (library-api, library-web, openspec) with their subdirectories including `views/`, `components/`, and `router/`

#### Scenario: Architecture documented
- **WHEN** a developer reads the README
- **THEN** they see an architecture description that includes the routing table (paths, names, components), the component hierarchy (App → router → views → components), and the data flow between frontend and backend

## ADDED Requirements

### Requirement: Responsive design documentation
The README SHALL document the responsive UI behavior, including the multi-column grid layout on desktop and single-column layout on mobile.

#### Scenario: Responsive layout described
- **WHEN** a developer reads the README
- **THEN** they see that book cards use a multi-column CSS Grid on viewports wider than 768px and stack vertically on narrower screens

### Requirement: Tech stack with architecture context
The README SHALL list the technology stack and explain how each piece fits into the architecture.

#### Scenario: Stack-to-architecture mapping
- **WHEN** a developer reads the tech stack section
- **THEN** they see how Vue Router enables SPA navigation, how the API client connects to Express endpoints, and how each library contributes to the overall architecture
