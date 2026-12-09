---
component: Folio
source: kol-website/apps/record/src/App.jsx (ResumeProvider, /resume routes)
staged: 2026-12-09
status: draft
deps: [Folio, kol-resume]
---

# FolioResumeFeature

kol-resume's Source, Library and Treatment come into Folio as an optional feature. From kol-website plan `2026-12-09-record-into-folio` W2 2.2.

## Record today
- `apps/record/src/App.jsx` wraps its routes in `@kolkrabbi/kol-resume@0.2.2`'s `ResumeProvider`, handing it the person: `person={{ BIO, SKILLS, LANGUAGES }}`, `records={{ WORK, EDUCATION }}`, `contact`, `letters` and `portfolio` (markdown globs), `workUrl`, `assetUrl`, `portrait`, `fileStem`, `copy`.
- Routes: `/resume/source` (`ResumeSource`), `/resume/library` (`ResumeLibrary`), `/resume/t/:slug` (`ResumeTreatment`).

## Ask
- Folio accepts the resume as an optional feature: the host hands over the same provider props (or a configured provider); Folio adds Resume to its sidebar and routes the three pages under `base`.
- The person stays the host's: Folio never holds resume data.

## Done when
A kol-folio release that draws kol-resume's three pages under `base` when the feature is passed; absent, nothing changes.

## Return
Record passes its person to Folio's resume feature; `/resume/*` hands off to `/folio/resume/*` and the `ResumeProvider` wrap leaves `App.jsx`.


## ✅ RESOLUTION — 2026-12-09

kol-folio **0.5.0**, reworked on his correction (2026-12-09: "folio should have a tab like a feature, where you (I) can build and maintain my resume"): **Folio owns the resume.** A host whose library has a `resume` shelf gets a Resume place with Source and Library under it and the treatments at `/resume/t/:slug` (kol-studio's shape), drawn by kol-resume from the shelf's documents: `resume: bio`, `resume: timeline` (one per kind), `resume: letter`, `resume: project`, markdown with YAML frontmatter, written and kept in Folio's writer (`packages/folio/src/resume.js`, `FolioResume.jsx`). Record's data written out as those 23 documents: a read-back finds 0 of 962 values missing. In kol-ds-ui's Folio host, an edit to the bio shows on Source and the treatment on reload; the three pages open with 0 page errors.

**Remainder for kol-website:** copy kol-ds-ui `_local/tmp/228-folio-resume/out/resume/` to `apps/record/data/resume/` and shelve it as `resume` in record's library; `/resume/*` then hands off to `/folio/resume/*` and the `ResumeProvider` wrap leaves `App.jsx`; record's `data/letters/` and `data/portfolio/` retire once nothing reads them. Record needs `@kolkrabbi/kol-styleguide` >=0.35.0 and `@kolkrabbi/kol-print` >=0.2.0 (kol-print's home is now kol-ds-ui).
