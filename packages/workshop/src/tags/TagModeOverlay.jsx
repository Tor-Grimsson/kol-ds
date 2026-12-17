import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Button, Tooltip } from '@kolkrabbi/kol-component'
import TagPath from './TagPath.jsx'
import { useTagMode } from './TagModeContext.jsx'
import TagGraph from './TagGraph.jsx'
import RailRow from '../shell/RailRow.jsx'
import { extractDocNumber, cleanTitle } from '@kolkrabbi/kol-markdown'
import { matchSearchItems } from '@kolkrabbi/kol-search'
import { buildTagCounts } from '@kolkrabbi/kol-markdown'

/**
 * TagModeOverlay - the committed RESULTS view: documents that match, with tags
 * as a facet over them. It was a tag browser that forgot the query.
 *
 * ONE SEARCH (user ruling 2026-08-01: "search SHOULD be ONE system not 2").
 * This component owned a second one - a raw `Input` plus
 * `tag.toLowerCase().includes(q)` in a useMemo - over a corpus the shell's own
 * index already covered. Two matchers, two behaviours, and this one never
 * called the engine's `matchSearchItems` at all. Deleted rather than aligned:
 * tags are rows in the shell search index now, so the one modal finds them
 * like it finds everything else.
 *
 * `view` comes from the CONTEXT, not local state - the rail's "Graph view" row
 * has to say which mode it wants before this component exists.
 *
 * IT NOW READS `text` (TagModeOverlayIgnoresQuery, kol-website 2026-08-31).
 * Pressing return set `expanded`, ShellLayout swapped its body for this
 * component, and this component consulted `activeTags` and nothing else — so a
 * typed query was replaced by the COMPLETE UNFILTERED TAG CENSUS and zero
 * document rows, by construction. Searching `rf` listed
 * `project/kol-monorepo 85`, `domain/design-system 13` … not one of which
 * contains `rf`. The engine was never the problem: `matchSearchItems` already
 * spans label / tags / headings / keywords, and ShellLayout was computing
 * exactly that. The expanded view simply threw it away.
 *
 * ONE MATCHER (the 2026-08-01 ruling, still): this reuses `matchSearchItems`
 * rather than adding a second predicate, so committed and uncommitted results
 * rank identically. `text` and `activeTags` are two facets of one query.
 */
const TagModeOverlay = () => {
  const { activeTags, activeTag, toggleTag, clearTags, closeTagMode, inventory, docHref, tagHref, view, setView, text } = useTagMode()

  const query = (text || '').trim()

  const filteredDocs = useMemo(() => {
    const tagged = activeTags.length === 0
      ? inventory
      : inventory.filter((d) => Array.isArray(d.metadata?.tags) && activeTags.every((t) => d.metadata.tags.includes(t)))
    if (!query) return activeTags.length === 0 ? [] : tagged
    const matched = matchSearchItems(
      tagged.map((d) => ({
        ...d,
        label: cleanTitle(d.title, d.id),
        tags: d.metadata?.tags ?? [],
        headings: d.headings ?? d.metadata?.headings ?? [],
        keywords: d.keywords ?? d.metadata?.keywords ?? [],
      })),
      query,
    )
    return matched
  }, [inventory, activeTags, query])

  const hasFilters = activeTags.length > 0 || query.length > 0

  const allTagsWithCount = useMemo(
    () => buildTagCounts(hasFilters ? filteredDocs : inventory),
    [inventory, filteredDocs, hasFilters],
  )

  const visibleTags = useMemo(
    () => allTagsWithCount.filter(({ tag }) => !activeTags.includes(tag)),
    [allTagsWithCount, activeTags]
  )

  return (
    <div className="flex flex-col gap-4 py-4">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-4">
            {hasFilters && (
              <>
                <div className="flex items-center justify-between pl-5 min-[1600px]:pl-6">
                  <Button variant="secondary" size="xs" onClick={clearTags}>
                    Clear filters
                  </Button>
                </div>
                <div className="border-t border-fg-08 my-4" />
              </>
            )}

            {view === 'graph' ? (
              <div>
                <TagGraph
                  docs={hasFilters ? filteredDocs : inventory}
                  allDocs={inventory}
                  activeTag={activeTag}
                  onTagClick={(tag) => toggleTag(tag)}
                  tagHref={tagHref}
                />
              </div>
            ) : (
              <>
                <div className="flex flex-col">
                  {visibleTags.map(({ tag, count }) => (
                    <RailRow
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      active={activeTags.includes(tag)}
                      trailing={count}
                    >
                      <TagPath tag={tag} />
                    </RailRow>
                  ))}
                  {visibleTags.length === 0 && (
                    <p className="text-fg-48 kol-mono-12 py-4">No tags</p>
                  )}
                </div>

                {hasFilters && filteredDocs.length === 0 && (
                  <p className="text-fg-48 kol-mono-12 py-4 border-t border-fg-08">
                    No documents match{query ? ` “${query}”` : ''}
                  </p>
                )}
                {hasFilters && filteredDocs.length > 0 && (
                  <div className="shell-nav-items pt-4 border-t border-fg-08">
                    {filteredDocs.map((d) => (
                      <RailRow
                        key={d.id}
                        to={d.href ?? docHref(d.id)}
                        trailing={extractDocNumber(d.id)}
                        onNavigate={closeTagMode}
                      >
                        {cleanTitle(d.title, d.id)}
                      </RailRow>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
      </div>
    </div>
  )
}

export default TagModeOverlay
