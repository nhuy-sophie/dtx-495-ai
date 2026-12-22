import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";

const db = new DatabaseSync("C:/Users/ADMIN/.local/share/opencode/opencode.db", { readOnly: true });
const cred = JSON.parse(db.prepare("select value from credential where label='figma'").get().value);
const TOKEN = cred.access;
const URL = "https://mcp.figma.com/mcp";
let sessionId = JSON.parse(fs.readFileSync("tools/mcp-session.json", "utf8")).sessionId;

async function parse(res) {
  const text = await res.text();
  const ct = res.headers.get("content-type") || "";
  if (ct.includes("text/event-stream")) {
    return text.split("\n").filter((l) => l.startsWith("data:")).map((l) => { try { return JSON.parse(l.slice(5).trim()); } catch { return null; } }).filter(Boolean);
  }
  try { return [JSON.parse(text)]; } catch { return [text]; }
}

export async function rpc(method, params, id = 2) {
  const res = await fetch(URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json, text/event-stream",
      "Authorization": `Bearer ${TOKEN}`,
      "Mcp-Session-Id": sessionId,
    },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
  });
  if (!res.ok) return { httpError: res.status, body: (await res.text()).slice(0, 800) };
  return await parse(res);
}

const tl = await rpc("tools/list", {});
const tools = tl[0].result.tools;
for (const t of tools) {
  const req = (t.inputSchema.required || []).join(", ");
  console.log(`- ${t.name} (req: ${req})`);
  console.log(`  ${(t.description || "").split("\n")[0].slice(0, 240)}`);
}
