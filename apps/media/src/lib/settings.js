
import { KINDS, DEFAULT_KINDS } from '@kolkrabbi/kol-component/utilities/mediaKinds';

const STORE_KEY = 'kol-r2b2:settings:v3';

export const ALL_KINDS = [...KINDS, 'segments', 'system'];

export const COLUMN_HEIGHT = 'fill';

const BASE = {
  kinds: [...DEFAULT_KINDS],
  flat: false,
  groupVariants: true,
  foldSegments: true,
  pageSize: 200,
  videoPreview: 'poster',
  layout: 'list',
  folderView: 'columns',
  stackView: 'list',
  sortBy: 'name',
  sortDir: 'asc',
  uploadOpen: false,
  columnHeight: COLUMN_HEIGHT,
  columnWidths: {},
  skin: 'default',
};

export const DEFAULTS = {
  r2: {
    ...BASE,
    groupVariants: false,
    foldSegments: false,
    pageSize: 500,
  },
  b2: {
    ...BASE,
    groupVariants: true,
    foldSegments: true,
  },
  b2vault: {
    ...BASE,
    videoPreview: 'none',
    foldSegments: false,
  },
};

function readStore() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
  } catch {
    return {};
  }
}

export function loadSettings(bucketId, skin) {
  const base = DEFAULTS[bucketId] || BASE;
  const store = readStore();
  return { ...base, ...(store[bucketId] || {}), skin: skin ?? store.skin ?? base.skin, columnHeight: COLUMN_HEIGHT, filters: false };
}

export function saveSettings(bucketId, settings) {
  const store = readStore();
  const { skin, ...rest } = settings;
  store[bucketId] = rest;
  store.skin = skin;
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
  } catch {
  }
}

export function resetSettings(bucketId) {
  const store = readStore();
  delete store[bucketId];
  delete store.skin;
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
  } catch {   }
  return { ...(DEFAULTS[bucketId] || BASE) };
}

export function isDefault(bucketId, settings) {
  const base = DEFAULTS[bucketId] || BASE;
  return Object.keys(base).every((k) =>
    Array.isArray(base[k])
      ? base[k].length === settings[k]?.length && base[k].every((v) => settings[k].includes(v))
      : base[k] === settings[k]
  );
}

const UPLOAD_KEY = 'kol-r2b2:upload-choice';
const UPLOAD_DEFAULT = { optimise: true, keepOriginals: true };

export function loadUploadChoice(bucketId) {
  try {
    return { ...UPLOAD_DEFAULT, ...(JSON.parse(localStorage.getItem(UPLOAD_KEY)) || {})[bucketId] };
  } catch {
    return UPLOAD_DEFAULT;
  }
}

export function saveUploadChoice(bucketId, choice) {
  try {
    const store = JSON.parse(localStorage.getItem(UPLOAD_KEY)) || {};
    store[bucketId] = choice;
    localStorage.setItem(UPLOAD_KEY, JSON.stringify(store));
  } catch {   }
}
