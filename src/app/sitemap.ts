import type { MetadataRoute } from 'next';
import { START_PAGE_ADDRESSES, START_PAGE_CHANGED } from '@/lib/content/start-page';

export default function sitemap(): MetadataRoute.Sitemap {
  return [START_PAGE_ADDRESSES.el, START_PAGE_ADDRESSES.en].map((url) => ({
    url,
    lastModified: START_PAGE_CHANGED,
    alternates: { languages: START_PAGE_ADDRESSES },
  }));
}
