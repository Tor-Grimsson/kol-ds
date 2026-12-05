# ❖ library--kol-ds-ui parts are off the live size on the website's full-height pages

**Staged:** 2026-12-04 · from a kol-website session (plan `.kol/llm-context/plans/2026-12-03-website-figma-to-source.md`, W2 2.5)
**Change:** `❖ library--kol-ds-ui` (n48kE2bJtrFjl7wxst30xH), Figma only. No package change is asked.

---

## The problem, in one case

`❖ kol-website--website` (7YxebZmHy7slweU5E1gt7p), page ↳ 01 Pages (`0:1`), now holds every route as a full-height `WebsiteLayout` instance, measured against production kolkrabbi.io at 1440 wide. The plan's acceptance is each page within 8 px of the live `document.scrollHeight`. Five routes miss it, and every remaining miss is a library part drawn at another size than the code renders:

| Route | Live | Figma | Off by |
|---|---|---|---|
| / | 11165 (19265 less the 8100 Instagram runway) | 10932 | −233 |
| /studio | 3181 | 3164 | −17 |
| /work | 6478 | 6466 | −12 |
| /stack | 4074 | 4313 | +239 |
| /prints | 6513 | 6502 | −11 |

The open menu also cannot be closed in Present: the close X is under the menu.

## The fix — sizes (library master against the live DOM at 1440)

| Part | Library | Live | Where |
|---|---|---|---|
| SectionCards | 491 | 712 on /, 540 on /studio | /, /studio |
| SectionHero | 932 | 900 | /studio, / |
| SectionHero (the /stack hero) | 1614 | 1510 | /stack |
| SectionNewsletter | 327 | 398 | / (HomeSignup), /stack |
| ContentFilters | 1516 | 1242 | /stack |
| ContentRow | 12 short over the list | | /work |
| ContentCard | 394 | 371 | / (StackLatest 518 against 495) |
| WebsiteNavbar | 74 | 68 | every route |
| WorkViewToggle | 228×40 | 176×36 | /work |
| SectionSplit | no `height="40"` option | | /studio |

## The fix — structure

| Part | What is off | Where |
|---|---|---|
| WebsiteLayout | the `overlay` slot sits above the navbar, so an open TakeoverMenu covers the navbar's close X; live keeps the X on top | menu-open state `195:5016` |
| TakeoverMenu `phone=false` | links heavier and wider than live (Studio 193 wide against 122); the nav column is 306 against 189 | menu-open state |
| ShellHeader | brand logo frame 272 wide against 256; "Workshop" is Special Gothic text 183 wide at x 304, the code has an SVG wordmark 96 wide at x 288; no wordmark slot | /workshop |
| Iconset | `component-01`, `stat-chart-a`, `overlap`, `row`, `settings-01` are missing (the workshop tabs draw them as plain vectors) | /workshop |
| IconLoader | cannot take plain layers inside instances | /workshop |

## The fix — text styles with no style in the library

Mono Medium 10/10, 10/16, 11/18, 14/14, 14/18; Mono Thin 14/18; Mono Regular 8/12, 18/28; Mono Italic 10/14; Medium 40/44 and 64/70; Compact Regular 24/34. Narrow Medium 40 uppercase, Tight Medium 96 uppercase and Compact Medium 20 uppercase drop their case when the matching style is applied. Codeblock line colour rgb(92,99,112) has no variable.

Per master and layer: kol-website `_tmp/2026-12-03-masters-out/w1-3/library-gaps.md`. Screens and pictures: kol-website `_local/tmp/001-pages-screens/` (`figma-menu-open.png` beside `live-menu-open.png`).

## Rejected alternative

Overriding the sizes on the website's instances. An override hides the miss in one file and leaves the master wrong for every other file; the website file was told not to fix library parts on its pages.

## Definition of done

- [ ] Each part in the sizes table is within 4 px of the live size at 1440
- [ ] The menu's close X shows above an open TakeoverMenu in WebsiteLayout
- [ ] The library is published; kol-website then updates it and re-reads the five routes' heights

## Added 2026-12-04, same session

| Part | Library | Live | Where |
|---|---|---|---|
| Text style `article/h2` | line height 36 | 40 | /stack/:slug title (the website master's h2 `143:5812` is off the style until this is fixed) |
| ArticleHeader | 1025 | 1023 | /stack/:slug |

With ContentCard at 371 and these two, the website's StackArticle master lands on the live 10093 (it is 10118 now, all 25 from ContentCard and ArticleHeader).

## Added 2026-12-04 (evening): the same pages at 390, phone emulated

The website's pages now also sit at 390 wide (`WebsiteLayout phone=true`, breakpoint Phone). Library parts off live at 390:

| Part | Library | Live | Where |
|---|---|---|---|
| SectionHero | 932 | 776 | /studio |
| SectionHero | 1095 | 935 | /stack |
| SectionCards | 1717 | 1547 | /studio |
| SectionNewsletter | 351 | 420 | /, /stack |
| ContentFilters | no phone variant; makes /stack's list 3718 against 2820 | | /work, /stack, /prints |
| ContentCard `catalog` | no phone variant | | /prints |
| WebsiteNavbar | 74 | 68 | every route |

Measurements: kol-website `_local/tmp/004-pages-mobile/live-390.md`.

---

## ↩ WITHDRAWN by kol-website — 2026-12-05

Nothing here is asked of kol-ds-ui any more (user ruling 2026-12-05). The website takes the page blocks and cards local in code and in Figma (`Section*`, `ContentCard`, `ContentRow`; the navbar, menu, layout, footer, view toggle and article header were already its own code), uses `ContentFilters` and `ShellHeader` as the library draws them, looks the icons up by their library names, and keeps its text styles as local styles. Plan: kol-website `.kol/llm-context/plans/2026-12-05-website-sections-cards-local.md`. No work is owed on this entry; moving it is kol-ds-ui's.

## ✅ RESOLUTION — 2026-12-05

⚫ `retired`: closed on his word, 2026-12-05 ("close it its already been pulled back"). Withdrawn by the filer, kol-website, the same day. No work was done in kol-ds-ui and no version ships for it.
