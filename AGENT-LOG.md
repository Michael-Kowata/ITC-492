# Agent Log

## 2026-12-10: Supplied PDF Verification

- PDF arrived during staging and was included in bdac069 alongside a Windows
  Zone.Identifier marker. Marker contains only ZoneTransfer/ZoneId=3, no private
  URL; subsequently untracked and ignored while retaining the local file.
- Temporary PyMuPDF installation under /tmp confirmed 26 pages, final report
  status, December 10 date and no extracted unresolved-reference markers.
- Visually inspected PDF pages 1,12,13,22,23,25: abstract, diagram, recovery and
  evidence tables, references. No clipping/overlap observed in those samples.
  This is not an exhaustive page audit or local LaTeX rebuild.
- The PDF receipt resolves the missing attachment blocker; merge and versioned
  release remain pending. Paper source/runtime checks are recorded above.

## 2026-12-10: Final Delivery Checks and Weekly Log Closeout

- Reviewed weeks 13/14 against repository commits; published Wiki Log commit
  8240ece and closed #33/#34 with evidence links. December continuation is
  recorded separately, including confirmed December 7 presentation delivery.
- Reran all eight mock suites in injected JavaScript execution: 399 assertions
  passed. Native local Node, live Google reruns and browser rendering not claimed.
- Updated archived title slide after presentation; README identifies post-talk
  changes rather than asserting an exact delivered deck revision.
- Release blocked on receipt of final recompiled PDF and reviewed merge target.
  Owner requested final packaging; PDF not present locally and requested from
  owner. #19/#20 remain open pending final artifacts and release.

## 2026-12-10: Repository-Open Presentation Confirmation (#20)

- Owner confirmed the repository was kept open during the December 7
  presentation/demo and issues, milestones and pull requests were shown.
- Updated presentation delivery record and release checklist. No demonstrated
  source revision or additional live application result inferred.
- Verification: whitespace check passed. Release publication remains pending;
  no GitHub issue closed or remote tracking changed by this update.

## 2026-12-10: Final Presentation Delivery and M7 Status

- Owner confirmed final presentation delivery on December 7, 2026. Updated
  presentation record and release checklist without assuming demonstrated commit,
  repository-open demo outcome, audience details or feedback.
- GitHub checks: #19, #20, #33 and #34 remain open; release list is empty.
  Final-delivery changes remain uncommitted on task/19-final-delivery.
- Recorded owner-reported 26-page compilation separately from pending final
  label recompilation and independent PDF inspection. Later paper work is not
  backdated to the December 7 delivery target.
- Verification: whitespace check passed. No issue closed or release published.

## 2026-12-10: Final Paper Status (#19)

- Owner reported a compiled 26-page PDF, reviewed it as looking good and
  requested removal of draft wording.
- Removed draft labels from the paper date/status and updated paper README;
  retained draft-roster terminology and separately pending release notes.
- Verification: whitespace check passed. PDF compilation/review is owner-reported,
  not independently inspected by Codex. Recompile after these label edits.
- No release publication or presentation delivery claimed.

## 2026-12-10: Technical Depth and Evidence Mapping (#19)

- Added separate paper sections for a LaTeX data-flow diagram and resource
  boundaries, saved-state recovery with the recorded three-student walkthrough,
  and an R01-R15 requirements-to-evidence table with explicit limitations.
- Used existing source and acceptance records; no new live outcomes, interface
  screenshots, independent usability evidence or page-count claim added.
- Updated main document inputs/date and paper file map. Added longtable for
  a multipage evidence table without changing margins or font size globally.
- Checks: whitespace passed; all 13 section inputs, citation keys, internal
  references and environment balance checked successfully. No LaTeX compiler
  available locally; PDF compilation, pagination and visual review pending.
- Owner acceptance pending. Changes not committed or published by this step.

## 2026-12-10: General Form Use Cases (#19)

- Owner clarified that intended uses include peer-review forms as well as tests.
- Updated abstract, introduction, design and requirements terminology; retained
  test-specific attendance procedures and historical verification terminology.
- No peer assignment feature or peer-review acceptance result claimed.
- Verification: whitespace check passed; PDF rebuild and owner review pending.

## 2026-12-10: Manual Workflow in Abstract (#19)

- Added the existing manual attendance, template selection, copying, naming,
  Drive organization and roster-link preparation process to the abstract.
- Attributed the 15-25-minute estimate to the owner and distinguished it from
  a controlled timing baseline; no measured savings or workplace adoption claimed.
- Verification: whitespace check passed. Abstract pagination and PDF review
  require recompilation; no new page count asserted.

## 2026-12-09: Input Selection and Attendance Rationale (#19)

- Technology follow-up: owner identified existing Google ecosystem integration
  as the rationale for Apps Script and Cloud Vision. Expanded paper design and
  requirements context, separating workplace fit from comparative performance
  claims and retaining configuration/training trade-offs. Whitespace check
  passed; no runtime changes. PDF rebuild and review remain pending.

- Follow-up: owner clarified random staff assignment of online students to
  groups 1/2 above eight online attendees. Emphasized day-one capture as the
  attendance snapshot for later preparation, not continuous synchronization.
  Updated paper and requirements; no group-assignment feature added.

- Owner explained sensitive extra roster fields, delayed roster updates,
  staff-maintained Zoom attendance markers and testing-group practices.
- Codex expanded paper design and attendance requirements, and recorded the
  rationale in requirements documentation. No runtime changes.
- Kept screenshots as personal data sent to Cloud Vision; separated current
  ordering from unimplemented group assignment and unspecified allocation rules.
- Checks: whitespace and wording against owner account. PDF rebuild and owner
  review remain pending.

## 2026-12-09: Workplace Context for Final Paper (#19)

- Follow-up: owner reports typically 20 students per class, ranging from 5 to
  30. Added to introduction and evaluation context, explicitly distinguishing
  expected workloads from the 17-student timed run and validated capacity.

- Owner described manual class/template selection, copying, Drive placement,
  naming and student-to-link roster assembly, estimating 15-25 minutes depending
  on class size and assistant speed. Future workplace replacement is the goal.
- Codex expanded the introduction with the existing process and intended
  transition; recorded estimate provenance in evaluation documentation.
- Kept the estimate separate from the measured developer run; no percentage
  saving, routine adoption or additional usability result is asserted.
- Verification: checked wording against the owner's account and whitespace.
  PDF recompilation, pagination and owner review remain pending.

## 2026-12-06: M7 Final Delivery Preparation (#19, #20)

- Codex created `task/19-final-delivery` from merged M6 closeout `2098378`.
- Updated paper title, abstract, implemented design, conclusion and stale status
  prose; preserved chronological results and independent-usability limitations.
- Added eight final-presentation slides, a repository-open rehearsal/delivery
  record, and release checklist/draft notes. No presentation delivery, release
  publication or new live test is claimed.
- Checks: `git diff --check` passed; all ten LaTeX input sections resolved,
  citation keys resolved and environments balanced. Slide JavaScript syntax
  passed in the tool runtime; eight slides present and fixture path exists.
- Limitations: no local LaTeX toolchain; PDF build/visual review and browser/
  projector rehearsal remain pending. Runtime source unchanged; mocks not rerun.
- Human acceptance: pending review of final draft, slides and release gates.
  M7 issues remain open; no release tag or publication performed.

## 2026-12-06: M6 Closeout with Explicit Usability Limitation

- Owner approved publishing cleanup acceptance, deferring the unavailable
  independent-operator study and reviewing weeks 11/12 before M6 closure.
- Updated evaluation/guide, milestone status and paper; preserved unperformed
  usability criterion as not conducted, not a pass or instructor-approved waiver.
- Reviewed November 2-15 repository evidence and Wiki checkpoints. Historical
  CI billing exception remains historical; later passing CI is separate evidence.
- Documentation-only: whitespace checked; no runtime tests/PDF compilation rerun.
  Source changes published via a closeout PR; no claim of PR merge before review.

## 2026-12-06: Disposable Cleanup Acceptance (#18)

- Owner confirmed all supplied cleanup steps completed: disposable output Sheet
  and Forms subfolder moved to Trash, Trash not emptied, review canceled and its
  retained test tab manually deleted. Template/questions, control Sheet, parent
  folder and unrelated files preserved; no property reset or deleted-run retry.
- Recorded owner evidence in operator guide and paper. Does not imply secure
  erasure, all troubleshooting scenarios or independent usability acceptance.
- Documentation-only: git diff --check passed; no runtime tests/PDF build rerun.
  Local changes uncommitted; #17 limitation disposition and M6 logs remain.

## 2026-12-06: Publish M6 Documentation Checkpoint (#17/#18)

- Owner requested commit/push and PR for evaluation notes, operator guide and
  paper updates. Recorded timed developer run and clean-install acceptance;
  independent usability was not conducted and cleanup remains unverified.
- git diff --check passed. Documentation-only: local runtime tests and PDF
  compilation not rerun. Hosted CI is checked separately after publication.
- Refs #17/#18 only; neither issue nor M6 is closed by this checkpoint.

## 2026-12-06: Clean-Install Acceptance and OAuth Clarification (#18)

- Owner reported successful clean install following the guide, requested explicit
  organization work-email test-user setup, and observed automatic OAuth client-ID
  creation when running the project.
- Clarified current testing setup versus other OAuth audiences, operator test
  users versus student respondents, and no manual OAuth client/secret creation.
  Updated paper and guide without inferring cleanup/recovery outcomes.
- Documentation-only: whitespace checked; no runtime tests or PDF build rerun.

## 2026-12-06: Consolidated Setup and Operations Guide (#18)

- Added docs/operator-guide.md with maintainer setup, canonical single-operator
  workflow, control/output distinctions, authorization, troubleshooting, retained
  state and cautious disposable-test cleanup. Linked from both READMEs and paper.
- Checked source behavior and official Cloud project/Vision setup documentation.
  Clean-install checklist remains pending; prior runtime acceptance is not a new
  installation result. Independent usability remains an explicit unmet #17 criterion.
- Preserved uncommitted #17 evidence alongside these documentation additions.
  No runtime changes, Google setup, cleanup or PDF build performed by Codex.
- Verified all seven source/manifest files referenced by setup exist and git
  diff --check passed. Updated GitHub #18 deployment wording and pending check.

## 2026-12-06: Independent-Operator Evaluation Limitation (#17)

- Owner reported no expected access to an independent operator and an earlier
  unrecorded peer demonstration of an alternative working version.
- Updated evaluation notes and paper method/results: independent study not
  conducted, criterion unmet; demonstration is context only. No participant
  results, timings or feedback invented. #17 remains open for explicit closeout.
- Documentation-only: git diff --check passed; runtime tests/PDF build not rerun.

## 2026-12-06: M6 Timed Run Evidence (#17)

- Owner reported approximately 5:50 elapsed, two manual edits, 17 Forms, no
  errors/help needed in a fresh run using the existing sample screenshot.
- Added docs/evaluation-results.md and paper results, distinguishing self-timed
  developer operation from independent usability and earlier OCR accuracy evidence.
  Did not infer edit categories, exact deployment revision or per-stage timings.
- Documentation-only: git diff --check passed; runtime tests and PDF build not
  rerun. Independent-operator evaluation and #17 closeout remain pending.

## 2026-11-30: M5 Closeout

- Verified #15/#16 closed and PR #56 merged as 815655b. Reviewed October 19-
  November 1 history: week 9 has no work logged; week 10 has paper, OCR research,
  timeline and workflow/interface documentation. No implementation backdated.
- Updated Wiki Log/Home/Results/Timeline, repository status and paper. Historical
  dates retained; M5 actual completion November 30, final target December 7.
- Documentation-only checks: whitespace passed; no runtime tests/PDF build rerun.
  Recovery limitations remain explicit. M6 evaluation/documentation is next.

## 2026-11-30: Recovery Verification and Push (#16)

- Owner confirmed the test helper was removed from Apps Script and requested
  automated checks, commit and push. Live partial-run retry and approval guard
  evidence are recorded in docs/recovery-trial.md, with observed UI limitations.
- Reran all eight mock suites in injected JavaScript: 399 assertions passed
  (16 scaffold, 72 OCR, 49 review, 16 batch, 23 sidebar, 43 output, 108 Forms,
  72 sandbox). git diff --check passed. No native local Node or PDF build claimed.
- Recovery remains conservative for unknown creation outcomes: maintainer
  inspection required, no automatic adoption or blind reset. Hosted CI and PR
  integration are the remaining gates; #16 is not closed by this local record.

## 2026-11-30: Changed-Review Guard Evidence (#16)

- Owner reported disabled generation/progress controls after editing a name and
  refreshing a three-student review with one generated Form; only one Form remained.
  Trial size corrected from two to three following the owner's clarification.
  Literal Not approved summary was not observed. Output values were not explicitly
  reconfirmed. Earlier reapproval/output attempt rejected changed entries.
- Updated trial notes and paper with these precise observations. Source contains
  the Not approved summary text, but deployed rendering was not independently checked.
- Documentation-only: git diff --check passed; no runtime or PDF build rerun.
  Changes remain local and uncommitted; #16 remains open for closeout.

## 2026-11-30: Partial-Run Retry Accepted (#16)

- Owner confirmed Retry unfinished Forms completed a three-student run after
  progress showed 1 recorded and 2 not started. Three copies total, first copy ID
  and submitted response preserved, no extra subfolder.
- Codex recorded this in trial notes, README and paper. This is between-request
  resumption evidence, not live service-failure injection. Final progress recheck
  for this retry and changed-review recovery remain separately unreported.
- Documentation-only: git diff --check passed; runtime tests and PDF compilation
  not rerun. Changes remain local and uncommitted; #16 is still open.

## 2026-11-29: Recovery Progress and Retry (#16)

- Created task/16-recovery from main after merged #55. Added read-only saved-run
  progress and an explicit retry action, preserving existing server-side guards.
  Unknown creation outcomes block retry and direct the operator to maintainer
  inspection; no blind reset or filename-based adoption is implemented.
- Added state-save failures before/after persistence, copy/write failure recovery
  and sidebar control checks. Corrected a missing function-closing brace detected
  on the first test run; all eight suites then passed 399 assertions in injected
  JavaScript execution (108 Form, 23 sidebar). No native local Node or PDF build.
- Added recovery trial guide and paper/README updates. Owner acceptance pending
  for partial-run progress, retry reuse and stale-review behavior. #16 remains open.

## 2026-11-29: M5 Respondent Access (#15)

- Owner confirmed a student-representative account opened the roster link and
  submitted the Form, then confirmed every link in the small test roster opened
  and matched its generated Form. Account category was not specified.
- Codex created task/15-link-acceptance from main after merged PR #54 and updated
  trial notes, application README and paper. No runtime implementation changed.
- Checks: git diff --check passed; runtime tests and PDF compilation not rerun.
  Focused live acceptance complete. Owner requested push and #15 closure; publish
  this finishing record with Fixes #15 and link the commit/PR in issue tracking.
  Documentation PR integration remains separate from acceptance; no runtime changes.

## 2026-11-29: M4 Closeout

- Owner requested M4 closure and clarified two presentations, proposal and final.
  Progress presentation #36 is removed from scope, not claimed delivered.
- Reviewed repository history for October 5-18: no commits in those windows.
  Wiki weeks 7/8 record no work logged, without claiming no offline activity.
- Updated Wiki Home/Results/Timeline, repository milestone status, presentation
  guidance, acceptance status and paper. #14 merged via PR #53 as 29ed977 with
  passing hosted checks. M4 historical due date and December 7 final target retained.
- Documentation-only; whitespace checked. No runtime tests or LaTeX build rerun.
  Remaining work: M5 recovery/link evaluation and later evaluation/final delivery.

## 2026-11-29: Student-Forms Integration Preparation (#14)

- Owner requested commit and push after documentation/paper updates. Codex
  synchronized root README, milestone status and paper design with implemented
  generation; retained historical evidence and broader recovery limitations.
- All eight mock suites rerun: 344 assertions passed in injected JavaScript.
  Whitespace check passed. Native Node and PDF compilation were not run locally.
- Focused live acceptance is owner-reported and complete. PR targets main because
  remote milestone/m4 is absent. Hosted CI and merge remain integration gates;
  M4 logs #27/#28 and presentation #36 remain open. Wiki unchanged in this commit.

## 2026-11-29: Edge-Case Acceptance (#14)

- Owner confirmed completion of both supplied procedures with graceful error
  handling: equal-name students retained distinct Forms/links with no duplicates
  on repeat; stale approval prevented Forms and left existing output unchanged.
- Codex updated trial notes, README and paper to mark focused live acceptance
  complete, without claiming broader account coverage or interrupted-run recovery.
- Documentation-only follow-up: git diff --check passed; runtime tests and PDF
  compilation not rerun. Implementation remains uncommitted; hosted CI, PR review
  and integration are still required before GitHub issue closure.

## 2026-11-29: Question and Submission Acceptance (#14)

- Owner confirmed all four requested steps: question-level comparison (quiz
  keys/points where applicable), opening automatically published roster links,
  submitting to the second copy, and counts of 1/1 with intended answers only
  and original template unchanged. Account types were not specified.
- Updated trial notes, README and paper. Duplicate-name and stale-approval live
  checks remain pending. This supersedes earlier pending second-submission notes.
- Documentation-only: git diff --check passed; no runtime or PDF build rerun.

## 2026-11-29: Readable Output Names (#14)

- Owner confirmed automatic publication. Codex recorded that evidence without
  inferring a new submission test.
- Removed run IDs from newly created roster spreadsheet and Forms subfolder
  names, using the template title instead. Internal tracking IDs remain intact;
  existing files are not automatically renamed or moved.
- Updated tests, README, trial notes and paper. All eight suites passed 344
  assertions in injected JavaScript execution (43 output, 59 Form assertions);
  git diff --check passed. Codex did not execute live Google tests or compile a PDF.
- Owner subsequently confirmed the cleaner roster and folder naming conventions
  in live use. Recorded acceptance in trial notes, README and paper; documentation
  follow-up passed git diff --check, with no runtime tests rerun.
- Separate runs may have identical display names; IDs keep them distinct.
  Changes remain uncommitted; this confirms naming, not all remaining #14 checks.

## 2026-11-29: Automatic Student-Form Publication (#14)

- Owner confirmed student copies are in the subfolder as intended; recorded
  this separately from the new automatic-publication behavior requested next.
- Codex added publication and response-acceptance checks before success status,
  updated sidebar confirmation/completion messages and retained responder permissions.
  Persisted configured phase allows retry after publication without reconfiguration
  or rejection of newly received responses. Completed older copies stay unchanged.
- Updated README, trial checklist and paper. All eight mocked suites passed 342
  assertions (59 Form checks) in injected JavaScript execution; git diff --check
  passed. No native Node, live publication test or LaTeX build claimed.
- Owner acceptance pending: new review/copies automatically published, responder
  submission via roster links, original unchanged and repeat-run reuse.

## 2026-11-29: Separate Student Forms Subfolder (#14)

- Codex added a per-run Student Forms subfolder beneath the chosen destination.
  Output spreadsheets remain in the parent. Saved folder IDs support reuse;
  ambiguous folder creation blocks retries and trashed folders require restoration.
- Existing copy runs retain their original destination without file moves.
- Updated application README, trial instructions and paper. All eight mock suites
  passed 342 assertions (59 Form checks) using injected JavaScript execution;
  git diff --check passed. No native Node, live Google or PDF build claimed.
- Owner acceptance pending: new review/output, copies inside one subfolder,
  spreadsheet in parent, and no duplicate subfolder on repeat. Earlier acceptance
  applies to the prior storage layout. Changes remain local and uncommitted.

## 2026-11-29: Partial Student-Copy Acceptance (#14)

- Owner confirmed live Form-copy creation from the output-roster workflow,
  accurate Google Sheet status and unpublished copies.
- Follow-up: owner confirmed matching template format, distinct Form IDs, and
  no change to the original after publishing and submitting to one copy.
  Recorded these results without inferring cross-copy response isolation or
  a question/settings audit from matching format.
- Subsequent owner check confirmed A=1 and B=0 after submitting only to A;
  recorded this as response-isolation evidence for the tested pair. Submission
  to B remains unreported.
- Owner then confirmed completed-run reuse after refreshing the review: no
  duplicates, existing response preserved, and published copy still published.
  This does not establish interrupted-run recovery.
- Owner confirmed the intended Form-title convention and trailing - IP removal.
  Recorded title acceptance separately from the later Drive-filename check.
- Owner subsequently confirmed that the output-sheet link corresponds to the
  Form created in Drive. Recorded this as live link-mapping evidence.
- Owner also confirmed matching filenames in the Drive folder with trailing
  - IP omitted. Naming and link-mapping checks are confirmed for the tested copies.
- Codex recorded this evidence in trial notes, application README and paper,
  separating it from remaining question-level comparison,
  second-copy submission and student-access checks. Issue #14 remains open.
- Documentation-only follow-up: git diff --check passed. Runtime tests and
  LaTeX compilation were not rerun; no additional live checks are implied.

## 2026-11-29: Main-Application Student Forms (#14)

- Codex added Forms.gs, sequential sidebar creation, stable-ID link mapping,
  title normalization, persisted copy IDs and conservative retry guards on
  task/14-student-forms, based on main after merged PR #52.
- Copies start unpublished/closed with inherited response destinations removed.
  Source settings are not modified. Completed copies are not reconfigured.
- Added deployment/acceptance checklist and updated application README and paper.
- Checks: all eight mock suites passed 329 assertions, including 46 new copy
  checks, using injected JavaScript execution. Native Node unavailable. No live
  Google, browser-rendering or LaTeX compilation result claimed.
- Human acceptance pending: two distinct copies, names/questions/source intact,
  organization-approved publication/access, independent responses and retry reuse.
- Issue #14 remains open; broader recovery and quota-scale testing are deferred.

## 2026-11-29: Output Roster Final Acceptance (#13)

- Owner confirmed final review and merged PR #49. Verified integration into main
  through PR #51 (7974236); remote milestone/m4 no longer exists. Recorded owner
  acceptance in trial notes and paper without inventing additional live checks.
- Documentation-only finishing record; git diff --check passed. No runtime tests
  or PDF build rerun. Form creation remains #14; final tracking via acceptance PR.

## 2026-11-28: Output Roster Owner Verification (#13)

- Recorded owner-confirmed two-student output in the intended folder, pending
  statuses, same-file reuse, stale-approval rejection, and unchanged old output.
- Added missing standard-project Drive API enablement setup and the reported
  blocker/resolution. Updated paper, README and trial evidence without claiming
  hidden-ID, full-roster, or live partial-failure checks. Prepared draft PR and
  issue update; no final acceptance or closure claimed.
- Documentation whitespace checked; previously run 211 main-app mocked assertions
  are prior evidence, not new live tests. No PDF build claimed.

## 2026-11-28: Approved Roster Output First Test (#13)

- Added main-app Output.gs, sidebar creation action/link, expanded manifest scopes,
  and accurate cancellation messaging. Snapshot approval, IDs/order, and template
  title; record output ID and block duplicate/ambiguous retries. No Forms created.
- Added mocked output tests and live two-student checklist. Unrelated untracked
  final-bundle/munger files left untouched. Manual Apps Script deployment and
  live acceptance remain pending; local runtime uses injected V8, not native Node.
- Existing mock suites and new output checks passed; documentation whitespace
  checked. No live Google writes, browser screenshot or PDF compilation claimed.

## 2026-11-25: Roster Review Acceptance Evidence (#12)

- Recorded owner-confirmed correction/exclusion totals, warning-only duplicate
  name, and Tab/no-mouse operation in review notes, README, and paper results.
- No hidden-ID inspection or comprehensive accessibility audit inferred. Prepared
  focused acceptance PR with Change/Verification/Documentation and retained the
  requested PR-template/workflow updates. Final closeout remains separate.
- Documentation only; whitespace and local reference checks performed. No new
  runtime or PDF build claimed. Remote issue/PR evidence updated after publication.

## 2026-11-25: Living PR Evidence Workflow

- Owner requested ongoing PR Change/Verification/Documentation updates alongside
  repository documents and paper. Expanded the template and workflow with update
  checkpoints, evidence links, actual test outcomes, and acceptance status.
- Explicitly distinguished owner reports, mocks and hosted/live checks; included
  privacy rules and retrospective-update labeling. Existing PR bodies are not
  automatically changed by the template. No remote PR updates claimed here.
- Documentation/template only; git diff --check passed. No runtime tests needed.

## 2026-11-25: Screenshot Extraction Tracking Closeout (#11)

- Owner accepted the extraction checks and requested finishing-commit and
  milestone integration tracking. Published evidence e286916 is merged into
  main via PR #46 (1c51712). This record adds the required Fixes reference.
- Evidence: privacy-reviewed AI-edited Zoom fixture and expected transcription,
  recorded OCR comparison, and owner-confirmed JPEG and invalid-image handling.
  The capture is not wholly synthetic; provenance and evidence limits remain.
- Checked remote commit/branch history and documentation whitespace. No new
  runtime test, hosted CI result, or PDF build claimed for this tracking change.

## 2026-11-25: Commit Screenshot Extraction Evidence (#11)

- Added owner-reported JPEG and invalid-image results to the paper and application
  README; replaced obsolete future-OCR claims and distinguished production work
  from the two-student sandbox. Included fixture and OCR-trial updates.
- Documentation only. Whitespace and referenced local links checked; no runtime
  tests or PDF build rerun. Results are owner reports, not independent retests.
- Committed as verification evidence for #11; issue closure and push are separate.

## 2026-11-25: Screenshot Fixture Documentation Reconciliation (#11)

- Replaced stale claims that OCR had not run with linked November 8 owner output
  and its 18/19 reference-row comparison. Preserved fixture provenance and limits.
- Recorded owner-confirmed JPEG success and explained oversized/corrupt/no-text
  failures; no exact files, sizes, deployment revision, or independent reruns
  claimed. Linked the follow-up from the OCR trial document.
- Documentation only: whitespace and relative documentation links checked.
  No runtime tests, commits, or issue closure performed in this update.

## 2026-11-20: CI Resolution in Repository Documentation

- Updated paper results, M2 acceptance record and milestone status for November
  15 closure and November 20 verified passing push/PR/merged-main CI runs.
  Preserved the billing exception as history and linked evidence.
- Distinguished mocked checks from live Google trials; retained evidence limits.
  Wiki and issue #10 already updated separately. Documentation only; whitespace
  checked and hyperref availability inspected. No new runtime or PDF build claimed.

## 2026-11-15: Review Reuse and Wiki Synchronization

- Owner confirmed single-operator access and no review carryover after canceling
  or finishing. Updated paper and M2 inventory with this limited owner evidence.
- Updated Wiki Home, Design, Results, and Week 12 log for shared staff deployment,
  trial results, cleanup and review reuse. Historical notes retained as history.
- Whitespace checked; no new runtime tests or milestone closure claimed.

## 2026-11-15: Isolation Evidence and Shared Staff Deployment

- Owner reported A/B review changes do not affect each other after following
  the test. Recorded this as cross-document isolation evidence, not independent
  account authorization or same-document concurrency validation.
- Owner clarified one canonical script/control spreadsheet for student IT staff
  serving the instructor's class. Updated baseline and paper for sequential
  reuse, one active operator, and explicit handoff/reset checks. No runtime
  changes or issue closures. Remote tracking still needs this scope reconciliation.

## 2026-11-15: Successful-Trial Cleanup Confirmation

- Owner confirmed only generated test Forms and roster were removed; all other
  resources remained intact. Recorded successful-run cleanup in observations,
  paper results, and M2 acceptance review, without claiming live failure or
  cancellation coverage. Documentation-only; whitespace checked. No closure.

## 2026-11-15: M2 Closeout Pass

- Read five open GitHub M2 issues and Wiki logs. Synchronized organization access
  policy in issues #8/#9 and published Wiki Design/Log (ab208ec). No closures.
- Added GitHub Actions workflow for six mock suites on Node 22. All 239 assertions
  passed in injected V8; initial synchronous harness could not parse batch await,
  then batch/sidebar/trial ran successfully with an async harness. Native Node
  and hosted CI not run. Repository and Wiki whitespace checks passed.
- Week 3 history, live cleanup, and independent-copy authorization/state results
  need owner evidence. Week 4 final review, design acceptance, finishing commits,
  and CI execution remain. Existing uncommitted task work preserved.

## 2026-11-15: Organization-Controlled Template Policy

- Owner clarified that the organization, not instructors, controls standard
  Form settings. Replaced the mandatory-sign-in baseline in requirements,
  architecture, paper, and trial instructions; preserve required name/email
  questions as self-reported identification, without authentication claims.
- Recorded owner-confirmed signed-out submissions without sign-in and external
  personal-account submissions. Updated M2 inventory; cleanup/settings checks
  remain. GitHub/Wiki policy wording has not been synchronized in this revision.
- Documentation only; whitespace checked. No runtime changes, new Google tests,
  PDF compilation, commits, or issue closures claimed.

## 2026-11-15: Trial Results and M2 Acceptance Review

- Recorded owner confirmation that latest template diagnostics all PASS and the
  core two-student trial succeeded. Preserved the unexplained historical failure
  and unverified audience, full-settings, cleanup, and run-metadata limitations.
- Updated trial docs, paper results, and milestone checkpoint. Read current
  GitHub issues #8, #9, #10, #23, #24 and added docs/m2-acceptance.md with remaining
  criteria. No issues closed, dates changed, or remote Wiki updates made.
- Documentation-only update; whitespace checked. No new runtime or PDF build
  claimed. Owner review of this acceptance inventory remains pending.

## 2026-11-15: Field-Level Template Diagnostics

- Added eight named template comparisons with changed scalar values, REVIEW for
  timestamp differences, FAIL for other differences, and ERROR on read failure.
  Existing saved baselines and historical report rows are preserved.
- Recorded owner-reported copy and staged 1/0 to 1/1 response-isolation results
  in trial notes and paper. Template discrepancy is still unresolved; no closure.
- All 72 mocked assertions passed via injected V8, including baseline retention,
  changed fields, severity precedence, and access errors. Live diagnostic refresh
  and human acceptance pending; no native Node or PDF build claimed.

## 2026-11-13: Unlinked Form Destination Fix

- Owner's live trial stopped with "The form currently has no response destination."
- Added a narrow handler for that Apps Script exception in template snapshots,
  copy setup, and verification. Other errors still propagate; no linked response
  spreadsheet is required. Main application code is unchanged.
- Corrected the mock to throw for unlinked Forms and added unlinked-template
  and permission-error regression coverage. All 52 assertions passed in injected
  V8 (native Node unavailable). Live retest and human acceptance remain pending.

## 2026-11-13: M2 Two-Student Google Integration Trial (Issue #9)

- Owner requested a small feasibility experiment before full generation.
- Created task/9-google-integration-trial from the current checkpoint; added an
  isolated Sheets-bound sandbox with two fictional Form copies, a separate roster,
  timestamped report, original-template checks, rerun guard, and tracked cleanup.
- Main application code/scopes are unchanged. Trial copies remain closed;
  publication/audience settings and intended-respondent submissions are manual.
- Added setup, live acceptance procedure, pending observation template, and
  paper evaluation/status notes. No remote resources created by Codex.
- Verification: 48 mocked assertions passed via injected V8; a suffix-only name
  edge case initially failed and was corrected. Whitespace check passed.
  Native Node, Google menu/auth execution, and PDF compilation not performed.
- Human acceptance and live trial results pending; no issue/milestone closed.

## 2026-11-09: Pre-Form-Creation Checkpoint

- Owner requested reconciliation and a checkpoint before Form copying.
- Updated naming requirements, paper, fixture policy, evidence, and schedule
  status. Form/Drive names omit trailing - IP; roster attendance stays unchanged.
- Recorded owner-reported review, approval, compact sidebar, and batch success;
  latest exact-overlap skipping remains pending live confirmation.
- No Form creation or milestone closure claimed. Existing dates retained.
- Verification: all 167 mocked assertions passed via injected V8 source;
  whitespace passed. Native Node/CI, live Google retests, and PDF compilation
  are not claimed. Checkpoint archives source, not a verified deployed revision.

## 2026-11-09: Skip Overlap Rows Before Append

- Owner requested avoiding repeated unchecked rows and excessive warnings.
  Exact name/attendance matches against included entries in earlier screenshots
  are now skipped before row-limit validation. Per-image counts replace warnings.
- Added receipts for all-overlap uploads so retries work even with zero new rows;
  no-new-row uploads retain approval. Existing review rows are not deleted.
- Documented distinct same-name students may require manual addition. Same-image
  duplicates and uncertain matches remain unchanged.
- Checks: 49 review and 16 batch assertions passed in mocked/injected V8;
  whitespace passed. Live Sheets validation remains pending.

## 2026-11-09: Three-Image Batch Upload and Reversible Overlap Exclusion

- Owner confirmed the compact sidebar and requested up to three images per
  selection plus automatic overlap removal. Implemented sequential batch OCR
  and append, progress, failed-only retries, and target-review guards.
- Exact cross-source name/attendance matches are unchecked with a visible reason,
  never deleted. Same-image duplicates and ambiguous matches remain included for
  review; restoring a distinct same-name student is possible.
- Added Batch.gs, tests, setup steps, and updated scope/paper. Live batch testing
  remains pending; no images were sent to Google by Codex.
- Verification: 164 assertions across batch, review, OCR, scaffold, and compact
  sidebar tests passed using injected V8 source and mocked services/DOM. Whitespace
  check passed. Native Node, live browser/Sheets, and PDF compilation not run.

## 2026-11-09: Compact Sidebar Review

- Moved approval before collapsible issue/roster lists, capped list scrolling at
  220px, added visible counts, and collapsed setup/raw OCR during review.
- Blocking errors automatically expand without moving approval below the list.
  Names and warnings remain available; validation rules are unchanged.
- Checks: 14 mocked DOM assertions cover 300 entries and approval gating;
  whitespace checked. Live Sheets/browser rendering remains pending.

## 2026-11-09: Attendance Summary Labels

- Owner confirmed successful approval of 17 students and requested replacing
  "other" with "online". Sidebar now counts Online explicitly and reports
  unresolved attendance separately when present. Approval rules are unchanged.

## 2026-11-08: Sequential Screenshot Review

- Owner confirmed the original editable review works and approved multiple
  screenshots per draft. Added append with filename/upload ID, repeat-request
  detection, overlap warnings, and approval invalidation; existing edits remain.
- Expanded staging capacity to 300 rows and chunked approval storage (250 KB cap).
- Updated scope, setup instructions, and paper. Live multi-image validation
  remains pending. No Forms, commit, or remote update performed.
- Verification: 40 review, 72 OCR, and 16 scaffold assertions passed with mocked
  services in injected V8; sidebar syntax and whitespace checks passed. Native
  Node, browser rendering, Google integration, and PDF compilation not run.

## 2026-11-08: Editable Roster Review (Issue #12)

- Added Review.gs staging-sheet draft, explicit include/attendance editing,
  split-suffix validation, stable IDs, in-person-first approval snapshot, stale
  preview checks, edit invalidation, resume, and cancel without output generation.
- Added sidebar review actions and current-sheet scope, setup instructions,
  live acceptance checklist, and paper/design notes. Review state is document
  scoped; retained tabs contain roster data and must be removed before distribution.
- Created task/12-roster-review from the OCR checkpoint branch; no merge or
  issue closure. Live Sheets and copied-template validation remain pending.
- Checks: 27 review assertions plus 72 OCR and 16 scaffold assertions passed
  with mocked Sheets/storage in injected V8; whitespace and sidebar syntax passed;
  these are not a live Google or browser-rendering test. Node/PDF tools unavailable.

## 2026-11-08: OCR Checkpoint Reconciliation

- Owner requested documentation reconciliation, Wiki/progress updates, and a
  checkpoint commit before proceeding to roster review.
- Corrected stale implementation/evaluation statements across paper, READMEs,
  design, and timeline. M2 is past target; M3 extraction overlaps it. Due dates
  remain unchanged, with December 7 the final target; unfinished issues stay open.
- Re-ran 72 OCR and 16 scaffold assertions in the tool V8 runtime with source
  injection replacing Node imports. Node and LaTeX tools are unavailable, so
  native Node execution, CI, and PDF compilation are not claimed.
- Owner tested sidebar/OCR; broader usability, permissions, copied-spreadsheet
  isolation, run state, and Form generation remain pending.

## 2026-11-08: First Raw OCR Output Comparison

- Owner supplied raw text with Quinn Harmon's attendance suffix split into two
  lines. Codex preserved it and documented 18/19 exact reference-row matches,
  one incorrect row, and one extra fragment, using sequence alignment.
- Updated the paper, sandbox observations, and trial status. No runtime logic
  changed or automatic correction applied. Exact run metadata/timing remain unknown.
- Human action pending: confirm the reconstructed attendance label during review.

## 2026-11-08: Owner-Reported Live OCR Success

- Owner confirmed that OCR output works as intended after integration.
- Codex updated trial status, application README, sandbox observations, and
  paper to record this limited live functionality check without inventing metrics.
- Raw output, exact test input/version, timing, and reference comparison remain
  pending. No issue closed, live request made by Codex, or runtime code changed.
- Human acceptance: OCR output functionality confirmed; full trial acceptance
  and roster-generation checks remain pending.

## Cloud Vision Sidebar Wiring

- Owner reported Cloud/script setup and observed the old format-check message.
- Codex added file upload via google.script.run, server-side PNG/JPEG/size checks,
  OAuth-authenticated Vision requests, raw text display, and actionable errors.
- Added manifest scopes, reauthorization instructions, and mocked API tests.
- Checks: 72 OCR assertions passed in the tool V8 runtime with source injected
  in place of Node file imports; whitespace check passed. Node execution and
  live Google/browser checks were not performed.
- No live API request, permission verification, roster approval, or Form creation
  performed by Codex. Human acceptance and live fixture evaluation pending.

## 2026-11-08: Cloud Vision Selection

- Owner selected Google Cloud OCR; recorded Google Cloud Vision as the initial
  service, with TEXT_DETECTION as the trial baseline.
- Codex checked official setup/OCR documentation, added the technology sandbox
  plan, updated the trial checklist and paper design, and added a platform citation.
- No Cloud configuration, billing changes, credentials, uploads, or API calls
  performed. Authentication and measured results remain pending.
- Human review pending; source whitespace checked, PDF compilation not run.

Record one entry per Codex-assisted change. Human checks must be filled in by
the reviewer after they occur; Codex must not mark its own work accepted.

## 2026-11-08: OCR Trial Preparation

- Codex added a reproducible trial checklist distinguishing 19-row extraction
  from 17-student filtering/ordering, with native-resolution baseline, raw
  evidence, cleanup checks, and limitations of AI-edited input.
- Updated application README and paper Evaluation/Results with fixture readiness
  and the owner's limited sidebar smoke-check report, not measured OCR results.
- No engine selected, image uploaded to an OCR service, or OCR run performed.
- Human review: pending. Full Google integration and LaTeX compilation untested.

## 2026-11-08: Attendance Policy and Expected Roster

- Owner confirmed excluding IT Support and Instructor, preserving `- IP` for
  in-person students, and administering their tests first.
- Codex updated requirements, design, paper, and fixture expectations: 17
  students, two in-person first; raw 19-row transcription remains unchanged.
- Baseline uses screenshot order within attendance groups and manual link
  distribution; no automatic access gating or working generation claimed.
- Human review pending for implementation details; no OCR or Google calls made.

## 2026-11-08: Cropped Zoom Fixture Review

- Owner replaced the fixture with `Zoom Screenshot Sample.png`, removing avatars.
- Codex visually checked all 19 rows against the manual reference and updated
  the reference filename and fixture documentation. No image edits performed.
- Inspected PNG dimensions and chunk types: 172 x 612 pixels, 123,905 bytes,
  no text or EXIF chunks. Recorded native resolution as an OCR test condition.
- Original image remains ignored; replacement is eligible for versioning.
  No commit, publication, or OCR execution performed.
- Roster exclusion and suffix-cleanup rules remain pending owner clarification.

## 2026-11-08: AI-Edited Zoom Test Capture

- Owner supplied a real Zoom capture with all names replaced using AI.
- Codex inspected it, documented provenance, and manually transcribed 19 rows
  into reference JSON, preserving labels. No OCR results claimed.
- Temporarily ignored the image pending avatar/metadata privacy review.
  No image changes, commit, or publication performed.
- Human checks pending: transcription, avatar/metadata privacy, and label rules.
- Owner clarified earlier sidebar testing: valid links accepted, invalid links
  rejected. No validation bug was demonstrated by that report.

## 2026-09-14: Project Structure

- Request: structure the capstone around the required deliverables.
- Codex work: added workflow and issue templates, milestone plan, issue backlog,
  six wiki source pages, experiment template, LaTeX skeleton, and presentation
  guidance. Replaced the empty root README with a project map.
- Codex checks: `git diff --check` passed; a Python structural check passed for
  12 local Markdown links, all six wiki pages, and 14 weekly entries.
  The initial Node-based check could not run because Node is unavailable;
  the replacement Python check passed. PDF compilation was not run because
  `latexmk` is unavailable.
- Human checks before acceptance: pending user review.
- Acceptance: pending.
- Semester start: user confirmed August 24, 2026; schedule and weekly entries dated.
- Outstanding: remote issue/milestone creation, wiki publishing,
  and LaTeX compilation if the toolchain is unavailable.

## 2026-09-20: Roster Automation Scope

- Request: simplify the capstone to screenshot-to-roster automation with a
  separate Google Form for each student.
- Codex work: revised README, design, backlog, milestone outcomes, evaluation
  criteria, wiki title, experiment template, and paper title/section.
- Codex checks: `git diff --check` passed; all 12 local Markdown links
  resolved; terminology scan found only the intentional historical IDS note.
- Human checks before acceptance: pending user review.
- Acceptance: pending.
- Limitations: no application implementation or Google resources created;
  saved screenshots are the proposed initial input. Google integration must
  be verified in technology trials. Existing staged deletion of
  `endpoint-ids/README.md` belongs to the user and is excluded from this change.

## 2026-09-20: Finish Documentation Changes

- Request: finish the current documentation changes.
- Codex work: confirmed the roster automation documentation is committed;
  included the user's staged deletion of the obsolete IDS scaffold README.
- Codex checks: working and staged whitespace checks passed; all 12 local
  Markdown links resolved; the weekly log contains 14 entries.
- Human checks before acceptance: not reported.
- Acceptance: pending.
- Limitations: documentation only; no application or Google integration tests.

## 2026-09-20: M1 Foundation and Project Rename

- Request: rename the application workspace and begin the first milestone.
- Codex work: renamed the scaffold to `roster-form-automation/`; added private
  working-directory ignore rules, proposal, requirements, and T01-T03 issue
  drafts; updated navigation, workflow example, M1 status, and week 4 reporting.
- Codex checks: whitespace checks passed; 23 local Markdown links resolved;
  all 14 weekly date ranges and six wiki pages verified; renamed workspace
  verified; ignore rules matched sample data, credential, run-state, environment,
  virtual-environment, and Python cache paths.
- Human checks before acceptance: not reported.
- Acceptance: pending.
- Limitations: GitHub fetch still fails for missing HTTPS credentials. Remote
  issue/milestone creation and wiki publication remain blocked; no runtime
  functionality or measured experiment results are claimed.

## 2026-09-20: Publish GitHub Wiki

- Request: migrate the local wiki documentation to the initialized GitHub Wiki.
- Codex work: published Home, Log, Design, Results, Reading, and Appendix;
  updated Wiki navigation and the migration status in the weekly log. Removed
  duplicate local pages and updated repository navigation and M1 tracking.
- Codex checks: Wiki push succeeded; remote HEAD verified as
  `846d1280c37b1b6e8b298620bd279119845c8c41` before removing local copies.
  Whitespace checks passed; 17 local Markdown links resolved; all six published
  page files and the 14 weekly entries verified in the pushed Wiki checkout.
- Human checks before acceptance: not reported.
- Acceptance: pending.
- Limitations: no application behavior changed; remote issues and milestones
  are outside this migration and remain outstanding.

## 2026-09-20: Publish Issues and Milestones

- Request: migrate issue and milestone tracking to GitHub and use milestone branches.
- Codex work: published seven dated milestones and 32 issues (16 implementation
  tasks, 14 weekly reports, two presentations); retained T16 for final delivery.
  Replaced local issue checklists with live links and documented task branches
  feeding milestone/m1 through milestone/m7 before merging into main.
- Codex checks: verified all 32 issues are open and assigned to the expected
  milestone, and all seven milestones have due dates. All seven remote branches
  verified after atomic publication; 14 local Markdown links and whitespace
  checks passed. M1 contains foundation work; M2-M7 start at current remote main.
- Human checks before acceptance: not reported.
- Acceptance: pending.
- Limitations: original semester dates retained, including overdue milestones;
  no unfinished issue was closed and no schedule revision was assumed.

## 2026-09-20: Accept Repository Structure (Issue #5)

- Request: record the project owner's confirmation that the structure covers
  every requested deliverable.
- Codex work: recorded human acceptance and prepared the finishing commit for
  T01, GitHub issue #5.
- Codex checks: the preceding issue review verified 14 local Markdown links,
  private-directory ignore behavior, and whitespace; all passed.
- Human checks before acceptance: the project owner confirmed the repository,
  issues, milestones, wiki, sandbox, AGENT-LOG.md, paper, and presentations cover
  every requested deliverable.
- Acceptance: accepted for repository structure (T01) by the project owner.
- Limitations: this accepts the structure, not application functionality or
  other M1 issues. Automatic issue closure awaits the finishing commit on main.

## 2026-09-20: Task Lifecycle and Zoom Input Baseline

- Request: use one branch per task, integrate into the milestone, and clean up
  completed branches; implement the previously confirmed Participants panel input.
- Codex work: documented issue closure after milestone integration and branch
  deletion after completion; clarified visible-name input and M2 sample validation.
- Codex checks: documentation whitespace checked; no OCR implementation tested.
- Human checks before acceptance: owner confirmed Participants panel input and
  the branch lifecycle. Overall proposal acceptance remains pending.
- Acceptance: input and workflow decisions confirmed; issue #6 remains in progress.
- Follow-up: issue #5 is already accepted and integrated, so close it and remove
  its task branch under the updated workflow. Retain issue #6's active branch.

## 2026-09-27: Apps Script Sidebar Baseline

- Request: adopt JavaScript Apps Script with direct sidebar screenshot upload.
- Codex work: updated baseline and milestone scope; removed the empty Python
  dependency placeholder. M2 covers OCR and temporary-resource cleanup.
- Human review: owner accepted the control spreadsheet baseline and sidebar upload.
- Checks: 14 local Markdown links resolved; repository and Wiki whitespace checks
  passed; Wiki design published as 5df238f. No application behavior tested.
- Limitations: no runtime implementation; milestone dates unchanged.

## 2026-09-27: Accept Revised Baseline (Issue #6)

- Human review: owner accepted the proposed workflow and requested implementation
  of the JavaScript Apps Script/sidebar revisions, then authorized closing
  issues whose requirements are met.
- Acceptance: project-owner acceptance recorded for the M1 baseline.
- Codex work: aligned requirements and README with that acceptance.
- Checks: documentation whitespace verified; no runtime result claimed.
- Limits: OCR trials remain in M2; no advisor approval or presentation claimed.

## 2026-09-27: Weekly Reports and Schedule Context

- Owner supplied a combined weeks 1-2 account: suitable-project research and
  baseline GitHub/VS Code setup. Published as explicitly retrospective Wiki
  entries in c6b3470; no contemporaneous evidence or delivery dates invented.
- GitHub API verified repository creation on September 14 local time.
- Recorded that milestone dates are planning targets, preserving the semester
  start and original due dates. Presentation completion remains unconfirmed.
- Checks: Wiki and repository whitespace passed; owner account used as evidence.

## 2026-09-28: Proposal Presentation Preparation

- Owner confirmed September 28 as the proposal presentation date.
- Prepared an eight-slide HTML deck, speaker notes, repository walkthrough,
  and post-delivery feedback record. All output examples are fictional.
- Checks: eight slide sections, navigation elements, print CSS, and whitespace
  verified. Browser rendering not tested: browser automation is unavailable.
- Delivery and feedback remain pending; no application demo results claimed.

## 2026-10-28: Develop the Proposal Paper (Issue #19)

- Owner reported a successful proposal presentation and feedback to develop
  the paper incrementally and organize it across multiple pages.
- Codex work: expanded the LaTeX proposal into a structured development report,
  added verified Google references and an ongoing documentation plan.
- Human review: presentation outcome and feedback supplied by the owner;
  actual delivery date and demonstrated commit not inferred.
- Checks: whitespace, balanced LaTeX environments, bibliography keys, explicit
  page divisions, and removal of placeholder sections verified. LaTeX tools
  are not installed locally, so PDF compilation and visual pagination are unverified.
- Limitations: no implementation, OCR performance, or runtime results claimed.

## 2026-10-28: OCR Research for the Paper (Issue #19)

- Request: add research supporting OCR and its scripting integration.
- Codex work: consulted primary Tesseract, CRNN, and PP-OCR publications and
  Tesseract.js documentation; added related work, bibliography entries, and
  research-driven trial questions. Preprints and software docs are identified.
- Checks: six unique bibliography keys, resolved citations, balanced LaTeX
  environments, and whitespace verified; no engine selected or tested.
- Human acceptance: pending review of the expanded paper.
- Limits: published results are not evidence of performance on Zoom screenshots;
  PDF compilation remains unavailable without a LaTeX toolchain.

## 2026-10-28: Modular Paper Source (Issue #19)

- Request: organize the growing paper into smaller LaTeX files.
- Codex work: extracted ten topic files under paper/sections, retaining main.tex
  as the entry point, and documented editing and compilation in paper/README.md.
- Checks: expanding all input directives exactly reproduced the original source,
  preserving prose, citations, section order, and explicit page breaks.
- Limits: PDF compilation remains unverified because no LaTeX toolchain is installed.
- Human acceptance: pending review.

## 2026-10-28: Complete M1 and Proposal Presentation

- Owner reported a successful proposal presentation and requested M1 completion.
- Recorded delivery evidence and feedback in the presentation README, including
  links to paper commits and ongoing issues #19 and #9.
- Actual presentation date and displayed commit remain unspecified; no details
  beyond the owner report are inferred.
- Checks: GitHub showed #35 as the sole open M1 issue; paper feedback changes
  are already on main. Final whitespace and publication checks follow.
- Acceptance: M1 scope and presentation completion supported by owner reports.

## 2026-10-28: Revise Development Timeline

- Owner authorized extending development beyond November 29.
- Recorded September 14 repository creation and October 28 M1 completion;
  planned M2-M7 in two-week windows through January 20, 2027.
- Preserved original semester dates, weekly reporting periods, and target history.
- Updated project and paper schedule descriptions and published the Wiki timeline.
- Checks: six contiguous two-week windows verified; whitespace passed; GitHub
  milestone dates updated with original dates retained and states preserved.
- Limitations: planning estimates are not course deadline extensions; no future
  work is represented as complete.

## 2026-10-29: M2 Workflow Design (Issue #8)

- Owner specified a template Form link and destination Drive folder link before
  screenshot upload, OCR, individual form creation, and student access.
- Codex work: documented resource validation, retained name approval, proposed
  run/entry fields and retry states, and separated copying from respondent access.
  Updated requirements and paper with the same design.
- Proposed default: output roster uses the same folder; access audience remains
  configurable pending clarification. No Google resources created or tested.
- Checks: whitespace, changed local documentation links, and LaTeX environment
  balance passed. PDF compilation and Google integration untested. Issue #8
  remains in progress pending design review and technology trials.

## 2026-10-29: Clarify Respondent Audience

- Owner clarified participants are OSHA-course learners who may use any Google
  account, not necessarily a school account. Recorded Google sign-in with no
  school-domain restriction and personal-account access tests for M2.
- Updated design, requirements, proposal, and paper; no access test claimed.

## 2026-10-30: Minimal Apps Script Scaffold (Issue #10)

- Codex added menu/sidebar source, a minimal manifest, fictional roster fixture,
  fixture privacy policy, setup instructions, and an Apps Script sandbox trial.
- Updated repository status and paper design to distinguish implemented preview
  from planned upload, OCR, permission checks, and output generation.
- Created `task/10-apps-script-scaffold` from the current workflow-design branch;
  it includes that branch's design changes. No issue closed or merge performed.
- Checks: 16 mocked menu/validation assertions passed in the tool's V8 runtime
  using the test body with source injected instead of Node file imports.
  Node is unavailable locally, so the documented Node entry point is unverified.
  `git diff --check` passed before this log update.
- Human checks before acceptance: run the documented live Sheets smoke checks,
  inspect the narrow sidebar and fixture privacy policy. Acceptance pending.
- No live Google, browser-rendering, OCR, or LaTeX compilation result claimed.

## 2026-10-30: Non-Technical Instructor Interface (Issue #8)

- Owner approved a user-friendly interface for instructors beyond the developer.
- Updated scope, guided interaction design, R13-R15, and paper introduction,
  design, requirements, and evaluation. Independent spreadsheet copies are the
  initial model; shared simultaneous operation remains deferred.
- Added formative usability and copy-isolation checks; no usability or runtime
  results claimed. Updated six GitHub tasks and published Wiki design notes.
- Checks: whitespace and LaTeX environment balance passed; corrected the source
  check to recognize zero-padded IDs, then verified R01-R15 once in order.
  PDF compilation remains unavailable without a LaTeX toolchain.

## Entry Template

## 2026-10-28: Confirm December 7 Final Delivery

- Owner clarified final delivery as December 7, 2026, superseding the January target.
- Revised M2-M6 to one-week windows and M7 to December 3-7; retained M1 completion
  and all previous dates in schedule history. Updated the project and paper text.
- Completed publication October 29: repository and Wiki timelines synchronized;
  six contiguous planning windows and GitHub dates verified through December 7.
- Limitations: dates are planning targets; no future work or presentation date
  is represented as completed or confirmed by this change.

## Entry Template

- Date and task/issue:
- Codex work and affected files:
- Codex checks and actual outcomes:
- Human checks before acceptance:
- Acceptance: pending / accepted / changes requested
- Limitations and follow-up issues:
