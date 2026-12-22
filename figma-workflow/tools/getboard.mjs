import { call } from "./fig.mjs";
import fs from "node:fs";

const FILE = "yTxK6K2xdDwXnagobFQXv3";
const SESSION = "b0a71508-b649-4b77-b943-2c217b3cb06f";
const nodeId = process.argv[2] || "0:1";
const out = `tools/board-${nodeId.replace(":", "-")}.xml`;
const r = await call("get_figjam", { fileKey: FILE, nodeId, sessionId: SESSION });
if (r.isError) console.log("ERROR:", r.text?.slice(0, 2000));
else {
  fs.writeFileSync(out, r.text, "utf8");
  console.log("saved", out, "bytes:", r.text.length);
}
