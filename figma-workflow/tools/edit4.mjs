import { call } from "./fig.mjs";

const FILE = "yTxK6K2xdDwXnagobFQXv3";
const SESSION = "b0a71508-b649-4b77-b943-2c217b3cb06f";

const ids = [
  "2072:1219","2072:1223","2072:1229","2072:1233","2072:1237","2072:1241","2072:1245",
  "2073:1218","2073:1222","2073:1226","2073:1230","2073:1234","2073:1238","2073:1242","2073:1246","2073:1250","2073:1254","2073:1258","2073:1262","2073:1266",
];

const code = `
const ids = ${JSON.stringify(ids)};
const sec = await figma.getNodeByIdAsync("6:463");
const moved = [];
const missing = [];
for (const id of ids) {
  const n = await figma.getNodeByIdAsync(id);
  if (!n) { missing.push(id); continue; }
  const x = n.x, y = n.y;
  sec.appendChild(n);
  n.x = x; n.y = y;
  moved.push({ id, x: n.x, y: n.y, parent: n.parent.type });
}
return { moved, missing };
`;

const r = await call("use_figma", {
  fileKey: FILE,
  code,
  description: "Reparent the new audit shapes and connectors into the Agent System section",
  sessionId: SESSION,
  skillNames: "resource:figma-use,resource:figma-use-figjam",
});
console.log(r.isError ? "ERROR: " + r.text : r.text);
