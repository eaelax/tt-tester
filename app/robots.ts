// File: app/robots.ts
import type { MetadataRoute } from 'next';
import {
  getCanonicalBaseUrl,
  getSeoPageDefinitionById,
} from '@/lib/seo/registry';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getCanonicalBaseUrl();
  const adminDef = getSeoPageDefinitionById('admin');
  const adminPath = adminDef?.path || '/admintiktok';

  const sharedAllow = [
    '/',
    '/_next/static/',
    '/_next/image',
    '/_next/image?*',
    '/assets/',
    '/sitemaps/',
    '/api/og',
    '/api/og?*',
  ];

  const sharedDisallow = ['/api/', adminPath, `/*${adminPath}`, '/*?*'];

  return {
    rules: [
      {
        userAgent: 'Mediapartners-Google',
        allow: '/',
      },
      {
        userAgent: 'Google-Display-Ads-Bot',
        allow: '/',
      },
      {
        userAgent: ['Googlebot', 'Bingbot', 'Applebot', 'DuckDuckBot'],
        allow: sharedAllow,
        disallow: sharedDisallow,
      },
      {
        userAgent: '*',
        allow: sharedAllow,
        disallow: sharedDisallow,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}