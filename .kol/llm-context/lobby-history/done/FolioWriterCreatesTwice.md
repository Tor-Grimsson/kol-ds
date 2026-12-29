# FolioWriterCreatesTwice: one new document becomes two files

**Staged:** 2026-12-29, from a kol-hq session
**Package:** kol-folio 0.23.0

---

## The problem, in one case

At `/new`, type a line and press ⌘S within a second. The writer calls `client.create` twice, about a second apart, with the same text. kol-hq got `untitled.html` and `untitled-2.html`, and the page ended on the second.

## Where

`packages/folio/src/Writer.jsx`. The autosave timer (`setTimeout(save, 1000)`) is set by the last keystroke and holds a `save` whose `file` is still `null`. ⌘S creates the file, but none of the effect's dependencies change, so the timer is not cleared, and its old `save` creates again. `creating.current` guards only while the first create is running.

A client that answers the same name and text with the same document hides it. kol-hq's client does that for three seconds (`apps/folio-hq/src/client.js`, `create`).

## Definition of done

- [ ] type, then ⌘S at once: `client.create` is called one time
- [ ] typing on after ⌘S still saves by itself

## ✅ RESOLUTION: 2026-12-29

The writer keeps the file it made, and a save that started before it was made does nothing. One new document is one file. Shipped in kol-folio 0.24.2. Built without a check run or a look in a browser, on his word.
