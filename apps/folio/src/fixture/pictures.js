const URLS = import.meta.glob('./pictures/**/*.{jpg,png,svg,pdf,mp4,mp3}', { query: '?url', import: 'default', eager: true })

export const PICTURES = Object.fromEntries(Object.entries(URLS).map(([path, url]) => [path.replace('./pictures/', ''), url]))
export const pictureUrl = (key) => PICTURES[key] ?? key
export const withPictures = (source) => source.replace(/pictures:([\w./-]+)/g, (all, key) => PICTURES[key] ?? all)
