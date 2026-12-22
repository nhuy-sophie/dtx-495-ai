import { toolNames } from "./fig.mjs";
const tools = await toolNames();
for (const t of tools) {
  const req = (t.inputSchema.required || []).join(", ");
  console.log(`- ${t.name} (req: ${req})`);
  console.log(`  ${(t.description || "").split("\n")[0].slice(0, 300)}`);
}
