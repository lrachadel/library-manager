## Why

The API lacks a health check endpoint for monitoring and a root endpoint that identifies the service. Adding these improves observability and makes it easier to verify the API is running.

## What Changes

- Add `GET /health` endpoint returning `{ "status": "ok" }`
- Add `GET /` root endpoint returning `{ "name": "Library Manager", "status": "running" }`

## Capabilities

### New Capabilities
- `health-endpoint`: Health check and root identification endpoints for the API

### Modified Capabilities

None.

## Impact

- Only `library-api/src/index.ts` will be modified to add two new routes
- No new dependencies required
