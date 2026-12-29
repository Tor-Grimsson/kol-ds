import { AppLanding } from '@kolkrabbi/kol-shell'
import { IconLoader } from '@kolkrabbi/kol-icons'

export const title = 'Sentence (C)'
export const text = 'The title is the page, with the work set in it. `title` is a list of text and pieces.'
export const fill = true
export const height = 480

const lines = <div className="h-full w-full bg-surface-on-primary text-surface-primary" style={{ backgroundImage: 'repeating-linear-gradient(90deg, currentColor 0 4px, transparent 4px 16px)' }} />
const rings = <div className="h-full w-full bg-accent-primary text-ab-white" style={{ backgroundImage: 'repeating-radial-gradient(circle at 50% 50%, currentColor 0 2px, transparent 2px 12px)' }} />

export default function Example() {
  return (
    <div className="h-[480px] w-full overflow-hidden" style={{ '--kol-landing-h': '800px' }}>
      <div className="[zoom:0.6]">
        <AppLanding variant="sentence" name="Harbour" mark={<IconLoader name="wave" size={32} />}
          title={['Maps', { piece: lines, width: '1.9em' }, ' of the coast, drawn from the tide.', { piece: rings }]}
          lede="A map for every harbour, a table for every day, and the wind over both." note="The demo opens with four harbours."
          headerAction={{ label: 'Sign in', onClick: () => {} }} actions={[{ label: 'Try the demo', primary: true, onClick: () => {} }]} />
      </div>
    </div>
  )
}
