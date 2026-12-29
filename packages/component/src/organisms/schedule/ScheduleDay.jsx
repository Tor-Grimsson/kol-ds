import ScheduleHours from './ScheduleHours.jsx'

export default function ScheduleDay({ day, onSelect, running, runningLabel, empty, ...rest }) {
  return <ScheduleHours {...rest} start={day} count={1} />
}
