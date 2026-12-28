# ModuleFaceSliderTracksAndLabelGap — Outline faces lose their slider tracks; labels sit too close under icon buttons

**Staged:** 2026-12-27, from a kol-monitor session (the open field, kol-hardware 0.16.0, kol-theme 0.307.0)

---

One fault in kol-hardware's module faces is still asked (3). The user sent a picture. Monitor adds no styling to any of them.

## 1 and 2: withdrawn 2026-12-27

The sequencer's missing tracks and the console's short faders were on Monitor's open field. The user, the same day: the field is where the idea is worked out, so it cannot depend on KOL in a way that needs a ticket. The field's frame, body and unit card are local again, and the sequencer and console have local field bodies. Nothing is asked of KOL for the outline look. `ModuleFrame variant="outline"`, `ModuleBody` and `ModuleUnit` are no longer used by Monitor.

## 3. Every face, plate and outline: the word under an icon button touches the button

The user, with Gen Hifi's GRAD, PTRN, WAVE, CLR and Dither's GRID, HEX, RAD: "text is too close to buttons, not just in fields, just in general".

Asked: a gap between an icon button and its word, the same one a knob and a jack have to theirs.

## What Monitor does until then

Nothing local.

## Definition of done

On Monitor's Rack: a word under an icon button stands clear of it.

## ✅ RESOLUTION — 2026-12-27

**kol-hardware 0.17.0, kol-component 0.467.0, kol-theme 0.308.0**, on npm.

The word under an icon button stands 4 clear of it on every face, by `--kol-hw-word-gap-box` in kol-theme. The two withdrawn outline items were fixed as well: the sequencer's faders have their tracks and the console's fill their columns.
