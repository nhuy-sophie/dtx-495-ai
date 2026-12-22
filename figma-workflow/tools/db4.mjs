import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync("C:/Users/ADMIN/.local/share/opencode/opencode.db", { readOnly: true });
const r = db.prepare("select value from credential where label='figma'").get();
const v = JSON.parse(r.value);
console.log("metadata:", JSON.stringify(v.metadata, null, 2));
console.log("expires ISO:", new Date(v.expires).toISOString());
