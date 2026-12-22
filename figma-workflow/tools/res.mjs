import { rpc, ensureInit } from "./fig.mjs";
await ensureInit();
const uri = process.argv[2];
const r = await rpc("resources/read", { uri });
const c = r[0]?.result?.contents?.[0];
console.log(c ? (c.text || `[blob ${c.mimeType}]`) : JSON.stringify(r).slice(0, 1000));
