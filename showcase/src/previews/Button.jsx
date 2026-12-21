import { Button, RailFieldButton } from '@kolkrabbi/kol-component'

export const variants = ['default', 'primary', 'secondary', 'inverse', 'accent', 'outline', 'ghost', 'danger', 'text']
export const sizes = ['md', 'xs', 'sm', 'lg']
export const picker = 'multi'

export default function ButtonPreview({ variant = 'default', size = 'md' }) {
  const p = { variant: variant === 'default' ? undefined : variant, size }
  return <Button {...p}>Button</Button>
}

export function examples({ variant = 'default', size = 'md' }) {
  const p = { variant: variant === 'default' ? undefined : variant, size }
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Button {...p} iconLeft="plus">With icon</Button>
      <Button {...p} iconOnly="settings-01" />
      <Button {...p} disabled>Disabled</Button>
      <Button {...p} radius="full" iconLeft="plus">Pill</Button>
      <div className="flex w-56 flex-col gap-2">
        <RailFieldButton size={size} icon={<span className="size-4 rounded-[var(--kol-radius-2)] bg-[linear-gradient(90deg,#ffcf33,#3366ff)]" />} pressed>Linear</RailFieldButton>
        <RailFieldButton size={size} icon={<span className="size-4 rounded-[var(--kol-radius-2)] bg-[#3366ff]" />} muted>3366FF</RailFieldButton>
      </div>
    </div>
  )
}

export function Card() {
  return <Button variant="primary">Button</Button>
}
