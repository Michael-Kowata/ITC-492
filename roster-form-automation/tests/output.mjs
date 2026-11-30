import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('../src/Output.gs', import.meta.url), 'utf8');
let checks = 0;
function check(ok, label) { if (!ok) throw new Error(label); checks++; }
function rejects(fn, pattern) { let message = ''; try { fn(); } catch (e) { message = e.message; } check(pattern.test(message), message || 'Expected rejection'); }
function harness(options = {}) {
  const props = {}, rows = [], files = {};
  let creates = 0, reads = 0, hidden = false, createdName;
  let review = { approved: true, signature: 'approved', sheetId: 12,
    entries: [{ id: 'a', name: 'Riley Carter - IP', attendance: 'In-person' },
      { id: 'b', name: 'Taylor Brooks', attendance: 'Online' }] };
  const folder = { isTrashed: () => Boolean(options.trashedFolder) };
  const sheet = { setName() {}, getRange() { return { setValues(value) { rows.push(...value); }, setFontWeight() {} }; },
    setFrozenRows() {}, hideColumns(col) { hidden = col === 1; }, setColumnWidth() {} };
  files.template = { isTrashed: () => false, getMimeType: () => options.wrongType ? 'text/plain' : 'application/vnd.google-apps.form' };
  const create = new Function('reviewLock_', 'reviewPreview_', 'reviewProperties_', 'DriveApp', 'FormApp', 'Utilities', 'SpreadsheetApp', 'safeCell_', source + '\nreturn createOutputRoster;')(
    fn => fn(), () => { reads++; return { ...review, approved: review.approved && !(options.editDuringCreate && reads >= 3) }; },
    () => ({ getProperty: key => props[key] || null, setProperty(key, value) { props[key] = value; } }),
    { getFileById(id) { if (!files[id]) throw new Error('Missing file'); return files[id]; },
      getFolderById() { if (options.denied) throw new Error('Access denied'); return folder; } },
    { openById: () => ({ getTitle: () => 'OSHA Final Exam' }) }, { getUuid: () => 'run-0001' },
    { create(name) { createdName = name; creates++; if (options.ambiguous) throw new Error('Timeout');
      files.output = { isTrashed: () => Boolean(options.trashedOutput), moveTo(target) {
        if (options.moveFailure) throw new Error('Cannot move'); check(target === folder, 'intended folder');
      } }; return { getId: () => 'output', getSheets: () => [sheet] }; }, flush() {} },
    value => typeof value === 'string' && /^[=+@-]/.test(value) ? "'" + value : value
  );
  return { create: (signature = 'approved', template = 'https://docs.google.com/forms/d/template/edit', folderUrl = 'https://drive.google.com/drive/folders/folder') => create(signature, template, folderUrl),
    props, rows, review, counts: () => creates, hidden: () => hidden, name: () => createdName };
}
const h = harness();
const first = h.create();
check(h.name() === 'Student roster - OSHA Final Exam', 'readable roster name without run ID');
check(JSON.parse(h.props.outputRoster_12).runId === 'run-0001', 'internal run ID retained');
check(first.count === 2 && first.status === 'ready', 'two approved students');
check(h.rows.length === 3 && h.rows[1][1] === 'Riley Carter - IP', 'header and names retained');
check(h.rows[1][2] === 'In-person' && h.rows[2][2] === 'Online', 'approved order retained');
check(h.rows[1][0] !== h.rows[2][0] && h.hidden(), 'stable hidden IDs');
check(h.rows.every((row, i) => !i || (row[3] === '' && row[4] === 'Awaiting Form creation')), 'empty links and pending statuses');
check(h.create().id === first.id && h.counts() === 1, 'repeat creates no duplicate');
rejects(() => h.create('stale'), /not currently approved/);
rejects(() => h.create('approved', 'https://docs.google.com/forms/d/other/edit'), /different settings/);
h.review.signature = 'edited'; rejects(() => h.create('edited'), /different settings/);
const unapproved = harness(); unapproved.review.approved = false;
rejects(() => unapproved.create(), /not currently approved/);
check(unapproved.counts() === 0, 'unapproved has no writes');
for (const option of ['wrongType', 'trashedFolder', 'denied']) {
  const invalid = harness({ [option]: true }); rejects(() => invalid.create(), /accessible|denied/);
  check(invalid.counts() === 0 && !Object.keys(invalid.props).length, 'preflight failure reserves nothing');
}
for (const option of ['moveFailure', 'ambiguous', 'editDuringCreate']) {
  const failed = harness({ [option]: true }); rejects(() => failed.create(), /Output creation stopped/);
  check(JSON.parse(failed.props.outputRoster_12).status === 'incomplete', 'partial failure retained');
  rejects(() => failed.create(), /incomplete|not currently approved/);
  check(failed.counts() === 1, 'failure cannot blindly create twice');
}
const duplicate = harness(); duplicate.review.entries[1].name = duplicate.review.entries[0].name;
duplicate.create(); check(duplicate.rows.length === 3 && duplicate.rows[1][0] !== duplicate.rows[2][0], 'same-name students stay separate');
const formula = harness(); formula.review.entries[0].name = '- Example'; formula.create();
check(formula.rows[1][1] === "'- Example", 'formula-like value escaped');
const trash = harness({ trashedOutput: true }); trash.create(); rejects(() => trash.create(), /Trash/);
check(trash.counts() === 1, 'trashed output does not regenerate');
const next = harness(); next.create(); next.review.sheetId = 13; next.create();
check(next.counts() === 2 && next.props.outputRoster_12 && next.props.outputRoster_13, 'new review retains prior run record');
console.log(checks + ' output roster assertions passed with mocked Google services.');
