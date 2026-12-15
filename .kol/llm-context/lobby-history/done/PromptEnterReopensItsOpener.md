# The prompt window acts on Enter at key down and hands focus back, so the opener fires on the same Enter

**Staged:** 2026-11-28 · from a kol-fxr session
**Change:** the prompt window of `useModal` (kol-component)

---

## The problem, in one case
In fxr's Write, Folder › New folder… opens the prompt (`modal.prompt`). Typing a name and pressing Enter made the folder and then reopened the Folder picker: the prompt closes on Enter's key down and returns the focus to the picker's button, and the same key press, still down, presses that button.

fxr works round it in Write (the pick is acted on after the key is up). Any opener that is a button has the same fault; Save as's New folder… most likely.

## The fix
The prompt confirms on Enter's key up, or swallows the rest of that key press before it returns the focus.

## Definition of done
- [ ] A prompt opened from a button and confirmed with Enter does not press that button again (the opener's menu stays closed)
- [ ] The version is named in the return

## ✅ RESOLUTION — 2026-11-28, kol-theme 0.228.0 and kol-component 0.382.0

`useModal`'s prompt, confirm and alert (default and kolbox looks, `molecules/Modal.jsx`) arm on Enter's key down and act on its key up, so the focus goes back to the opener after the press is over. Measured: a prompt opened from a kolbox Dropdown's row, typed and confirmed with Enter, resolves with the value and the Dropdown's list is not in the DOM 300 ms later (before the fix it was open again).

Live on the registry: @kolkrabbi/kol-theme@0.228.0, @kolkrabbi/kol-component@0.382.0. Receipt returned to kol-fxr.
