## Context

The Library Manager is a monorepo with two independent Node.js applications: `library-api` (Express.js backend on port 3001) and `library-web` (Vue 3 + Vite frontend). Currently only `library-web/README.md` exists — a generic Vite template README — with no root-level documentation covering the full project.

## Goals / Non-Goals

**Goals:**
- Create a root `README.md` that explains the project in one place
- Document prerequisites (Node.js version, npm)
- Provide install, run, and test instructions for both backend and frontend
- Show how to run both servers together for full-stack development

**Non-Goals:**
- Modify existing code or configuration
- Add deployment/containerization instructions (explicitly noted as out of scope in existing design)
- Create API reference documentation (covered by specs)

## Decisions

| Decision | Rationale |
|----------|-----------|
| Single root README rather than cross-linking sub-READMEs | One entry point is simpler. The sub-project READMEs (e.g. `library-web/README.md`) can be updated later to reference the root doc. |
| Include a project tree overview | Helps new developers understand the monorepo structure at a glance. |
| Keep it concise — no architecture deep-dive | Existing `openspec/` docs already cover architecture and design decisions. The README should focus on getting started. |

## Risks / Trade-offs

- [Staleness] README can drift from actual setup steps → Mitigation: README only documents npm scripts from `package.json` files; scripts change infrequently.
