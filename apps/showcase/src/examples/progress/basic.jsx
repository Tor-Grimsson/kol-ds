import { useEffect, useState } from 'react'
import { Progress } from '@kolkrabbi/kol-component'

export default function ProgressBasic() {
  const [value, setValue] = useState(13)
  useEffect(() => {
    const t = setTimeout(() => setValue(66), 500)
    return () => clearTimeout(t)
  }, [])
  return <Progress value={value} ariaLabel="Upload" className="w-full max-w-xs" />
}
