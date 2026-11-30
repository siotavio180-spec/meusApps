# JARVIS Architecture

## Goal

Create a mobile-first operations assistant for ProduticForLife. The owner should be able to review status and issue authorized instructions from a phone, while background jobs run only on explicitly configured infrastructure.

## Components

1. **Owner interface** — Claude and ChatGPT conversations used for planning, review, and approvals.
2. **Integration bridge (planned)** — an HTTPS MCP server that exposes a small set of authenticated JARVIS tools.
3. **Task store (planned)** — persistent task records with status, timestamps, owner approval, and execution results.
4. **Worker (planned)** — performs approved jobs on a schedule; independent of a phone being online.
5. **Platform adapters (planned)** — separate adapters for GitHub, Kiwify, YouTube, and Instagram, each with minimum required permissions.
6. **Audit log** — append-only records of requested actions, approvals, execution outcomes, and errors.

## Proposed flow

Owner request → task record → validation → approval (when required) → worker execution → verification → audit log → daily report.

## Initial integration strategy

- GitHub is the initial shared development workspace, not the permanent brain of the system.
- Claude custom connector requires a reachable HTTPS MCP endpoint.
- A direct ChatGPT-to-Claude account link is not assumed. ChatGPT can participate through supported GitHub tools initially; automated model-to-model communication may require a separately configured API integration and usage billing.
- Do not assume that a connector listing means an integration is installed or authorized.

## Mobile-first requirement

The owner interface and reports must be readable on mobile. Background execution must run on hosted infrastructure, not depend on keeping the phone awake or the app open.

## Deployment status

No bridge or worker is deployed yet. Hosting provider, authentication method, model API access, and recurring costs must be confirmed before implementation.