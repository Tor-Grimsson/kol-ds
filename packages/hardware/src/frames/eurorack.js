
export const HP_PX = 16
export const TOTAL_HP = 104
export const MIN_HP = 2

export const ROW_HEIGHT = {
  '1u': 139,
  '3u': (TOTAL_HP * HP_PX) / 4,
}

export const RAIL_HEIGHT = 14

export const hpToPx = (hp) => hp * HP_PX
