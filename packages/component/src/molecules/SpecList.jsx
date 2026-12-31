import { useId } from 'react'
import ButtonBase from '../atoms/ButtonBase.jsx'
import Divider from '../atoms/Divider.jsx'

/**
 * SpecList: Facts as rows of label and value. Facts as rows of a label and its value, with a line between the rows.
 *
 * @param {Array}   items           `{ label, value, onPress }` for each row; with `onPress` the whole row is pressed
 * @param {boolean} [framed=false]  a line over the first row and under the last
 * @param {string}  [className]     extra classes
 */
export default function SpecList({ items = [], framed = false, className = '' }) {
  const id = useId()
  return (
    <>
      {framed && <Divider />}
      <dl className={`py-3 ${className}`.trim()}>
        {items.map((item, index) => (
          <div key={index}>
            <div className={`flex items-center justify-between gap-6 py-3 ${item.onPress ? 'relative' : ''}`.trim()}>
              <dt id={item.onPress && `${id}${index}l`} className="kol-spec-list-label text-meta whitespace-nowrap">{item.label}</dt>
              <dd className="kol-spec-list-value text-right text-body">
                {item.onPress
                  ? <ButtonBase hover={false} id={`${id}${index}v`} aria-labelledby={`${id}${index}l ${id}${index}v`} onClick={item.onPress} className="text-right after:absolute after:inset-0">{item.value}</ButtonBase>
                  : item.value}
              </dd>
            </div>
            {index < items.length - 1 && <Divider />}
          </div>
        ))}
      </dl>
      {framed && <Divider />}
    </>
  )
}
