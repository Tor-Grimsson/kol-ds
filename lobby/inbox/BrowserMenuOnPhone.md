# BrowserMenuOnPhone: on a phone the menu stands above every page

**Staged:** 2026-12-17
**From:** kol-website
**About:** `packages/kol-shell/src/CatalogPage.jsx`, `CatalogPageBrowser`; seen in Folio (kol-folio 0.13.0)

![Records, opened on a phone](../_assets/BrowserMenuOnPhone.png)

## What happens
Under 768 wide the browser frame becomes one column (`max-md:flex-col`), so the whole sidebar is drawn first and the page starts 900 to 1,450 pixels down. A tap in the menu changes the page below the fold, and nothing seems to happen. Opening a page's address shows the menu too.

Measured at 390×844 on 22 of Folio's addresses: the same on every one.

## Ask
On a phone the page comes first. The top bar stays, with a button that opens the menu as a Rail, and a tap in the menu closes it and shows the page at its top. The home screen can keep the menu in view.

## Done when
- At 390×844 every Folio address opens with its own title in view.
- A tap in the menu shows the new page without scrolling, and the keyboard's focus goes to the page.
- The Rail closes on Escape and on a tap outside it.
- At 768 and wider nothing changes.
