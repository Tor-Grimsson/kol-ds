import { Button } from '@kolkrabbi/kol-component'

export const variants = ['default', 'accent', 'danger', 'nav']
export const tones = ['default', 'primary', 'secondary', 'inverted', 'outline', 'ghost', 'sunken', 'danger']
export const sizes = ['md', 'xs', 'sm', 'lg']
export const picker = 'multi'

export default function ButtonPreview({ variant = 'default', tone = 'default', size = 'md' }) {
  const p = { variant: variant === 'default' ? undefined : variant, tone, size }
  return <Button {...p}>Button</Button>
}

export function examples({ variant = 'default', tone = 'default', size = 'md' }) {
  const p = { variant: variant === 'default' ? undefined : variant, tone, size }
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Button {...p} iconLeft="plus">With icon</Button>
      <Button {...p} iconOnly="settings-01" />
      <Button {...p} disabled>Disabled</Button>
      <Button {...p} radius="full" iconLeft="plus">Pill</Button>
      <div className="flex w-56 flex-col gap-2">
        <Button variant="field" size={size} iconComponent={<span className="size-4 rounded-[var(--kol-radius-2)] bg-[linear-gradient(90deg,#ffcf33,#3366ff)]" />} pressed>Linear</Button>
        <Button variant="field" size={size} iconComponent={<span className="size-4 rounded-[var(--kol-radius-2)] bg-[#3366ff]" />} muted>3366FF</Button>
      </div>
    </div>
  )
}

export function Card() {
  return <Button variant="secondary">Button</Button>
}
