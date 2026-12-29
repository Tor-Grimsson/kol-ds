### `vcap.start(selector?, options?)`

arm a capture. validates the selector and options, applies isolation/scroll, and stores the pending config. press the hotkey to actually begin recording.\
accepts either `vcap.start('.selector', {…})` or `vcap.start({ selector: '.x', … })`.\
omit `selector` (or pass no args) to record the entire viewport.

### `vcap.stop()`

stop the current recording. equivalent to pressing the hotkey while recording. if auto-stop (`duration`) is set, this isn't needed.

### `vcap.config(options)`

set per-session defaults in the current page. later calls to `vcap.start()` inherit these unless overridden. returns the merged config.

### `vcap.status()`

returns `{ mode: 'idle' | 'armed' | 'recording' }`.

### `vcap.capabilities()`

returns the current browser's encoder support: `{ mp4H264, webmVp9, webmVp8, webmAlpha }`.

### `vcap.help()`

print a compact reference to the console.
