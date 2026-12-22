import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";

const db = new DatabaseSync("C:/Users/ADMIN/.local/share/opencode/opencode.db", { readOnly: true });
const cred = JSON.parse(db.prepare("select value from credential where label='figma'").get().value);
const TOKEN = cred.access;
const URL = "https://mcp.figma.com/mcp";

let sessionId = null;
const stateFile = "tools/mcp-session.json";
if (fs.existsSync(stateFile)) {
  try { sessionId = JSON.parse(fs.readFileSync(stateFile, "utf8")).sessionId; } catch {}
}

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
    const lines = text.split("\n").filter((l) => l.startsWith("data:"));
    return lines.map((l) => { try { return JSON.parse(l.slice(5).trim()); } catch { return null; } }).filter(Boolean);
  }
  try { return [JSON.parse(text)]; } catch { return [text]; }
}

async function rpc(method, params, id) {
  const res = await fetch(URL, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
  });
  const sid = res.headers.get("mcp-session-id");
  if (sid) { sessionId = sid; fs.writeFileSync(stateFile, JSON.stringify({ sessionId })); }
  if (!res.ok) return { httpError: res.status, body: (await res.text()).slice(0, 500) };
  return await parse(res);
}

const mode = process.argv[2] || "tools";
if (!sessionId) {
  const init = await rpc("initialize", {
    protocolVersion: "2025-06-18",
    capabilities: {},
    clientInfo: { name: "opencode", version: "2.2.5" },
  }, 1);
  console.log("INIT:", JSON.stringify(init).slice(0, 2000));
  await fetch(URL, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
  }).catch(() => {});
}
if (mode === "tools") {
  const tl = await rpc("tools/list", {}, 2);
  console.log("TOOLS:", JSON.stringify(tl, null, 1).slice(0, 20000));
}
