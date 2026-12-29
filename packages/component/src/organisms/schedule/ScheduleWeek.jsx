import ScheduleHours from './ScheduleHours.jsx'
import { weekStart } from '../../utilities/calendarDates.js'

export default function ScheduleWeek({ week, running = [], runningLabel = 'Running this week', ...rest }) {
  return (
    <>
      <ScheduleHours {...rest} start={weekStart(week)} count={7} />
      {running.length > 0 && (
        <div className="flex flex-col gap-4 border-t border-ui-line pb-6 pl-[73px] pr-4 pt-6 mobile:pl-[57px] mobile:pr-3">
          <span className="kol-mono-10 uppercase text-body" data-schedule-running>{runningLabel}</span>
          {running.map((r, i) => (
            <div key={i} className="flex h-[92px] items-center gap-4 rounded-(--kol-radius-4) bg-ui-field px-5 mobile:px-4">
              <span className="h-[38px] w-[7px] shrink-0 rounded-[var(--kol-radius-4)] bg-fg-64" />
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="kol-mono-16 truncate text-fg-emphasis">{r.label}</span>
                {r.meta && <span className="kol-mono-10 text-body">{r.meta}</span>}
              </span>
              {r.range && <span className="kol-mono-12 shrink-0 text-body">{r.range}</span>}
            </div>
          ))}
        </div>
      )}
    </>
  )
}
