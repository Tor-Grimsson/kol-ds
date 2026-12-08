import { ReadingContinue } from '@kolkrabbi/kol-component'

export const stage = 'md'

/* a stand-in jacket — the consumer brings the real cover */
const Cover = () => <div className="h-[132px] w-[94px] shrink-0 bg-[#a9c3d9]" />

/* a book partway through, and the way back in */
export default function ReadingContinuePreview() {
  return (
    <ReadingContinue className="w-full" media={<Cover />} eyebrow="The third interlude" title="The Waves" meta="Virginia Woolf"
      progress={42} progressLabel="Page 125 of 297" onResume={() => {}} note="Last read 2 hours ago" />
  )
}
