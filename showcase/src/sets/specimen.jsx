import { useMemo } from 'react'
import { Table } from '@kolkrabbi/kol-component'
import {
  SpecimenSheet, SpecimenFooterGroup, SpecimenDisplay, SpecimenFontCard, SpecimenFontSheet, SpecimenRamp,
} from '../specimen/index.js'
import {
  INTER, SPECIAL_GOTHIC, MONO, interTracking, RAMP_TABLE_COLUMNS, rampTableRows, PARTS_COLUMNS, PARTS_ROWS, NOTE,
} from '../demo-data/specimen.js'

export const meta = {
  title: 'Specimen',
  description: 'The six Specimen sheets of Previews',
  category: 'foundry',
  featured: false,
  type: 'reference',
  status: 'active',
  updated: '2026-11-14',
  tags: ['domain/typography', 'pattern/blocks'],
}
export const stage = 'full'

const Notes = () => (
  <SpecimenFooterGroup title="Notes" showTitle={false} notes={[{ label: 'NOTE 1', text: NOTE }, { label: 'NOTE 2', text: NOTE }]} />
)

export default function SpecimenSet() {
  const inter = useMemo(() => ({ ...INTER, tracking: interTracking() }), [])
  const rampRows = useMemo(rampTableRows, [])
  const rampFooter = (
    <>
      <SpecimenFooterGroup title="Size ramp">
        <Table variant="simple" width="column" columns={RAMP_TABLE_COLUMNS} rows={rampRows} />
      </SpecimenFooterGroup>
      <Notes />
    </>
  )
  const rampContent = (
    <>
      <SpecimenDisplay font={inter} />
      <SpecimenRamp font={inter} />
    </>
  )

  return (
    <div className="flex items-start gap-20 overflow-x-auto p-20">
      <SpecimenSheet showContent={false} footer={rampFooter} />
      <div className="flex flex-col gap-20">
        <SpecimenSheet showFooter={false} content={<SpecimenFontCard font={SPECIAL_GOTHIC} />} />
        <SpecimenSheet showFooter={false} content={<SpecimenFontCard ramp font={MONO} />} />
        <SpecimenSheet
          content={<SpecimenFontSheet font={SPECIAL_GOTHIC} faces={[SPECIAL_GOTHIC, INTER]} showFaces />}
          footer={(
            <>
              <SpecimenFooterGroup title="Parts">
                <Table width="column" columns={PARTS_COLUMNS} rows={PARTS_ROWS} />
              </SpecimenFooterGroup>
              <Notes />
            </>
          )}
        />
      </div>
      <SpecimenSheet content={rampContent} footer={rampFooter} />
      <SpecimenSheet content={rampContent} footer={rampFooter} showAside aside={<SpecimenRamp weights font={inter} />} />
      <div data-theme="light" className="w-[1832px] shrink-0 bg-surface-primary">
        <SpecimenRamp font={SPECIAL_GOTHIC} />
      </div>
    </div>
  )
}
