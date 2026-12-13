import { revalidateTag } from 'next/cache';
import { CONTENT_TAG } from './content';

/** Make the public site show the latest database content. Call after every admin save. */
export function refreshSite() {
  revalidateTag(CONTENT_TAG);
}
