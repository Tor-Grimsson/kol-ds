import { C, Frame, Muted, Section, Title } from '../src/Page.jsx'
import { Api, NotesSection, Options as OptionsTable, Quickstart, Recipes } from '../src/sections.jsx'
import { Capabilities, Defaults, History, Hotkey } from './live.jsx'

const VERSION = chrome.runtime.getManifest().version
const GROUPS = [{ label: 'settings', items: ['quickstart', 'api', 'options', 'defaults', 'hotkey', 'capabilities', 'recipes', 'history', 'notes'].map((id) => ({ label: id, id })) }]
const MARK = '> '

export default function Options() {
  return (
    <Frame version={VERSION} groups={GROUPS}>
      <Title line="skinless tab recording, driven from the devtools console.">vcap</Title>
      <Quickstart mark={MARK} />
      <Api mark={MARK} />
      <OptionsTable mark={MARK} />
      <Section id="defaults" mark={MARK}>
        <Muted>applied to every <C>vcap.start()</C> call that omits these options. per-page overrides via <C>vcap.config()</C> still apply on top.</Muted>
        <Defaults />
      </Section>
      <Section id="hotkey" mark={MARK}><div className="flex flex-col gap-2"><Hotkey /></div></Section>
      <Section id="capabilities" mark={MARK}>
        <Muted>what your browser supports right now.</Muted>
        <Capabilities />
      </Section>
      <Recipes mark={MARK} />
      <Section id="history" mark={MARK}>
        <Muted>last 50 recordings. stored locally, never transmitted.</Muted>
        <div className="flex flex-col"><History /></div>
      </Section>
      <NotesSection mark={MARK} site={false} />
    </Frame>
  )
}
