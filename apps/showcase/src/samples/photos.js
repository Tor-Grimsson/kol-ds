const at = (name) => `/samples/photos/${name}.jpg`

export const PHOTOS = [['tt-01', 'Harbour'], ['tt-02', 'Ridge'], ['tt-04', 'Shore'], ['tt-05', 'Quay'], ['torg-thg-02', 'Square'], ['torg-thg-08', 'Market']]
  .map(([id, label]) => ({ id, label, src: at(id) }))
