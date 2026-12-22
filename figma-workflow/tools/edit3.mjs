import { call } from "./fig.mjs";

const FILE = "yTxK6K2xdDwXnagobFQXv3";
const SESSION = "b0a71508-b649-4b77-b943-2c217b3cb06f";

const code = `
const FONT = { family: 'Inter', style: 'Medium' };
await figma.loadFontAsync(FONT);
const DARK_LINE = { r: 0x1E/255, g: 0x1E/255, b: 0x1E/255 };

function link(startId, startMagnet, endId, endMagnet, label, lineType) {
  const c = figma.createConnector();
  c.connectorStart = { endpointNodeId: startId, magnet: startMagnet };
  c.connectorEnd = { endpointNodeId: endId, magnet: endMagnet };
  c.connectorStartStrokeCap = 'NONE';
  c.connectorEndStrokeCap = 'ARROW_LINES';
  c.connectorLineType = lineType || 'ELBOWED';
  c.strokeWeight = 2;
  c.strokes = [{ type: 'SOLID', color: DARK_LINE }];
  c.text.fontName = FONT;
  c.text.fontSize = 16;
  c.text.characters = label;
  c.text.fills = [{ type:'SOLID', color: {r:0,g:0,b:0}, opacity: 0.8 }];
  c.name = label;
  return c;
}

const IO_SCREENED = "2059:1261";
const SKILL_CHECKS = "2059:1251";
const APPROVE = "2059:1231";
const EXPORT = "2059:1227";
const APPROVED_DOC = "2059:1243";
const SKILL_AUDIT = "2072:1223";
const PROBLEMS = "2072:1229";
const REPORT_PROBLEMS = "2072:1233";
const REPORT_CLEAR = "2072:1237";
const DATA_FOUND = "2072:1241";
const PICK = "2059:1265";
const DECIDE_WEIGHT = "2072:1245";

const created = [];
const add = (c) => { created.push(c.id); return c; };

// screener -> auditor and screener -> analyst
add(link(SKILL_CHECKS, 'RIGHT', IO_SCREENED, 'LEFT', 'Screened rows', 'STRAIGHT'));
add(link(IO_SCREENED, 'BOTTOM', SKILL_AUDIT, 'TOP', 'Screened sheet', 'STRAIGHT'));
add(link(IO_SCREENED, 'RIGHT', APPROVE, 'BOTTOM', 'Screened sheet', 'STRAIGHT'));

// auditor lane
add(link(SKILL_AUDIT, 'RIGHT', PROBLEMS, 'LEFT', 'Check results', 'STRAIGHT'));
add(link(PROBLEMS, 'RIGHT', REPORT_PROBLEMS, 'LEFT', 'Yes: problems', 'STRAIGHT'));
add(link(PROBLEMS, 'BOTTOM', REPORT_CLEAR, 'LEFT', 'No: none found', 'ELBOWED'));
add(link(REPORT_PROBLEMS, 'LEFT', APPROVE, 'BOTTOM', 'Audit report', 'STRAIGHT'));
add(link(REPORT_CLEAR, 'LEFT', APPROVE, 'BOTTOM', 'Audit report', 'STRAIGHT'));
add(link(REPORT_PROBLEMS, 'TOP', EXPORT, 'TOP', 'Fix inputs or settings, re-run', 'ELBOWED'));

// senior valuer lane
add(link(APPROVED_DOC, 'LEFT', DATA_FOUND, 'TOP', 'Approved sheet only', 'ELBOWED'));
add(link(DATA_FOUND, 'RIGHT', PICK, 'LEFT', 'Yes: found', 'STRAIGHT'));
add(link(DATA_FOUND, 'BOTTOM', DECIDE_WEIGHT, 'LEFT', 'No: missing', 'ELBOWED'));
add(link(DECIDE_WEIGHT, 'TOP', PICK, 'BOTTOM', 'Comps kept or weighted', 'STRAIGHT'));

return { created, count: created.length };
`;

const r = await call("use_figma", {
  fileKey: FILE,
  code,
  description: "Wire the comp-auditor lane, screened sheet and audit report arrows, and Data found branch, all labeled",
  sessionId: SESSION,
  skillNames: "resource:figma-use,resource:figma-use-figjam",
});
console.log(r.isError ? "ERROR: " + r.text : r.text);
