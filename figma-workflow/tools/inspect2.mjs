import { call } from "./fig.mjs";

const code = `
const ids = ["2073:1218","2073:1222","2073:1226","2073:1230","2073:1234","2073:1238","2073:1242","2073:1246","2073:1250","2073:1254","2073:1258","2073:1262","2073:1266","2060:1227","2059:1324","2059:1328","2059:1332"];
const out = [];
for (const id of ids) {
  const c = await figma.getNodeByIdAsync(id);
  if (!c) { out.push({id, missing:true}); continue; }
  out.push({ id, name: c.name, label: c.text.characters, x: Math.round(c.x), y: Math.round(c.y), w: Math.round(c.width), h: Math.round(c.height), start: c.connectorStart, end: c.connectorEnd, line: c.connectorLineType });
}
return out;
`;

const r = await call("use_figma", {
  fileKey: "yTxK6K2xdDwXnagobFQXv3",
  code,
  description: "Read connector routing and endpoint magnets",
  sessionId: "b0a71508-b649-4b77-b943-2c217b3cb06f",
  skillNames: "resource:figma-use,resource:figma-use-figjam",
});
console.log(r.isError ? "ERROR: " + r.text : r.text);
