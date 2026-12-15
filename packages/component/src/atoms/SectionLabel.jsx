import { IconLoader } from '@kolkrabbi/kol-icons'

/**
 * SectionLabel — A section's name with its arrow.
 *
 * @param {ReactNode} text
 * @param {'sm'|'md'|'lg'} [size='md']  the default look's size
 * @param {string}   [className]
 */
export default function SectionLabel({
  text,
  size = 'md',
  className = ''
}) {
  const sizeConfig = {
    sm: {
      height: 'h-4',
      iconSize: 16,
      textClass: 'kol-helper-14'
    },
    md: {
      height: 'h-5',
      iconSize: 24,
      textClass: 'kol-helper-20'
    },
    lg: {
      height: 'h-8',
      iconSize: 40,
      textClass: 'kol-sans-heading-03'
    }
  }

  const config = sizeConfig[size] || sizeConfig.md

  return (
    <div className={`section-label-wrapper flex flex-row items-center gap-1 overflow-visible ${config.height} ${className}`}>
      <p className={`${config.textClass} text-auto`}>{text}</p>
      <span
        className="icon-swap-container"
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: `${config.iconSize}px`,
          height: `${config.iconSize}px`,
          overflow: 'hidden'
        }}
      >
        <IconLoader
          name="arrow-downright"
          size={config.iconSize}
          className="icon-default"
          style={{ position: 'absolute' }}
        />
        <IconLoader
          name="arrow-downright"
          size={config.iconSize}
          className="icon-hover"
          style={{ position: 'absolute' }}
        />
      </span>
    </div>
  )
}
