import { call, rpc, ensureInit } from "./fig.mjs";

const mode = process.argv[2];
await ensureInit();

if (mode === "resources") {
  const r = await rpc("resources/list", {});
  console.log(JSON.stringify(r, null, 1).slice(0, 6000));
  const t = await rpc("resources/templates/list", {});
  console.log("TEMPLATES:", JSON.stringify(t, null, 1).slice(0, 3000));
  const p = await rpc("prompts/list", {});
  console.log("PROMPTS:", JSON.stringify(p, null, 1).slice(0, 3000));
}
if (mode === "session") {
  const r = await call("create_session", {
    fileKey: "yTxK6K2xdDwXnagobFQXv3",
    description: "Edit the section 7 System Map for Milestone 2: add a comp-auditor lane, restructure the comp-audit flow, add data-found decision in Senior valuer lane.",
  });
  console.log(JSON.stringify(r, null, 1).slice(0, 4000));
}
if (mode === "whoami") {
  const r = await call("whoami", {});
  console.log(JSON.stringify(r, null, 1).slice(0, 3000));
}
