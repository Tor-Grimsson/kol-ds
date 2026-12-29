# Plan — The landing's leftovers and one showcase viewer

**Raised:** 2026-12-15, the user. Points verbatim: *"you did the landing without the talk?"*, *"I wanted to ask about it specifically. f.e. is it one component? its 100vh 100vw right? does it have max width? what layout does it follow?"*, *"is that a component ds ships?"* (DemoBar), *"why dont we use this for layout components. reason: because it has built in mobile/breakpoint viewer. But its like 'Modules' is the only section that uses it?"*, *"so as I see it, its 3 types A. normal components page B. breakpoint page C. page that alows external preview"*, *"you shouldt have to scroll past the fold to see the item in question shuold you?"*. Plus kol-fxr's ticket `lobby/inbox/CarouselRulesInTheme.md`.
**Status:** BUILT 2026-12-16: W1 to W3 built, 4.1 published (kol-theme 0.290.0, kol-framework 0.86.0, kol-shell 0.171.0); he skipped the look (*"I trust you did what i asked so just publish"*). Open: 4.2, the showcase deploy, his.
**Order:** W1, W2, W3, then his look on the local showcase, then W4. The local showcase draws the packages from source, so every change shows there before a publish.
**Shape:** W › phase › list.
**Laws carried:** ARCHITECTURE §8 (one component set), §10 (the DS owns all UI), §11 (gates once, on his yes); Tailwind first; never touch user-facing text; nothing deleted, retired to `_local/retired/`.
**How a phase closes:** on its measurable acceptance line. The browser look and the gates happen once, when the plan closes, by the size in CLAUDE.md § Checks.

## W1 — The Carousel's look ships with the part

### 1.1 — Carousel rules from kol-framework into kol-theme (ticket CarouselRulesInTheme) ✅ built 2026-12-15

Result: kol-framework holds 0 `kol-embla`/`kol-asset-ca` rules; Carousel (slides 420×236, gap 16), SectionHero carousel (1440×540), MediaViewer (buttons 40×40) and AppLanding (900×611, gap 16, second slide at 1056) measure the same before and after; kol-framework's kol-theme floor is `>=0.290.0`; old block in `_local/retired/226-framework-carousel-rules/`.
Cause: every `.kol-embla*` rule (the base, `.is-slides`, `-controls`, `-btn`, the featured and asset carousel forms) lives in `packages/framework/kol-framework.css` (from line 353), which is page chrome. fxr leaves it out, so `AppLanding`'s screens stack down the page.
- Move `.kol-embla*`, `.kol-featured-carousel.is-full`, `.kol-asset-carousel` and `.kol-asset-card*` (lines 353 to the end of the asset card block) unchanged into `packages/theme/kol-components-organisms.css`, beside `.kol-featured-carousel-media`. Both sheets sit in `@layer components`, so the order against utilities holds.
- The old block goes to `_local/retired/`. `scripts/theme-classes-baseline.json` follows the move.
- kol-framework raises its kol-theme floor (now `>=0.280.0`) to the version that carries the rules. Without it, an app that bumps kol-framework alone loses its carousels.

Acceptance: `grep -c "kol-embla\|kol-asset-ca" packages/framework/kol-framework.css` is 0. The Carousel, FeaturedCarousel, MediaViewer and AppLanding previews measure the same before and after (slide widths, heights, gaps). On AppLanding at 1440 wide the first slide is 900 and the second one's left edge is inside the viewport.

## W2 — One viewer for layout-sized parts (A, B, C)

Cause: the three page kinds draw their stage three ways. Modules uses `BlockViewer` (breakpoints, a frame on `/modules/preview/:slug`). A component preview that exports `frame` gets a plain iframe on `/components/preview/:name` from `PreviewCard` (17 previews today, AppHub and NavRail among them); the rest draw inline, so their own breakpoints never fire. Sets have a plain iframe and an "Open it alone" link.

### 2.1 — A framed component preview gets the breakpoint viewer ✅ built 2026-12-15

Result: 60 previews gained `frame` (77 framed in all), list and evidence in `_local/retired/413-notes-and-plan-drafts/271-landing-and-viewer/frame-list.md`; heights 200 to 800 from the measured part; `/components/app-landing` has the three device buttons, the picture under the words at 390 (words end 254, picture at 439); NavRail's variant rides into the frame (`?variant=site`); `/components/button` has 0 iframes. `lib/PreviewSwitch.jsx` holds the rule.
- The rule is the one that exists: a preview that exports `frame` is staged in `BlockViewer`, every other stays in `PreviewCard`. The `structure` class is not the rule, since it holds 112 parts, Divider and ButtonGroup among them.
- `BlockViewer` learns the component entry: its address and name, the preview's own `frame` height, and the picked variant passed into the frame. `PreviewCard`'s plain iframe branch goes.
- Every layout part with a mobile version gains `frame` and loses its fixed-height box, from website cards and navigation rails to full pages. "Has a mobile version" is read from the code: the part, its CSS or a part it is made of changes at a viewport breakpoint. The list and the evidence per part go in the phase's result.
- A part's frame is as tall as the part needs: a card's is not 800.

Acceptance: `/components/app-landing` shows the desktop, tablet and phone buttons, and at the phone width the landing's picture sits under its words. `/components/nav-rail` keeps its variants inside the frame. `/components/button` is unchanged.

### 2.2 — Breakpoints on a set's "In use" ✅ built 2026-12-15

Result: `/sets/app-shell` In use has the three device buttons, its open button is `/sets/preview/app-shell`; "Open it alone" is gone.
- `SetPage`'s iframe becomes `BlockViewer` on `/sets/preview/:slug`. Ruled 2026-12-15; it replaces the 2026-09-30 ruling, and the page's header comment follows.
- "Open it alone" becomes the viewer's open button, which already points at the same address.

Acceptance: `/sets/app-shell` "In use" has the desktop, tablet and phone buttons, and its open button's address is `/sets/preview/app-shell`.

### 2.3 — The set itself above the fold ✅ built 2026-12-15

Result: viewer top at y 330 at 1440×900 (615 before the frontmatter moved under Source); chips 0 closed, 86 open; This page reads In use, The set, Source.
- "In use" comes first under the title.
- "The set" follows it as one closed fold (kol-component `Accordion`), its count in the label; "Source" stays last. "This page" in the right rail follows the new order.

Acceptance: at 1440×900 on `/sets/app-shell`, the viewer's top is at y 500 or higher up. The list's chips are hidden until the fold opens. No words change.

### 2.4 — DemoBar is shown ✅ built 2026-12-15
- DemoBar has its own framed preview (`showcase/src/previews/DemoBar.jsx`): the strip over a running app, as kol-fxr draws it (`landing/Landing.jsx:33`). Corrected 2026-12-15: it first sat on top of the landing's preview, which fxr never does, and pushed the landing's first screen 32 down.

Acceptance: `/components/demo-bar` frames one `[data-demo-bar]`, 32 high on the desk and 47 on the phone; the AppLanding preview has none.

## W3 — The landing, his questions

Built without his talk (plan-2026-12-15-browse-alignment W5); published in kol-shell 0.170.0. The page he opened on ui.kolkrabbi.io (2026-12-15) still draws the version before it: two hero buttons, no picture, six small screens in a row. His questions, answered from the code on 2026-12-15:
- One component: `AppLanding` (kol-shell), from `SectionSplit`, `Carousel` and `Button`; `DemoBar` is a second part in the same file.
- Not 100vh by 100vw: full width, at least one screen tall (`min-h-dvh`), and it scrolls.
- Max width 1200, 20 each side, shared by header, hero, screens and footer. The website's own sections run to 1400 from its desk breakpoint and 1600 from 1280, so the landing overrides them.
- Layout: the website's section stack (header, `SectionSplit` hero, a carousel section, footer); on a phone the picture goes under the words.
- Choices made without him: screens cropped 16:10, snap scrolling, hero headline at SectionSplit's default size, captions under the screens, `picture` takes an address only.

### 3.1 — One screen first ✅ built 2026-12-15
Result: the hero picture is capped to what the screen leaves (header, section padding; 32dvh on a phone). The screens start at exactly the window's height: 900 of 900 (picture 464×580), 844 of 844 (216×270), 1200 of 1200 (537×671), light and dark.

Result: with content that fits (1440×1200) header plus hero is 1200 of 1200 and the first screen starts at 1232 (under the 32 DemoBar). At 1440×900 and 390×844 the preview's portrait picture does not fit: 991 of 900 and 941 of 844; the first screen still starts below the hero. Open for his ruling.
- Ruled 2026-12-15 (*"sure"*), from his *"its 100vh 100vw right?"*: the header and the hero together fill exactly the first screen (100vw by 100dvh), the hero centred in what the header leaves. The screens and the footer come below, on scroll.
- The 1200 stays, as the one width for every app's landing.
- His look on the local showcase comes before the publish; what he changes is built here first.

Acceptance: at 1440×900 and 390×844 the header plus hero measure the window's height within 1px when their content fits, and the first screen still starts below it.

## W4 — Ship, after his look

### 4.1 — Publish ✅ built 2026-12-16
Result: full validate green; kol-theme 0.290.0, kol-framework 0.86.0, kol-shell 0.171.0 on npm; CarouselRulesInTheme closed, receipt returned to kol-fxr with its remainder.
- One validate, then kol-theme, kol-framework, kol-shell (its kol-theme floor raised), on his yes.
- Close CarouselRulesInTheme with the versions and a remainder for kol-fxr: bump, then pass `stills` again (it passes `[]` today). The landing's change goes in the same remainder.

Acceptance: the three versions are on npm; the ticket is in `lobby-history/done/` with its receipt returned to kol-fxr.

### 4.2 — The showcase
- ui.kolkrabbi.io gets W2 and the new landing with the site's own deploy, which is his.

## PARKED

- The showcase's 651 components: a separate talk, after the Figma plan is done (his word, 2026-12-15; also parked in plan-2026-12-15-figma-catch-up).
