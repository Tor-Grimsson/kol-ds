---
title: Names
type: reference
status: active
created: 2026-09-30
updated: 2026-12-29
description: What every level and kind is called
aliases:
  - names
  - conventions
  - vocabulary
  - rail levels
tags:
  - domain/architecture
  - domain/taxonomy
related:
  - "[[INDEX|Overview]]"
  - "[[06-one-system|one system]]"
  - "[[../03-components/00-taxonomy|component taxonomy]]"
  - "[[../04-compositions/02-shells|reference shells]]"
  - "[[../04-compositions/16-app-anatomy|app anatomy]]"
  - "[[../04-compositions/01-blocks-and-sets|blocks & sets]]"
  - "[[../04-compositions/29-chassis|Chassis]]"
---

# Names

One page for the words the design system uses about itself, so a name is looked up instead of
re-invented. Every term below is its own heading, so ⌘K on it lands here. The law behind each
term lives in the page it links.

## The tree

What holds what, from the grandest parent down (2026-09-30, the library taxonomy). The showcase
draws it at `/library`.

```text
KOL                                   the design system
├─ Styles                             what everything is painted with
├─ Library                            everything you build with
│   ├─ Composition                    grouped by SIZE, each is made of the one before
│   │     Components → Modules → Apps
│   └─ Collection                     grouped by BELONGING, the same things, cut another way
│         Sets      by purpose
│         Packages  by shipping
└─ Reference                          about the system, not part of it
      Docs · Search · Development
```

## Library

Everything a consumer takes from the design system, cut two ways: **Composition** by size and
**Collection** by belonging. The same component sits in both, on its tier and in its package.

## Composition

The Library grouped by **size**. Each level is made of the one before it: a component inside a
module, a module inside an app. Its children are Components, Modules and Apps.

## Collection

The Library grouped by **belonging**. It adds nothing new; it groups what Composition holds, by
what it is for (Sets) or by how it ships (Packages).

## Reference

What is about the system rather than part of it: Docs (the written law), Search (the way to find
a page) and Development (the repo's instruments).

## Spaces

The tabs in the showcase header are the tree's parents. Each has a home page and its own left
rail, and its children are that rail's categories.

| Space | Holds |
|---|---|
| Styles | what everything is painted with: tokens, color, type, icons, guides |
| Library | Composition (Components, Modules, Apps) and Collection (Sets, Cards first, Packages, each package's page carrying install, the apps that use it and its family, its changelog a page of its own) |
| Docs | the `docs/` vault: Documentation and Operations |
| Search | the four views: Results, Tags, Graph, A–Z |
| Development | the repo's instruments: tools (references, quarantine), records (phase log, open questions), the lobby |

## Plan shape

A plan is written **W › phase › list** (ruled 2026-10-01).

| Level | Is | Example |
|---|---|---|
| W | a subject: one area of the work | `W1: Search` |
| Phase | one buildable piece of that subject, numbered under its W | `1.2: Results page` |
| List | what the phase does, one line each | `Enter opens the highlighted suggestion.` |

A phase that needs the user's ruling before it is built is marked **TALK**; one set aside for its
own session is **PARKED**.

## Rail levels

The same four names in code comments, gate messages and conversation (ruled 2026-08-01, see
[[../04-compositions/02-shells|reference shells § The rail's vocabulary]]).

| Level | Is | Example |
|---|---|---|
| Category | the eyebrow at the top of a rail block | `COMPONENTS`, `RECORDS` |
| Chapter | the second level: a count and a chevron; its label opens the chapter's home, the chevron only folds. A chapter may hold chapters: the rail nests to any depth (Library › Composition › Components › Atoms) | `Atoms (61)` |
| Page | a link | `Button` |
| Section | a row in the right rail: a heading on the page | `Installation` |

## Homes

Every space and every chapter has a home: a markdown page with frontmatter, so it is tagged and
searchable like any doc. The frontmatter is hidden on a home and shown on a page; `F` flips it.

## Component

One export with a face: it paints and stands alone, or composes things that do. Placed on the
atomic ladder by what it **is**:

| Tier | Is |
|---|---|
| Atom | one interface element |
| Molecule | nameable parts working as one unit |
| Organism | a self-contained region |

Law: [[../03-components/00-taxonomy|component taxonomy]].

**The canvas family** (2026-10-23): `CanvasEditor` is the artboard (a fixed frame with rulers, the editor's), `CanvasStudio` the studio (an infinite dotted surface, the rack's and the desk's); both on `useCanvasViewport`, one key table, ⌘ the canvas's modifier. [[../03-components/07-canvas-family|The canvas family]].

## Utility

One export with **no face of its own**: a layout wrapper, a mechanism other components wear, an
overlay drawn onto a target, a guard or a fallback state. One group, beside the ladder.

## Module

Called **Block** until 2026-10-01: that is shadcn's word, and the user ruled ours. Not to be
confused with a **hardware module** (kol-hardware's `ModuleFrame`, `ModuleHeader`: one unit in a
rack). That is a component family, this is a tier of the Library.

**The layer above organisms** (user ruling 2026-11-03): a page frame (AppClassic, SiteLayout) or a page arrangement (hero, footer, CTA band), shown at every width to show **how it
breakpoints**. It is a layer on the ladder, not a set of examples; an example that is only one
organism in a frame is that organism, not a module. Ladder: [[../03-components/00-taxonomy|taxonomy § The ladder]].

## Card

A **website card**: one section of a page, a hero, a text-and-image split (text left image right,
image left, centred, image above), a call to action, a signup, a set of feature cards, an FAQ, a
content card. Made from the `Section*` components and the content cards, shown live at every width
with its source to copy. **Cards is a set**, a purpose family drawn from two packages; a card is not
a module (shells and tools).

## Set

**The parts that make a thing** (user ruling 2026-10-01: *"I need to be able to find the
collection of parts that make up things like the rack, or the mixer or the blog, or the foundry"*;
it is what a set was first meant to be). A set's page leads with its parts, by tier, then shows them
working together, then the source. Rack and Mixer joined that day. It may cross
packages. Cards takes the `Section*` family from kol-component and the content cards from kol-content.
A family that is only one package's components is not a set: it is that package's page under
Packages (2026-09-30).

## Package

A published `@kolkrabbi/*` package: what `npm install` gives you. Its page carries its family (every
component it ships, on the atomic ladder, and the sets built from it), its changelog and its version.

## Styles

The reference lookup: pages that read their values straight off the installed packages
(Foundations), the icon sets (Interface, Signal), and the guides.

## Classic

The app frame of the small tools and mirror: the app rail beside a page. One component, `AppClassic`, in three steps: **Frame**, **With pages** and **With studio** (`step` `frame`, `pages`, `studio`; named 2026-12-29). App shell, App hub and App studio (`AppShell`, `AppHub`, `AppStudio`) are the old names of the three. [[../04-compositions/16-app-anatomy|App anatomy]]

## Chassis

The frame fxr, Folio, chess and record stand in: Home, its rail, the switcher, the two rails, the dock and the windows (named 2026-12-15). A word for docs and speech; nothing in the code carries it. [[../04-compositions/29-chassis|Chassis]]

## Kolbox

A Style, as Default is: values only, set by `data-theme-variant="kolbox"`. Never a layout and never a system; the layout is the Chassis. [[../04-compositions/26-kolbox-system|Kolbox style]]

## App layers

The words for how an app is built, from the bottom (law:
[[../04-compositions/16-app-anatomy|app anatomy]]).

| Layer | Is |
|---|---|
| Engine | plain JS, no UI: parse, index, rank |
| Shell | the frame: the rail, the layout root, the nav keys, the phone bar |
| Hub | the standard pages around the work: Home, Settings, the `S` sheet |
| Studio | the Hub plus Library, Create, Use |
| Catalog | the filter-and-cards page |
| Tool | the work itself |
| Fixture | fake data the apps run on |

## Records

What work leaves behind: the **phase log** (every run, phases, decisions, the plan) and **open
questions** (visual calls laid out side by side, one round per page).
