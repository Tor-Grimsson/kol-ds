# CarouselRulesInTheme — the Carousel's rules in kol-theme, beside the part

**Filed:** 2026-12-15 from **kol-fxr** (after SignedOutLanding, kol-shell 0.170.0)
**Parts:** kol-component `Carousel` (and `EmblaNav`, `FeaturedCarousel`), kol-shell `AppLanding`

## What is wrong

`AppLanding` now draws its `stills` in kol-component's `Carousel`, but every `.kol-embla*` rule lives in kol-framework's `kol-framework.css`, not in kol-theme. fxr leaves that sheet out on purpose: it is page chrome (`html`/`body` ground, `::selection`, `.kol-page`, `.kol-grid`), and fxr's editor is embeddable (`src/index.lib.css`). With no rules, the container is not a flex row: fxr's landing stacked the six screens full width down the page, most of them blank. Picture: `_assets/CarouselRulesInTheme-landing.png` (1440 wide, full page).

Every other kol-component part's look comes from kol-theme, so an app that takes the part takes its look.

## The ask

Move the `.kol-embla`, `-viewport`, `-container`, `-slide`, `.is-slides`, `-controls` and `-btn` rules (and the featured and asset carousel variants if they belong with the part) from kol-framework.css into kol-theme's component sheets. Apps that import kol-framework.css lose nothing.

## Acceptance

In fxr, with kol-theme and no kol-framework.css, the landing's screens sit in one row, one large with the next showing, the arrows working.

## Meanwhile in fxr

The landing passes `stills={[]}`: the hero and its picture show, the screens row waits for this.

## Resolution — 🟢 closed 2026-12-16

**kol-theme 0.290.0, kol-framework 0.86.0, kol-shell 0.171.0.** The `.kol-embla*` and `.kol-featured-carousel.is-full` rules moved unchanged from `kol-framework.css` into kol-theme's `kol-components-organisms.css`; kol-framework keeps none and needs kol-theme >=0.290.0. The asset carousel and asset card rules nothing draws were retired, not moved. Read in the showcase before and after: Carousel, FeaturedCarousel, MediaViewer and AppLanding measure the same; AppLanding at 1440 shows the first screen 900 wide and the next starting at 1056, in one row.

**Remainder in kol-fxr:** bump kol-theme to 0.290.0 and kol-shell to 0.171.0, then pass `stills` again (Landing.jsx passes `[]`). The landing's header and hero now fill the first screen, the picture capped to fit; nothing for fxr to change for it.
