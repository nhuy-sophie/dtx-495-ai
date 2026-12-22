import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync("C:/Users/ADMIN/.local/share/opencode/opencode.db", { readOnly: true });
const cols = db.prepare("PRAGMA table_info(credential)").all();
console.log("CRED COLS:", JSON.stringify(cols));
const rows = db.prepare("select * from credential").all();
for (const r of rows) {
  const copy = { ...r };
  for (const k of Object.keys(copy)) {
    const v = copy[k];
    if (typeof v === "string" && v.length > 120) copy[k] = v.slice(0, 120) + `...(${v.length})`;
  }
  console.log(JSON.stringify(copy, null, 1));
}
