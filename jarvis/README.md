# JARVIS — ProduticForLife

This directory is the isolated foundation for the JARVIS operations system. It is being developed on the `jarvis-foundation` branch and does not change the published portfolio.

## Initial scope

- Define the operating model and boundaries.
- Specify a shared task and report format.
- Prepare a secure integration architecture for Claude and ChatGPT.
- Keep external actions approval-gated until each integration is tested.

## Current status

**Documentation scaffold only.** No running MCP server, API connection, scheduled worker, or publishing automation has been deployed yet.

## Directory map

- `architecture.md` — system components and data flow.
- `operating-rules.md` — authority, approvals, and safety boundaries.
- `task-format.md` — shared task record format.
- `operations/` — future operational logs and reports (do not store secrets here).

## Next engineering milestones

1. Review and approve this architecture.
2. Choose a hosting target and verify its free-tier limits.
3. Implement an authenticated MCP bridge with narrowly scoped tools.
4. Connect Claude and test with read-only operations.
5. Add ChatGPT/API orchestration only after confirming account and API requirements.
6. Add platform integrations one at a time.

## Security

Never commit passwords, API keys, OAuth tokens, recovery codes, customer personal data, or payment information. Use the hosting provider's secret manager/environment variables.