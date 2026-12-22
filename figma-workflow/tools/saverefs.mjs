import { rpc, ensureInit } from "./fig.mjs";
import fs from "node:fs";
await ensureInit();
const skills = [
  ["skill://figma/figma-use-figjam/references/create-shape-with-text.md", "tools/ref-shape.md"],
  ["skill://figma/figma-use-figjam/references/create-connector.md", "tools/ref-connector.md"],
  ["skill://figma/figma-use-figjam/references/position-figjam-nodes.md", "tools/ref-position.md"],
  ["skill://figma/figma-use-figjam/references/figjam-colors.md", "tools/ref-colors.md"],
  ["skill://figma/figma-use-figjam/references/batch-modify.md", "tools/ref-batch.md"],
  ["skill://figma/figma-use-figjam/references/edit-text.md", "tools/ref-edittext.md"],
  ["skill://figma/figma-use-figjam/references/create-text.md", "tools/ref-text.md"],
];
for (const [uri, out] of skills) {
  try {
    const r = await rpc("resources/read", { uri });
    fs.writeFileSync(out, r[0].result.contents[0].text, "utf8");
    console.log("saved", out, r[0].result.contents[0].text.length);
  } catch (e) {
    console.log("fail", uri, e.message);
  }
}
