## Why

The frontend has duplicate `.js` files alongside `.ts` files, making the codebase inconsistent and confusing. The project aims to be TypeScript-only. Additionally, unit test coverage is minimal (only one outdated test checking for removed content).

## What Changes

- Delete all hand-written `.js` source files (`.ts` equivalents already exist)
- Remove auto-generated `.vue.js` artifacts from version control
- Update existing test to match current app content
- Add simple unit tests for components and API client

## Capabilities

### New Capabilities
- `unit-tests`: Unit test coverage for Vue components and API client

### Modified Capabilities

None.

## Impact

- `.js` files in `src/` will be deleted (`.ts` files remain)
- `src/__tests__/App.spec.ts` will be updated
- New test files: component tests and API client tests
