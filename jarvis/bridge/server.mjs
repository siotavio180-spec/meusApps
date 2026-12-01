import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";

const PORT = Number(process.env.PORT || 3000);
const TOKEN = process.env.JARVIS_ACCESS_TOKEN;
const DATA_DIR = process.env.JARVIS_DATA_DIR || "./data";
const TASKS_FILE = path.join(DATA_DIR, "tasks.json");

if (!TOKEN || TOKEN.length < 32) {
  console.error("JARVIS_ACCESS_TOKEN must be set to a random value of at least 32 characters.");
  process.exit(1);
}

async function readTasks() {
  try {
    return JSON.parse(await fs.readFile(TASKS_FILE, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

async function writeTasks(tasks) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const temporary = TASKS_FILE + ".tmp";
  await fs.writeFile(temporary, JSON.stringify(tasks, null, 2), { mode: 0o600 });
  await fs.rename(temporary, TASKS_FILE);
}

function authorized(req) {
  const header = req.headers.authorization || "";
  const supplied = header.startsWith("Bearer ") ? header.slice(7) : "";
  const a = Buffer.from(supplied);
  const b = Buffer.from(TOKEN);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const app = express();
app.use(express.json({ limit: "32kb" }));
app.get("/health", (_req, res) => res.json({ ok: true, service: "jarvis-bridge" }));
app.use("/mcp", (req, res, next) => {
  if (!authorized(req)) return res.status(401).json({ error: "Unauthorized" });
  next();
});

app.all("/mcp", async (req, res) => {
  const server = new McpServer({ name: "jarvis-bridge", version: "0.1.0" });

  server.tool("jarvis_status", "Read the JARVIS bridge status and task counts.", {}, async () => {
    const tasks = await readTasks();
    const counts = Object.fromEntries(
      ["draft", "awaiting_approval", "approved", "running", "completed", "failed", "cancelled"]
        .map((status) => [status, tasks.filter((task) => task.status === status).length])
    );
    return { content: [{ type: "text", text: JSON.stringify({ service: "online", tasks: tasks.length, counts }) }] };
  });

  server.tool(
    "jarvis_create_task",
    "Create a draft task. This tool never performs external actions.",
    {
      title: z.string().min(3).max(120),
      objective: z.string().min(5).max(1000),
      systems: z.array(z.string().max(40)).max(10).default([])
    },
    async ({ title, objective, systems }) => {
      const tasks = await readTasks();
      const now = new Date().toISOString();
      const task = {
        task_id: `JARVIS-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`,
        title,
        objective,
        systems,
        status: "draft",
        approval_required: true,
        approval_status: "not_requested",
        created_at: now,
        updated_at: now
      };
      tasks.push(task);
      await writeTasks(tasks);
      return { content: [{ type: "text", text: JSON.stringify(task) }] };
    }
  );

  server.tool("jarvis_list_tasks", "List recent JARVIS tasks without exposing secrets.", {}, async () => {
    const tasks = await readTasks();
    return { content: [{ type: "text", text: JSON.stringify(tasks.slice(-50).reverse()) }] };
  });

  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined
  });
  res.on("close", () => transport.close());
  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`JARVIS MCP bridge listening on port ${PORT}`);
});