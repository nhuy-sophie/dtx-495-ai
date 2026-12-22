import { call } from "./fig.mjs";

const FILE = "yTxK6K2xdDwXnagobFQXv3";
const SESSION = "b0a71508-b649-4b77-b943-2c217b3cb06f";

const code = `
const h = (r,g,b) => ({ r: r/255, g: g/255, b: b/255 });
const VIOLET_FILL = h(0xDC,0xCC,0xFF);
const VIOLET_STROKE = h(0x87,0x4F,0xFF);
const DARK = h(0x14,0x14,0x1A);
const deleted = [];
const mutated = [];

// 1. Remove old connectors around the old audit-pass diamond
for (const id of ["2059:1296","2059:1300","2059:1304","2059:1320"]) {
  const n = await figma.getNodeByIdAsync(id);
  if (n) { n.remove(); deleted.push(id); }
}
// 2. Remove the "Skill comp-audit passes?" diamond
const oldDiamond = await figma.getNodeByIdAsync("2059:1257");
if (oldDiamond) { oldDiamond.remove(); deleted.push("2059:1257"); }

// 3. Turn screened-comps.csv document into a purple Input/Output shape, move it left
const doc = await figma.getNodeByIdAsync("2059:1261");
doc.shapeType = 'PARALLELOGRAM_RIGHT';
doc.fills = [{ type:'SOLID', color: VIOLET_FILL }];
doc.strokes = [{ type:'SOLID', color: VIOLET_STROKE }];
doc.x = 1600; doc.y = 2770;
doc.name = "B3 screened-comps.csv + footer";
mutated.push(doc.id);

// 4. Lane labels: grow/reposition to match new lane heights
const labels = [
  ["2050:1117", 120, 2342, 260, 340],
  ["2050:1118", 120, 2682, 260, 340],
  ["2050:1119", 120, 3422, 260, 500],
  ["2050:1120", 120, 3922, 260, 340],
];
for (const [id,x,y,w,hh] of labels) {
  const n = await figma.getNodeByIdAsync(id);
  n.x = x; n.y = y; n.resize(w, hh);
  mutated.push(id);
}

// 5. Background lane rows
const rows = [
  ["2050:1149", 120, 2342, 4248, 340],
  ["2050:1150", 120, 2682, 4248, 340],
  ["2050:1151", 120, 3022, 4248, 400],
];
for (const [id,x,y,w,hh] of rows) {
  const n = await figma.getNodeByIdAsync(id);
  n.x = x; n.y = y; n.resize(w, hh);
  mutated.push(id);
}
const row4 = await figma.getNodeByIdAsync("2050:1152");
row4.x = 120; row4.y = 3422; row4.resize(4248, 500);
mutated.push(row4.id);

// new reviewer row
const group = await figma.getNodeByIdAsync("2063:1217");
const newRow = figma.createShapeWithText();
newRow.shapeType = 'SQUARE';
newRow.fills = [{ type:'SOLID', color: h(0xFF,0xFF,0xFF) }];
newRow.strokes = [{ type:'SOLID', color: h(0xB3,0xB3,0xB3) }];
newRow.strokeWeight = 4;
newRow.cornerRadius = 6;
newRow.name = "Lane 9";
newRow.text.fontSize = 16;
group.appendChild(newRow);
newRow.x = 120; newRow.y = 3922; newRow.resize(4248, 340);

// 6. Move existing Senior valuer + Reviewer shapes into their new rows
const moves = [
  ["2059:1265", 3308, 3452],  // Pick 3-5 comps
  ["2059:1269", 3708, 3452],  // Sales comparison section
  ["2059:1277", 3708, 4000],  // Every comp supported?
  ["2059:1281", 4108, 4005],  // Report to client
];
for (const [id,x,y] of moves) {
  const n = await figma.getNodeByIdAsync(id);
  n.x = x; n.y = y;
  mutated.push(id);
}

// 7. Quick check line moves below the taller map
const quick = await figma.getNodeByIdAsync("2050:1121");
quick.y = 4290;
mutated.push(quick.id);

// 8. Grow the section to fit
const sec = await figma.getNodeByIdAsync("6:463");
sec.resize(4400, 4340);
mutated.push(sec.id);

return { deleted, mutated, createdNodeIds: [newRow.id], section: { id: sec.id, w: sec.width, h: sec.height } };
`;

const r = await call("use_figma", {
  fileKey: FILE,
  code,
  description: "Add comp-auditor lane row, convert screened-comps doc to purple Input/Output, remove old audit diamond, move senior/reviewer shapes",
  sessionId: SESSION,
  skillNames: "resource:figma-use,resource:figma-use-figjam",
});
console.log(r.isError ? "ERROR: " + r.text : r.text);
