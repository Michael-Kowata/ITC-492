# Final Delivery and Release

Prepared December 6, 2026 for M7 (#19, #20); target December 7.
Status: preparation, not a published release. M6 closeout merged at `2098378`.

December 10 status: owner reports a compiled, reviewed 26-page paper and confirms
final presentation delivery on December 7. Final label edits require recompilation.
Final materials are committed on `task/19-final-delivery`; no GitHub release is listed. December
8-10 paper work occurred after the original delivery target and is not backdated.

## Paper (#19)

- [ ] Review narrative, results, citations and limitations.
- [x] Compile the paper: owner reports a 26-page PDF. Exact build command not
  recorded; recompile after final status-label edits.
- [ ] Inspect every PDF page, contents and bibliography; resolve missing
  citations, references and overflow.
- [ ] Record build command, source commit and reviewed PDF.

Final PDF received December 10 as
`paper/ITC_492___Student_Form_Roster_Automation.pdf`, first committed in `bdac069`.
Inspection confirmed 26 pages and final status/date, no extracted `??` markers,
and readable sampled abstract/diagram/tables/references pages (1, 12, 13, 22,
23, 25). Exact external build command remains unrecorded; no local rebuild or
full-page visual audit claimed. The final-label recompilation request is satisfied
by the supplied PDF's final title page. The Windows download marker is excluded.

## Presentation (#20)

- [ ] Rehearse `presentations/final/slides.html` and the repository-open demo.
- [x] Confirm actual talk date: delivered December 7, owner-confirmed December 10.
- [x] Repository-open demonstration: owner confirmed issues, milestones and
  pull requests were shown during the presentation/demo.
- [ ] Record demonstrated commit, delivery, questions and follow-up work.

## Release (#20)

- [ ] Review and merge final changes; select the exact main commit.
- [ ] Confirm hosted JavaScript checks pass on that commit. Last runtime
  checkpoint: eight mock suites, 399 assertions, not live service tests.
- [ ] Inspect source and attachments for private data, credentials and test helpers.
- [ ] Rehearse installation from the selected revision using the operator guide;
  distinguish prior December 6 installation evidence from release verification.
- [ ] Publish a versioned GitHub release (proposed `v1.0.0`) targeting that commit,
  with reviewed notes, paper PDF and presentation artifacts. Source archives
  include Apps Script files and installation instructions.
- [ ] Download and inspect attachments; record URLs, tag and checks here and in Wiki.
- [x] Review logs #33/#34 without backdating December work: published Wiki Log
  commit `8240ece`; both issues closed December 10 with supporting evidence.
- [ ] Close #19/#20 when acceptance criteria are met, then close M7.

## Draft Release Notes

Student Roster Form Automation creates a reviewed roster and individual Google
Forms from Zoom Participants screenshots. Features include three-image batches,
manual correction and approval, in-person-first generation, publication under
template policy, matched responder links and retries preserving completed copies.
Installation requires authorized Google access, a linked Cloud project, enabled
APIs and Vision billing; see `docs/operator-guide.md`.

Recorded evidence: 18/19 exact display rows in the initial OCR observation;
a separate developer-operated run produced 17 Forms in approximately 5:50 with
two edits and no reported errors/help. Installation and disposable cleanup were
owner-verified. These are not independent usability results or measured savings.

Limitations: one active operator; visible participants only; same-name overlaps
may require manual addition; unknown creation outcomes require inspection; no
automatic state pruning, email delivery or grading. Independent usability was
not evaluated. Account policies and larger workloads require separate validation.
