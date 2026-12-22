import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync("C:/Users/ADMIN/.local/share/opencode/opencode.db", { readOnly: true });
const creds = db.prepare("select id, label, integration_id, active from credential").all();
console.log("CREDS:", JSON.stringify(creds, null, 1));
const acc = db.prepare("select * from account").all();
console.log("ACCOUNTS:", JSON.stringify(acc.map(a => ({ id: a.id, email: a.email, url: a.url })), null, 1));
