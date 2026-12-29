import { useState } from 'react'
import { TabsRow } from '@kolkrabbi/kol-component'
import MobileFileList from './MobileFileList.jsx'
import MobileFilterPress from './MobileFilterPress.jsx'
import PhonePage from './PhonePage.jsx'
import { PhoneButton } from './PhoneTopBar.jsx'

/* taxonomy-ok: organism, an app's whole Files page on mobile */

/**
 * MobileFiles: An app's files on mobile. Tabs under the title, such as My files and Library, over the rows Recents has, dots included.
 *
 * @param {ReactNode} [title='Files']
 * @param {Array}     tabs        `[{ value, label, files, onOpen?, menu?, empty?, controls?, content? }]`: `files` are MobileFileList's; `content` is the app's own list in their place; `controls` is CatalogHome's `{ filters, sort }`, behind one press at the title's right
 * @param {string}    [value]     the tab that is open; unset, the page keeps it
 * @param {Function}  [onChange]  `(value)`
 * @param {Function}  [onBack]    set while a folder is open: an arrow before the title, which is then the folder's name, and no tabs
 * @param {Function}  [onOpen]    `(file)`, for a tab with none of its own
 * @param {Function}  [menu]      `(file) => groups`, what a file's dots open, for a tab with none of its own
 * @param {ReactNode} [end]       at the title's right
 * @param {ReactNode} [under]     between the tabs and the rows, such as a search
 */
export default function MobileFiles({ title = 'Files', tabs = [], onBack, value, onChange, onOpen, menu, end = null, under = null, ...rest }) {
  const [own, setOwn] = useState(tabs[0]?.value)
  const tab = tabs.find((t) => t.value === (value ?? own)) ?? tabs[0]
  return (
    <div className="fixed inset-0 bg-surface-primary" data-mobile-screen data-mobile-files-page {...rest}>
      <PhonePage key={onBack ? `${tab?.value}/${title}` : tab?.value} bleed title={onBack ? <span className="flex min-w-0 items-center gap-3"><PhoneButton icon="arrow-left" ground label="Back" onClick={onBack} /><span className="min-w-0 truncate">{title}</span></span> : title} end={(end || tab?.controls) && <>{end}<MobileFilterPress filters={tab?.controls?.filters} sort={tab?.controls?.sort} /></>}>
        {!onBack && tabs.length > 1 && <div className="px-(--kol-phone-margin) pb-4"><TabsRow variant="text" ariaLabel="Files" tabs={tabs.map((t) => ({ value: t.value, label: t.label }))} value={tab.value} onChange={(v) => { setOwn(v); onChange?.(v) }} className="gap-4" /></div>}
        {under && <div className="px-(--kol-phone-margin) pb-4">{under}</div>}
        {tab && (tab.content ?? <MobileFileList files={tab.files} onOpen={tab.onOpen ?? onOpen} menu={tab.menu ?? menu} empty={tab.empty} />)}
      </PhonePage>
    </div>
  )
}
