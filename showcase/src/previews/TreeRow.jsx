import { useState } from 'react'
import { IconToggle, TreeRow } from '@kolkrabbi/kol-component'

export const stage = 'sm'
export const sizes = ['sm', 'xs', 'md', 'lg']

/* one row of a float tree at each size — rest · active · a section with its chevron */
export const variants = ['default', 'list']

export default function TreeRowPreview({ size = 'sm', variant = 'default' }) {
  /* list (kolbox's ListRow, a plain prop since plan-2026-11-29-one-set-fold W5) */
  if (variant === 'list') return (
    <div className="flex w-60 flex-col gap-1">
      {/* `leading`: a control before the name (the type lab's eye), beside the row's button, the name 28 in */}
      <TreeRow list label="Version 1" active leading={<IconToggle size="2xs" icon="eye-on" label="Hide Version 1" pressed onClick={() => {}} />} />
      <TreeRow list label="Page 1" active />
      <TreeRow list label="Page 2" />
      <TreeRow list tree expanded icon="square" label="Group" />
      <TreeRow list tree depth={1} icon="circle" label="Ellipse" active />
      <TreeRow list size="sm" icon="home-01" label="Home" active />
      <TreeRow list size="md" label="Inter 12" />
      <TreeRow list size="lg" icon="search" label="Search files" active />
      {/* a library tree: a shelf with its count and its documents as links, one current */}
      <TreeRow list label="Studio" count={3} expanded onToggle={() => {}} />
      <TreeRow list href="#" label="A Markdown sampler" active />
      <TreeRow list href="#" label="Laying Plans" />
      <TreeRow list label="Self" count={3} expanded={false} onToggle={() => {}} />
    </div>
  )
  const [open, setOpen] = useState(true)
  return (
    <div className="flex w-[256px] flex-col gap-1">
      <TreeRow size={size} icon="home-01" label="Home" onClick={() => {}} />
      <TreeRow size={size} icon="grid" label="Dashboard" expanded={open} onToggle={() => setOpen((v) => !v)} open={open} />
      {open && <TreeRow size={size} depth={1} icon="checklist" label="Tasks" count={5} active onClick={() => {}} />}
      {open && <TreeRow size={size} depth={1} icon="folder" label="Projects" onClick={() => {}} />}
    </div>
  )
}
