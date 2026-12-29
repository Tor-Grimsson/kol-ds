| name | type | default | notes |
|---|---|---|---|
| `selector` | string \| null | null | css selector. must match exactly one element. null = full viewport. |
| `margin` | number | 0 | css px of surrounding context added to the crop rect. |
| `scale` | 0.5 \| 1 \| 2 | 2 | output px per css px. capped at device dpr (retina = 2). use `1` or `0.5` for smaller files. |
| `duration` | number \| null | null | milliseconds. null = manual stop via hotkey or `vcap.stop()`. |
| `format` | 'auto' \| 'mp4' \| 'webm' | 'auto' | auto picks mp4/h264 when opaque, webm/vp9 when transparent. mp4 has no alpha — transparent recording forces webm. |
| `isolate` | false \| 'hide' \| 'clone' | false | false = record in-context. 'hide' hides other elements via visibility. 'clone' is reserved (falls back to 'hide' in v0.1). |
| `background` | string \| null | null | only valid with `isolate`. `'transparent'` forces webm. otherwise a css color string. |
| `stripEffects` | boolean | false | removes `filter`, `backdrop-filter`, `box-shadow`, `mix-blend-mode` on ancestors of the target. recompose in post. |
| `scrollIntoView` | boolean | true | scrolls the target into the viewport before arming. |
| `filename` | string \| null | null | output filename without extension. null = timestamped. |
