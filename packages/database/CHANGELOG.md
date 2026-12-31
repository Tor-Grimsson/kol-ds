# @kolkrabbi/kol-database

## 0.4.0: 2026-12-30

- CHANGE OF LOOK: the status line is a `StatusBar` at the foot, so the tabs keep the width.
- CHANGE OF LOOK: a column's head is its name only; its type is in a Tooltip on the name.
- CHANGE OF LOOK: the editor is on `CodeBlock`'s surface (`CodeCell` at `sm`).

## 0.3.1: 2026-12-29

- The list in the query editor has no line round it, as every menu. Needs kol-theme 0.315.0.

## 0.3.0: 2026-12-28

- `createSession` in `./core`: the viewer's state with no React. `useDatabase` stands on it, and its props and answers are unchanged.
- `./sample`: boats and trips in memory, for an example.
- React and the KOL parts are optional peers, so the core installs alone.

## 0.2.1: 2026-12-28

- `DatabaseEditor`: the picked row in the completion list is `--kol-ui-field-deep`, so it shows on the menu's new ground (the kol-theme release after 0.309.0).

## 0.2.0: 2026-12-27

- BREAKING: `DatabaseLesson` is gone, and with it a group's `lessons` and `body`, an entry's `n` and `body`, `previous` and `next` on what `useDatabase` returns, and the core's `swapTab`. A group is `{ id, label, icon, items: [{ title, sql }] }`, and every entry runs when it is opened. Write a how-to as a page of Docs and open its query with `run`.
- `DatabaseScreen` takes `run`, `{ sql, at }`: each new `at` opens the query once, in a tab of its own.
- The Filter field opens the search field's panel: the result's columns, each with its type, and the last five filters of the tab. A press on a column writes its prefix.
- The filter reads a column: `eco:sicilian`, `rating:>1800`, `>=`, `<`, `<=`, `rating:1800..2000`, and `-eco:french` for the rows without it. Plain words keep the rows they kept.
- New peer `@kolkrabbi/kol-search`, whose `parseQuery` reads it. `gridOf`'s columns carry their `prefix`; the core has `keepFilter`.

## 0.1.0: 2026-12-27

- The viewer stands on the page's ground, the editor is a field with no line, and Schemas draws `NavGroup`.
- The tab strip is `TabsDocument size="32"`.
- The first version: a core with no React (`/core`), the views, and two frames, `DatabaseScreen` and `DatabaseWindow` with `openDatabase()` and `runInDatabase(sql)`.
