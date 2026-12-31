const photo = (key, name, size, day) => ({ key, size, uploaded: `2026-12-${day}T10:00:00Z`, contentType: 'image/jpeg', src: `/samples/photos/${name}.jpg` })
const FILES = {
  site: [
    photo('harbour/dawn.jpg', 'tt-02', 356880, '04'),
    photo('harbour/harbour.jpg', 'tt-01', 398407, '02'),
    photo('harbour/quay.jpg', 'tt-05', 405300, '09'),
    photo('people/market.jpg', 'torg-thg-08', 16189, '11'),
    photo('people/square.jpg', 'torg-thg-02', 12330, '12'),
    { key: 'film/softforms.mp4', size: 253748, uploaded: '2026-12-16T10:00:00Z', contentType: 'video/mp4', src: '/samples/media/softforms.mp4' },
    { key: 'film/softforms.jpg', size: 65227, uploaded: '2026-12-16T10:00:00Z', contentType: 'image/jpeg', src: '/samples/media/softforms-poster.jpg' },
    { key: 'casino.mp3', size: 293967, uploaded: '2026-12-15T10:00:00Z', contentType: 'audio/mpeg', src: '/samples/media/casino.mp3' },
    photo('shore.jpg', 'tt-04', 409512, '20'),
  ],
  archive: [photo('2025/ridge.jpg', 'tt-03', 368135, '01'), photo('2025/small-room.jpg', 'tt-06', 379276, '01')],
}

/** A media client: two buckets of sample files. Yours lists a real bucket. */
export const mediaClient = {
  buckets: () => [{ id: 'site', label: 'Site' }, { id: 'archive', label: 'Archive' }],
  listMedia: async (prefix = '', { bucket = 'site' } = {}) => FILES[bucket].filter((f) => f.key.startsWith(prefix)),
  mediaUrl: (key, bucket = 'site') => FILES[bucket].find((f) => f.key === key)?.src ?? key,
}
