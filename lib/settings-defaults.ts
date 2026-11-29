// File: lib/settings-defaults.ts
export interface AdPlacement {
  id: string;
  name: string;
  placement: 'header' | 'above_grid' | 'in_grid' | 'footer' | 'sidebar';
  dimension: 'responsive' | '728x90' | '300x250' | '336x280' | '320x100' | '300x600';
  code: string;
  enabled: boolean;
  notes?: string;
}

export interface SiteSettings {
  siteName: string;
  domainName: string;
  downloadCounterSeconds: number;
  downloadPreparingText: string;
  downloadSuccessText: string;
  announcementEnabled: boolean;
  announcementText: string;
  announcementLink?: string;
  customHeadCode?: string;
  adsTxtContent: string;
  consentModeEnabled: boolean;
  googleSiteVerification: string;
  bingSiteVerification: string;
  ads: AdPlacement[];
}

export const DEFAULT_SETTINGS: SiteSettings = {
  siteName: 'Tik Profiles Viewer',
  domainName: 'TikProfilesViewer.com',
  downloadCounterSeconds: 5,
  downloadPreparingText: 'Preparing clean HD video stream in background...',
  downloadSuccessText: 'Your download is ready! Starting download...',
  announcementEnabled: false,
  announcementText: 'New: High-speed HD Video and MP3 Audio Downloader without watermarks.',
  announcementLink: '/tiktok-video-downloader',
  customHeadCode: '',
  adsTxtContent: '',
  consentModeEnabled: true,
  googleSiteVerification: '',
  bingSiteVerification: '',
  ads: [
    {
      id: 'ad-header-1',
      name: 'Header Top Leaderboard',
      placement: 'header',
      dimension: '728x90',
      code: '',
      enabled: false,
      notes: 'Displayed below navigation on tool and directory pages.',
    },
    {
      id: 'ad-above-grid-1',
      name: 'Above Videos Grid Banner',
      placement: 'above_grid',
      dimension: 'responsive',
      code: '',
      enabled: false,
      notes: 'Placed above the TikTok videos grid when profile results load.',
    },
    {
      id: 'ad-footer-1',
      name: 'Footer Leaderboard Banner',
      placement: 'footer',
      dimension: '728x90',
      code: '',
      enabled: false,
      notes: 'Placed directly above the main footer columns.',
    },
    {
      id: 'ad-sidebar-1',
      name: 'Sidebar Rectangle Banner',
      placement: 'sidebar',
      dimension: '300x250',
      code: '',
      enabled: false,
      notes: 'Optional sidebar slot for desktop layouts.',
    },
  ],
};

const VALID_PLACEMENTS = new Set<AdPlacement['placement']>([
  'header',
  'above_grid',
  'in_grid',
  'footer',
  'sidebar',
]);

const VALID_DIMENSIONS = new Set<AdPlacement['dimension']>([
  'responsive',
  '728x90',
  '300x250',
  '336x280',
  '320x100',
  '300x600',
]);

const VERIFICATION_TOKEN_REGEX = /^[a-zA-Z0-9._=-]{4,128}$/;

export function sanitizeVerificationCode(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';

  let candidate = trimmed;
  if (trimmed.startsWith('<')) {
    const contentMatch = trimmed.match(/\bcontent\s*=\s*["']([^"']+)["']/i);
    candidate = contentMatch?.[1]?.trim() || '';
  }

  if (!candidate || !VERIFICATION_TOKEN_REGEX.test(candidate)) {
    return '';
  }

  return candidate;
}

export function sanitizeAdsTxtContent(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const normalized = raw
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .slice(0, 12000);

  const cleanLines = normalized
    .split('\n')
    .slice(0, 200)
    .map((line) =>
      line
        .replace(/[<>]/g, '')
        .replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '')
        .trimEnd()
    );

  return cleanLines.join('\n').trim();
}

export function hasActiveAdSlots(settings: SiteSettings): boolean {
  return (
    Array.isArray(settings.ads) &&
    settings.ads.some(
      (ad) =>
        Boolean(ad) &&
        ad.enabled &&
        typeof ad.code === 'string' &&
        ad.code.trim().length > 0 &&
        !ad.code.includes('ad-placeholder')
    )
  );
}

export function sanitizeSiteSettings(input: unknown): SiteSettings {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return DEFAULT_SETTINGS;
  }

  const raw = input as Record<string, unknown>;
  const rawSeconds =
    typeof raw.downloadCounterSeconds === 'number'
      ? raw.downloadCounterSeconds
      : Number(raw.downloadCounterSeconds);
  const downloadCounterSeconds =
    Number.isFinite(rawSeconds) && rawSeconds >= 1 && rawSeconds <= 30
      ? Math.round(rawSeconds)
      : DEFAULT_SETTINGS.downloadCounterSeconds;

  const ads: AdPlacement[] = Array.isArray(raw.ads)
    ? raw.ads
        .filter((item): item is Record<string, unknown> => {
          if (!item || typeof item !== 'object' || Array.isArray(item)) return false;
          const placement = String(item.placement || '');
          return placement !== 'modal';
        })
        .slice(0, 25)
        .map((ad, idx) => {
          const placementRaw = String(ad.placement || 'header') as AdPlacement['placement'];
          const dimensionRaw = String(ad.dimension || 'responsive') as AdPlacement['dimension'];
          const code = typeof ad.code === 'string' ? ad.code.slice(0, 12000) : '';
          const isPlaceholder = code.includes('ad-placeholder');

          return {
            id:
              typeof ad.id === 'string' && ad.id.trim()
                ? ad.id.trim().slice(0, 64)
                : `ad-${idx + 1}`,
            name:
              typeof ad.name === 'string' && ad.name.trim()
                ? ad.name.trim().slice(0, 100)
                : `Ad Slot ${idx + 1}`,
            placement: VALID_PLACEMENTS.has(placementRaw) ? placementRaw : 'header',
            dimension: VALID_DIMENSIONS.has(dimensionRaw) ? dimensionRaw : 'responsive',
            code: isPlaceholder ? '' : code,
            enabled: isPlaceholder ? false : Boolean(ad.enabled),
            notes: typeof ad.notes === 'string' ? ad.notes.slice(0, 300) : '',
          };
        })
    : DEFAULT_SETTINGS.ads;

  return {
    siteName:
      typeof raw.siteName === 'string' && raw.siteName.trim()
        ? raw.siteName.trim().slice(0, 100)
        : DEFAULT_SETTINGS.siteName,
    domainName:
      typeof raw.domainName === 'string' && raw.domainName.trim()
        ? raw.domainName.trim().slice(0, 120)
        : DEFAULT_SETTINGS.domainName,
    downloadCounterSeconds,
    downloadPreparingText:
      typeof raw.downloadPreparingText === 'string' && raw.downloadPreparingText.trim()
        ? raw.downloadPreparingText.trim().slice(0, 280)
        : DEFAULT_SETTINGS.downloadPreparingText,
    downloadSuccessText:
      typeof raw.downloadSuccessText === 'string' && raw.downloadSuccessText.trim()
        ? raw.downloadSuccessText.trim().slice(0, 280)
        : DEFAULT_SETTINGS.downloadSuccessText,
    announcementEnabled: Boolean(raw.announcementEnabled),
    announcementText:
      typeof raw.announcementText === 'string'
        ? raw.announcementText.slice(0, 280)
        : DEFAULT_SETTINGS.announcementText,
    announcementLink:
      typeof raw.announcementLink === 'string'
        ? raw.announcementLink.slice(0, 200)
        : DEFAULT_SETTINGS.announcementLink,
    customHeadCode:
      typeof raw.customHeadCode === 'string' ? raw.customHeadCode.slice(0, 16000) : '',
    adsTxtContent: sanitizeAdsTxtContent(raw.adsTxtContent),
    consentModeEnabled:
      typeof raw.consentModeEnabled === 'boolean'
        ? raw.consentModeEnabled
        : DEFAULT_SETTINGS.consentModeEnabled,
    googleSiteVerification: sanitizeVerificationCode(raw.googleSiteVerification),
    bingSiteVerification: sanitizeVerificationCode(raw.bingSiteVerification),
    ads,
  };
}

export function validateSiteSettingsInput(input: unknown): {
  valid: boolean;
  error?: string;
  settings?: SiteSettings;
} {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return {
      valid: false,
      error: 'Settings payload must be a valid JSON object.',
    };
  }

  const raw = input as Record<string, unknown>;

  if (raw.ads !== undefined && !Array.isArray(raw.ads)) {
    return {
      valid: false,
      error: 'Ad placements field must be an array.',
    };
  }

  if (Array.isArray(raw.ads)) {
    for (const item of raw.ads) {
      if (item && typeof item === 'object' && !Array.isArray(item)) {
        const placement = String((item as Record<string, unknown>).placement || '');
        if (placement === 'modal') {
          return {
            valid: false,
            error: 'Modal ad placement is disabled for AdSense policy compliance.',
          };
        }
      }
    }
  }

  if (
    typeof raw.googleSiteVerification === 'string' &&
    raw.googleSiteVerification.trim() &&
    !sanitizeVerificationCode(raw.googleSiteVerification)
  ) {
    return {
      valid: false,
      error: 'Invalid Google Site Verification token or meta tag.',
    };
  }

  if (
    typeof raw.bingSiteVerification === 'string' &&
    raw.bingSiteVerification.trim() &&
    !sanitizeVerificationCode(raw.bingSiteVerification)
  ) {
    return {
      valid: false,
      error: 'Invalid Bing Webmaster Verification token or meta tag.',
    };
  }

  return {
    valid: true,
    settings: sanitizeSiteSettings(raw),
  };
}