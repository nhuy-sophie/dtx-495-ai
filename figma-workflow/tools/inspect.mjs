import { call } from "./fig.mjs";

const FILE = "yTxK6K2xdDwXnagobFQXv3";
const SESSION = "b0a71508-b649-4b77-b943-2c217b3cb06f";

const code = `
const ids = ["2050:1117","2050:1118","2050:1119","2050:1120","2050:1149","2050:1150","2059:1247","2059:1251","2059:1257","2059:1261","2059:1224","2059:1243","2059:1265","2059:1269","2059:1277","2059:1281","2059:1231","2059:1277"];
const out = [];
for (const id of ids) {
  const n = await figma.getNodeByIdAsync(id);
  if (!n) { out.push({id, missing:true}); continue; }
  const o = { id: n.id, name: n.name, type: n.type, x: n.x, y: n.y, w: n.width, h: n.height, parent: n.parent && n.parent.type };
  if (n.type === 'SHAPE_WITH_TEXT') {
    o.shapeType = n.shapeType;
    o.fills = n.fills;
    o.strokes = n.strokes;
    o.strokeWeight = n.strokeWeight;
    o.cornerRadius = n.cornerRadius;
    o.text = n.text.characters;
    o.font = n.text.fontName;
    o.fontSize = n.text.fontSize;
    o.textFills = n.text.fills;
    o.textAlign = n.text.textAlignHorizontal;
    o.textAutoResize = n.text.textAutoResize;
  }
  out.push(o);
}
const sec = await figma.getNodeByIdAsync("6:463");
const conn = await figma.getNodeByIdAsync("2059:1304");
const conn2 = await figma.getNodeByIdAsync("2059:1284");
const cinfo = c => c ? ({ id:c.id, type:c.type, name:c.name, lineType:c.connectorLineType, start:c.connectorStart, end:c.connectorEnd, startCap:c.connectorStartStrokeCap, endCap:c.connectorEndStrokeCap, strokeWeight:c.strokeWeight, strokes:c.strokes, text:c.text.characters, font:c.text.fontName, fontSize:c.text.fontSize, textFills:c.text.fills, width:c.width, height:c.height, x:c.x, y:c.y }) : null;
return { section: sec ? {id:sec.id,x:sec.x,y:sec.y,w:sec.width,h:sec.height, fills:sec.fills} : null, nodes: out, connectorA: cinfo(conn), connectorB: cinfo(conn2) };
`;

const r = await call("use_figma", {
  fileKey: FILE,
  code,
  description: "Read existing system map node styles and geometry",
  sessionId: SESSION,
  skillNames: "resource:figma-use,resource:figma-use-figjam",
});
console.log(r.isError ? "ERROR: " + r.text : r.text);
