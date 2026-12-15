import { useEffect, useState } from 'react'
import { Button, WindowBaking } from '@kolkrabbi/kol-component'

export const stage = 'md'

export default function WindowBakingPreview() {
  const [done, setDone] = useState(null)
  useEffect(() => {
    if (done == null) return undefined
    if (done >= 90) { setDone(null); return undefined }
    const t = setTimeout(() => setDone(done + 1), 30)
    return () => clearTimeout(t)
  }, [done])
  return (
    <>
      <Button size="sm" onClick={() => setDone(0)}>Bake</Button>
      {done != null && <WindowBaking done={done} total={90} />}
    </>
  )
}
