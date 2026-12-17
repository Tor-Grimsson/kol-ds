import { DocHeader } from '@kolkrabbi/kol-workshop'

/** A page with nothing on it yet. */
export default function EmptyPage({ name }) {
  return <div className="mx-auto w-full max-w-[640px]"><DocHeader title={name} /></div>
}
