# Interrupted Form Generation (#16)

Implemented on `task/16-recovery`; partial-run retry accepted by owner report.
Remaining checks are noted below. One canonical control
spreadsheet and one active operator remain the supported deployment.

## Operator Flow

Update Forms.gs and Sidebar.html in Apps Script. No new scopes are needed.
After an interruption or reopening the sidebar, select Refresh review, then
Check Form progress. Saved counts distinguish recorded copies, unfinished copies
with known IDs, and entries not started. Counts describe saved state, not a live
audit of publication or respondent access.

For a resumable run, resolve the reported error and select Retry unfinished Forms.
The same generation path rechecks approval, output rows, template version and
resource access. Recorded copies are skipped; known unfinished copies are reused.
Configured copies are not reconfigured, so responses arriving after publication
are preserved. A changed review cannot resume an old output as a different roster.

An unknown copy/folder creation outcome blocks automatic retry. The sidebar asks
the maintainer to inspect Drive and saved state rather than delete properties or
start another run. The app does not infer identity from matching filenames and
does not automatically adopt unidentified files. Recovery for this ambiguous case
remains a limitation; no operator reset button is provided.

## Live Acceptance

### Owner Evidence: November 30, 2026

The owner observed the expected partial state: 1 / 3 recorded, no saved copies
unfinished, and 2 not started. After selecting Retry unfinished Forms, the owner
confirmed three copies total, preservation of the first copy's ID and submitted
response, and no extra subfolder. This verifies resumption between requests,
not live injection of copy, state-save or Sheet-write failures. The earlier
completed-run check also displayed 3 / 3 recorded with nothing unfinished.
The owner subsequently tested a three-student partial run: after creating one copy,
editing a student name and refreshing, generation/progress controls were disabled
pending renewed approval, and only the original single Form existed. The owner
did not observe the literal Not approved summary. The refresh message alone is
not acceptance evidence; disabled controls and no additional copy establish the
observed approval guard. Output-roster values were not separately reconfirmed.
In an earlier reapproval attempt, output creation correctly rejected changed
entries rather than replacing the saved output. The final progress recheck for
the three-student retry remains unreported. #16 remains open pending closeout.

### Test Procedure

Use a private test control Sheet, fictional students and a test template only.

1. Approve at least two students and create their output roster.
2. For a deterministic partial run, temporarily add this test-only function in
   the Apps Script editor and run it once (do not click normal generation yet):

```javascript
function testOneStudentCopy() {
  var review = getRosterReview();
  if (!review.approved) throw new Error('Approve the fictional review first.');
  console.log(createNextStudentForm(review.signature));
}
```

3. Confirm one copy exists. Reopen the sidebar, Refresh review, and Check Form
   progress. Expect one recorded copy and the remaining entries not started.
4. Submit a fictional response to the existing copy, then select Retry unfinished
   Forms. Confirm remaining copies appear, the first ID/link and response remain,
   and no duplicate Forms or folders were created.
5. Refresh and check progress again: all entries recorded, no retry offered.
6. In another partial fictional run, change the review after approval. Refresh
   must disable recovery until approval is resolved; a changed snapshot must not
   overwrite the original output. Existing files remain intact.
7. Remove the temporary test function. Record actual outcomes before closing #16.

Do not deliberately exhaust quotas or revoke production permissions to test
failure modes. Copy/state-save/Sheet-write failures are injected only in mocks.
The helper verifies interrupted-between-requests usability, not every Google
service failure or execution-timeout scenario.

## Automated Evidence

November 30 closeout: the owner confirmed removal of the temporary Apps Script
test helper. All eight suites were rerun with the same 399 passing assertions;
whitespace validation passed. Hosted push/PR CI passed and PR #56 merged as
815655b; #16 is closed. M5 closeout reviewed November 30.

All eight suites passed 399 assertions in injected JavaScript execution, including
108 Form and 23 sidebar assertions. Failure tests cover reservation, copy-ID,
configured-state and final-state saves both before and after persistence, denied
publication, Sheet-write errors, response preservation, unknown outcomes blocked,
and completed-run reuse. No live Google failure injection, native local Node,
browser rendering or LaTeX compilation claimed. Hosted CI not yet run for this change.
