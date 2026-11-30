// File: components/ConsentBanner.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';
import { useSiteSettings } from '@/lib/settings-store';
import { hasActiveAdSlots } from '@/lib/settings-defaults';

export const OPEN_CONSENT_EVENT = 'tpv:open-consent-preferences';
const CONSENT_STORAGE_KEY = 'tpv_consent_v2';

interface StoredConsent {
  ads: boolean;
  analytics: boolean;
  updatedAt: number;
}

interface ConsentBannerProps {
  initialEnabled: boolean;
  isEeaRegion: boolean;
}

type ConsentWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

function readStoredConsent(): StoredConsent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredConsent>;
    if (typeof parsed.ads === 'boolean' && typeof parsed.analytics === 'boolean') {
      return {
        ads: parsed.ads,
        analytics: parsed.analytics,
        updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
      };
    }
  } catch {
    return null;
  }
  return null;
}

function writeStoredConsent(state: StoredConsent): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

function pushGtagConsent(
  mode: 'default' | 'update',
  state: { ads: boolean; analytics: boolean }
): void {
  const win = window as ConsentWindow;
  win.dataLayer = win.dataLayer || [];
  if (typeof win.gtag !== 'function') {
    win.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      win.dataLayer?.push(arguments);
    };
  }

  const payload: Record<string, string | number> = {
    ad_storage: state.ads ? 'granted' : 'denied',
    ad_user_data: state.ads ? 'granted' : 'denied',
    ad_personalization: state.ads ? 'granted' : 'denied',
    analytics_storage: state.analytics ? 'granted' : 'denied',
  };

  if (mode === 'default') {
    payload.wait_for_update = 500;
  }

  win.gtag('consent', mode, payload);
}

export default function ConsentBanner({
  initialEnabled,
  isEeaRegion,
}: ConsentBannerProps) {
  const { t, localizeHref } = useI18n();
  const [settings] = useSiteSettings();
  const [bannerOpen, setBannerOpen] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [adsAllowed, setAdsAllowed] = useState(false);
  const [analyticsAllowed, setAnalyticsAllowed] = useState(false);
  const defaultInitializedRef = useRef(initialEnabled);

  const liveActive =
    Boolean(settings.consentModeEnabled) && hasActiveAdSlots(settings);
  const isEnabled = initialEnabled || liveActive;

  useEffect(() => {
    if (!isEnabled) return;

    const rafId = window.requestAnimationFrame(() => {
      const saved = readStoredConsent();
      if (saved) {
        setAdsAllowed(saved.ads);
        setAnalyticsAllowed(saved.analytics);
        if (!defaultInitializedRef.current) {
          pushGtagConsent('default', saved);
          defaultInitializedRef.current = true;
        }
        return;
      }

      if (isEeaRegion) {
        if (!defaultInitializedRef.current) {
          pushGtagConsent('default', { ads: false, analytics: false });
          defaultInitializedRef.current = true;
        }
        setAdsAllowed(false);
        setAnalyticsAllowed(false);
        setBannerOpen(true);
      } else {
        if (!defaultInitializedRef.current) {
          pushGtagConsent('default', { ads: true, analytics: true });
          defaultInitializedRef.current = true;
        }
        setAdsAllowed(true);
        setAnalyticsAllowed(true);
      }
    });

    const handleOpenPreferences = () => {
      const saved = readStoredConsent();
      if (saved) {
        setAdsAllowed(saved.ads);
        setAnalyticsAllowed(saved.analytics);
      }
      setShowDetails(true);
      setBannerOpen(true);
    };

    window.addEventListener(OPEN_CONSENT_EVENT, handleOpenPreferences);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener(OPEN_CONSENT_EVENT, handleOpenPreferences);
    };
  }, [isEnabled, isEeaRegion]);

  if (!isEnabled || !bannerOpen) {
    return null;
  }

  const commitConsent = (ads: boolean, analytics: boolean) => {
    const nextState: StoredConsent = {
      ads,
      analytics,
      updatedAt: Date.now(),
    };
    setAdsAllowed(ads);
    setAnalyticsAllowed(analytics);
    writeStoredConsent(nextState);
    defaultInitializedRef.current = true;
    pushGtagConsent('update', nextState);
    setBannerOpen(false);
    setShowDetails(false);
  };

  return (
    <section
      role="region"
      aria-label={t('consent.title')}
      className="fixed bottom-0 inset-x-0 z-50 p-3 sm:p-4 pointer-events-none"
    >
      <div className="pointer-events-auto max-w-4xl mx-auto rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-strong)] shadow-[var(--shadow-workbench)] p-4 sm:p-5 text-[var(--ink-primary)]">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold text-[var(--ink-primary)] leading-snug">
              {t('consent.title')}
            </h2>
            <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] mt-1 leading-relaxed max-w-2xl">
              {t('consent.description')}{' '}
              <Link
                href={localizeHref('/privacy-policy')}
                className="text-[var(--accent-cyan-text)] font-semibold underline underline-offset-2 hover:text-[var(--accent-primary-text)]"
              >
                {t('consent.privacyPolicy')}
              </Link>
              .
            </p>
          </div>

          <button
            type="button"
            onClick={() => setBannerOpen(false)}
            aria-label={t('consent.close')}
            className="w-11 h-11 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] hover:bg-[var(--surface-sunken)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {showDetails && (
          <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="p-3 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[var(--ink-primary)]">
                  {t('consent.necessaryLabel')}
                </span>
                <span className="text-[11px] font-semibold text-[var(--accent-cyan-text)] shrink-0">
                  {t('consent.alwaysOn')}
                </span>
              </div>
              <p className="text-[11px] text-[var(--ink-secondary)] leading-relaxed">
                {t('consent.necessaryDesc')}
              </p>
            </div>

            <label className="p-3 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] flex flex-col justify-between gap-2 cursor-pointer">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[var(--ink-primary)]">
                  {t('consent.analyticsLabel')}
                </span>
                <input
                  type="checkbox"
                  checked={analyticsAllowed}
                  onChange={(e) => setAnalyticsAllowed(e.target.checked)}
                  className="w-5 h-5 accent-[var(--accent-cyan)] cursor-pointer shrink-0"
                />
              </div>
              <p className="text-[11px] text-[var(--ink-secondary)] leading-relaxed">
                {t('consent.analyticsDesc')}
              </p>
            </label>

            <label className="p-3 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] flex flex-col justify-between gap-2 cursor-pointer">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[var(--ink-primary)]">
                  {t('consent.adsLabel')}
                </span>
                <input
                  type="checkbox"
                  checked={adsAllowed}
                  onChange={(e) => setAdsAllowed(e.target.checked)}
                  className="w-5 h-5 accent-[var(--accent-primary)] cursor-pointer shrink-0"
                />
              </div>
              <p className="text-[11px] text-[var(--ink-secondary)] leading-relaxed">
                {t('consent.adsDesc')}
              </p>
            </label>
          </div>
        )}

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setShowDetails((prev) => !prev)}
            className="h-11 px-4 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-canvas)] hover:bg-[var(--surface-sunken)] text-xs font-semibold text-[var(--ink-primary)] cursor-pointer transition-colors"
          >
            {t('consent.customize')}
          </button>

          <button
            type="button"
            onClick={() => commitConsent(false, false)}
            className="h-11 px-4 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] hover:bg-[var(--surface-canvas)] text-xs font-bold text-[var(--ink-primary)] cursor-pointer transition-colors"
          >
            {t('consent.essentialOnly')}
          </button>

          {showDetails ? (
            <button
              type="button"
              onClick={() => commitConsent(adsAllowed, analyticsAllowed)}
              className="h-11 px-5 rounded-xl bg-[var(--accent-dark)] hover:bg-[var(--accent-dark-hover)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer transition-colors"
            >
              {t('consent.savePreferences')}
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => commitConsent(true, true)}
            className="h-11 px-5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer transition-colors"
          >
            {t('consent.acceptAll')}
          </button>
        </div>
      </div>
    </section>
  );
}