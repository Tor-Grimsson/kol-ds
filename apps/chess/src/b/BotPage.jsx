import BotBody from '../play/BotPage.jsx'
import PageHeader from './PageHeader'

export default function BotPage() {
  return (
    <div className="kol-page flex flex-col gap-14">
      <PageHeader title="How the bot works" meta={<span className="kol-mono-14 text-fg-64">a policy network trained on 27,200 games</span>} />
      <BotBody />
    </div>
  )
}
