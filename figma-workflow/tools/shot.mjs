import { call } from "./fig.mjs";

const FILE = "yTxK6K2xdDwXnagobFQXv3";
const SESSION = "b0a71508-b649-4b77-b943-2c217b3cb06f";
const nodeId = process.argv[2] || "6:463";
const max = process.argv[3] || "2600";

const r = await call("get_screenshot", {
  fileKey: FILE,
  nodeId,
  maxDimension: Number(max),
  sessionId: SESSION,
});
console.log(r.isError ? "ERROR: " + r.text : r.text);
