// File: components/AdSlot.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { useSiteSettings, AdPlacement } from '@/lib/settings-store';
import { useI18n } from '@/lib/i18n/context';

interface AdSlotProps {
  placement: AdPlacement['placement'];
  className?: string;
}

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: IdleRequestCallback,
    options?: IdleRequestOptions
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export default function AdSlot({ placement, className = '' }: AdSlotProps) {
  const [settings] = useSiteSettings();
  const { t } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activated, setActivated] = useState(false);

  const ad = settings.ads?.find(
    (a) =>
      a.placement === placement &&
      a.enabled &&
      typeof a.code === 'string' &&
      a.code.trim().length > 0 &&
      !a.code.includes('ad-placeholder') &&
      String(a.placement) !== 'modal'
  );
  const hasValidAd = Boolean(ad);
  const adId = ad?.id;
  const adCode = ad?.code;

  useEffect(() => {
    if (!hasValidAd || activated) return;

    const win = window as IdleWindow;
    let idleId: number | undefined;
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;

    const activateAds = () => {
      setActivated(true);
      cleanup();
    };

    const scheduleIdleActivation = () => {
      if (typeof win.requestIdleCallback === 'function') {
        idleId = win.requestIdleCallback(
          () => {
            activateAds();
          },
          { timeout: 3000 }
        );
      } else {
        fallbackTimer = setTimeout(activateAds, 2800);
      }
    };

    const onUserInteract = () => {
      activateAds();
    };

    function cleanup() {
      window.removeEventListener('scroll', onUserInteract);
      window.removeEventListener('pointerdown', onUserInteract);
      window.removeEventListener('keydown', onUserInteract);
      if (fallbackTimer !== undefined) {
        clearTimeout(fallbackTimer);
      }
      if (idleId !== undefined && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
    }

    window.addEventListener('scroll', onUserInteract, { passive: true, once: true });
    window.addEventListener('pointerdown', onUserInteract, { passive: true, once: true });
    window.addEventListener('keydown', onUserInteract, { passive: true, once: true });

    if (document.readyState === 'complete') {
      scheduleIdleActivation();
    } else {
      fallbackTimer = setTimeout(scheduleIdleActivation, 2200);
    }

    return cleanup;
  }, [hasValidAd, activated]);

  useEffect(() => {
    if (!hasValidAd || !adCode || !containerRef.current || !activated) return;

    const container = containerRef.current;
    container.innerHTML = adCode;

    const scripts = Array.from(container.getElementsByTagName('script'));
    for (const script of scripts) {
      const src = script.getAttribute('src') || '';
      if (src.includes('pagead/js/adsbygoogle.js')) {
        const alreadyLoaded = Boolean(
          document.querySelector('script[src*="pagead/js/adsbygoogle.js"]')
        );
        if (alreadyLoaded) {
          script.remove();
          continue;
        }
      }

      const newScript = document.createElement('script');
      Array.from(script.attributes).forEach((attr) => {
        newScript.setAttribute(attr.name, attr.value);
      });
      if (script.textContent) {
        newScript.textContent = script.textContent;
      }
      script.parentNode?.replaceChild(newScript, script);
    }

    return () => {
      container.innerHTML = '';
    };
  }, [hasValidAd, adId, adCode, activated]);

  if (!hasValidAd || !ad) {
    return null;
  }

  const dimensionClasses: Record<AdPlacement['dimension'], string> = {
    '728x90': 'w-[728px] max-w-full h-[90px]',
    '300x250': 'w-[300px] max-w-full h-[250px]',
    '336x280': 'w-[336px] max-w-full h-[280px]',
    '320x100': 'w-[320px] max-w-full h-[100px]',
    '300x600': 'w-[300px] max-w-full h-[600px]',
    responsive: 'w-full min-h-[90px]',
  };

  const dimClass = dimensionClasses[ad.dimension] || 'w-full min-h-[90px]';

  return (
    <aside
      aria-label={t('ads.label')}
      className={`flex flex-col items-center justify-center my-5 select-none ${className}`}
    >
      <div className="flex items-center gap-1.5 text-[10px] uppercase font-semibold text-[var(--ink-muted)] tracking-wider mb-1.5">
        <span>{t('ads.label')}</span>
        <span className="text-[var(--border-strong)]" aria-hidden="true">
          •
        </span>
        <span className="font-mono text-[9px] text-[var(--ink-muted)]">
          {ad.dimension}
        </span>
      </div>

      <div
        className={`relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-[var(--shadow-card)] flex items-center justify-center ${dimClass}`}
      >
        {activated ? (
          <div
            ref={containerRef}
            className="w-full h-full flex items-center justify-center overflow-hidden"
          />
        ) : (
          <div
            aria-hidden="true"
            className="w-full h-full min-h-[90px] bg-[var(--surface-sunken)]/60"
          />
        )}
      </div>
    </aside>
  );
}