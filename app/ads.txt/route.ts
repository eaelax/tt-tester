// File: app/ads.txt/route.ts
import { getServerSettings } from '@/lib/server-settings';

export const revalidate = 300;

export async function GET() {
  let content = '';
  let domainName = 'TikProfilesViewer.com';

  try {
    const { settings } = await getServerSettings();
    content = (settings.adsTxtContent || '').trim();
    domainName = (settings.domainName || 'TikProfilesViewer.com').trim();
  } catch {
    content = '';
  }

  const body = content
    ? `${content}\n`
    : `# No ads.txt entries configured for ${domainName}\n`;

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control':
        'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}