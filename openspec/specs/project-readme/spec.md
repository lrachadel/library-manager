## ADDED Requirements

### Requirement: Project overview
The root README SHALL provide a brief overview of the Library Manager project, describing it as a full-stack application with a Node.js + TypeScript REST API backend and a Vue.js + TypeScript frontend.

#### Scenario: README contains project description
- **WHEN** a developer reads the README
- **THEN** it includes a paragraph explaining what the Library Manager is

### Requirement: Prerequisites documentation
The README SHALL document the required Node.js version (v20.19.0+) and npm as prerequisites.

#### Scenario: Prerequisites listed
- **WHEN** a developer reads the prerequisites section
- **THEN** the required Node.js version and npm are listed

### Requirement: Setup and run instructions
The README SHALL provide step-by-step instructions for installing dependencies and running both the backend and frontend.

#### Scenario: Backend setup instructions
- **WHEN** a developer follows the backend setup instructions
- **THEN** they can run `npm install` and `npm run dev` inside `library-api/` to start the API server

#### Scenario: Frontend setup instructions
- **WHEN** a developer follows the frontend setup instructions
- **THEN** they can run `npm install` and `npm run dev` inside `library-web/` to start the dev server

### Requirement: Testing instructions
The README SHALL include instructions for running unit tests and linters.

#### Scenario: Test commands documented
- **WHEN** a developer reads the testing section
- **THEN** they find commands to run unit tests (`npm run test:unit` in `library-web/`) and linters

### Requirement: Project structure overview
The README SHALL include a directory tree showing the project structure AND an architecture section describing the relationship between components, routing, and data flow.

#### Scenario: Structure documented
- **WHEN** a developer reads the README
- **THEN** they see an overview of the main directories (library-api, library-web, openspec) with their subdirectories including `views/`, `components/`, and `router/`

#### Scenario: Architecture documented
- **WHEN** a developer reads the README
- **THEN** they see an architecture description that includes the routing table (paths, names, components), the component hierarchy (App → router → views → components), and the data flow between frontend and backend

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
