import { call } from "./fig.mjs";
const r = await call("whoami", {}, { raw: true });
console.log(JSON.stringify(r).slice(0, 3000));
