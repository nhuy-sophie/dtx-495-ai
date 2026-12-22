import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("C:/Users/ADMIN/.local/share/opencode/opencode.db", { readOnly: true });
const cred = JSON.parse(db.prepare("select value from credential where label='figma'").get().value);
const TOKEN = cred.access;
const URL = "https://mcp.figma.com/mcp";
let sessionId = null;

function headers() {
  const h = {
    "Content-Type": "application/json",
    "Accept": "application/json, text/event-stream",
    "Authorization": `Bearer ${TOKEN}`,
  };
  if (sessionId) h["Mcp-Session-Id"] = sessionId;
  return h;
}

async function parse(res) {
  const text = await res.text();
  const ct = res.headers.get("content-type") || "";
  if (ct.includes("text/event-stream")) {
    return text.split("\n").filter((l) => l.startsWith("data:")).map((l) => { try { return JSON.parse(l.slice(5).trim()); } catch { return null; } }).filter(Boolean);
  }
  try { return [JSON.parse(text)]; } catch { return [{ raw: text }]; }
}

let nextId = 1;
export async function rpc(method, params) {
  const res = await fetch(URL, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ jsonrpc: "2.0", id: nextId++, method, params }),
  });
  const sid = res.headers.get("mcp-session-id");
  if (sid) sessionId = sid;
  if (!res.ok) return { httpError: res.status, body: (await res.text()).slice(0, 2000) };
  return await parse(res);
}

let inited = false;
export async function ensureInit() {
  if (inited) return;
  const init = await rpc("initialize", {
    protocolVersion: "2025-06-18",
    capabilities: {},
    clientInfo: { name: "opencode", version: "2.2.5" },
  });
  await fetch(URL, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
  }).catch(() => {});
  inited = true;
}

export async function call(name, args, { raw = false } = {}) {
  await ensureInit();
  const res = await rpc("tools/call", { name, arguments: args });
  const first = Array.isArray(res) ? res.find((r) => r && r.result) || res[0] : res;
  if (raw) return first;
  if (!first || first.error) return first;
  const result = first.result || {};
  const out = [];
  for (const c of result.content || []) {
    if (c.type === "text") out.push(c.text);
    else out.push(`[${c.type}] ${JSON.stringify(c).slice(0, 500)}`);
  }
  return { isError: result.isError, text: out.join("\n"), structured: result.structuredContent };
}

export async function toolNames() {
  await ensureInit();
  const tl = await rpc("tools/list", {});
  return tl[0].result.tools;
}
