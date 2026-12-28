---
title: One system
type: reference
status: active
created: 2026-12-13
updated: 2026-12-19
description: The unification, its rules and its state
aliases:
  - unification
  - one system
  - theme process
  - one build
covers:
  - what the unification is and why it is being done
  - the rules, each in his own words with its date
  - the test a component passes when it is on the system
  - what is done, what is built and waiting, what is open
sources:
  - .kol/llm-context/ARCHITECTURE.md
  - packages/theme/kol-base-tokens.css
  - packages/theme/kol-type-mono-classes.css
  - packages/theme/kol-components-molecules.css
tags:
  - domain/architecture
  - domain/tokens
  - domain/conventions
related:
  - "[[INDEX|Overview]]"
  - "[[05-names|names]]"
  - "[[08-system-tracker|system tracker]]"
  - "[[../01-foundations/18-kolbox-reference|kolbox reference]]"
  - "[[../01-foundations/03-typography|type classes]]"
  - "[[../01-foundations/09-sizes|sizes]]"
  - "[architecture decisions](../../../.kol/llm-context/ARCHITECTURE.md)"
  - "[[../06-research/06-button-props|button props research]]"
---

# One system

KOL has one set of components. A Style (Default, Kolbox) changes values only: colour, font, corner,
height, padding. It never changes which look a control has. This page is where that work is tracked,
so a rule is looked up here instead of being said again. Read it before touching a component, a
type class or a Kolbox rule, and add to it when he rules.

**Why.** Before this there were three sets: the showcase's, the editor's (Kolbox) and Folio's, each
with its own markup and classes. A fix landed in one and not the others, and a site on Kolbox got
controls that did not match each other.

**Before changing what `tone` or `variant` mean, read [[../06-research/06-button-props|button props research]]:** what eleven other systems do, already looked up.

## Rules

| # | Rule | His words | Date |
|---|---|---|---|
| 1 | One set of components, one markup | "in DS we want just ONE set of components with themes" | 2026-11-27 |
| 2 | No set per app | "otherwise we have 3 sets, the showcase components, folio and editor, I dont want that" | 2026-11-27 |
| 3 | A Style is values only; a component never asks which Style it is in | ARCHITECTURE 8 | 2026-11-27 |
| 4 | Kolbox and Default draw the same build | "these are the same components right? they should be, kolbox is correct" | 2026-12-08 |
| 5 | The same props give the same look in both Styles | "kolbox and default shouldnt have different settings?" | 2026-12-12 |
| 6 | A look is a variant you ask for, never a Style's choice | "I think filled default, but outline is a variant right?" | 2026-12-12 |
| 7 | No class is mono by name; the face comes from the Style | "nothing says something has to stay mono, its just depending on the styleset right?" | 2026-12-12 |
| 8 | Corners sit on the 4 and 8 grid; a control's corner is 4 | "I think 4 px is better then 5px - we have been using div 4 or div 8 forever?" | 2026-12-13 |
| 9 | A chip's corner is 6 in both Styles, not fully round | his ruling, plan-2026-12-06-media-kolbox 7.5 | 2026-12-06 |
| 10 | Kolbox's colours are its own, value for value; they are not corrected toward Default (the status colours are the one set every Style shares) | his word on the beige inverse | 2026-12-12 |
| 11 | Button's look is `variant`, one of seven: primary, accent, secondary, outline, ghost, danger, text. On the other controls a colour is a `tone` | "the button is FUCKING BLOATED"; plan-2026-12-19-button-seven-looks | 2026-12-19 |
| 17 | Kolbox is Inter for headings, text and controls; the display sizes and the wordmark are TG Rot Condensed | "I said inter for most things NOT ALL THINGS" | 2026-12-28 |
| 16 | A group of controls, with a label or without, is `LabeledControlSection` (renamed from `LabeledControlSection`, which stays an alias); a group that folds open and shut is `Accordion`. No new section or group component under another name (FoldedHead and LinkCard retire, InspectorSection folds into LabeledControlSection). Decided 2026-12-13: `LabeledControlSection` keeps the fold `LabeledControlSection` had (`collapsible`); the rename changes no behaviour | "at least it would solve for uneccesary components that do basic stuff with arbitrary names", then "yes"; "would we not want something to group control without labels?", then "ok" | 2026-12-13 |
| 15 | Tones are named by emphasis (`primary`, `secondary`), not by the surface they draw; the tone table says what each fills with | [[../06-research/06-button-props\|button props research]]: Spectrum, Ant, Atlassian, Carbon and Primer name them so | 2026-12-13 |
| 14 | The colour is asked for with `variant="accent"` and red with `variant="danger"`, on Button and ButtonSplit | "lets call it danger like before"; plan-2026-12-19-button-seven-looks | 2026-12-19 |
| 13 | The colour is `accent`; `primary` is the grey fill, the default's look, on every control | "why wouldnt color be 'accent' with primary as it always has been?" | 2026-12-13 |
| 12 | Kolbox is switched on by `data-theme-variant="kolbox"`; a block inside it that sets its own `data-theme` gets Kolbox's light or dark (it does, since 2026-12-03) | `packages/theme/kol-color.css` 229, 307 | 2026-12-03 |

## Test

A component is on the system when all of these hold. One "no" means it is an older build.

| Check | On the system | Not |
|---|---|---|
| Class names | `kol-*` | bare names (`pill-*`) |
| Colour | reads the roles (`--kol-ui-field`, `--kol-ui-line`, the surfaces) | a colour mixed or typed in the rule |
| Corner, height, padding | a variable a Style can set, with the Default value as fallback | a fixed number |
| Height | from the size ladder (`--kol-size-*`) | from padding, or the fixed ladder `--kol-ctl-*` |
| Text size | the control's step (`--kol-ctl-text-*`) | a `kol-mono-*` stamped by size |
| Face | `--kol-type-text-font` or `--kol-type-label-font`, or a `kol-*` type class | `font-mono`, `var(--kol-font-family-mono)` typed in place |
| Kolbox rules | set values only | change fill against outline, markup or which build draws |
| `variant` | names a job or a look anyone can ask for | a Style's name (`kolbox`, `folio`) |

What a Style may set: colour, face, type size and tracking, corner, height, padding, line width.
What it may not: filled against outlined, a different markup, a different component.

## State

| Part | State | Since |
|---|---|---|
| Size ladder, one for both Styles (24, 24, 24, 32) | shipped | 2026-12-09 |
| Input `lg` on the ladder (32) | shipped, kol-theme 0.276.0 | 2026-12-12 |
| Nine theme-era aliases dropped | shipped, kol-component 0.436.0 | 2026-12-12 |
| Every type class and component rule takes the Style's face (87 CSS rules, 44 JSX uses) | shipped, kol-theme 0.277.0 | 2026-12-12 |
| The plain MenuDropdown filled in both Styles, `variant="outline"` the line | shipped, kol-theme 0.277.0 | 2026-12-13 |
| Every control corner 4 (15 uses of the 5px corner) | shipped, kol-theme 0.277.0 | 2026-12-13 |
| MenuDropdown's second build, still drawn by `variant="kolbox"` | KOL's own uses say `fused={false}`, kol-component 0.440.0; kol-fxr's 40 by ticket NoVariantKolbox | 2026-12-13 |
| Pill draws through Tag: no own classes, the Style's face, fill, corner 6 and height | shipped, kol-component 0.437.0 | 2026-12-13 |
| Tag uppercases its own label on Default, where the type roles do that by class | open, not ruled | |
| Components that still read a Style's name (36 files by grep, 2026-12-13) | open, family by family | |
| Every control on the ladder at every size, its text Button's; the sweep in the sizes doc | shipped, kol-theme 0.277.0 | 2026-12-13 |
| A tone means one thing in both Styles: `primary` the grey fill, `accent` the colour, Kolbox's `secondary` and `inverted` as Default's, `grey` and `faint` aliases | shipped, kol-component 0.437.0; KOL's own buttons moved | 2026-12-13 |
| No `variant` names a Style inside KOL: 258 `variant="kolbox"` uses say their job (new names ButtonSplit `joined`, RailHint `docked`, StepList `rail`, Table `files`, DropdownStepper `fused`); the word stays accepted | shipped, kol-component 0.440.0; kol-fxr's 316 by ticket | 2026-12-13 |
| The Workbox parts off the float look: 16 parts, radius 4, the field fill, `Tag` chips, Style-following type | shipped, kol-dashboards 0.23.0, kol-shell 0.161.0, kol-component 0.440.0 | 2026-12-13 |
| Kolbox light neutral: white grounds, black ink, neutral-ramp fills; dark's page ground untinted | shipped, kol-theme 0.278.0 | 2026-12-13 |
| Every failure in a component's own code fixed: typed colours, retired classes, the mono face no Style sets, text stamped by size, pixel geometry; 592 of 640 on, the 48 left wait on fxr dropping `variant="kolbox"` | shipped, kol-component 0.441.0, kol-theme 0.279.0 | 2026-12-13 |

Left mono on purpose, both by their job: the reader's mono setting and `AsciiCursor`.

## Components

Where every component stands against the test is generated, never listed by hand: [[08-system-tracker|system tracker]].

## Plans

The work is planned in `.kol/llm-context/`, one file per piece.

| Plan | What it did |
|---|---|
| `plan-2026-12-08-one-build-per-control.md` | One build per control, Kolbox's values moved to variables |
| `plan-2026-12-08-default-on-roles.md` | Default reads the roles Kolbox reads |
| `plan-2026-12-08-size-tokens.md` | The size ladder |
| `plan-2026-12-09-type-classes-follow-the-skin.md` | Type classes take the Style's face |
| `plan-2026-12-12-two-simple-tickets.md` | Input `lg`, the type doc |
| `plan-2026-12-12-dropdown-filled-in-both-styles.md` | The MenuDropdown's fill, then corners to 4 |
| `plan-2026-12-13-pill-on-the-system.md` | Pill draws through Tag |
| `plan-2026-12-13-one-size-one-height.md` | One size name, one height and text, on every control |
| `plan-2026-12-13-tones-mean-one-thing.md` | A tone means one thing in both Styles |
| `plan-2026-12-13-component-families.md` | Families, true usage counts, 41 parts retired, one name per job, the Workbox off float |
| `plan-2026-12-13-no-variant-names-a-style.md` | No `variant` names a Style |
| `plan-2026-12-13-kolbox-light-is-figma-light.md` | Kolbox light neutral |
| `plan-2026-12-13-system-tracker.md` | The tracker: every component against the test, generated |
| `plan-2026-12-13-tracker-to-green.md` | The tracker's check corrected, every own-code failure fixed |
| `plan-2026-12-13-family-pages.md` | One component per card, every family pictured on its own page, the two Styles explained |

## History

- 2026-12-13 (late): no variant names a Style; the Workbox off float; Kolbox light neutral; the hand table replaced by the generated tracker. Everything above shipped.
- 2026-12-13: tones mean one thing in both Styles. Every control on the size ladder. Pill draws through Tag. Page written, on his word that the rules were being repeated. Corners to 4. MenuDropdown filled in both Styles.
- 2026-12-12: no class is mono by name. Input `lg` 32. Nine aliases dropped.
- 2026-12-09: one size ladder for both Styles.
- 2026-12-08: one build per control.
- 2026-11-27: the ruling, one set of components.
