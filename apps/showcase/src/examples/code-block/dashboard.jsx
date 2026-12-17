import { CodeBlock } from '@kolkrabbi/kol-component'

export const title = 'A dashboard in text'
export const fill = true

const CODE = `CPU  ███████████░░░░░░░░░  54%   load 2.31 1.98 1.70
MEM  ████████████████░░░░  81%   12.9 of 16.0 GB
DISK █████░░░░░░░░░░░░░░░  24%   118 of 494 GB

PID    NAME          CPU   MEM
4121   node          18.2  1.4G
977    kitty          6.0  310M
2210   nvim           1.1  96M`

export default function CodeBlockDashboard() {
  return <div className="min-w-0 flex-1 self-stretch bg-(--kol-codeblock-bg)"><CodeBlock bare fold={false} filename="status" language="text" code={CODE} /></div>
}
