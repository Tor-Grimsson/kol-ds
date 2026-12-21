import ToolSplit from './ToolSplit.jsx'
import { warnOnce } from '../atoms/buttonOldNames.jsx'

/** ToolRailSlot — The old name of a ToolSplit with no menu. It goes in the next release. */
export default function ToolRailSlot({ kbd, active, ...props }) {
  warnOnce('ToolRailSlot', 'ToolRailSlot is now ToolSplit: active is pressed, kbd is shortcut')
  return <ToolSplit shortcut={kbd} pressed={active} {...props} />
}
