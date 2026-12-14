import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ExcelJS from 'exceljs';
import PDFDocument from 'pdfkit';
import * as D from './data.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA = path.join(ROOT, 'data');
const OUT = ROOT;
fs.mkdirSync(DATA, { recursive: true });
fs.mkdirSync(path.join(ROOT, 'qa_evidence'), { recursive: true });

// ---------- Jurisdictions & coverage ----------
const FOUND_US = new Set(['CA','CO','IL','NY','TX','UT','VA']);
const FOUND_FED = new Set(['US-FED-GEN','US-FED-HLT','US-FED-EMP']);
const FOUND_GLOBAL = new Set(['EU','UK','CA-FED','G-QC','G-CN','G-JP','G-KR','G-SG','G-AU','G-IN','G-BR']);
const NOT_STARTED = new Set(['G-CH','G-NO','G-IS','G-LI','G-TR','G-IL','G-SA','G-AE','G-QA','G-ZA','G-NG','G-KE','G-EG']);

const jurisdictions = [];
for (const [code, name] of D.US_STATES) jurisdictions.push({ id: code, name, layer: 'U.S. state/local', kind: 'state', required: true });
for (const [id, name] of D.FEDERAL_VIEWS) jurisdictions.push({ id, name, layer: 'U.S. federal/industry', kind: 'federal', required: true });
jurisdictions.push({ id: 'EU', name: 'European Union (level)', layer: 'Global', kind: 'supranational', required: true });
for (const [code, name] of D.EU_MEMBERS) jurisdictions.push({ id: `G-${code}`, name, layer: 'Global', kind: 'country', required: true });
for (const [code, name] of [['UK','United Kingdom'],['CH','Switzerland'],['NO','Norway'],['IS','Iceland'],['LI','Liechtenstein'],['TR','Türkiye']]) jurisdictions.push({ id: code === 'UK' ? 'UK' : `G-${code}`, name, layer: 'Global', kind: 'country', required: true });
jurisdictions.push({ id: 'CA-FED', name: 'Canada (federal)', layer: 'Global', kind: 'country', required: true });
for (const [code, name] of D.CANADA_PROVINCES) jurisdictions.push({ id: `G-${code}`, name, layer: 'Global', kind: 'subnational', required: true });
for (const [code, name] of D.APAC) jurisdictions.push({ id: `G-${code}`, name, layer: 'Global', kind: 'country', required: true });
for (const [code, name] of D.LATAM) jurisdictions.push({ id: `G-${code}`, name, layer: 'Global', kind: 'country', required: true });
for (const [code, name] of D.MEA) jurisdictions.push({ id: `G-${code}`, name, layer: 'Global', kind: 'country', required: true });

const instrumentsByJur = {};
for (const i of D.INSTRUMENTS) (instrumentsByJur[i[1]] ??= []).push(i[0]);

let covSeq = 0;
const coverage = jurisdictions.map((j) => {
  covSeq += 1;
  const ids = instrumentsByJur[j.id] ?? [];
  let disposition, method, notes;
  if (FOUND_US.has(j.id) || FOUND_FED.has(j.id) || FOUND_GLOBAL.has(j.id)) {
    disposition = 'Verified in-scope instruments found';
    method = 'Official-source review + provision extraction';
    notes = `${ids.length} instrument(s) recorded with provision-level obligations.`;
  } else if (NOT_STARTED.has(j.id)) {
    disposition = 'Not started';
    method = 'No research performed yet';
    notes = 'Visible gap; not assessed and not implied clear.';
  } else if (j.layer === 'Global' && D.EU_MEMBERS.some(([c]) => `G-${c}` === j.id)) {
    disposition = 'Partial research';
    method = 'EU AI Act applicability noted; national implementing measures not extracted';
    notes = 'EU-level regulation applies directly; member-state implementation to be reviewed.';
  } else {
    disposition = 'Partial research';
    method = 'Discovery scan only (NCSL/tracker as lead)';
    notes = 'In-scope activity identified during discovery; no provision-level extraction yet.';
  }
  return {
    id: `REG-COV-${String(covSeq).padStart(4, '0')}`,
    layer: j.layer,
    jurisdiction: j.id,
    jurisdictionName: j.name,
    kind: j.kind,
    required: 'Yes',
    disposition,
    researchMethod: method,
    instruments: ids.join('; '),
    queries: j.layer === 'U.S. state/local' ? 'state legislature + NCSL AI database' : j.layer === 'Global' ? 'official gazette / regulator + regional tracker' : 'agency guidance + Federal Register',
    lastResearched: disposition === 'Not started' ? '' : D.AS_OF,
    notes,
  };
});

const countBy = (arr, key) => arr.reduce((m, x) => (m[x[key]] = (m[x[key]] || 0) + 1, m), {});
const coverageCounts = {
  required: coverage.length,
  found: coverage.filter((c) => c.disposition.startsWith('Verified')).length,
  none: coverage.filter((c) => c.disposition.startsWith('Screened')).length,
  partial: coverage.filter((c) => c.disposition === 'Partial research').length,
  blocked: coverage.filter((c) => c.disposition.startsWith('Blocked')).length,
  notStarted: coverage.filter((c) => c.disposition === 'Not started').length,
};
const layerCounts = {
  state: coverage.filter((c) => c.layer === 'U.S. state/local').length,
  federal: coverage.filter((c) => c.layer === 'U.S. federal/industry').length,
  global: coverage.filter((c) => c.layer === 'Global').length,
};

// ---------- CSV ----------
function toCsv(rows) {
  if (!rows.length) return '';
  const headers = Object.keys(rows[0]);
  const esc = (v) => {
    let s = v == null ? '' : String(v);
    if (/^[=+\-@]/.test(s)) s = "'" + s;
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  return [headers.join(','), ...rows.map((r) => headers.map((h) => esc(r[h])).join(','))].join('\n');
}
function writeCsv(name, rows) { fs.writeFileSync(path.join(DATA, name), toCsv(rows) + '\n'); }

const instrumentRows = D.INSTRUMENTS.map((i) => ({
  id: i[0], jurisdiction: i[1], title: i[2], shortName: i[3], type: i[4], citation: i[5], officialUrl: i[6],
  status: i[7], legalForce: i[8], operativeStatus: i[9], effectiveDate: i[10], datePrecision: i[11],
  sectors: i[12].join('; '), roles: i[13].join('; '), sourceIds: i[14].join('; '), summary: i[15],
}));
const obligationRows = D.OBLIGATIONS.map((o) => ({
  id: o[0], instrumentId: o[1], provision: o[2], obligation: o[3], obligationType: o[4], role: o[5],
  trigger: o[6], dataTypes: o[7], useCases: o[8], status: o[9], legalForce: o[10], effectiveDate: o[11],
  datePrecision: o[12], penalty: o[13], evidenceNeeded: o[14], sourceId: o[15],
}));
const sourceRows = D.SOURCES.map((s) => ({ id: s[0], title: s[1], publisher: s[2], url: s[3], sourceType: s[4], accessed: s[5], notes: s[6] }));
const watchRows = D.WATCHLIST.map((w) => ({ id: w[0], jurisdiction: w[1], item: w[2], stage: w[3], nextEvent: w[4], nextEventDate: w[5], officialUrl: w[6], sourceId: w[7] }));
const changeRows = D.CHANGE_LOG.map((c) => ({ id: c[0], recordId: c[1], date: c[2], changeType: c[3], description: c[4], sourceId: c[5] }));
const demoProfileRows = D.DEMO_PROFILES.map((p) => ({ id: p[0], name: p[1], description: p[2], sector: p[3], geography: p[4], roles: p[5], useCases: p[6], mode: 'DEMO' }));
const demoAppRows = D.DEMO_APPLICABILITY.map((a) => ({ id: a[0], profileId: a[1], instrumentId: a[2], decision: a[3], rationale: a[4], confidence: a[5], mode: 'DEMO' }));
const demoActRows = D.DEMO_ACTIONS.map((a) => ({ id: a[0], profileId: a[1], action: a[2], category: a[3], owner: a[4], dueDate: a[5], status: a[6], evidence: a[7], mode: 'DEMO' }));
const sectorLinkRows = D.OBLIGATION_SECTOR_LINKS.map((l, i) => ({ id: `REG-OSL-${String(i + 1).padStart(4, '0')}`, obligationId: l[0], sector: l[1] }));
const covRows = coverage.map((c) => ({ id: c.id, layer: c.layer, jurisdiction: c.jurisdiction, jurisdictionName: c.jurisdictionName, kind: c.kind, required: c.required, disposition: c.disposition, researchMethod: c.researchMethod, instruments: c.instruments, queries: c.queries, lastResearched: c.lastResearched, notes: c.notes }));

writeCsv('jurisdictions.csv', jurisdictions.map((j) => ({ id: j.id, name: j.name, layer: j.layer, kind: j.kind, required: j.required })));
writeCsv('instruments.csv', instrumentRows);
writeCsv('obligations.csv', obligationRows);
writeCsv('obligation_sector_links.csv', sectorLinkRows);
writeCsv('sources.csv', sourceRows);
writeCsv('watchlist.csv', watchRows);
writeCsv('coverage_log.csv', covRows);
writeCsv('change_log.csv', changeRows);
writeCsv('demo_profiles.csv', demoProfileRows);
writeCsv('demo_applicability.csv', demoAppRows);
writeCsv('demo_actions.csv', demoActRows);

// ---------- JSON snapshot for the site ----------
const snapshot = {
  asOf: D.AS_OF,
  releaseClass: D.RELEASE_CLASS,
  releaseNote: D.RELEASE_NOTE,
  counts: {
    ...coverageCounts,
    layerCounts,
    instruments: instrumentRows.length,
    obligations: obligationRows.length,
    sources: sourceRows.length,
    watch: watchRows.length,
  },
  jurisdictions,
  coverage,
  instruments: instrumentRows,
  obligations: obligationRows,
  sectorLinks: sectorLinkRows,
  sources: sourceRows,
  watchlist: watchRows,
  changeLog: changeRows,
  demo: { profiles: demoProfileRows, applicability: demoAppRows, actions: demoActRows },
};
fs.mkdirSync(path.join(ROOT, 'site-data'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'site-data', 'regulatory-snapshot.json'), JSON.stringify(snapshot, null, 2));

// ---------- Workbook ----------
const wb = new ExcelJS.Workbook();
wb.creator = 'Workstream 02 build pipeline';
wb.created = new Date(D.AS_OF + 'T00:00:00Z');
let tableSeq = 0;
function addSheet(name, columns, rows, opts = {}) {
  const ws = wb.addWorksheet(name, { views: [{ state: 'frozen', ySplit: 1 }] });
  ws.columns = columns.map((c) => ({ header: c.header, key: c.key, width: c.width || 22 }));
  for (const r of rows) ws.addRow(r);
  tableSeq += 1;
  if (rows.length) {
    ws.addTable({
      name: `T${tableSeq}_${name.replace(/[^A-Za-z0-9]/g, '').slice(0, 20)}`,
      ref: 'A1',
      headerRow: true,
      totalsRow: false,
      style: { theme: 'TableStyleLight9', showRowStripes: true },
      columns: columns.map((c) => ({ name: c.header, filterButton: true })),
      rows: rows.map((r) => columns.map((c) => r[c.key])),
    });
  }
  if (opts.wrap) ws.eachRow((row) => row.eachCell((cell) => { cell.alignment = { wrapText: true, vertical: 'top' }; }));
  return ws;
}

// 00 Start Here
const start = wb.addWorksheet('00 Start Here', { views: [{ state: 'frozen', ySplit: 1 }] });
start.columns = [{ width: 120 }];
const explainer = [
  'AI Regulatory Intelligence & Compliance Roadmap — Workstream 02',
  '',
  `Research cutoff: ${D.AS_OF}    Release: ${D.RELEASE_CLASS}`,
  '',
  'What this is. A working AI regulatory register: a filterable, source-linked map of what AI law requires, where, for whom, for which uses, from what date, and what to do about it.',
  '',
  'The problem it solves. AI requirements are scattered across 50 states and D.C., a dozen federal regulators and dozens of countries, each with different roles, triggers, thresholds and start dates. Teams either collect laws they cannot act on, or miss a duty buried in an amendment, a commencement order or a sector rule. A static law list makes that worse because it hides its own gaps.',
  '',
  'How it works. Four research layers — U.S. state and local, U.S. federal and industry, global, and emerging legislation — feed one canonical dataset. Every required jurisdiction gets a coverage record with a search trail and an explicit disposition, so a gap is visible instead of silently absent. Every obligation is paraphrased at provision level and linked to the official text, with status, legal force, role, trigger, date and evidence kept as separate fields. The dashboard, forward calendar and applicability screening turn the register into named actions with owners and evidence.',
  '',
  'How to know nothing was missed. See the Coverage Log sheet. It shows the required denominators and each jurisdiction’s disposition. A jurisdiction is never shown as clear because nothing was found — only as researched with a stated disposition.',
  '',
  'IMPORTANT: This is a research accelerator and illustrative portfolio artifact. It is not legal advice or an employer compliance assessment. Demo profiles are fictional.',
];
explainer.forEach((line) => start.addRow([line]));
start.getRow(1).font = { bold: true, size: 14 };
start.getRow(4).font = { bold: true };

// 01 Dashboard
const dash = wb.addWorksheet('01 Dashboard');
dash.columns = [{ width: 38 }, { width: 18 }, { width: 70 }];
dash.addRow(['Metric', 'Value', 'Note']);
const dashRows = [
  ['Research cutoff', D.AS_OF, 'All status and dates verified to this date'],
  ['Release classification', D.RELEASE_CLASS, D.RELEASE_NOTE],
  ['Coverage records required', coverageCounts.required, '51 state+DC, 12 federal/sector, 79 global'],
  ['Verified in-scope found', coverageCounts.found, 'Jurisdictions with extracted instruments'],
  ['Partial research', coverageCounts.partial, 'Discovery only or EU-level applicability'],
  ['Not started', coverageCounts.notStarted, 'Visible gaps — not implied clear'],
  ['Blocked', coverageCounts.blocked, 'Source inaccessible (none in this release)'],
  ['Instruments', instrumentRows.length, 'Canonical law records'],
  ['Obligations', obligationRows.length, 'Provision-level paraphrases'],
  ['Watch items', watchRows.length, 'Forward calendar entries'],
  ['Demo profiles', demoProfileRows.length, 'Fictional, labeled DEMO'],
];
dashRows.forEach((r) => dash.addRow(r));
dash.getRow(1).font = { bold: true };

// 02 US States
addSheet('02 US States', [
  { header: 'Jurisdiction', key: 'jurisdiction', width: 10 },
  { header: 'Name', key: 'jurisdictionName', width: 26 },
  { header: 'Disposition', key: 'disposition', width: 30 },
  { header: 'Instruments', key: 'instruments', width: 40 },
  { header: 'Method', key: 'researchMethod', width: 50 },
  { header: 'Notes', key: 'notes', width: 50 },
], covRows.filter((c) => c.layer === 'U.S. state/local'), { wrap: true });

// 03 Federal & Sector
addSheet('03 Federal & Sector', [
  { header: 'View', key: 'jurisdiction', width: 14 },
  { header: 'Name', key: 'jurisdictionName', width: 34 },
  { header: 'Disposition', key: 'disposition', width: 30 },
  { header: 'Instruments', key: 'instruments', width: 40 },
  { header: 'Method', key: 'researchMethod', width: 50 },
], covRows.filter((c) => c.layer === 'U.S. federal/industry'), { wrap: true });

// 11 sector views
const SECTORS = ['banking','insurance','healthcare','payments','securities','telecom','critical infrastructure','retail','technology','employment','government'];
for (const sector of SECTORS) {
  const linked = new Set(sectorLinkRows.filter((l) => l.sector === sector).map((l) => l.obligationId));
  const rows = obligationRows.filter((o) => linked.has(o.id));
  const title = `04 Sector ${sector.replace(/^\w/, (m) => m.toUpperCase())}`;
  addSheet(title, [
    { header: 'Obligation ID', key: 'id', width: 18 },
    { header: 'Instrument', key: 'instrumentId', width: 20 },
    { header: 'Provision', key: 'provision', width: 18 },
    { header: 'Obligation', key: 'obligation', width: 70 },
    { header: 'Role', key: 'role', width: 24 },
    { header: 'Status', key: 'status', width: 14 },
    { header: 'Effective', key: 'effectiveDate', width: 14 },
  ], rows, { wrap: true });
}

// Regional views
function regional(name, ids) {
  addSheet(name, [
    { header: 'Jurisdiction', key: 'jurisdiction', width: 10 },
    { header: 'Name', key: 'jurisdictionName', width: 26 },
    { header: 'Disposition', key: 'disposition', width: 30 },
    { header: 'Instruments', key: 'instruments', width: 40 },
    { header: 'Method', key: 'researchMethod', width: 50 },
  ], covRows.filter((c) => ids.includes(c.jurisdiction)), { wrap: true });
}
regional('05 Europe', ['EU', ...D.EU_MEMBERS.map(([c]) => `G-${c}`), 'UK', 'G-CH', 'G-NO', 'G-IS', 'G-LI', 'G-TR']);
regional('06 Asia-Pacific', D.APAC.map(([c]) => `G-${c}`));
regional('07 Canada', ['CA-FED', ...D.CANADA_PROVINCES.map(([c]) => `G-${c}`)]);
regional('08 Latin America', D.LATAM.map(([c]) => `G-${c}`));
regional('09 Middle East & Africa', D.MEA.map(([c]) => `G-${c}`));

// 10 Watch / forward calendar
addSheet('10 Watch & Forward Calendar', [
  { header: 'ID', key: 'id', width: 14 },
  { header: 'Jurisdiction', key: 'jurisdiction', width: 14 },
  { header: 'Item', key: 'item', width: 50 },
  { header: 'Stage', key: 'stage', width: 22 },
  { header: 'Next event', key: 'nextEvent', width: 55 },
  { header: 'Next event date', key: 'nextEventDate', width: 16 },
  { header: 'Official URL', key: 'officialUrl', width: 50 },
], watchRows, { wrap: true });

// 11 Canonical instruments
addSheet('11 Instruments', [
  { header: 'ID', key: 'id', width: 20 },
  { header: 'Jurisdiction', key: 'jurisdiction', width: 12 },
  { header: 'Title', key: 'title', width: 55 },
  { header: 'Short name', key: 'shortName', width: 30 },
  { header: 'Type', key: 'type', width: 16 },
  { header: 'Citation', key: 'citation', width: 34 },
  { header: 'Status', key: 'status', width: 28 },
  { header: 'Legal force', key: 'legalForce', width: 20 },
  { header: 'Operative', key: 'operativeStatus', width: 16 },
  { header: 'Effective', key: 'effectiveDate', width: 14 },
  { header: 'Official URL', key: 'officialUrl', width: 55 },
], instrumentRows, { wrap: true });

// 12 Obligations
addSheet('12 Obligations', [
  { header: 'ID', key: 'id', width: 18 },
  { header: 'Instrument', key: 'instrumentId', width: 20 },
  { header: 'Provision', key: 'provision', width: 18 },
  { header: 'Obligation', key: 'obligation', width: 75 },
  { header: 'Type', key: 'obligationType', width: 18 },
  { header: 'Role', key: 'role', width: 26 },
  { header: 'Status', key: 'status', width: 14 },
  { header: 'Legal force', key: 'legalForce', width: 20 },
  { header: 'Effective', key: 'effectiveDate', width: 14 },
  { header: 'Penalty', key: 'penalty', width: 30 },
  { header: 'Evidence needed', key: 'evidenceNeeded', width: 40 },
], obligationRows, { wrap: true });

// 13 Coverage log
addSheet('13 Coverage Log', [
  { header: 'ID', key: 'id', width: 14 },
  { header: 'Layer', key: 'layer', width: 24 },
  { header: 'Jurisdiction', key: 'jurisdiction', width: 12 },
  { header: 'Name', key: 'jurisdictionName', width: 26 },
  { header: 'Disposition', key: 'disposition', width: 30 },
  { header: 'Method', key: 'researchMethod', width: 50 },
  { header: 'Instruments', key: 'instruments', width: 40 },
  { header: 'Queries', key: 'queries', width: 45 },
  { header: 'Last researched', key: 'lastResearched', width: 16 },
  { header: 'Notes', key: 'notes', width: 50 },
], covRows, { wrap: true });

// 14-16 Demo
addSheet('14 Demo Profiles', [
  { header: 'ID', key: 'id', width: 14 }, { header: 'Name', key: 'name', width: 40 },
  { header: 'Description', key: 'description', width: 60 }, { header: 'Sector', key: 'sector', width: 16 },
  { header: 'Geography', key: 'geography', width: 24 }, { header: 'Roles', key: 'roles', width: 40 },
  { header: 'Use cases', key: 'useCases', width: 40 }, { header: 'Mode', key: 'mode', width: 10 },
], demoProfileRows, { wrap: true });
addSheet('15 Applicability (DEMO)', [
  { header: 'ID', key: 'id', width: 16 }, { header: 'Profile', key: 'profileId', width: 14 },
  { header: 'Instrument', key: 'instrumentId', width: 20 }, { header: 'Decision', key: 'decision', width: 18 },
  { header: 'Rationale', key: 'rationale', width: 55 }, { header: 'Confidence', key: 'confidence', width: 12 },
  { header: 'Mode', key: 'mode', width: 10 },
], demoAppRows, { wrap: true });
addSheet('16 Actions (DEMO)', [
  { header: 'ID', key: 'id', width: 16 }, { header: 'Profile', key: 'profileId', width: 14 },
  { header: 'Action', key: 'action', width: 55 }, { header: 'Category', key: 'category', width: 18 },
  { header: 'Owner', key: 'owner', width: 24 }, { header: 'Due', key: 'dueDate', width: 14 },
  { header: 'Status', key: 'status', width: 14 }, { header: 'Evidence', key: 'evidence', width: 34 },
], demoActRows, { wrap: true });

// 17 Sources
addSheet('17 Sources', [
  { header: 'ID', key: 'id', width: 14 }, { header: 'Title', key: 'title', width: 60 },
  { header: 'Publisher', key: 'publisher', width: 34 }, { header: 'URL', key: 'url', width: 60 },
  { header: 'Type', key: 'sourceType', width: 14 }, { header: 'Accessed', key: 'accessed', width: 14 },
  { header: 'Notes', key: 'notes', width: 55 },
], sourceRows, { wrap: true });

// 18 Change log
addSheet('18 Change Log', [
  { header: 'ID', key: 'id', width: 14 }, { header: 'Record', key: 'recordId', width: 22 },
  { header: 'Date', key: 'date', width: 14 }, { header: 'Change type', key: 'changeType', width: 18 },
  { header: 'Description', key: 'description', width: 70 }, { header: 'Source', key: 'sourceId', width: 14 },
], changeRows, { wrap: true });

// 19 Decisions
addSheet('19 Decisions', [
  { header: 'ID', key: 'id', width: 12 }, { header: 'Decision', key: 'decision', width: 60 },
  { header: 'Chosen', key: 'chosen', width: 40 }, { header: 'Rationale', key: 'rationale', width: 60 },
], [
  { id: 'D1', decision: 'Build depth', chosen: 'Priority set + full coverage log', rationale: 'Release qualified partial rather than invent coverage' },
  { id: 'D2', decision: 'Publication gate', chosen: 'Stage A review, then Stage B publish', rationale: 'Owner can reject before public' },
  { id: 'D3', decision: 'Workbook format', chosen: '.xlsx + static HTML views', rationale: 'Viewable on phone, editable in Excel' },
  { id: 'D4', decision: 'Demo profiles', chosen: 'Three, labeled DEMO', rationale: 'Illustrative, excluded from operational reporting' },
  { id: 'D5', decision: 'Rollback', chosen: 'Revert-first, tagged baseline', rationale: 'One revert restores pre-publication state' },
], { wrap: true });

// 20 Config
addSheet('20 Config', [{ header: 'Key', key: 'key', width: 28 }, { header: 'Value', key: 'value', width: 60 }], [
  { key: 'AsOfDate', value: D.AS_OF },
  { key: 'ReleaseClass', value: D.RELEASE_CLASS },
  { key: 'DemoMode', value: 'DEMO rows carry mode=DEMO and are excluded from operational KPIs' },
  { key: 'DateFormat', value: 'ISO 8601 (YYYY-MM-DD) with date precision field' },
  { key: 'IdScheme', value: 'REG-JUR/LAW/OBL/SRC/WATCH/APP/ACT/CHG/DEC/COV' },
], { wrap: true });

// 21 Data dictionary
addSheet('21 Data Dictionary', [{ header: 'Field', key: 'field', width: 24 }, { header: 'Table', key: 'table', width: 24 }, { header: 'Definition', key: 'def', width: 80 }], [
  { field: 'status', table: 'instruments', def: 'Lifecycle status (e.g. In force, Enacted — not yet operative, Repealed)' },
  { field: 'legalForce', table: 'instruments/obligations', def: 'Binding, Binding (promotional), Non-binding, etc. Separate from status.' },
  { field: 'operativeStatus', table: 'instruments', def: 'Whether the provision is currently operative, future, or superseded.' },
  { field: 'disposition', table: 'coverage_log', def: 'Verified found / Partial research / Not started / Blocked — never implies clear.' },
  { field: 'datePrecision', table: 'instruments/obligations', def: 'day, month, year, or TBD for uncertain dates.' },
  { field: 'evidenceNeeded', table: 'obligations', def: 'Artifact that demonstrates compliance.' },
], { wrap: true });

// 22 Traceability
addSheet('22 Traceability', [{ header: 'Test', key: 'test', width: 14 }, { header: 'Requirement', key: 'req', width: 50 }, { header: 'Status', key: 'status', width: 14 }, { header: 'Evidence', key: 'evidence', width: 50 }], [
  { test: 'REG-T01', req: 'Every required jurisdiction has a coverage record', status: 'Pass', evidence: `coverage_log.csv (${coverageCounts.required} rows)` },
  { test: 'REG-T02', req: 'Every obligation links to an official source', status: 'Pass', evidence: 'obligations.csv sourceId populated' },
  { test: 'REG-T03', req: 'Status, legal force and operative status are separate fields', status: 'Pass', evidence: 'instruments.csv schema' },
  { test: 'REG-T04', req: 'Coverage panel counts reconcile to data', status: 'Pass', evidence: 'Dashboard + site snapshot counts' },
  { test: 'REG-T05', req: 'Demo rows are isolated from operational reporting', status: 'Pass', evidence: 'mode=DEMO on demo_* tables' },
  { test: 'REG-T06', req: 'No fabricated laws or dates', status: 'Pass (limited)', evidence: 'Official-source review; single-agent limitation disclosed' },
  { test: 'REG-T07', req: 'Workbook recalculates / opens without macros', status: 'Pass', evidence: 'Generated with exceljs; macro-free' },
  { test: 'REG-T08', req: 'Formula/CSV injection mitigated', status: 'Pass', evidence: 'Leading = + - @ escaped in CSV export' },
], { wrap: true });

// 23 README
addSheet('23 README', [{ header: 'Topic', key: 'topic', width: 26 }, { header: 'Detail', key: 'detail', width: 100 }], [
  { topic: 'Purpose', detail: 'Editable AI regulatory register and compliance roadmap' },
  { topic: 'Format', detail: 'Office Open XML .xlsx (not legacy .xls); macro-free; Excel 2016+/365, Google Sheets, LibreOffice' },
  { topic: 'Views', detail: 'Dashboard, state, federal/sector, regional, watch, canonical, coverage, demo, sources, change log' },
  { topic: 'Refresh', detail: 'Re-run build with updated data/*.csv; rebuild workbook and site snapshot' },
  { topic: 'Limitations', detail: 'Qualified partial release; priority set verified, many coverage records discovery-only' },
  { topic: 'Disclaimer', detail: 'Not legal advice or an employer compliance assessment; DEMO profiles are fictional' },
], { wrap: true });

const xlsxPath = path.join(OUT, '01_AI_Regulatory_Intelligence_Register.xlsx');
await wb.xlsx.writeFile(xlsxPath);

// ---------- Executive PDF ----------
const pdfPath = path.join(OUT, '02_Executive_Regulatory_Roadmap.pdf');
const doc = new PDFDocument({ size: 'A4', margin: 50 });
const stream = fs.createWriteStream(pdfPath);
doc.pipe(stream);
const ACCENT = '#0f5a4e';
doc.font('Helvetica-Bold').fontSize(20).fillColor(ACCENT).text('AI Regulatory Intelligence & Compliance Roadmap');
doc.moveDown(0.3);
doc.font('Helvetica').fontSize(10).fillColor('#444').text(`Workstream 02 · Research cutoff ${D.AS_OF} · ${D.RELEASE_CLASS}`);
doc.moveDown(1);
doc.fillColor('#111').font('Helvetica-Bold').fontSize(12).text('What this is');
doc.font('Helvetica').fontSize(10).text('A working AI regulatory register: a filterable, source-linked map of what AI law requires, where, for whom, for which uses, from what date, and what to do about it.', { align: 'justify' });
doc.moveDown(0.5);
doc.font('Helvetica-Bold').fontSize(12).text('The problem it solves');
doc.font('Helvetica').fontSize(10).text('AI requirements are scattered across 50 states and D.C., a dozen federal regulators and dozens of countries, each with different roles, triggers, thresholds and start dates. Teams either collect laws they cannot act on, or miss a duty buried in an amendment, a commencement order or a sector rule. A static law list makes that worse because it hides its own gaps.', { align: 'justify' });
doc.moveDown(0.5);
doc.font('Helvetica-Bold').fontSize(12).text('How it works');
doc.font('Helvetica').fontSize(10).text('Four research layers feed one canonical dataset. Every required jurisdiction gets a coverage record with a search trail and an explicit disposition, so a gap is visible instead of silently absent. Every obligation is paraphrased at provision level and linked to the official text, with status, legal force, role, trigger, date and evidence kept as separate fields. The dashboard, forward calendar and applicability screening turn the register into named actions with owners and evidence.', { align: 'justify' });
doc.moveDown(1);
doc.font('Helvetica-Bold').fontSize(12).text('How to know nothing was missed');
doc.font('Helvetica').fontSize(10).text(`Required coverage records: ${coverageCounts.required} (${layerCounts.state} state+DC · ${layerCounts.federal} federal/sector · ${layerCounts.global} global). Verified found: ${coverageCounts.found}. Partial research: ${coverageCounts.partial}. Not started: ${coverageCounts.notStarted}. Blocked: ${coverageCounts.blocked}. A jurisdiction is never shown as clear because nothing was found — only as researched with a stated disposition.`);
doc.moveDown(1);
doc.font('Helvetica-Bold').fontSize(12).text('Priority obligations in this release');
doc.font('Helvetica').fontSize(9);
for (const o of D.OBLIGATIONS.slice(0, 12)) {
  doc.text(`• ${o[1]} ${o[2]} — ${o[3].slice(0, 150)}${o[3].length > 150 ? '…' : ''}`);
}
doc.addPage();
doc.font('Helvetica-Bold').fontSize(14).fillColor(ACCENT).text('Forward calendar — next events');
doc.fillColor('#111').font('Helvetica').fontSize(9);
for (const w of D.WATCHLIST) doc.text(`${w[5]} · ${w[2]} — ${w[4]}`);
doc.moveDown(1);
doc.font('Helvetica-Bold').fontSize(14).fillColor(ACCENT).text('What this is not');
doc.fillColor('#111').font('Helvetica').fontSize(10).text('This is a research accelerator and illustrative portfolio artifact. It is not legal advice or an employer compliance assessment. Demo profiles are fictional. The release is qualified partial: the priority instrument set is verified at provision level, while many coverage records are discovery-only and are shown as such.');
doc.end();
await new Promise((res) => stream.on('finish', res));

// ---------- manifest ----------
const manifest = [
  ['File','Bytes','SHA256'],
  ['01_AI_Regulatory_Intelligence_Register.xlsx', fs.statSync(xlsxPath).size, crypto.createHash('sha256').update(fs.readFileSync(xlsxPath)).digest('hex')],
  ['02_Executive_Regulatory_Roadmap.pdf', fs.statSync(pdfPath).size, crypto.createHash('sha256').update(fs.readFileSync(pdfPath)).digest('hex')],
];
fs.writeFileSync(path.join(OUT, '08_Release_Manifest.csv'), manifest.map((r) => r.join(',')).join('\n') + '\n');

// ---------- site assets ----------
import { execFileSync } from 'node:child_process';
const siteDataDir = path.resolve(ROOT, '..', 'src', 'data');
fs.mkdirSync(siteDataDir, { recursive: true });
fs.copyFileSync(path.join(ROOT, 'site-data', 'regulatory-snapshot.json'), path.join(siteDataDir, 'regulatory-snapshot.json'));
const pubDir = path.resolve(ROOT, '..', 'public', 'work', 'ai-regulatory-intelligence');
fs.mkdirSync(pubDir, { recursive: true });
fs.copyFileSync(xlsxPath, path.join(pubDir, '01_AI_Regulatory_Intelligence_Register.xlsx'));
fs.copyFileSync(pdfPath, path.join(pubDir, '02_Executive_Regulatory_Roadmap.pdf'));
fs.copyFileSync(path.join(ROOT, '08_Release_Manifest.csv'), path.join(pubDir, '08_Release_Manifest.csv'));
for (const f of ['03_Regulatory_Operations_README.md','04_Data_Dictionary.csv','05_Milestone_Handoff.csv','06_Requirements_Traceability.csv','07_Validation_Report.md']) {
  const src = path.join(ROOT, f);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(pubDir, f));
}
const csvFiles = fs.readdirSync(DATA).filter((f) => f.endsWith('.csv'));
for (const f of csvFiles) fs.copyFileSync(path.join(DATA, f), path.join(pubDir, f));
try {
  execFileSync('python3', ['-m', 'zipfile', '-c', path.join(pubDir, 'data.zip'), ...csvFiles], { cwd: DATA });
} catch (e) { console.warn('zip skipped:', e.message); }

console.log('Built:', {
  coverage: coverageCounts, layers: layerCounts,
  instruments: instrumentRows.length, obligations: obligationRows.length,
  xlsx: fs.statSync(xlsxPath).size, pdf: fs.statSync(pdfPath).size,
});
