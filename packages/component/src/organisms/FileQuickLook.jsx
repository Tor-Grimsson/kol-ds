import MediaViewer from './MediaViewer.jsx'

/* taxonomy-ok: organism — an alias of MediaViewer. */

/**
 * FileQuickLook — Quick Look over a list of files. Quick Look over a list of files: `MediaViewer variant="window"` under its old name, kept so
 * kol-styleguide, record and kol-website keep working (plan-2026-12-06-library-organisms 5.2). Same props:
 * files · index · onIndex · onClose · urlOf · download · meta · actions. The body it had is MediaViewer's window variant
 * now; the old file is in `_local/retired/172-media-window-fold/`.
 */
export default function FileQuickLook(props) {
  return <MediaViewer variant="window" {...props} />
}
