# Setup and Operations Guide (#18)

Audience: a maintainer installs the script; student IT staff operate one canonical
control spreadsheet, one operator at a time. Routine operation does not require
source editing. This guide describes the current prototype, not a packaged add-on.
The owner reported a successful clean install using this guide on December 6.
The owner also completed the disposable cleanup check on December 6; recovery
evidence remains separately recorded in the recovery trial.

## What Is Stored Where

| Resource | Purpose and retention |
| --- | --- |
| Control spreadsheet | Sidebar, review tabs, raw OCR/name evidence and document-scoped run state; retained between sessions |
| Original template Form | Organization-owned questions/settings; not changed by generation |
| Selected destination folder | Contains the output spreadsheet and new Forms subfolder |
| Student roster - template title | Approved names, attendance, responder links and statuses |
| Student Forms - template title | One distinct Form per included entry; copies automatically published |
| Uploaded screenshot | Sent inline to Cloud Vision; this code does not save it as a Drive file |

Display names can repeat across runs. Saved IDs distinguish files; do not identify
a run by filename alone. Raw OCR and student names remain in review tabs. Restrict
access to the control Sheet and outputs according to organizational policy.

## Maintainer Installation

Use a disposable test Sheet, fictional screenshot, test template and dedicated
test destination before configuring a real class. Record the source commit used.

1. Create a new blank Google Sheet. Open Extensions > Apps Script.
2. Install the following files from [application source](../roster-form-automation/src/):

| Apps Script file | Repository file |
| --- | --- |
| Code.gs | Code.gs |
| Review.gs | Review.gs |
| Batch.gs | Batch.gs |
| Output.gs | Output.gs |
| Forms.gs | Forms.gs |
| Sidebar.html (HTML file) | Sidebar.html |

3. In Project Settings, enable display of the manifest and replace appsscript.json
   with the repository manifest. Save all files. It requests Sheets, Drive, Forms,
   sidebar, external-request and Cloud scopes. Do not add credentials to the source.
4. Create or select an organization-approved standard Google Cloud project.
   Enable billing and Cloud Vision API for OCR; also enable Google Drive API for
   output creation. Have the project administrator resolve missing API/billing
   permissions. See [Vision setup](https://docs.cloud.google.com/vision/docs/before-you-begin).
5. Configure the Cloud project's OAuth consent/audience for the actual operators.
   For the project's current testing setup, open Google Auth Platform > Audience
   (or OAuth consent screen > Test users), choose Add users, and add the
   **operator's organization work email**. Save before authorization and sign in
   with that exact account. Add each permitted operator, not every student who
   only submits a Form. External apps in Testing use this test-user list; internal
   or production configurations have different rules. Follow the
   [OAuth consent guide](https://developers.google.com/workspace/guides/configure-oauth-consent)
   and organization policy rather than changing audience just to bypass a block.
   In Apps Script Project Settings >
   Google Cloud Project > Change project, enter its numeric **project number**.
   Follow [Google's project-linking instructions](https://developers.google.com/apps-script/guides/cloud-platform-projects).
6. If quota attribution requires it, add Script Property `VISION_PROJECT_ID` with
   the Cloud **project ID**, not its number or display name. The operator needs
   permission to consume services in that project. Do not store API keys, tokens
   or service-account secrets; this code uses the executing user's OAuth token.
7. Run `showSidebar` from the editor to authorize using the intended operator
   account. Review the requested permissions. If blocked, contact the maintainer
   or administrator; do not bypass organizational security controls.
   Do not manually create a web/desktop OAuth client or paste a client secret
   into this script. Apps Script handles its authorization client for this bound
   workflow. The owner observed the OAuth 2.0 client ID being created automatically
   when running the project during the clean-install test; this observation does
   not establish the exact provisioning moment for every Cloud configuration.
8. Reload the Sheet and select Roster Forms > Open setup. No web-app deployment,
   separate Forms REST API setup or additional installed trigger is required by
   this implementation. Use the repository files, not the sandbox trial scripts.
9. Ensure the operator can edit/copy the test Form and create files in the chosen
   folder. Cloud authorization does not itself grant access to these resources.

A fresh installation uses a blank Sheet to avoid retaining another class's review
tabs or run state. Do not distribute a populated control Sheet as a clean template.
Copying an existing Sheet is not a substitute for verifying cloud linkage,
authorization and absence of old data. New staff authorize their own account;
they use the canonical control Sheet sequentially, not concurrent sessions.

## Operator Workflow

1. Open the canonical control Sheet and select Roster Forms > Open setup.
2. Enter the template editor URL (`https://docs.google.com/forms/d/ID/edit`) and
   destination folder URL (`https://drive.google.com/drive/folders/ID`). A responder
   URL or shortened link is not a template editor URL. Resource inputs are not
   prefilled on reopening; existing output runs retain their recorded resource IDs.
3. Select 1-3 PNG/JPEG screenshots, each nonempty and at most 5 MiB. Use Participants
   panel captures; obtain organization approval before sending student data to OCR.
4. Select Extract and add screenshots. Review every name and attendance value in
   the staging tab. Exclude staff and OCR fragments, correct split suffixes, and
   manually add missing students. Exact overlaps across screenshots may be skipped;
   manually retain distinct students with equal names. Do not edit hidden IDs.
5. Refresh review, resolve blocking errors, check the confirmation and Approve
   roster. Review all included entries, not just the counts. In-person entries
   are processed first; the trailing - IP is omitted only from copied Form names.
6. Select Create output roster, then Create student Forms and confirm publication.
   Verify the output and copies are in the expected destination/subfolder.
7. Check that each responder link belongs to its student and opens for an intended
   respondent. Publication is not proof of account access. Distribute responder
   links using the organization's normal channel, not editor links. The script
   does not email students or publicly share the roster/folder.
8. Before the next class/session, finish or inspect partial generation. Then
   Cancel review to clear the active review/approval and begin a new upload.
   Cancel retains old tabs and outputs. Do not cancel a partial run merely to
   bypass an error: that can strand its recovery context.

Forms preserve organization-controlled access settings; the script does not
broaden the audience or impose new sign-in rules. Required name/email answers
are self-reported identity, not authentication. Do not alter the template,
review or output while generation is running. Post-output roster changes require
a new review; existing output is intentionally not overwritten.

## Troubleshooting

| Symptom | Action |
| --- | --- |
| Menu missing | Save all files, reload the control Sheet and verify Code.gs is installed |
| Invalid template/folder link | Use full editor/folder URLs above and verify the signed-in operator has access |
| Vision 403 or authorization failure | Maintainer checks linked project, Vision API, billing, OAuth scopes/test users and optional VISION_PROJECT_ID |
| Permission denied enabling Drive API | Project administrator enables Google Drive API in the linked Cloud project; folder sharing alone does not fix this |
| Corrupted, oversized or text-free image | Use a legible nonempty PNG/JPEG within the limit; do not retry the same bad file unchanged |
| Split attendance suffix or unknown attendance | Correct the retained name, select attendance and exclude the fragment; refresh and approve |
| Review no longer approved | Refresh, inspect edits and approve; if output already exists with changed entries, start a new review after retaining/inspecting that output |
| Generation stops or sidebar closes | Refresh review, then Check Form progress; resolve the error and use Retry unfinished Forms when offered |
| Unknown creation outcome | Stop and contact the maintainer. Inspect destination and saved state; never delete properties or blindly generate another run |
| Template changed during run | Stop for maintainer inspection; do not reset the saved version to bypass the guard |
| Saved file/folder in Trash | Restore the recorded resource, then retry; do not replace it with a same-named file |
| Link exists but respondent cannot submit | Inspect publication/response settings and organization audience policy; do not assume the editor's access proves student access |

Progress counts describe saved state, not a live audit of all copies. Completed
copies are not republished or repaired by repeated creation. Error wording about
resolving an error may also appear for an intentionally paused run; retry is safe
only when offered and the unchanged approved roster is still intended.
See [recovery trial](recovery-trial.md) for detailed behavior and known limitations.

## Cleanup and Handoff

For disposable tests only, first record acceptance evidence without private names,
links or credentials. Finish or inspect partial runs before removing resources.

1. Identify the generated output Sheet and Forms subfolder by their actual IDs or
   links. Check the subfolder contains only that test's generated copies.
2. Move only those disposable outputs to Trash; verify the original template,
   selected parent folder, control Sheet and unrelated files remain intact.
   Do not empty Trash as part of this test. Real class records follow the
   organization's retention policy, not this disposable-test procedure.
3. Cancel the active review before manually deleting its retained staging tab.
   Cancellation removes active approval/upload receipts, not output run records.
   There is no automatic state-pruning tool. Never erase document properties to
   force retries; saved IDs protect against duplicates.
4. Delete local test screenshots only when no longer needed. The implemented OCR
   path creates no temporary Drive image/document to clean up. Review-sheet raw
   OCR is still data and is not removed merely by closing the sidebar.
5. For a fully disposable installation, the maintainer may trash the test control
   Sheet after evidence collection. Do not delete a shared Cloud project or disable
   APIs/billing without administrator review of other users and applications.

Retained state grows over time. Long-term archival/pruning and large-scale quota
testing remain limitations. For handoff, record whether a review is active and
whether output creation is complete. Never have two staff operators run it at once.

## Clean-Install Verification Record

Status: **successful clean install reported by the owner on December 6**.
Earlier runtime tests are separate evidence. This developer installation check
is not independent usability acceptance. Detailed subchecks below are not inferred
from the overall report where not explicitly supplied.

| Record | Value |
| --- | --- |
| Date and source commit | December 6, 2026; exact deployed commit not supplied |
| Fresh control Sheet; approved test Cloud setup | Clean install reported successful; detailed configuration not supplied |
| Authorization and sidebar opening | Overall installation accepted; work-email test-user step clarified |
| Fictional screenshot, correction and approval | Earlier workflow/timed-run evidence; not separately itemized for the fresh install |
| Output/Forms, names, links and respondent submission | Existing Form/link acceptance; not separately itemized for the fresh install |
| Progress/retry behavior | Existing recovery trial evidence; no additional fresh-install retry claimed |
| Disposable cleanup; template/unrelated resources intact | Passed by owner report December 6; details below |
| Missing instructions, errors or help required | Owner requested clearer test-user enrollment and automatic OAuth client-ID guidance; addressed |

Do not put private resource IDs or credentials in this public record. Report actual
outcomes before closing #18. Evaluation evidence lives in [evaluation results](evaluation-results.md).

### Cleanup Acceptance: December 6

The owner confirmed completing all supplied cleanup steps: identified the
disposable run, checked its subfolder contents, moved only its output spreadsheet
and generated Forms subfolder to Trash without emptying Trash, and verified the
original template/questions, control Sheet, parent folder and unrelated files
remained intact. Cancel review retained the staging tab, which was then manually
deleted as instructed. Saved properties were not cleared and the deleted run was
not retried. This is owner-reported disposable-test cleanup, not secure erasure
or validation of organization-wide retention procedures.
