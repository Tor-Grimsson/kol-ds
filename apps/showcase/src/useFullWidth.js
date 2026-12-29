import { useContext, useLayoutEffect } from 'react'
import { ShellTocCollapsedContext } from '@kolkrabbi/kol-shell'

/** Folds the right rail while a page that needs the full width is open. */
export default function useFullWidth() {
  const setToc = useContext(ShellTocCollapsedContext)
  useLayoutEffect(() => {
    setToc?.(true)
    return () => setToc?.(false)
  }, [setToc])
}
