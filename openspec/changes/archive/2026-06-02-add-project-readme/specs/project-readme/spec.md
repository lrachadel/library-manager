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
The README SHALL include a directory tree or bullet list showing the project structure.

#### Scenario: Structure documented
- **WHEN** a developer reads the README
- **THEN** they see an overview of the main directories (library-api, library-web, openspec)
