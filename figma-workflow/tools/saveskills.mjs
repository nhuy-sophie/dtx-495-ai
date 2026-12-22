import { rpc, ensureInit } from "./fig.mjs";
import fs from "node:fs";
await ensureInit();
for (const [uri, out] of [
  ["skill://figma/figma-use/SKILL.md", "tools/skill-use.md"],
  ["skill://figma/figma-use-figjam/SKILL.md", "tools/skill-figjam.md"],
]) {
  const r = await rpc("resources/read", { uri });
  fs.writeFileSync(out, r[0].result.contents[0].text, "utf8");
}
console.log("ok");
