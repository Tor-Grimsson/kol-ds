import { Button } from '@kolkrabbi/kol-component'

/* Exporting `variants` puts a picker in the preview toolbar; the active one
 * arrives as the `variant` prop, so every size and shape below re-renders in
 * that variant instead of needing one preview file per variant. */
/* variant is the intent — default (none) · accent · danger · nav; the ground is the tone knob
 * (2026-10-01: the six variants that duplicated tones are deprecated aliases) */
export const variants = ['default', 'accent', 'danger', 'nav']
/* tone and size ride the toolbar too (W19, 2026-09-30 — user: "atom button had dropdown for variant,
 * to atom ne and size, now its back to only variant?"). Tone is the ground and wins over variant.
 */
export const tones = ['default', 'primary', 'secondary', 'inverted', 'outline', 'ghost', 'grey', 'sunken', 'danger']
export const sizes = ['md', 'xs', 'sm', 'lg']
/* the axes as ONE MultiSelect in the toolbar (2026-10-02, the user's preview of it on this page) */
export const picker = 'multi'

export default function ButtonPreview({ variant = 'default', tone = 'default', size = 'md' }) {
  const p = { variant: variant === 'default' ? undefined : variant, tone, size }
  return (
    <>
      <Button {...p}>Button</Button>
      <Button {...p} iconLeft="plus">With icon</Button>
      <Button {...p} iconOnly="settings-01" />
      <Button {...p} disabled>Disabled</Button>
      {/* the pill (2026-12-04): `radius="full"`; kolbox 16 in at each side, Figma's create buttons */}
      <Button {...p} radius="full" iconLeft="plus">Pill</Button>
      {/* variant="field" (2026-12-03): a field-looking button that opens a popover, lit while it is open; `muted` the off look */}
      <div className="flex w-56 flex-col gap-2">
        <Button variant="field" size={size} iconComponent={<span className="size-4 rounded-[var(--kol-radius-2)] bg-[linear-gradient(90deg,#ffcf33,#3366ff)]" />} pressed>Linear</Button>
        <Button variant="field" size={size} iconComponent={<span className="size-4 rounded-[var(--kol-radius-2)] bg-[#3366ff]" />} muted>3366FF</Button>
      </div>
    </>
  )
}

/* Index card: one canonical instance. */
export function Card() {
  return <Button tone="primary">Button</Button>
}
