import { DocsCopyPage, DocsHome } from '@kolkrabbi/kol-shell'

/* A docs site's front page (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.9): the title, a line, search, then each section's cards */
const items = [{ href: '#', title: 'Home', line: 'Every file you make, in one library.', icon: 'home' }, { href: '#', title: 'Labs', line: 'One generator or effect.', icon: 'sparkles' }]

export default function DocsHomePreview() {
  return (
    <div className="flex flex-col gap-4">
      <DocsHome title="app" line="How the app works and how to use it." onSearch={() => {}} sections={[{ id: 'screens', label: 'Screens', items }]} />
      {/* the Copy page key a doc's page carries in ReaderPage's aside */}
      <DocsCopyPage markdown="# app" />
    </div>
  )
}
