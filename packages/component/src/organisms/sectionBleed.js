export const FULL_BLEED = 'w-screen ml-[calc(50%-50vw)]'
export const NO_BLEED = 'w-full'

export const bleedClass = (fullBleed) => (fullBleed ? FULL_BLEED : NO_BLEED)
