import { AppLanding } from '@kolkrabbi/kol-shell'
import { IconLoader } from '@kolkrabbi/kol-icons'

export const title = 'Split (D)'
export const text = "The words beside a picture, and the app's screens under them. It is the only one that scrolls, and the one drawn with no `variant`."
export const fill = true
export const height = 480

const screen = (angle) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000"><rect width="1600" height="1000" fill="dimgray"/><g fill="none" stroke="linen" stroke-width="3" transform="rotate(${angle} 800 500)">${Array.from({ length: 24 }, (_, i) => `<circle cx="800" cy="500" r="${20 + i * 18}" stroke-dasharray="${40 + i * 12} 18"/>`).join('')}</g></svg>`)}`

export default function Example() {
  return (
    <div className="h-[480px] w-full overflow-x-hidden overflow-y-auto" style={{ '--kol-landing-h': '800px' }}>
      <div className="[zoom:0.6]">
        <AppLanding variant="split" name="Harbour" mark={<IconLoader name="wave" size={32} />}
          title="Maps of the coast, drawn from the tide." lede="A map for every harbour, a table for every day, and the wind over both."
          note="The demo opens with four harbours." footer="Made by Kolkrabbi." picture={screen(0)}
          headerAction={{ label: 'Sign in', onClick: () => {} }} actions={[{ label: 'Try the demo', primary: true, onClick: () => {} }]}
          stills={[{ label: 'Map', still: screen(30), text: 'One harbour, with its depths.' }, { label: 'Table', still: screen(75), text: 'High and low water, a day a row.' }]} />
      </div>
    </div>
  )
}
