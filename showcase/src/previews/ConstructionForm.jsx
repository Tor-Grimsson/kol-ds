import { ConstructionAnchor, ConstructionDimension, ConstructionForm, ConstructionFrameLine, ConstructionGuide, ConstructionUnitBlock } from '@kolkrabbi/kol-component'

/* The six construction marks (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.15) on one small sheet: a form in its box,
   the frame lines past it, a guide through it, anchors where the lines meet, its width as a dimension and a clear space.
   The roles are kolbox's, so the sheet carries the skin and Light as fxr's Tuner board does. */
export default function ConstructionFormPreview() {
  return (
    <svg data-theme-variant="kolbox" data-theme="light" viewBox="0 0 320 200" width={320} height={200} className="block bg-(--kol-construction-ground)">
      <ConstructionFrameLine x1={0} y1={40} x2={320} y2={40} />
      <ConstructionFrameLine x1={0} y1={140} x2={320} y2={140} />
      <ConstructionFrameLine x1={100} y1={0} x2={100} y2={200} />
      <ConstructionFrameLine x1={220} y1={0} x2={220} y2={200} />
      <ConstructionUnitBlock x={60} y={40} w={40} h={100} n={40} />
      <ConstructionForm d="M100 140V40h120v40h-70v60z" />
      <ConstructionGuide x1={150} y1={110} x2={220} y2={110} />
      <ConstructionAnchor x={150} y={110} />
      <ConstructionAnchor x={220} y={110} />
      <ConstructionAnchor x={220} y={140} corner />
      <ConstructionDimension x1={100} y1={165} x2={220} y2={165} n={120} />
    </svg>
  )
}
