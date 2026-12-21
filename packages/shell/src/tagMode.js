import { createContext, useContext } from 'react'

const noop = () => {}

/** The docs engine's tag search (kol-workshop's `TagModeProvider` fills it). Without one, the shell keeps its own search. */
export const TagModeContext = (globalThis.__KOL_TAGMODE_CONTEXT__ ||= createContext(null))

const NONE = { isProvided: false, isOpen: false, activeTags: [], activeTag: null, view: 'list', text: '', expanded: false, inventory: [], Results: null,
  setView: noop, setText: noop, setExpanded: noop, openTagMode: noop, closeTagMode: noop, toggleTag: noop, removeTag: noop, clearTags: noop, setActiveTag: noop,
  docHref: (id) => `/workshop/docs/${id}`, tagHref: (tag) => `/workshop/design-system/documentation?tag=${encodeURIComponent(tag)}` }

export const useTagMode = () => useContext(TagModeContext) ?? NONE
