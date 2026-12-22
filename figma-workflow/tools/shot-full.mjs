import { call } from "./fig.mjs";
const r = await call("get_screenshot", {
  fileKey: "yTxK6K2xdDwXnagobFQXv3",
  nodeId: "6:463",
  maxDimension: 4400,
  sessionId: "b0a71508-b649-4b77-b943-2c217b3cb06f",
});
console.log(r.isError ? "ERROR: " + r.text : r.text);
