import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync("C:/Users/ADMIN/.local/share/opencode/opencode.db", { readOnly: true });
const r = db.prepare("select value from credential where label='figma'").get();
const v = JSON.parse(r.value);
for (const k of Object.keys(v)) {
  const val = String(v[k]);
  console.log(k, "=", val.length > 40 ? val.slice(0, 12) + "..." + val.slice(-6) + ` (len ${val.length})` : val);
}
console.log("\nFULL KEYS:", Object.keys(v).join(", "));
