# SignInPage: the form in a card, on a dark sunken ground with a pattern or a picture

**Staged:** 2026-12-31, from a kol-website session, on his word
**Change:** `SignInPage` in kol-shell draws its form in KOL's card or window, and its ground is no longer the flat page colour

---

## His words

Looking at `media.kolkrabbi.io/signin`: "boring.. where is our card? and we should have some image or pattenr ni the background, dark, like sunken maybe?"

## What is there

`packages/shell/src/SignInPage.jsx`: a `<main>` with `bg-surface-primary` and a bare `AccountForm` in its middle. No card, no window, no ground. In Kolbox it is a label, a field and a button on one flat grey.

`WindowSignIn` already draws the same form in KOL's window (`ModalDialog`), for an open app.

## The ask

1. The form stands in a card: the look of `WindowSignIn`'s window, still, in the middle of the screen.
2. The ground behind it is dark and reads as sunken, lower than the card, with a pattern or a picture on it. A default that needs nothing from the host, and a prop for the host's own picture.
3. Both hold in every style, Kolbox included, and on a phone.

## Who has it

kol-website `apps/media/src/SignIn.jsx`: `<SignInPage connection={mediaClient} allow={ALLOW} />` under `useStyle('kolbox')`. It is the one sign-in page for every locked kolkrabbi.io app (record, the private door, Folio HQ), so it is the first screen of all of them.

## Closes when

A kol-shell version ships with the card and the ground, and the showcase shows the page.

## ✅ RESOLUTION: 2026-12-31

Shipped in kol-shell 0.197.0.

1. The form stands in KOL's window (`ModalShell`), still, 360 wide, in the middle of the screen.
2. The ground is `--kol-surface-sunken`, darker at its edges, with a pattern of dots. `picture` takes the host's own picture, under a dark wash.
3. On a phone the page takes the phone's sizes: fields 44 with 16 type, the window as wide as the screen lets it.

No prop changed, so the host changes nothing but the version. Seen in the showcase in dark at desk and phone width, `/components/sign-in-page`: both grounds, and a wrong password shows in the form. Not seen under Kolbox: the showcase page is in the default style; the window and the fields are the parts `WindowSignIn` draws there.
