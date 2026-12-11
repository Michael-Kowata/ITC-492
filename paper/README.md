# Capstone Paper

`main.tex` assembles the write-up; `sections/` contains the text and
`references.bib` holds verified sources. Match
citation keys to the wiki Reading page when recording new reading notes. The
bibliography includes Google's platform documentation, Smith's Tesseract paper,
the CRNN and PP-OCR preprints, and Tesseract.js software documentation. The paper
distinguishes research findings from implementation guidance and project inferences.

The paper is the final report, with a title page,
contents page, numbered sections, references, and an appendix. Update design
and evaluation sections as work happens; do not wait until the final milestone.
Keep planned behavior distinct from implementation and measured results.

## File Structure

Edit the file for the topic you are working on:

| File under `sections/` | Contents |
| --- | --- |
| `front-matter.tex` | Title page and abstract |
| `introduction.tex` | Problem, objectives, and scope |
| `related-work.tex` | OCR research and scripting background |
| `requirements.tex` | Requirements and data handling |
| `design.tex` | Implemented workflow and components |
| `data-flow.tex` | Architecture diagram, data movement and resource boundaries |
| `recovery.tex` | Saved states and recorded three-student retry walkthrough |
| `evaluation.tex` | Evaluation protocol and unperformed study limitations |
| `results.tex` | Evidence, presentation feedback, and limitations |
| `traceability.tex` | Requirements-to-evidence table and coverage limits |
| `development-plan.tex` | Development and ongoing documentation plan |
| `conclusion.tex` | Conclusions and future work |
| `appendix.tex` | Supporting artifacts |

`main.tex` keeps the packages, author/title settings, section order, page breaks,
contents, and bibliography. Each `\input{sections/name}` inserts that file's
contents at that position. Section files do not need their own document preamble.
Always compile `main.tex` from the `paper/` directory, not an individual section.

File boundaries are for organization, not fixed PDF pages: LaTeX flows text
across pages automatically. The existing `\clearpage` commands remain in
`main.tex`. We use `\input` rather than `\include` to avoid adding page breaks
at every file boundary.

With a LaTeX distribution and latexmk installed, run from this directory:

```sh
latexmk -pdf -interaction=nonstopmode -halt-on-error main.tex
```

Add citations with `\cite{key}` when real sources are entered. Follow the
instructor's formatting requirements when they are available.

Final-delivery checks are tracked in `docs/release-checklist.md`. On December 10,
the owner reported successful compilation to 26 pages and reviewed the result
as looking good, requesting removal of the draft label. This is owner-reported
PDF review, not an independent Codex visual inspection. Recompile after the
status-label edits to produce the final PDF. Release publication and presentation
delivery are tracked separately.

The supplied final PDF is `ITC_492___Student_Form_Roster_Automation.pdf`.
December 10 inspection confirmed 26 pages, the December 10 date and Final report
status, with no extracted `??` reference markers. Visual spot checks covered
PDF pages 1, 12, 13, 22, 23 and 25 (abstract, diagram, recovery/evidence tables
and references). This is not a local LaTeX rebuild or exhaustive visual audit.
Windows `:Zone.Identifier` download metadata is ignored, not a paper artifact.
