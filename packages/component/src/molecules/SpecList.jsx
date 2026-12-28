import Divider from '../atoms/Divider.jsx'

/**
 * SpecList: Facts as rows of label and value. Facts as rows of a label and its value, with a line between the rows.
 *
 * @param {Array}   items           `{ label, value }` for each row
 * @param {boolean} [framed=false]  a line over the first row and under the last
 * @param {string}  [className]     extra classes
 */
export default function SpecList({ items = [], framed = false, className = '' }) {
  return (
    <>
      {framed && <Divider />}
      <dl className={`py-3 ${className}`.trim()}>
        {items.map((item, index) => (
          <div key={index}>
            <div className="flex items-center justify-between gap-6 py-3">
              <dt className="kol-spec-list-label text-meta whitespace-nowrap">{item.label}</dt>
              <dd className="kol-spec-list-value text-right text-body">{item.value}</dd>
            </div>
            {index < items.length - 1 && <Divider />}
          </div>
        ))}
      </dl>
      {framed && <Divider />}
    </>
  )
}
