import { call } from "./fig.mjs";

const code = `
const out = { moved: [], errors: [] };

// 1. Drop the Export step so the re-run line clears the lane border
const exp = await figma.getNodeByIdAsync("2059:1227");
exp.y = 2475;
out.moved.push({ id: exp.id, x: exp.x, y: exp.y });

// 2. Re-anchor connectors to shape edges so arrowheads show and lines stay clear
async function anchor(id, start, end, lineType) {
  const c = await figma.getNodeByIdAsync(id);
  if (!c) { out.errors.push("missing " + id); return; }
  if (lineType) c.connectorLineType = lineType;
  c.connectorStart = start;
  await figma.getNodeByIdAsync(id);
  c.connectorEnd = end;
  await figma.getNodeByIdAsync(id);
  out.anchored = out.anchored || [];
  out.anchored.push({ id, start: c.connectorStart, end: c.connectorEnd, x: Math.round(c.x), y: Math.round(c.y), w: Math.round(c.width), h: Math.round(c.height) });
}

const S = "2059:1261";   // screened-comps.csv I/O
const K = "2059:1251";   // skill comp-checks
const A = "2059:1231";   // approve each flag?
const D = "2059:1243";   // approved comp sheet
const SK = "2072:1223";  // skill comp-audit
const P = "2072:1229";   // problems found?
const RP = "2072:1233";  // report problems
const RC = "2072:1237";  // report clear
const DF = "2072:1241";  // data found?
const PICK = "2059:1265";
const DW = "2072:1245";
const EVERY = "2059:1277";

await anchor("2073:1218", { endpointNodeId: K, position: { x: 1, y: 0.5 } }, { endpointNodeId: S, position: { x: 0, y: 0.5 } }, 'STRAIGHT');
await anchor("2073:1222", { endpointNodeId: S, position: { x: 0.5, y: 1 } }, { endpointNodeId: SK, position: { x: 0.5, y: 0 } }, 'STRAIGHT');
await anchor("2073:1226", { endpointNodeId: S, position: { x: 1, y: 0.5 } }, { endpointNodeId: A, position: { x: 0.3, y: 1 } }, 'STRAIGHT');
await anchor("2073:1230", { endpointNodeId: SK, position: { x: 1, y: 0.5 } }, { endpointNodeId: P, position: { x: 0, y: 0.5 } }, 'STRAIGHT');
await anchor("2073:1234", { endpointNodeId: P, position: { x: 1, y: 0.5 } }, { endpointNodeId: RP, position: { x: 0, y: 0.45 } }, 'STRAIGHT');
await anchor("2073:1238", { endpointNodeId: P, position: { x: 0.5, y: 1 } }, { endpointNodeId: RC, position: { x: 0, y: 0.5 } }, 'ELBOWED');
await anchor("2073:1242", { endpointNodeId: RP, position: { x: 0, y: 0.5 } }, { endpointNodeId: A, position: { x: 0.62, y: 1 } }, 'STRAIGHT');
await anchor("2073:1246", { endpointNodeId: RC, position: { x: 0, y: 0.35 } }, { endpointNodeId: A, position: { x: 0.85, y: 1 } }, 'STRAIGHT');
await anchor("2073:1254", { endpointNodeId: D, position: { x: 0.5, y: 1 } }, { endpointNodeId: DF, position: { x: 0.5, y: 0 } }, 'ELBOWED');
await anchor("2073:1258", { endpointNodeId: DF, position: { x: 1, y: 0.5 } }, { endpointNodeId: PICK, position: { x: 0, y: 0.5 } }, 'STRAIGHT');
await anchor("2073:1266", { endpointNodeId: DW, position: { x: 0.5, y: 0 } }, { endpointNodeId: PICK, position: { x: 0.5, y: 1 } }, 'STRAIGHT');
await anchor("2060:1227", { endpointNodeId: EVERY, position: { x: 0, y: 0.3 } }, { endpointNodeId: PICK, position: { x: 1, y: 0.6 } }, 'ELBOWED');
await anchor("2059:1324", { endpointNodeId: PICK, position: { x: 1, y: 0.32 } }, { endpointNodeId: "2059:1269", position: { x: 0, y: 0.5 } }, 'ELBOWED');

return out;
`;

const r = await call("use_figma", {
  fileKey: "yTxK6K2xdDwXnagobFQXv3",
  code,
  description: "Re-anchor all remodeled connectors to shape edges and clear the overlapping routes",
  sessionId: "b0a71508-b649-4b77-b943-2c217b3cb06f",
  skillNames: "resource:figma-use,resource:figma-use-figjam",
});
console.log(r.isError ? "ERROR: " + r.text : r.text);
