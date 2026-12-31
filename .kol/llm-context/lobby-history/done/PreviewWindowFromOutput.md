# fxr's Preview window, as Output

**Staged:** 2026-12-31, from a kol-fxr session, on his word. He expects the answer to be the Output part.
**From:** kol-fxr plan 123, 2.4.

---

## What fxr draws

`src/editor/play/WindowPreview.jsx`, in the Editor: one window over the canvas, 16 in from its top left, that plays the file while it is edited.

- Dark whatever the theme, top corners 14.
- A head 40 high with a line under it. A drag on the head moves the window.
- In the head, 24 px icon buttons with a 16 glyph: Restart at the left; Settings, Open in full and Close at the right.
- Under the head the played frame at its own shape, scaled down to fit 400 wide.

fxr writes the window, the head and the drag itself. Only the buttons are KOL's.

## The ask

Can a floating `Output` (kol-component, the part `OutputFrame` became today) be this window? It would need a head with the host's buttons and the host's picture inside. If Output is the answer in another form, say which, and fxr takes it.

## Closes when

fxr's `WindowPreview.jsx` holds no window, head or drag code of its own.

## ✅ RESOLUTION: 2026-12-31

Answer: no, `Output` is not the window. The window is `ModalDialog movable blocking={false}` with an `Output` inside. It gained `line`, a `place` that applies when it opens later, a head that drags by finger, and its own theme's inks. Seen in the showcase: four head buttons, a 120 by 60 drag moves it 120 by 60, and a press beside it reaches the page.

```jsx
const [place] = useState(start)
<ModalDialog open onClose={onClose} blocking={false} movable="fxr-preview" place={place} width={fitBox(w, h, MAX, MAX).width}
  aria-label="Preview" data-theme="dark" line data-play-preview
  leading={<Button iconOnly="rotate-left" aria-label="Restart" onClick={restart} />}
  actions={<><Button iconOnly="settings-sliders-vertical" aria-label="Settings" onClick={() => openSettings()} /><Button iconOnly="external-link" aria-label="Open in full" onClick={onFull} /></>}>
  <Output aspect={`${w} / ${h}`} radius={0} ground="none"><OutputCanvas frame={frame} /></Output>
</ModalDialog>
```

Shipped in kol-component 0.485.0, kol-theme 0.319.0.
