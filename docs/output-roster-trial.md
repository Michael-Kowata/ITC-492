# Output Roster First Test (#13)

Implemented November 28, 2026; core two-student checks now owner-confirmed. This is the main
application, not the separate M2 integration sandbox. No student Forms are created.

## Deployment

Add src/Output.gs to the main bound Apps Script project, alongside Code.gs,
Review.gs and Batch.gs. Update Sidebar.html, Review.gs and appsscript.json from
the same revision. Reauthorize when prompted. The manifest now requests full
spreadsheets, Drive and Forms access to create/move a separate spreadsheet and
read the template. This is broader than current-spreadsheet-only access; review
the consent request. No new API key is needed. Do not install the M2 sandbox code.

For a standard linked Cloud project, enable **Google Drive API** in that project's
Cloud Console (APIs & Services > Library). An administrator with API-enablement
permissions may need to do this; access to a Drive folder is a separate permission.
The owner encountered a permission-denied API-enablement error and successfully
retried after enabling Drive API. See [Google's project guidance](https://developers.google.com/apps-script/guides/cloud-platform-projects).
If an attempt is recorded as incomplete, inspect it rather than deleting tracking
state to retry blindly.

## Two-Student Check

1. Use fictional inputs and a private disposable destination folder. In the
   sidebar, enter an accessible template Form editor link and folder link.
2. Create a review. Include only Riley Carter - IP (In-person) and Taylor Brooks
   (Online); exclude other rows, resolve errors, refresh, and approve.
3. Choose Create output roster and confirm. Open output roster when it appears.
4. Verify a separate spreadsheet exists in the intended folder with exactly two
   data rows. Riley is first, with - IP retained. Columns include Student name,
   Attendance, Form link (empty), and Status (Awaiting Form creation). Entry IDs
   are hidden in column A; unhide in this disposable test to verify they differ.
5. Click Create output roster again: the same URL/ID should return, with no new
   file. Reopen the sidebar, reenter the same resource links, refresh review, and
   repeat to verify persisted idempotence.
6. Edit the review after approval and try again: require fresh approval. Even
   after reapproval, a changed roster/settings for an existing output attempt
   must not silently overwrite or create another output. Start a new review for
   a distinct run; old outputs and records remain intact.

Record actual results, deployed revision, and any error text without real names,
private resource links, or credentials. Do not mark live checks passed from mocks.

## Safety and Limits

The server rechecks approval and snapshots approved row identity/order and the
template title. Same-name entries remain separate. Formula-like cell strings are
escaped. Script calls use a document lock; manual edits are checked again before
and after creation, but no simultaneous-user guarantee is made.

Folder/template read access is checked before creation; destination write access
is established by the move operation, not inferred from readability. A move or
write failure may leave an output in My Drive or the destination. The returned
ID is saved immediately. An ambiguous creation failure may occur before an ID
is returned. In either case automatic retries are blocked: inspect both locations
before starting a new review. Never delete the template or unrelated files.
Full recovery and automatic reconciliation belong to M5.

Output records remain per review in document properties; cancellation retains
them and the files. Long-term history pruning/storage limits are not implemented.
Folder sharing can be inherited; use a private test folder. The script does not
add sharing permissions. Production Form copying/publication remains #14.

## Evidence

## Final Acceptance: November 29, 2026

The owner confirmed completion of the final acceptance review and merged PR #49
into M4 (8e4a330); M4 was subsequently integrated into main through PR #51
(7974236). This records acceptance of #13's output-roster scope. It does not
claim additional individually reported test results beyond the evidence below.
Student Form creation and link population remain #14; recovery remains M5.

Owner reports recorded November 28, 2026:

| Check | Result |
| --- | --- |
| Create output for two students | Spreadsheet created in intended folder with both names and Awaiting Form creation statuses |
| Repeat Create output roster | Same spreadsheet returned; no additional file |
| Edit review after approval | Rejected with The roster is not currently approved; refresh and approval required |
| Inspect existing output after review edit | Original two-student output unchanged |

These are owner-reported passes, not independent reruns. Exact deployed revision,
execution times, and screenshots were not supplied. Row order, hidden-ID uniqueness,
blank link cells, sidebar-reopen reuse, and changed-settings behavior after
reapproval were not separately confirmed live. Broader/full-roster and failure
recovery testing are not implied by the two-student result. The November 29
acceptance supersedes the earlier pending final-review status; finishing-record
publication and issue closure are tracked separately.

Mocked tests cover approval guards, ordering/IDs, repeated calls, changed settings,
preflight errors, partial/ambiguous failure, edits during creation, and retained
outputs across reviews. Owner testing establishes the tested account/folder path;
independent authorization and browser rendering checks remain unperformed in
the development environment.
