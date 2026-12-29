import useMediaQuery from './useMediaQuery.js'

/** MOBILE_QUERY: the one line between the mobile and the desktop layout. A narrow screen, or a tablet held upright. kol-theme's `mobile:` and `desk:` variants carry the same query. */
export const MOBILE_QUERY = '(max-width: 767px), (max-width: 1100px) and (orientation: portrait)'

/**
 * useMobile: Is this the mobile layout. True on a narrow screen and on a tablet held upright, live.
 *
 * Use it where the markup itself changes between the mobile and the desktop layout. A part that only changes size takes
 * kol-theme's `mobile:` and `desk:` variants.
 *
 * @returns {boolean}
 */
export default function useMobile() {
  return useMediaQuery(MOBILE_QUERY)
}
