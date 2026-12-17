import ToggleGroup from './ToggleGroup.jsx'

/** SegmentedToggle — The old name for `ToggleGroup track`. @deprecated → ToggleGroup track */
export default function SegmentedToggle(props) {
  return <ToggleGroup track={!props.vertical} {...props} />
}
