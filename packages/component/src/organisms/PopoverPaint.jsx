import { useEffect, useState } from 'react'
import PickerFill from './PickerFill.jsx'

const ALL = ['Solid', 'Gradient', 'Pattern', 'Image', 'Video']

/** PopoverPaint — PickerFill that, beside your own button, offers every fill unless told otherwise. */
export default function PopoverPaint(props) {
  const beside = !props.inline && (props.anchor !== undefined || props.open !== undefined)
  return <PickerFill {...props} kinds={props.kinds ?? (beside ? ALL : undefined)} />
}

/** PopoverSolid — PickerFill with a color alone, beside your own button, which keeps the color it shows. */
export function PopoverSolid({ color, opacity = 100, onChange, ...props }) {
  const [shown, setShown] = useState({ value: color, opacity })
  useEffect(() => setShown({ value: color, opacity }), [color, opacity])
  return <PickerFill {...props} open={props.open ?? false} color={shown.value} opacity={shown.opacity} onChange={(v) => { setShown(v); onChange?.(v) }} />
}
