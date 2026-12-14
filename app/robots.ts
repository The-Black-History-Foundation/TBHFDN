import { MetadataRoute } from 'next';
import { absoluteSiteUrl } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/thank-you',
        '/the-gathering-2027/thank-you',
        '/cruise',
        '/pitch',
        '/podcast',
      ],
    },
    sitemap: absoluteSiteUrl('/sitemap.xml'),
  };
}