# JARVIS MCP Bridge

A minimal authenticated MCP endpoint for Claude-compatible MCP clients.

## Included tools

- `jarvis_status` — read task counts.
- `jarvis_create_task` — create a draft task only.
- `jarvis_list_tasks` — list recent tasks.

No tool publishes content, changes a live store, sends messages, spends money, trades, or accesses external accounts.

## Run locally

Requires Node.js 20+.

1. Copy `.env.example` to `.env`.
2. Set `JARVIS_ACCESS_TOKEN` to a unique random secret of at least 32 characters.
3. Install dependencies with `npm install`.
4. Start with the environment variables loaded, then run `npm start`.

The MCP endpoint is `/mcp`; health check is `/health`.

## Deployment requirements

Claude's remote custom connector needs a publicly reachable HTTPS endpoint. Localhost is not reachable by Claude's cloud service. Deploy this service only to a trusted host with HTTPS, persistent storage, environment-variable secrets, and access logs. Do not expose the endpoint without its bearer token.

## Current limitations

- This starter stores tasks in a local JSON file; the host must provide persistent disk or this must be replaced with a managed database.
- It has not been deployed or connected to Claude.
- ChatGPT and Claude do not automatically share conversations. A separate supported API integration is needed for automated model-to-model orchestration.
- Keep all live platform actions approval-gated and implement each platform adapter separately after reviewing its permissions.