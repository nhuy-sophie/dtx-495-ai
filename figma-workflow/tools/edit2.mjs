import { call } from "./fig.mjs";

const FILE = "yTxK6K2xdDwXnagobFQXv3";
const SESSION = "b0a71508-b649-4b77-b943-2c217b3cb06f";

const code = `
const h = (r,g,b) => ({ r: r/255, g: g/255, b: b/255 });
const DARK = h(0x14,0x14,0x1A);
const WHITE = h(0xFF,0xFF,0xFF);
const FONT = { family: 'Inter', style: 'Medium' };
await figma.loadFontAsync(FONT);

const sec = await figma.getNodeByIdAsync("6:463");
const created = [];

function makeShape({ label, shapeType, fill, stroke, x, y, w, h: hh, fontSize = 18, textFill = DARK, align = 'CENTER', radius = 6, strokeWeight = 4 }) {
  const s = figma.createShapeWithText();
  s.shapeType = shapeType;
  s.text.fontName = FONT;
  s.text.fontSize = fontSize;
  s.text.textAlignHorizontal = align;
  s.text.characters = label;
  s.fills = [{ type:'SOLID', color: fill }];
  s.strokes = [{ type:'SOLID', color: stroke }];
  s.strokeWeight = strokeWeight;
  s.cornerRadius = radius;
  s.text.fills = [{ type:'SOLID', color: textFill }];
  s.x = x; s.y = y;
  s.resize(w, hh);
  created.push(s.id);
  return s;
}

// Lane label for the new auditor lane
const lane = makeShape({
  label: 'comp-auditor\\n(agent)',
  shapeType: 'SQUARE',
  fill: h(0x75,0x75,0x75), stroke: h(0x5E,0x5E,0x5E),
  x: 120, y: 3022, w: 260, h: 400,
  fontSize: 28, textFill: WHITE,
});
lane.name = 'comp-auditor (agent)';

// Auditor lane: skill -> decision -> two report outputs
const skill = makeShape({
  label: 'Skill comp-audit',
  shapeType: 'PREDEFINED_PROCESS',
  fill: h(0xC6,0xFA,0xF6), stroke: h(0x5A,0xD8,0xCC),
  x: 1520, y: 3140, w: 240, h: 165, radius: 0,
});
const decide = makeShape({
  label: 'Problems found?',
  shapeType: 'DIAMOND',
  fill: h(0xFF,0xEC,0xBD), stroke: h(0xFF,0xC9,0x43),
  x: 1900, y: 3130, w: 240, h: 185,
});
const reportProblems = makeShape({
  label: 'audit-report.md: problems by row',
  shapeType: 'PARALLELOGRAM_RIGHT',
  fill: h(0xDC,0xCC,0xFF), stroke: h(0x87,0x4F,0xFF),
  x: 2320, y: 3055, w: 240, h: 150,
});
const reportClear = makeShape({
  label: 'audit-report.md: no problems',
  shapeType: 'PARALLELOGRAM_RIGHT',
  fill: h(0xDC,0xCC,0xFF), stroke: h(0x87,0x4F,0xFF),
  x: 2320, y: 3237, w: 240, h: 150,
});

// Senior valuer lane: Data found? + No-branch step
const dataFound = makeShape({
  label: 'Data found?',
  shapeType: 'DIAMOND',
  fill: h(0xFF,0xEC,0xBD), stroke: h(0xFF,0xC9,0x43),
  x: 2900, y: 3472, w: 240, h: 185,
});
const decideWeight = makeShape({
  label: 'Decide weight or drop comp',
  shapeType: 'SQUARE',
  fill: h(0xC2,0xE5,0xFF), stroke: h(0x3D,0xAD,0xFF),
  x: 3308, y: 3722, w: 240, h: 165,
});

// keep names tidy
skill.name = 'B4 Skill comp-audit';
decide.name = 'B5 Problems found?';
reportProblems.name = 'B6 audit-report.md: problems by row';
reportClear.name = 'B7 audit-report.md: no problems';
dataFound.name = 'C1 Data found?';
decideWeight.name = 'C3 Decide weight or drop comp';

return { created, ids: { lane: lane.id, skill: skill.id, decide: decide.id, reportProblems: reportProblems.id, reportClear: reportClear.id, dataFound: dataFound.id, decideWeight: decideWeight.id } };
`;

const r = await call("use_figma", {
  fileKey: FILE,
  code,
  description: "Create comp-auditor lane label and the new audit / data-found shapes",
  sessionId: SESSION,
  skillNames: "resource:figma-use,resource:figma-use-figjam",
});
console.log(r.isError ? "ERROR: " + r.text : r.text);
