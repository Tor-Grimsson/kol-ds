
import { KINDS, DEFAULT_KINDS } from '@kolkrabbi/kol-component/utilities/mediaKinds'

export const ALL_KINDS = [...KINDS, 'segments', 'system']

export const BASE = {
  kinds: [...DEFAULT_KINDS],
  flat: false,
  groupVariants: true,
  foldSegments: true,
  pageSize: 200,
  videoPreview: 'autoload',
  layout: 'list',
  folderView: 'columns',
  stackView: 'list',
  sortBy: 'name',
  sortDir: 'asc',
  columnHeight: 'fill',
  columnWidths: {},
}

export const DEFAULTS = {
  r2: {
    ...BASE,
    groupVariants: false,
    foldSegments: true,
    pageSize: 500,
    sortBy: 'date',
    sortDir: 'desc',
  },
  b2: {
    ...BASE,
    groupVariants: true,
    foldSegments: true,
  },
}
