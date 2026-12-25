export const DEFAULT_FPS = 10

/** `{ fps, frames }`, each frame a list of lines; empty frames are dropped. */
export function splitFrames(text) {
  const lines = String(text).replace(/\r\n?/g, '\n').split('\n')
  let fps = DEFAULT_FPS
  const head = lines[0]?.match(/^fps\s+(\d+(?:\.\d+)?)\s*$/i)
  if (head) { fps = Math.max(1, Math.min(30, Number(head[1]))); lines.shift() }
  const frames = [[]]
  for (const line of lines) {
    if (line.trim() === '---') frames.push([])
    else frames[frames.length - 1].push(line)
  }
  const trimmed = frames.map((f) => { const g = [...f]; while (g.length && !g[g.length - 1].trim()) g.pop(); return g })
  return { fps, frames: trimmed.filter((f) => f.some((l) => l.trim())) }
}
