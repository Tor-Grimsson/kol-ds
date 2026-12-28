---
title: Database look
type: reference
status: active
created: 2026-12-26
updated: 2026-12-28
description: How the database viewer looks inside the Chassis
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[INDEX|Database]]"
  - "[[02-references|References]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[../../04-compositions/30-search-system|Search system]]"
  - "[[../../04-compositions/32-database-system|Database system]]"
---

# Database look

The look inside the Chassis. Every value is one the design system already has.

| Part | Rule | From |
|---|---|---|
| Type | The app's face everywhere. Mono in the query editor and its complete list alone | Postico, Sequel Ace, DataGrip |
| Grid rows | Striped, `--kol-rail-row-h` high, tabular figures | Postico |
| Column heads | The name, with its type small beside it | Sequel Ace |
| Tree | `NavGroup`: the arrow at the row's right end, the rows under it one step in along a 1px line | shadcn's sidebar |
| Types in the tree | One quiet ink, not a colour per type | Postico |
| Ground | The page's, `--kol-surface-secondary`, the one the rail and Games stand on | [[../../04-compositions/29-chassis\|Chassis]] |
| Editor | A field: `Input`'s fill and corners, no line | `Input` |
| Tabs | `TabsDocument size="32"`, as tall as a medium control | none |
| Filter | `Input`, with the search field's panel under it: a row for each column, its type quiet at the right | [[../../04-compositions/30-search-system\|Search system]] |
| Windows | Help and the query search open in the Chassis's window, with its scrim | [[../../04-compositions/29-chassis\|Chassis]] |
| Keys | ⌘K is the Chassis's search. The query search is `Q`, outside the editor | [[../../04-compositions/29-chassis\|Chassis]] |
