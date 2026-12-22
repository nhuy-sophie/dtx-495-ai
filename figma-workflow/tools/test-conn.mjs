import { call } from "./fig.mjs";

const code = `
const tests = [];
const c1 = await figma.getNodeByIdAsync("2073:1242");
c1.connectorStart = { endpointNodeId: "2072:1233", position: { x: 0, y: 0.5 } };
c1.connectorEnd = { endpointNodeId: "2059:1231", position: { x: 0.45, y: 1 } };
await new Promise(r => setTimeout(r, 50));
tests.push({ id: c1.id, start: c1.connectorStart, end: c1.connectorEnd, x: Math.round(c1.x), y: Math.round(c1.y), w: Math.round(c1.width), h: Math.round(c1.height) });

const c2 = await figma.getNodeByIdAsync("2073:1218");
c2.connectorStart = { endpointNodeId: "2059:1251", magnet: "RIGHT" };
c2.connectorEnd = { endpointNodeId: "2059:1261", magnet: "LEFT" };
await new Promise(r => setTimeout(r, 50));
tests.push({ id: c2.id, start: c2.connectorStart, end: c2.connectorEnd, x: Math.round(c2.x), y: Math.round(c2.y), w: Math.round(c2.width), h: Math.round(c2.height) });

return tests;
`;

const r = await call("use_figma", {
  fileKey: "yTxK6K2xdDwXnagobFQXv3",
  code,
  description: "Test connector magnet and position anchoring",
  sessionId: "b0a71508-b649-4b77-b943-2c217b3cb06f",
  skillNames: "resource:figma-use,resource:figma-use-figjam",
});
console.log(r.isError ? "ERROR: " + r.text : r.text);
