---
title: Landing pages
type: reference
status: active
created: 2026-12-29
updated: 2026-12-29
description: An app's signed-out page, in four variants
aliases:
  - landing page
  - signed-out page
  - app landing
sources:
  - packages/shell/src/AppLanding.jsx
  - packages/terminal/src/TerminalWindow.jsx
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[29-chassis|Chassis]]"
  - "[[31-sign-in|Sign-in]]"
  - "[[../09-apps/08-pulse/01-pulse|Pulse app]]"
  - "[[../10-products/06-terminal/01-overview|Terminal overview]]"
---

# Landing pages

An open app shows one page before sign-in: `AppLanding` (kol-shell). It has four variants.

## Which one

| Variant | Letter | What it is | Use it when |
|---|---|---|---|
| `window` | A | The piece fills the screen, the words in one strip along the foot with a line on top | The work is best seen large and needs few words |
| `stage` | B | The mark and Sign in on top, the message and its text, the piece the full width in the middle, a footer | Most apps. fxr and Pulse use it |
| `sentence` | C | The title is the page, with pieces set in it | The app makes several things, and one sentence names them |
| `split` | D | The words beside a picture, the app's screens in a carousel under them | The app has to show its screens |

`split` is drawn when there is no `variant`.

## Rules

| Rule | Where |
|---|---|
| One screen, nothing scrolls and nothing is under it | A, B and C. A screen too low for the words at their smallest scrolls, so nothing is cut |
| The mark stands alone. The app's name is what a screen reader says | A, B and C |
| Every word is Inter. A command is mono | A, B and C |
| The title takes the largest step of the type ramp that leaves room for the rest | A, B and C |
| The piece keeps a third of the height or more | A and B |
| One action: the command, else the one marked `primary` | All |
| The words and the pieces are the app's. KOL holds none | All |

## Using it

```jsx
import { AppLanding } from '@kolkrabbi/kol-shell'

<AppLanding variant="stage" name="fxr" mark={mark} title={title} lede={lede} note={note} footer={footer}
  headerAction={{ label: 'Sign in', onClick: signIn }}
  actions={[{ label: 'Try the demo', primary: true, onClick: tryDemo }]}
  stage={<Piece />} />
```

A program in the middle, with its command to copy:

```jsx
<AppLanding variant="stage" name="pulse" mark={mark} title={title} lede={lede} command="npx @kolkrabbi/kol-pulse"
  stage={<TerminalWindow program={program} frameless />} />
```

A sentence with pieces in it:

```jsx
<AppLanding variant="sentence" name="fxr" mark={mark}
  title={['Images, ', { piece: <Checker />, width: '1.9em' }, ' motion ', { piece: <Ring /> }, ' and type']} />
```

## Props

| Prop | Variants | What it is |
|---|---|---|
| `variant` | All | `window`, `stage`, `sentence` or `split` |
| `mark` | All | The app's mark, 32 across |
| `name` | All | The app's name. D writes it beside the mark |
| `headerAction` | All | `{ label, onClick }`, at the top right. In A on a desktop it stands beside the action |
| `title` | All | The message. In C a list of text and `{ piece, width }`; a piece stays on the line of the word before it, and is a square with no `width`. A, B and D draw the text of a list |
| `lede` | All | The text under or beside the title |
| `stage` | A, B | The piece |
| `command` | A, B, C | A command with a copy button, in place of the action |
| `actions` | All | `[{ label, onClick, primary }]`. One is drawn |
| `note` | All | The quiet line by the action |
| `footer` | All | The line at the foot. Two nodes stand at its two ends |
| `picture`, `stills` | D | The picture beside the words, and the screens under them |
| `children` | All | What draws over the page, such as the sign-in window |

`--kol-landing-h` on a box round the page is its height there, in place of the screen's: `style={{ '--kol-landing-h': '640px' }}`.

## The piece

| It must | How |
|---|---|
| Fill its box at any size | `h-full w-full`, and follow the box when it changes, not the window |
| Answer the mouse and a finger | Pointer events, and `touch-none` on what is dragged |
| Rest with reduced motion on | Hold still, and still answer the pointer |
| Draw in light and dark | Read the page's colours |
| Stop when it leaves the page | Clear its frames, timers and listeners |
| Take keys only when it has the focus | `TerminalWindow` does it: a click gives it the keys, Ctrl+] gives them back |

In C a piece is a picture in the line: it takes no press, and a screen reader skips it.

## Mobile

All of them stack: the title, the text, then the action the full width. On a tablet held upright A still stacks, and B and C keep their two columns. The margins are 16.
