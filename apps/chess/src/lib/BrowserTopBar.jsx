import { Breadcrumb, Button } from '@kolkrabbi/kol-component'

export default function BrowserTopBar({ crumbs = [], lead, nav, actions }) {
  return (
    <header className={`flex h-[49px] shrink-0 items-center gap-4 ${nav ? 'pl-5' : 'pl-8'} pr-8 max-md:order-first max-md:gap-2 max-md:px-4`} data-browser-top-bar>
      {lead}
      <div className="flex min-w-0 flex-1 items-center gap-2">
        {nav && (
          <div className="flex shrink-0 items-center" data-browser-nav>
            <Button size="sm" iconOnly="chevron-left" iconSize={12} aria-label="Back" disabled={!nav.back} onClick={nav.back} />
            <Button size="sm" iconOnly="chevron-right" iconSize={12} aria-label="Forward" disabled={!nav.forward} onClick={nav.forward} />
          </div>
        )}
        <Breadcrumb size="lg" items={crumbs} className="flex-1" />
      </div>
      <div className="flex shrink-0 items-center gap-2">{actions}</div>
    </header>
  )
}
