import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync("C:/Users/ADMIN/.local/share/opencode/opencode.db", { readOnly: true });
const t = db.prepare("select name from sqlite_master where type='table'").all();
console.log("TABLES:", JSON.stringify(t, null, 1));
