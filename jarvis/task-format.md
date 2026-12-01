# Shared Task Format

The task record is the common handoff format between the owner, Claude, ChatGPT, and future workers.

## Required fields

```yaml
task_id: "JARVIS-YYYYMMDD-001"
title: "Short task name"
objective: "Verifiable outcome"
created_at: "ISO-8601 timestamp"
requested_by: "owner"
assigned_to: "claude | chatgpt | worker | owner"
status: "draft"
systems: []
approval_required: true
approval_status: "not_requested"
inputs: []
outputs: []
result: ""
error: ""
updated_at: "ISO-8601 timestamp"
```

## Rules

- Never put credentials or secrets in task records.
- Use links or repository paths for non-sensitive artifacts.
- A task that changes a public service must remain `awaiting_approval` until explicit approval is recorded.
- Mark `completed` only after verifying the external result.
- Keep a record of errors; do not silently retry actions that could create duplicate products or posts.