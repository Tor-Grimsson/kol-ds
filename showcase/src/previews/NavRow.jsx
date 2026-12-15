import { NavRow } from '@kolkrabbi/kol-component'

export const stage = 'sm'

export default function NavRowPreview() {
  return (
    <div className="flex w-60 flex-col gap-1">
      <NavRow icon="library" label="All books" count={122} selected onClick={() => {}} />
    </div>
  )
}

export function examples() {
  return (
    <div className="flex w-60 flex-col gap-1">
      <NavRow icon="bookmark" label="Continue reading" count={1} onClick={() => {}} />
      <NavRow icon="folder" label="Studio" count={11} onClick={() => {}} />
      <NavRow icon="folder" label="Work" count={28} href="#" />
    </div>
  )
}
