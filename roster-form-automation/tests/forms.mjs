import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('../src/Forms.gs', import.meta.url), 'utf8');
let checks = 0;
function check(ok, label) { if (!ok) throw new Error(label); checks++; }
function rejects(fn, pattern) { let message = ''; try { fn(); } catch (e) { message = e.message; } check(pattern.test(message), message || 'Expected error'); }
function harness(options = {}) {
  const entries = [{ id: 'a', name: 'Riley Carter - IP', attendance: 'In-person' }, { id: 'b', name: 'Taylor Brooks', attendance: 'Online' }];
  const review = { approved: true, signature: 'sig', sheetId: 1, entries };
  const run = { status: 'ready', signature: 'sig', runId: 'run', id: 'out', templateId: 'template', folderId: 'folder', templateTitle: 'Exam' };
  const props = { outputRoster_1: JSON.stringify(run) }, copies = {}, calls = [];
  const rows = entries.map(e => [e.id, e.name, e.attendance, '', 'Awaiting Form creation']);
  let version = '2026-11-29T00:00:00Z';
  const sheet = { getLastRow: () => rows.length + 1, getRange(row, col) {
    return { getValues: () => rows, getFormulas: () => rows.map(() => ['', '', '', '', '']),
      setValues(values) { if (options.writeFailure) throw new Error('Write failed'); rows[row - 2][3] = values[0][0]; rows[row - 2][4] = values[0][1]; } };
  } };
  const folderCalls = [];
  const child = { getId: () => 'child', isTrashed: () => !!options.folderTrashed };
  const folder = { isTrashed: () => false, createFolder(name) {
    folderCalls.push(name);
    if (options.folderFailure) throw new Error('Folder timeout');
    return child;
  } };
  const template = { isTrashed: () => false, getMimeType: () => 'application/vnd.google-apps.form',
    getLastUpdated: () => new Date(version), makeCopy(title, target) {
      calls.push(title); check(target === (options.oldRun ? folder : child), 'destination folder');
      if (options.ambiguous) throw new Error('Timeout');
      const id = 'copy' + calls.length;
      copies[id] = { title, filename: title, closed: false, destination: 'old', responses: [],
        getId: () => id, isTrashed: () => false, setName(value) { this.filename = value; },
        supportsAdvancedResponderPermissions: () => !options.legacy,
        setPublished(value) { if (value && options.publishFailure) throw new Error('Publication denied'); this.published = value; this.closed = !value; },
        isPublished() { return !!this.published && !options.unconfirmed; },
        setAcceptingResponses(value) { this.closed = !value; },
        isAcceptingResponses() { return !this.closed; },
        setTitle(value) { this.title = value; }, getDestinationId() {
          if (!this.destination) throw new Error('The form currently has no response destination.'); return this.destination;
        }, removeDestination() { this.destination = null; }, getResponses() { return this.responses; },
        getPublishedUrl: () => 'https://docs.google.com/forms/d/e/' + id + '/viewform' };
      if (options.reviewEdit) review.approved = false;
      return copies[id];
    } };
  const api = new Function('reviewLock_', 'reviewPreview_', 'reviewProperties_', 'DriveApp', 'SpreadsheetApp', 'FormApp', 'outputResult_', source + '\nreturn {createNextStudentForm,studentFormTitle_,getStudentFormProgress};')(
    fn => fn(), () => review, () => ({ getProperty: key => props[key] || null, setProperty(key, value) {
      const record = JSON.parse(value);
      if (key.startsWith('studentForm_') && options.failPhase === record.phase) {
        if (options.saveBeforeFailure) props[key] = value;
        throw new Error('State save failed');
      }
      props[key] = value;
    } }),
    { getFileById(id) { return id === 'template' ? template : id === 'out' ? { isTrashed: () => false } : copies[id]; }, getFolderById: id => id === 'child' ? child : folder },
    { openById: () => ({ getSheetByName: () => sheet }), flush() {} }, { openById: id => copies[id] }, () => ({ url: 'https://docs.google.com/spreadsheets/d/out/edit' })
  );
  return { api, review, rows, props, calls, copies, options, folderCalls, setVersion(value) { version = value; } };
}
const h = harness();
check(h.api.studentFormTitle_('Riley Carter - IP', 'Exam') === 'Riley Carter - Exam', 'IP omitted');
check(h.api.studentFormTitle_('Anne-Marie', 'Exam') === 'Anne-Marie - Exam', 'internal hyphen retained');
rejects(() => h.api.studentFormTitle_(' - IP', 'Exam'), /empty/);
check(h.api.createNextStudentForm('sig').completed === 1, 'one copy per call');
check(h.api.createNextStudentForm('sig').done, 'second call completes');
check(h.calls.length === 2 && h.api.createNextStudentForm('sig').done && h.calls.length === 2, 'repeat does not recopy');
check(h.rows[0][3].includes('copy1') && h.rows[1][3].includes('copy2'), 'links mapped');
check(h.copies.copy1.filename === 'Riley Carter - Exam' && h.copies.copy1.title === h.copies.copy1.filename, 'both titles');
check(h.copies.copy1.destination === null && h.copies.copy2.destination === null, 'response destinations separated');
check(h.rows[0][4].includes('verify access'), 'access not claimed');
rejects(() => h.api.createNextStudentForm('stale'), /approve/);
const bad = harness(); bad.rows[0][0] = 'b'; rejects(() => bad.api.createNextStudentForm('sig'), /duplicate/);
check(bad.calls.length === 0, 'bad mapping prevents writes');
const edit = harness(); edit.rows[0][1] = 'Wrong'; rejects(() => edit.api.createNextStudentForm('sig'), /no longer matches/);
const reordered = harness(); reordered.rows.reverse(); reordered.api.createNextStudentForm('sig');
check(reordered.rows[1][3].includes('copy1') && reordered.rows[0][3] === '', 'ID mapping tolerates row reordering');
const same = harness(); same.review.entries[1].name = same.review.entries[0].name; same.rows[1][1] = same.rows[0][1];
same.api.createNextStudentForm('sig'); same.api.createNextStudentForm('sig');
check(same.calls[0] === same.calls[1] && same.rows[0][3] !== same.rows[1][3], 'duplicate names get distinct forms');
const unknown = harness({ ambiguous: true }); rejects(() => unknown.api.createNextStudentForm('sig'), /inspection/);
rejects(() => unknown.api.createNextStudentForm('sig'), /inspection/); check(unknown.calls.length === 1, 'unknown outcome blocks recopy');
const partial = harness({ writeFailure: true }); rejects(() => partial.api.createNextStudentForm('sig'), /Write failed/);
partial.options.writeFailure = false; check(partial.api.createNextStudentForm('sig').completed === 1 && partial.calls.length === 1, 'known copy resumed');
const changed = harness({ reviewEdit: true }); rejects(() => changed.api.createNextStudentForm('sig'), /Review changed/);
check(changed.rows[0][3] === '', 'no link written after stale review');
const version = harness(); version.api.createNextStudentForm('sig'); version.setVersion('2026-11-30T00:00:00Z');
rejects(() => version.api.createNextStudentForm('sig'), /Template changed/); check(version.calls.length === 1, 'changed template stops copying');
const legacy = harness({ legacy: true }); legacy.api.createNextStudentForm('sig'); check(!legacy.copies.copy1.closed, 'legacy accepts responses');
check(h.copies.copy1.published && !h.copies.copy1.closed, 'new copy published and accepting');
check(h.rows[0][4] === 'Published - verify access', 'publication status verified');
const denied = harness({ publishFailure: true }); rejects(() => denied.api.createNextStudentForm('sig'), /Publication denied/);
check(denied.rows[0][3] === '' && JSON.parse(denied.props.studentForm_run_a).phase === 'configured', 'failed publication retains configured copy without success link');
denied.options.publishFailure = false; denied.api.createNextStudentForm('sig'); check(denied.calls.length === 1, 'publication retry reuses copy');
const unconfirmed = harness({ unconfirmed: true }); rejects(() => unconfirmed.api.createNextStudentForm('sig'), /not confirmed/);
check(unconfirmed.rows[0][3] === '', 'unconfirmed publication not reported as success');
const liveRetry = harness({ writeFailure: true }); rejects(() => liveRetry.api.createNextStudentForm('sig'), /Write failed/);
liveRetry.copies.copy1.responses.push('answer'); liveRetry.options.writeFailure = false;
liveRetry.api.createNextStudentForm('sig'); check(liveRetry.calls.length === 1 && liveRetry.copies.copy1.responses.length === 1, 'retry after publication preserves responses');
check(h.folderCalls.length === 1 && h.folderCalls[0] === 'Student Forms - Exam', 'readable subfolder name reused without run ID');
check(JSON.parse(h.props.outputRoster_1).formsFolderId === 'child', 'folder ID persisted');
check(JSON.parse(h.props.outputRoster_1).folderId === 'folder', 'output parent unchanged');
const failedFolder = harness({ folderFailure: true });
rejects(() => failedFolder.api.createNextStudentForm('sig'), /folder creation needs inspection/);
rejects(() => failedFolder.api.createNextStudentForm('sig'), /folder creation needs inspection/);
check(failedFolder.folderCalls.length === 1 && failedFolder.calls.length === 0, 'ambiguous folder blocks duplicates and copies');
const trashedFolder = harness(); trashedFolder.api.createNextStudentForm('sig'); trashedFolder.options.folderTrashed = true;
rejects(() => trashedFolder.api.createNextStudentForm('sig'), /folder is in Trash/);
check(trashedFolder.calls.length === 1 && trashedFolder.folderCalls.length === 1, 'trashed folder is not replaced');
const oldRun = harness({ oldRun: true });
oldRun.props.studentForm_run_a = JSON.stringify({ entryId: 'a', phase: 'ready', id: 'existing' });
oldRun.api.createNextStudentForm('sig');
check(oldRun.folderCalls.length === 0, 'older partial run stays in parent');
check(h.api.getStudentFormProgress('sig').retry === false, 'completed progress disables retry');
check(unknown.api.getStudentFormProgress('sig').blocked, 'unknown copy blocks retry');
check(failedFolder.api.getStudentFormProgress('sig').blocked, 'unknown folder blocks retry');
const fresh = harness();
check(fresh.api.getStudentFormProgress('sig').pending === 2 && fresh.calls.length === 0, 'progress is read-only');
rejects(() => fresh.api.getStudentFormProgress('stale'), /approve/);
for (const phase of ['creating', 'copied', 'configured', 'ready']) {
  for (const saved of [false, true]) {
    const failed = harness({ failPhase: phase, saveBeforeFailure: saved });
    rejects(() => failed.api.createNextStudentForm('sig'), /State save failed/);
    failed.options.failPhase = null;
    const progress = failed.api.getStudentFormProgress('sig');
    const mustBlock = (phase === 'creating' && saved) || (phase === 'copied' && !saved);
    check(progress.blocked === mustBlock, 'state-save outcome classified: ' + phase + '/' + saved);
    if (mustBlock) {
      const before = failed.calls.length;
      rejects(() => failed.api.createNextStudentForm('sig'), /inspection/);
      check(failed.calls.length === before, 'unknown state never recopied');
    } else {
      if (phase === 'ready') failed.copies.copy1.responses.push('existing answer');
      while (!failed.api.createNextStudentForm('sig').done) {}
      check(failed.calls.length === 2, 'state failure resumed without duplicates');
      if (phase === 'ready') check(failed.copies.copy1.responses.length === 1, 'response survives final state failure');
    }
  }
}
const writeRetry = harness({ writeFailure: true });
rejects(() => writeRetry.api.createNextStudentForm('sig'), /Write failed/);
check(writeRetry.api.getStudentFormProgress('sig').retained === 1 && writeRetry.api.getStudentFormProgress('sig').retry, 'write failure exposes retained copy retry');
console.log(checks + ' student Form assertions passed with mocked services.');
