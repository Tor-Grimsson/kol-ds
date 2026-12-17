import { FunctionPlot } from '@kolkrabbi/kol-component'

export const title = 'Without labels'
export const text = 'Set `labels={false}` for a small plot in a row.'

export default function FunctionPlotNoLabels() {
  return (
    <div className="w-40">
      <FunctionPlot fn={(x) => x * x} labels={false} height={32} />
    </div>
  )
}
