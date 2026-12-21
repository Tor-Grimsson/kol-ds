import { useState } from 'react'
import { Button, Toggle } from '@kolkrabbi/kol-component'

const GLYPHS = {
  dot: <circle cx="8" cy="8" r="4" fill="currentColor" />,
  ring: <circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />,
}
const RegistryIcon = ({ name, size = 16, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" {...rest}>{GLYPHS[name]}</svg>
)

export default function ButtonPressedPreview() {
  const [pressed, setPressed] = useState(true)
  return (
    <>
      <Toggle icon="rectangle" pressed={pressed} onChange={setPressed} label="Rectangle tool" />
      <Toggle pressed={pressed} onChange={setPressed}>Toggle</Toggle>
      <Button iconLeft="ring" iconComponent={RegistryIcon}>Custom registry</Button>
      <Button variant="ghost" iconOnly="dot" iconComponent={RegistryIcon} aria-label="Dot tool" />
    </>
  )
}
