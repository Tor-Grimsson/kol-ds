/** A list kept in a store under one key: `{ read(), write(list) }`. Without a store it is not kept. */
export const createKept = (store, key, max = 20) => ({
  read: () => {
    try {
      const list = JSON.parse(store?.getItem(key) ?? '[]')
      return Array.isArray(list) ? list : []
    } catch {
      return []
    }
  },
  write: (list) => {
    const kept = list.slice(0, max)
    try { store?.setItem(key, JSON.stringify(kept)) } catch { return kept }
    return kept
  },
})
