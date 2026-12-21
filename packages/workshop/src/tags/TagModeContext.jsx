import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { TagModeContext, useTagMode } from '@kolkrabbi/kol-shell'
import TagModeOverlay from './TagModeOverlay.jsx'

/**
 * Default route helpers. These are the ONLY place the old hardcoded workshop
 * routes survive — pass `docHref` / `tagHref` to the provider to point the tag
 * system at your app's routes. Consumers also inject their docs `inventory`
 * here so the overlay + graph stay decoupled from any Vite-glob singleton.
 */
const defaultDocHref = (id) => `/workshop/docs/${id}`
const defaultTagHref = (tag) => `/workshop/design-system/documentation?tag=${encodeURIComponent(tag)}`

export const TagModeProvider = ({
  children,
  inventory = [],
  docHref = defaultDocHref,
  tagHref = defaultTagHref
}) => {
  const [state, setState] = useState({ isOpen: false, activeTags: [], view: 'list', text: '', expanded: false })

  const openTagMode = useCallback((tag = null, { view = 'list', expanded = false } = {}) => {
    setState((prev) => ({
      isOpen: true,
      activeTags: tag ? [tag] : prev.activeTags,
      view,
      text: '',
      expanded: expanded || !!tag,
    }))
  }, [])

  const setText = useCallback((text) => {
    setState((prev) => ({ ...prev, isOpen: true, text }))
  }, [])

  const setExpanded = useCallback((expanded) => {
    setState((prev) => ({ ...prev, expanded }))
  }, [])

  const setView = useCallback((view) => {
    setState((prev) => ({ ...prev, view }))
  }, [])

  const closeTagMode = useCallback(() => {
    setState({ isOpen: false, activeTags: [], view: 'list', text: '', expanded: false })
  }, [])

  const toggleTag = useCallback((tag) => {
    setState((prev) => ({
      ...prev,
      activeTags: prev.activeTags.includes(tag)
        ? prev.activeTags.filter((t) => t !== tag)
        : [...prev.activeTags, tag]
    }))
  }, [])

  const removeTag = useCallback((tag) => {
    setState((prev) => ({
      ...prev,
      activeTags: prev.activeTags.filter((t) => t !== tag)
    }))
  }, [])

  const clearTags = useCallback(() => {
    setState((prev) => ({ ...prev, activeTags: [] }))
  }, [])

  const activeTag = state.activeTags[0] || null

  const setActiveTag = useCallback((tag) => {
    setState((prev) => ({ ...prev, activeTags: tag ? [tag] : [] }))
  }, [])

  const location = useLocation()
  useEffect(() => {
    if (state.isOpen) setState({ isOpen: false, activeTags: [], view: 'list', text: '', expanded: false })
  }, [location.pathname])

  useEffect(() => {
    if (!state.isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeTagMode()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [state.isOpen, closeTagMode])

  const value = useMemo(() => ({
    isProvided: true,
    Results: TagModeOverlay,
    isOpen: state.isOpen,
    activeTags: state.activeTags,
    activeTag,
    view: state.view,
    setView,
    text: state.text,
    setText,
    expanded: state.expanded,
    setExpanded,
    openTagMode,
    closeTagMode,
    toggleTag,
    removeTag,
    clearTags,
    setActiveTag,
    inventory,
    docHref,
    tagHref
  }), [state.isOpen, state.activeTags, state.view, state.text, state.expanded, setView, setText, setExpanded, activeTag, openTagMode, closeTagMode, toggleTag, removeTag, clearTags, setActiveTag, inventory, docHref, tagHref])

  return (
    <TagModeContext.Provider value={value}>
      {children}
    </TagModeContext.Provider>
  )
}

export { useTagMode }

export default TagModeContext
