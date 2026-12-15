export const MIN_HEIGHTS = {
  full: 'min-h-dvh [--kol-section-h:100dvh]',
  80: 'min-h-[70svh] md:min-h-[80vh] [--kol-section-h:70svh] md:[--kol-section-h:80vh]',
  60: 'min-h-[50svh] md:min-h-[60vh] [--kol-section-h:50svh] md:[--kol-section-h:60vh]',
  40: 'min-h-[35svh] md:min-h-[40vh] [--kol-section-h:35svh] md:[--kol-section-h:40vh]',
}
export const minHeightClass = (height) => MIN_HEIGHTS[height] || height
