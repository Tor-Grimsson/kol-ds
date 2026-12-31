/* taxonomy-ok: molecule, a small layout in a palette's own colors */

/**
 * PaletteSpecimen: A small page in a palette's colors. It fills the box it is put in, such as an `Output`.
 *
 * @param {Object} roles  `{ bg, fg, dim, accent, warm }`, each a color
 */
export default function PaletteSpecimen({ roles }) {
  return (
    <span className="flex size-full flex-col justify-between p-5" style={{ background: roles.bg }}>
      <span className="flex flex-col gap-2">
        <span className="text-4xl leading-none" style={{ color: roles.fg }}>Aa</span>
        <span className="h-1 w-3/4 rounded-full" style={{ background: roles.dim }} />
        <span className="h-1 w-1/2 rounded-full" style={{ background: roles.dim }} />
      </span>
      <span className="flex items-end justify-between">
        <span className="h-6 w-20 rounded-[var(--kol-radius-4)]" style={{ background: roles.accent }} />
        <span className="size-6 rounded-full" style={{ background: roles.warm }} />
      </span>
    </span>
  )
}
