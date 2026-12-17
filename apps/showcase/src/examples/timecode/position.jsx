import { Timecode } from '@kolkrabbi/kol-shell'

export const title = 'Position only'
export const text = 'Leave out `total` for the position alone.'

export default function TimecodePosition() {
  return <Timecode current="00:04:12" />
}
