function outputResourceId_(url, type) {
  var pattern = type === 'form' ?
    /^https:\/\/docs\.google\.com\/forms\/(?:u\/\d+\/)?d\/([\w-]+)\/edit\/?(?:[?#].*)?$/ :
    /^https:\/\/drive\.google\.com\/drive\/(?:u\/\d+\/)?folders\/([\w-]+)\/?(?:[?#].*)?$/;
  var match = typeof url === 'string' && url.trim().match(pattern);
  if (!match) throw new Error('Enter a valid template Form editor link and destination folder link.');
  return match[1];
}

function outputResult_(state) {
  return { id: state.id, url: 'https://docs.google.com/spreadsheets/d/' + state.id + '/edit',
    count: state.count, status: state.status };
}

function createOutputRoster(signature, templateUrl, folderUrl) {
  return reviewLock_(function () {
    var review = reviewPreview_();
    if (!review.approved || review.signature !== signature) {
      throw new Error('The roster is not currently approved. Refresh and approve it before creating output.');
    }
    var templateId = outputResourceId_(templateUrl, 'form');
    var folderId = outputResourceId_(folderUrl, 'folder');
    var props = reviewProperties_();
    var key = 'outputRoster_' + review.sheetId;
    var raw = props.getProperty(key);
    if (raw) {
      var prior = JSON.parse(raw);
      if (prior.signature !== signature || prior.templateId !== templateId || prior.folderId !== folderId) {
        throw new Error('This review already has an output attempt with different settings or entries. Start a new review; existing outputs are retained.');
      }
      if (prior.status !== 'ready') throw new Error('An earlier output attempt is incomplete. Inspect Drive before starting a new review; automatic retry is disabled to avoid duplicates.' +
        (prior.id ? ' Recorded spreadsheet ID: ' + prior.id : ''));
      var existing = DriveApp.getFileById(prior.id);
      if (existing.isTrashed()) throw new Error('The recorded output is in Trash. Restore it; no duplicate was created.');
      return outputResult_(prior);
    }
    var templateFile = DriveApp.getFileById(templateId);
    var folder = DriveApp.getFolderById(folderId);
    if (templateFile.isTrashed() || folder.isTrashed() || templateFile.getMimeType() !== 'application/vnd.google-apps.form') {
      throw new Error('Use an accessible Google Form and a destination folder that are not in Trash.');
    }
    var template = FormApp.openById(templateId);
    var title = template.getTitle();
    if (!title.trim()) throw new Error('The template needs a title.');
    // Document locks serialize script calls, not manual sheet edits. Recheck after resource reads.
    var checked = reviewPreview_();
    if (!checked.approved || checked.signature !== signature) throw new Error('The roster changed. Refresh and approve again.');
    var state = { signature: signature, templateId: templateId, folderId: folderId,
      templateTitle: title, reviewSheetId: review.sheetId, count: review.entries.length,
      runId: Utilities.getUuid(), status: 'creating', createdAt: new Date().toISOString() };
    // Reserve before creation: an ambiguous create failure must never be blindly retried.
    props.setProperty(key, JSON.stringify(state));
    try {
      var book = SpreadsheetApp.create('Student roster - ' + title + ' - ' + state.runId.slice(0, 8));
      state.id = book.getId();
      props.setProperty(key, JSON.stringify(state));
      DriveApp.getFileById(state.id).moveTo(folder);
      var rows = [['Entry ID', 'Student name', 'Attendance', 'Form link', 'Status']];
      review.entries.forEach(function (entry) {
        rows.push([entry.id, entry.name, entry.attendance, '', 'Awaiting Form creation']);
      });
      var sheet = book.getSheets()[0];
      sheet.setName('Student roster');
      sheet.getRange(1, 1, rows.length, 5).setValues(rows.map(function (row) { return row.map(safeCell_); }));
      sheet.getRange(1, 1, 1, 5).setFontWeight('bold');
      sheet.setFrozenRows(1);
      sheet.hideColumns(1);
      sheet.setColumnWidth(2, 260); sheet.setColumnWidth(3, 120);
      sheet.setColumnWidth(4, 300); sheet.setColumnWidth(5, 200);
      SpreadsheetApp.flush();
      var finalReview = reviewPreview_();
      if (!finalReview.approved || finalReview.signature !== signature) throw new Error('Review changed during creation. Output is retained for inspection, not ready for Form creation.');
      state.status = 'ready';
      props.setProperty(key, JSON.stringify(state));
      return outputResult_(state);
    } catch (error) {
      state.status = 'incomplete';
      props.setProperty(key, JSON.stringify(state));
      throw new Error('Output creation stopped. ' + error.message +
        (state.id ? ' Recorded spreadsheet ID: ' + state.id + '.' : '') +
        ' Inspect the destination and My Drive before starting a new review. No automatic retry.');
    }
  });
}
