import { useState } from 'react'
import { LED } from '@kolkrabbi/kol-hardware'

const COLORS = ['red', 'yellow', 'green', 'blue', 'white']

export default function LedBasic() {
  const [on, setOn] = useState(['red', 'green'])
  const flip = (c) => setOn((list) => (list.includes(c) ? list.filter((x) => x !== c) : [...list, c]))
  return (
    <div className="flex items-center gap-6 rounded-(--kol-radius-8) bg-ui-field px-8 py-6">
      {COLORS.map((c) => <LED key={c} size="md" color={c} active={on.includes(c)} onClick={() => flip(c)} />)}
    </div>
  )
}
