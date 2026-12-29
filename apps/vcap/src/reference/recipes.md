### record a dialog with context

```js
vcap.start('.dialog', { margin: 20, duration: 5000 })
```

### transparent capture of an isolated element

```js
vcap.start('button.primary', {
  isolate: 'hide',
  background: 'transparent',
  stripEffects: true,
  margin: 12
})
```

### quarter-size quick test

```js
vcap.start('.hero', { scale: 0.5, duration: 2000 })
```

### full viewport, manual stop

```js
vcap.start()
```

### pin session defaults (this page only)

```js
vcap.config({ scale: 1, format: 'webm', margin: 16 })
```

### transcode webm → prores 4444 for editing

```bash
ffmpeg -i vcap.webm -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le out.mov
```
