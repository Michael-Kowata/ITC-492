# Student Form Copies (#14)

Implemented November 29, 2026 on `task/14-student-forms`. Focused live acceptance
checks completed by owner report; PR #53 merged as 29ed977 with passing hosted CI.
Use fictional students and a private test template, not an active class exam.

## Setup and Behavior

Add `src/Forms.gs` as a script named Forms in the existing bound Apps Script
project, update Sidebar.html, save, and reopen the sidebar. Existing #13 manifest
scopes and enabled Drive API are sufficient; no additional scope is introduced.

Create student Forms uses the template and destination recorded when the output
roster was created, not subsequent edits to sidebar link fields. It requires the
same approved review. Refresh review after reopening the sidebar. Create the
output roster first if none exists for this review.

New runs now create a `Student Forms - <template title>` subfolder inside the selected
destination. The output spreadsheet stays in the selected parent folder; Form
copies go into the subfolder. Its ID is saved and reused across requests/retries.
Runs with existing copy records from the earlier version retain their original
destination, with no automatic file moves. Test this change with a new review
and output roster, not the already-completed acceptance run.

New output spreadsheets are named `Student roster - <template title>`. Run IDs
remain internal, not in either visible name. Separate runs using the same template
can have identical display names; saved IDs, not names, distinguish their files.
Existing files are not automatically renamed. Manual renaming does not change
their IDs or invalidate recorded links.

The owner confirmed student copies are located in the subfolder as intended.
No-extra-folder behavior on repeated creation was not separately reported.
An ambiguous folder-creation failure blocks retries for inspection rather than
creating another folder. Restore a trashed subfolder before continuing.

Each request handles one student; the sidebar repeats requests sequentially.
Hidden entry IDs map links to output rows, including reordered rows and separate
students with equal names. In-person students are processed first. Titles and
Drive filenames use `Student Name - Template Form Title`; only a trailing spaced
`- IP` is removed from the student name. Attendance and roster names remain intact.
The template title is snapshotted when the output roster is created.

New copies are configured while unpublished/closed, then automatically published
and opened for responses after approval and output checks. Any inherited linked
response destination is detached from the copy, not the source. The script does
not broaden audience permissions or assert student access from a URL. Verify
organization-approved responder access before distribution. Name/email answers
remain self-reported identity. Verified status is `Published - verify access`,
or `Accepting responses - verify access` for legacy Forms without publication.
Publication failures retain the copy ID for retry and do not write a success link.
Configured-copy retries skip configuration to preserve any responses received
after publication. Completed older copies are not retroactively published.
These calls follow the [Apps Script Form API](https://developers.google.com/apps-script/reference/forms/form).

## Owner-Reported Evidence (November 29)

Before automatic publication was introduced, the owner confirmed that the workflow creates Google Form copies for students
from the output-roster workflow, accurately updates the Google Sheet status, and
leaves the created Forms unpublished. This confirms basic live copy creation
and status reporting, not completion of every acceptance check below.

In a follow-up, the owner confirmed that copies match the template's format,
all have distinct Form IDs, and publishing and submitting a response to one copy
does not change the original template. This confirms a successful submission to
a published copy, not access testing across all intended student account types
or a field-by-field question/settings audit.

The owner also confirmed response counts of A=1 and B=0 after submitting only
to A. This demonstrates response isolation for this tested pair in that direction.
The owner subsequently completed the second submission using automatically
published copies: A=1 and B=1, each with only its intended answer, source unchanged.
The owner also confirmed the requested question-level comparison (count, wording,
types, choices, required fields, and quiz keys/points where applicable) and opening
both roster links without manual publication. Account types were not specified.

After refreshing the review and selecting Create student Forms again, the owner
confirmed that no duplicate copies were created, the existing response was
preserved, and the published copy remained published. This verifies completed-run
reuse for the tested roster, not recovery from an interrupted creation attempt.

The owner confirmed that Form titles follow `Student Name - Template Form Title`
and omit trailing `- IP`. The owner subsequently confirmed that the link written
to the Google Sheet corresponds to the Form created in Drive, providing live
link-mapping evidence. The owner also confirmed that filenames in the Drive
folder match the intended names and omit trailing `- IP`. Form-title, Drive-filename
and link-mapping checks are now confirmed for the tested copies.

The owner confirmed successful completion of both edge-case procedures. Two
manually entered same-name students remained included despite the warning,
received distinct Forms/links, and repeated creation added no copies. In a separate
review, editing after approval and output creation prevented Form creation with
graceful handling; no Forms were created and the existing output stayed unchanged.

This completes the focused live acceptance checklist for #14. Broader account-type
coverage, interrupted-run recovery and scale evaluation remain limitations, not
claims established by these checks. Earlier sandbox results remain separate evidence.
GitHub #14 is closed following finishing commit 1a6b7ed and merged PR #53.

## Owner Acceptance Checklist

### M5 Respondent-Access Follow-Up (#15)

On November 29, the owner confirmed that an account representative of a student
could open the roster link and submit the Form. This supplements the earlier
owner-confirmed student/link mapping with respondent-access evidence. The owner
subsequently confirmed that every link in the small test roster opened and matched
its corresponding generated Form using the student-representative account.
This completes #15's focused live acceptance check. The account's domain/category
was not specified; no credentials or private URLs are recorded, and universal
access across account policies is not inferred. This documentation-only finishing
record supports issue closure; PR integration is tracked separately. No new
implementation was required for this result.

### Main-Application Checklist

1. Approve two fictional students, including `Riley Carter - IP` as In-person,
   and create their output roster using a test template titled `OSHA Final Exam`.
2. Select Create student Forms. Confirm two distinct Forms in the run's subfolder
   and the correct responder link beside each student. Riley's title and filename
   must be `Riley Carter - OSHA Final Exam`; roster attendance must remain intact.
3. Compare questions with the template. Verify source title, questions, responses,
   destination and publication state remain unchanged. Confirm copies are now
   automatically published and accepting responses, with no shared inherited response spreadsheet.
4. Open the generated links without manually publishing and verify organization-approved responder access. Submit
   one distinguishable response to A: counts should be A=1, B=0, source unchanged.
   Submit to B: A=1, B=1; each must contain only its intended answer.
5. Refresh review, then repeat Create student Forms. Confirm the same two Form
   IDs/links, no extra copies, and no re-closing of completed Forms or lost responses.
6. In a separate fictional review, include two equal names and confirm distinct
   Form IDs and correct links. Never use a title as evidence of unique identity.
7. Edit the review after approval. Creation must refuse stale approval. Do not
   expect existing output files to be rewritten to match a changed review.

Record actual results and exceptions before closing #14. Mock tests cannot prove
Google permissions, copied question/settings fidelity, or independent responses.

## Failure Handling and Limits

A known copy ID is retained after configuration/write failure; after resolving
the error, refresh review and retry to configure the same copy. An ambiguous
creation failure blocks automatic recopy: inspect the folder and run properties
before any recovery. Do not clear properties blindly. A changed template timestamp
during a run also stops further copies for inspection.

Completed copies are not reconfigured or audited by repeated creation requests.
Deleted copies, manual output-link edits and publication changes require manual
inspection. Output ID/name/attendance mismatches and formulas block generation.
Document locks do not prevent manual edits in Sheets. Keep one operator active
and do not edit the review/template/output during generation.

Run records persist in document properties; automatic cleanup, quota-scale testing,
comprehensive recovery and settings audits are deferred. No uploaded screenshot
is saved to Drive by this step. Stopping the sidebar can leave a partial run;
refresh and retry using the recorded state, rather than starting duplicate work.

## Automated Evidence

November 29: 46 new mocked assertions passed for titles, distinct copies, output
mapping, completed-run reuse, known-ID retry, ambiguous failures, approval changes,
template changes and legacy closure. All eight application/sandbox suites passed
(329 assertions) in an injected JavaScript runtime. Native Node, browser rendering
and live Google execution were not available in this environment.

Subfolder follow-up: all eight mock suites passed 342 assertions, including 59
Form assertions. Added checks cover saved folder reuse, unchanged parent ID,
ambiguous creation failure, trashed folders and compatibility with older runs.
Earlier owner acceptance above predates this storage change.

Automatic-publication follow-up: all eight suites passed 342 assertions (59 Form
assertions). Tests now cover publication success, denied/unconfirmed publication,
legacy response acceptance, and response preservation after a failed link write.
Per-call closure assertions were replaced with publication-state checks; the total
count happens to be unchanged. The owner subsequently confirmed the copies are
published automatically, then confirmed successful submissions through roster links
without manual publication as described above.

Readable-name follow-up: all eight mocked suites passed 344 assertions, including
43 output-roster and 59 Form checks. Tests verify visible names omit run IDs while
internal IDs remain stored. The owner subsequently confirmed the cleaner roster
and folder naming conventions in live use, completing this visible-name check.
