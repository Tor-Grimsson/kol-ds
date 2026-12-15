import { createFixtureClient } from 'media-fixture';

export const mediaClient = createFixtureClient();

export const BUCKETS = Object.fromEntries(mediaClient.buckets().map((b) => [b.id, b]));

let activeBucket = 'r2';

export function setBucket(id) {
  if (!BUCKETS[id]) throw new Error(`unknown bucket: ${id}`);
  activeBucket = id;
}

export const publicUrl = (key) => mediaClient.mediaUrl(key, activeBucket);
export const uploadFile = (blob, key) => mediaClient.uploadFile(blob, key, activeBucket);
export const renameObject = (from, to) => mediaClient.renameObject(from, to, activeBucket);
export const deleteObject = (key) => mediaClient.deleteObject(key, activeBucket);
