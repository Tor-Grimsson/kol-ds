/**
 * Skeleton — A soft shape that stands in for something still loading.
 *
 * @param {string} [className]  its size and shape, such as `h-4 w-40` or `size-10 rounded-full`
 * @param {Object} [style]
 */
export default function Skeleton({ className = '', ...rest }) {
  return <div aria-hidden="true" className={`kol-skeleton rounded-[var(--kol-radius-4)] bg-(--kol-fg-12) motion-safe:animate-[kol-pulse_1.6s_ease-in-out_infinite] ${className}`.trim()} {...rest} />
}
