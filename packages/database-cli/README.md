# @kolkrabbi/kol-database-cli

A database viewer in the terminal: the tables, a query and its result.

```sh
npx @kolkrabbi/kol-database-cli shop.db
```

| File | Read with |
|---|---|
| SQLite | The reader built into Node |
| DuckDB, Parquet, CSV, TSV | The `duckdb` command, which you install |
| None given | A small sample |

| Flag | Does |
|---|---|
| `--query "SELECT ..."` | Print one result, tabs between the columns, and exit |
| `--write` | Allow changes. Without it the file opens read only |

A file it cannot open and a refused query print one line and exit 1. The viewer reads the first 10,000 rows of an answer; `--query` prints them all.

## Keys

| Key | Does |
|---|---|
| F1 | Every key |
| Ctrl+R | Run |
| Ctrl+S | Save the query, and again to let it go |
| Tab, or `1` `2` `3` | Move between Tables, Query and Result |
| Q | Search tables, saved queries and history |
| `/` | Filter the rows: words, or `length:>12` for one column |
| S | Sort by the column |
| Enter | Open a table, or look at one row |
| N, X, `,` and `.` | New query, close tab, tab before, tab after |
| T | Show or fold Tables |
| Ctrl+Space | Complete a name |
| Ctrl+C | Quit |

Saved queries and history are in `~/.config/kol-database/queries.json`.

## On a page

```jsx
import { database } from '@kolkrabbi/kol-database-cli/program'
import { TerminalWindow } from '@kolkrabbi/kol-terminal'

const program = database({ adapter })

<TerminalWindow program={program} />
```

`adapter` is the one kol-database takes. Node 22.13 or newer.
