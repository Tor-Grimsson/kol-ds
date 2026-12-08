/* THE DATA SEAM (plan-2026-12-06-folio-in-kolbox W6.0): kol-website's `lib/api.js` and `lib/client.js`, with the same
 * exports App reads, over apps/media-fixture's in-memory bucket. No fetch behind any of them. The verbs resolve the bucket
 * from module state, as api.js does (one admin, one active bucket); App keeps it in step on every switch. */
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
