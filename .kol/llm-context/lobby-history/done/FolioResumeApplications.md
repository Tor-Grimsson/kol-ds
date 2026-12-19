# FolioResumeApplications: Folio's Resume gets the PDF button and the applications

**Staged:** 2026-12-17
**From:** kol-website
**About:** `packages/kol-folio` (`FolioResume.jsx`), `packages/kol-styleguide` (`A4Pages.jsx`)
**Waits on:** kol-branding's `ResumeApplicationsAndPdf` for 1 and 2. Number 3 and 4 can go now.
**Built and running in:** `~/dev/projects/kol-website/apps/record/src/resume/`. Copy it, don't redesign it.

## Ask
1. **The PDF button on every treatment**, with the faults under the toolbar when the check stops it (`PdfButton.jsx`, `Treatment.jsx`).
2. **Applications under Resume**: the list, a new one, and one open as its finished kit (`Applications.jsx`). Writes go through the client, like the writer's. Where the host can't write, only the kit and the PDF button show.
3. **A4Pages cuts text in two-column sections.** It breaks at the top edge of any element, so a break that suits the left column goes through a line in the right one. `Pages.jsx` breaks only where no line and no picture crosses, and keeps a job or a project whole when the page stays at least half full.
4. **A host page under one of Folio's own places.** A host can add `/resume/applications` only as its own entry in the rail, because `'resume'` is a string. Let it carry `children`.

## Note
An application's file is also a document in the library, at `/resume/applications/<name>`, and a document's address wins over a page's. Record opens one at `?open=<name>` for that reason.

## Done when
- Record's `src/resume/` pages and its Applications entry are gone, and the same addresses work from the package.
- A two-column resume over three pages has no cut line, in English and Icelandic.

## ✅ RESOLUTION — 2026-12-19

Built in kol-folio 0.16.0, not kol-resume (his ruling: "should it not live with folio? and ship with folio?"), copied from record's `src/resume/`.
- Resume's PDF button on every treatment, and `/resume/applications`: the list, a new one from a letter, one open as its kit; fields saved through the client's `save` and `create`. A host that cannot write sees the kit and the PDF button.
- The check (brackets, kennitala, birth date, home address, missing Icelandic, pictures, dead links) stops the PDF and names each fault.
- `/sheet/t/<treatment>` and `/sheet/a/<key>` are the bare sheets. The client's optional `pdf({ path, name })` gives a Blob (record's headless Chrome); without it the print window opens. `links(urls)` and `sent({ key, name, blob })` are optional too (Folio's README).
- kol-resume 0.3.0: `KitPreview` takes `pages`, `role` and `company` as props.
- Measured on Folio's demo in Chrome: a sheet ready and printed in 1.1 to 1.8 seconds, English and Icelandic, A4; an application made, listed, reopened and printed.
