function studentFormTitle_(name, templateTitle) {
  var student = name.trim().replace(/(?:^|\s+)-\s+IP\s*$/i, '').trim();
  if (!student || !templateTitle.trim()) throw new Error('Student and template titles must not be empty.');
  return student + ' - ' + templateTitle.trim();
}

function studentFormsFolder_(state, props, runKey, parent, records) {
  if (state.formsFolderId) {
    var saved = DriveApp.getFolderById(state.formsFolderId);
    if (saved.isTrashed()) throw new Error('Student Forms folder is in Trash. Restore it before continuing.');
    return saved;
  }
  if (state.formsFolderStatus === 'creating') throw new Error('Student Forms folder creation needs inspection. Automatic retry is blocked.');
  // Existing runs retain their original destination; never relocate tested copies.
  if (records.some(Boolean)) return parent;
  state.formsFolderStatus = 'creating';
  props.setProperty(runKey, JSON.stringify(state));
  try {
    var folder = parent.createFolder('Student Forms - ' + state.templateTitle);
    state.formsFolderId = folder.getId();
    state.formsFolderStatus = 'ready';
    props.setProperty(runKey, JSON.stringify(state));
    return folder;
  } catch (error) {
    throw new Error('Student Forms folder creation needs inspection; automatic retry is blocked. ' + error.message);
  }
}

function formDestination_(form) {
  try { return form.getDestinationId() || null; }
  catch (error) {
    if (error.message === 'The form currently has no response destination.') return null;
    throw error;
  }
}

function formOutputRows_(state, entries) {
  var file = DriveApp.getFileById(state.id);
  if (file.isTrashed()) throw new Error('Output roster is in Trash. Restore it before continuing.');
  var sheet = SpreadsheetApp.openById(state.id).getSheetByName('Student roster');
  if (!sheet || sheet.getLastRow() !== entries.length + 1) throw new Error('Output roster rows changed. Restore the original roster before continuing.');
  var range = sheet.getRange(2, 1, entries.length, 5);
  var values = range.getValues();
  if (range.getFormulas().some(function (row) { return row.some(Boolean); })) throw new Error('Remove formulas from the output roster.');
  var byId = Object.create(null);
  values.forEach(function (row, i) {
    if (!row[0] || byId[row[0]]) throw new Error('Output roster has missing or duplicate entry IDs.');
    byId[row[0]] = { row: i + 2, name: row[1], attendance: row[2] };
  });
  entries.forEach(function (entry) {
    var row = byId[entry.id];
    if (!row || row.name !== entry.name || row.attendance !== entry.attendance) throw new Error('Output roster no longer matches the approved entries.');
  });
  return { sheet: sheet, rows: byId };
}

function getStudentFormProgress(signature) {
  return reviewLock_(function () {
    var review = reviewPreview_();
    if (!review.approved || review.signature !== signature) throw new Error('Refresh and approve the unchanged review before checking Form progress.');
    var raw = reviewProperties_().getProperty('outputRoster_' + review.sheetId);
    var state = raw && JSON.parse(raw);
    if (!state || state.status !== 'ready' || state.signature !== signature) throw new Error('No ready output roster matches this approval. Inspect any earlier output attempt before continuing.');
    formOutputRows_(state, review.entries);
    var completed = 0, retained = 0, pending = 0, blocked = false;
    review.entries.forEach(function (entry) {
      var value = reviewProperties_().getProperty('studentForm_' + state.runId + '_' + entry.id);
      var record = value && JSON.parse(value);
      if (!record) pending++;
      else if (record.phase === 'ready') completed++;
      else if (record.id && (record.phase === 'copied' || record.phase === 'configured')) retained++;
      else blocked = true;
    });
    if (state.formsFolderStatus === 'creating' && !state.formsFolderId) blocked = true;
    var message = completed + ' / ' + review.entries.length + ' recorded; ' + retained +
      ' saved copies unfinished; ' + pending + ' not started. ';
    message += blocked ? 'Creation outcome unknown. Ask the maintainer to inspect the destination and saved run records. Do not delete state or start a replacement run.' :
      completed === review.entries.length ? 'Run complete. Existing copies are unchanged.' :
      'Resolve the reported error, then retry. Saved copies will be reused.';
    return { completed: completed, total: review.entries.length, retained: retained, pending: pending,
      blocked: blocked, retry: !blocked && completed < review.entries.length, message: message,
      url: outputResult_(state).url };
  });
}

// One copy per request bounds execution time. An unknown creation outcome blocks retries.
function createNextStudentForm(signature) {
  return reviewLock_(function () {
    var review = reviewPreview_();
    if (!review.approved || review.signature !== signature) throw new Error('Refresh and approve the unchanged roster before creating Forms.');
    var props = reviewProperties_(), runKey = 'outputRoster_' + review.sheetId;
    var raw = props.getProperty(runKey), state = raw && JSON.parse(raw);
    if (!state || state.status !== 'ready' || state.signature !== signature) throw new Error('Create an output roster for this approved review first.');
    var output = formOutputRows_(state, review.entries);
    var templateFile = DriveApp.getFileById(state.templateId);
    var folder = DriveApp.getFolderById(state.folderId);
    if (templateFile.isTrashed() || folder.isTrashed() || templateFile.getMimeType() !== 'application/vnd.google-apps.form') throw new Error('Template or folder is unavailable.');
    var version = templateFile.getLastUpdated().toISOString();
    if (state.formTemplateVersion && state.formTemplateVersion !== version) throw new Error('Template changed during this run. Inspect existing copies before continuing.');
    var prefix = 'studentForm_' + state.runId + '_';
    var records = review.entries.map(function (entry) {
      var value = props.getProperty(prefix + entry.id);
      return value ? JSON.parse(value) : null;
    });
    var index = records.findIndex(function (record) { return !record || record.phase !== 'ready'; });
    if (index === -1) return { done: true, completed: records.length, total: records.length,
      url: outputResult_(state).url };
    var entry = review.entries[index], key = prefix + entry.id, record = records[index];
    if (record && record.phase !== 'copied' && record.phase !== 'configured') throw new Error('An earlier Form attempt needs inspection. No duplicate will be created. Check the destination folder and recorded run properties.');
    folder = studentFormsFolder_(state, props, runKey, folder, records);
    if (!record) {
      if (!state.formTemplateVersion) {
        state.formTemplateVersion = version;
        props.setProperty(runKey, JSON.stringify(state));
      }
      record = { entryId: entry.id, title: studentFormTitle_(entry.name, state.templateTitle), phase: 'creating' };
      props.setProperty(key, JSON.stringify(record));
      try {
        var copy = templateFile.makeCopy(record.title, folder);
        record.id = copy.getId(); record.phase = 'copied';
        props.setProperty(key, JSON.stringify(record));
      } catch (error) {
        throw new Error('Form creation outcome needs inspection; automatic recopy is blocked. ' + error.message);
      }
    }
    try {
      var copyFile = DriveApp.getFileById(record.id);
      if (copyFile.isTrashed()) throw new Error('Recorded copy is in Trash. Restore it.');
      var form = FormApp.openById(record.id);
      var supportsPublishing = form.supportsAdvancedResponderPermissions();
      if (record.phase === 'copied') {
        if (form.getResponses().length) throw new Error('Copy contains responses; inspect before continuing.');
        if (supportsPublishing) form.setPublished(false);
        else form.setAcceptingResponses(false);
        form.setTitle(record.title); copyFile.setName(record.title);
        if (formDestination_(form)) form.removeDestination();
        // Persist before publication so retries never reconfigure a live copy.
        record.phase = 'configured';
        props.setProperty(key, JSON.stringify(record));
      }
      var latest = reviewPreview_();
      if (!latest.approved || latest.signature !== signature) throw new Error('Review changed during creation. Restore/reapprove before continuing.');
      output = formOutputRows_(state, latest.entries);
      if (supportsPublishing) {
        form.setPublished(true);
        if (!form.isPublished()) throw new Error('Publication was not confirmed.');
      }
      form.setAcceptingResponses(true);
      if (!form.isAcceptingResponses()) throw new Error('Response acceptance was not confirmed.');
      record.url = form.getPublishedUrl();
      output.sheet.getRange(output.rows[entry.id].row, 4, 1, 2).setValues([
        [record.url, supportsPublishing ? 'Published - verify access' : 'Accepting responses - verify access']
      ]);
      SpreadsheetApp.flush();
      record.phase = 'ready';
      props.setProperty(key, JSON.stringify(record));
    } catch (error) {
      // The known ID is retained; another call configures this copy, never makes another.
      throw new Error('Copy retained for ' + entry.name + '. ' + error.message);
    }
    var completed = records.filter(function (item) { return item && item.phase === 'ready'; }).length;
    if (!records[index]) completed++;
    return { done: completed === review.entries.length, completed: completed,
      total: review.entries.length, url: outputResult_(state).url };
  });
}
