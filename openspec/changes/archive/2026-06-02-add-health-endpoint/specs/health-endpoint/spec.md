## ADDED Requirements

### Requirement: Health check endpoint
The system SHALL provide a `GET /health` endpoint that returns the API health status.

#### Scenario: Health check returns ok
- **WHEN** a GET request is sent to `/health`
- **THEN** the API returns HTTP 200 with JSON body `{ "status": "ok" }`

### Requirement: Root endpoint
The system SHALL provide a `GET /` endpoint that returns the application name and status.

#### Scenario: Root endpoint returns app info
- **WHEN** a GET request is sent to `/`
- **THEN** the API returns HTTP 200 with JSON body containing `name` set to `"Library Manager"` and `status` set to `"running"`
