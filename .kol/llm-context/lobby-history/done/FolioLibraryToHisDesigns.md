# FolioLibraryToHisDesigns — Folio's front and its two readers, built to his pictures, with a check that keeps them

**Staged:** 2026-12-21, from kol-website (record)
**Versions seen:** kol-folio 0.16.2
**Plan:** kol-website `.kol/llm-context/plans/2026-12-21-folio-library-to-his-designs.md` (W0 to W2 are this ticket; W3, Records on the reference desk, is record's)
**Pictures:** `lobby/_assets/FolioLibraryToHisDesigns/`, 9 files, named by screen

## The problem

His words: "this is bullshit, and you did not referecne the images I told you about library", "there were 2 readders, ebook reader and article reader, they also cross referenced and more", "make sure we dont have to repeat again".

The library was rebuilt three times (record's Library, the demo-4 reader, Folio 0.4). Each rebuild kept the data and dropped the design, because the designs lived only in kol-website's `_local/` and in Figma, where no rebuild reads them. Folio 0.16.2's Home is a grid of covers and its reader is one layout for everything.

What exists today: the Watercooler front is `LibraryFront.jsx` at `/landing`; `FolioDocument.jsx` has Previous and Next (chapter, then on the shelf) and `relatedOf`.

The retired code each screen was: kol-website `_local/retired/099-record-folio/folio/` (FolioReader.jsx, FolioArticle.jsx, FolioLibrary.jsx, FolioShelf.jsx, reader.css) and `_local/retired/100-record-library-pages/` (Library.jsx, LibraryFront.jsx).

## The ask

### 1. The design becomes law (first, before any build)
- The 9 pictures go into `docs/documentation/09-apps/_assets/folio/reference/`.
- A new page in `09-apps/01-folio/` (the next free number, 10): each screen with its picture and a numbered list of its parts, his copy verbatim. It opens with the rule: a part on this list leaves only on his word.
- Each part gets a `data-part` name in the code. A script beside `features.check.mjs` opens the four screens headless and fails, naming the part, when one is missing. It runs in validate, so a rebuild that drops a part cannot publish.

### 2. The front (pictures 01 to 05)
- `/` opens on the Watercooler head: the pile, "Library of Internal behaviour, workplace etiquette & watercooler romance", Featured stories.
- Then The Library: "KOLKRABBI · THE STUDIO'S DOCUMENTS", "The Library", "Every document the studio keeps, shelved by what it is.", the spine chart and the count with "documents & counting", search by title or call number, All languages and All origins, the shelf tabs with counts and "Shelved by call number.".
- Four numbered sections: 01 Pick up where you left off (drafts, Continue reading), 02 Fresh on the shelf (newest by date, paged 01 / 08), 03 All documents (call-number order; Title, Call number, Class, Origin, Original; PDF or TEXT ONLY; 20 a page with Previous, page numbers and Next), 04 Reference desk ("The founder registry, the card index behind the shelves", the cards CARD 01 to 08).
- The foot: "Kolkrabbi · The Library" and "SHELVED BY WHAT IT IS".

### 3. The ebook reader, for a book of chapters (pictures 06 to 08)
- Left: the book's title, numbered Contents with the count, "Through the book" with its bar and percent, "Reading position saved".
- Middle: the chapter label (book / chapter number), the big title, the text with highlights and footnotes, Previous and Next chapter.
- Right: the cover, reading notes, Originals.

### 4. The article reader, for a single document (picture 09)
- Headline and lede, byline and date, the lead image with its caption.
- "In this article" on the left with the section list, "The idea in brief" on the right.
- "Stay a little longer" at the foot: related documents as cards.

### 5. Cross references in both readers
- Related, in this order: the books it links to, the books linking to it, then shared tags (`relatedOf`, `tagsOfBook` from the host's library).

## Definition of done

- [ ] The 9 pictures and the parts page are in the repo; every part numbered.
- [ ] The parts check fails on 0.16.2 and names the missing parts; it passes on the new version.
- [ ] `/` shows the Watercooler head, then The Library with its four sections; the count equals the library's document count.
- [ ] A book of two or more chapters opens in the ebook reader; the reading position comes back after a reload.
- [ ] A one-chapter document opens in the article reader; "In this article" matches its headings.
- [ ] A document linking to another shows it under related, and the other shows it back.
- [ ] Published, the version in the resolution.

## Remainder at kol-website once it ships

Bump kol-folio in apps/record; the look with each of his pictures beside the build, on one sheet for him.

## Resolution — 🟢 closed 2026-12-21

Shipped in **kol-folio 0.17.0** (with kol-component 0.460.0). The front, the ebook reader, the article reader and the cross references are built to the 9 pictures; the parts page is `docs/documentation/09-apps/01-folio/10-design-reference.md`; the parts check `packages/folio/src/parts.check.mjs` (gate `folio-parts`) failed on 0.16.2 with 52 missing parts and passes on 0.17.0. Departures named in the parts page: Folio keeps its own frame (no "folio" masthead and footer), the pictures' demo text is each document's own data, dot-joined copy is two words with a gap. 390px not yet looked at.

**Remainder at kol-website:** bump kol-folio in apps/record; his pictures beside the build on one sheet.
