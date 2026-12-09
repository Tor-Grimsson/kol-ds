import Avatar from '../atoms/Avatar.jsx'

/**
 * MobileNotification — One entry of a phone's activity. kol-fxr's MobileNotification (lifted 2026-12-09): who (Avatar xs)
 * beside their name (15 / 18 semibold) and the date (13 / 16, muted), over what happened (13 / 16); 12 between the
 * picture and the words, 4 between the lines.
 *
 * @param {string} [initial]
 * @param {string} [picture]  the Avatar's
 * @param {ReactNode} who
 * @param {ReactNode} when
 * @param {ReactNode} what
 */
export default function MobileNotification({ initial, picture, who, when, what }) {
  return (
    <div className="flex items-start gap-3 font-[family-name:var(--kol-font-family-sans)]" data-mobile-notification>
      <Avatar size="xs" initial={initial} src={picture ?? undefined} />
      <div className="flex flex-col gap-1 whitespace-nowrap">
        <div className="flex items-start gap-2">
          <span className="text-[15px] leading-[18px] font-semibold text-surface-on-primary">{who}</span>
          <span className="text-[13px] leading-[16px] text-oq-64">{when}</span>
        </div>
        <span className="text-[13px] leading-[16px] text-surface-on-primary">{what}</span>
      </div>
    </div>
  )
}
