// File: components/Footer.tsx
'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n/context';
import type { LanguageCode } from '@/lib/i18n/types';
import { useSiteSettings } from '@/lib/settings-store';
import { hasActiveAdSlots } from '@/lib/settings-defaults';
import { OPEN_CONSENT_EVENT } from '@/components/ConsentBanner';

const SITEMAP_LABELS: Record<LanguageCode, string> = {
  en: 'HTML Sitemap',
  ar: 'خريطة الموقع',
  fr: 'Plan du site',
  es: 'Mapa del sitio',
  de: 'HTML-Sitemap',
  ru: 'Карта сайта',
  zh: '网站地图',
  pt: 'Mapa do site',
  he: 'מפת אתר',
  hi: 'साइटमैप',
};

export default function Footer() {
  const { lang, t, localizeHref } = useI18n();
  const [settings] = useSiteSettings();
  const sitemapLabel = SITEMAP_LABELS[lang] || SITEMAP_LABELS.en;
  const showPrivacyPreferences =
    Boolean(settings.consentModeEnabled) && hasActiveAdSlots(settings);

  const handleGoHome = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('tpv:reset-home'));
    }
  };

  const handleOpenConsent = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(OPEN_CONSENT_EVENT));
    }
  };

  const listLinkClass =
    'inline-block py-1 hover:text-[var(--accent-cyan-text)] transition-colors duration-150 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]';

  return (
    <footer className="w-full border-t border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] text-xs mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
        {/* Col 1: Brand & Overview */}
        <div className="lg:col-span-3 flex flex-col gap-3.5">
          <Link
            href={localizeHref('/')}
            onClick={handleGoHome}
            className="min-h-[44px] flex items-center gap-2.5 text-[var(--ink-primary)] hover:text-[var(--accent-cyan-text)] transition-colors duration-150 font-bold text-sm select-none w-fit rounded-lg px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/aistudio/tik-profiles-viewer-logo_c4487561.png"
              alt={t('brand.name')}
              width={32}
              height={32}
              className="w-8 h-8 object-contain shrink-0"
            />
            <span>{t('brand.name')}</span>
          </Link>

          <p className="text-[var(--ink-secondary)] leading-relaxed text-xs max-w-xs">
            {t('footer.tagline')}
          </p>

          <div className="flex flex-wrap items-center gap-2 text-xs pt-1 text-[var(--ink-primary)]">
            <Link
              href={localizeHref('/about-us')}
              className="min-h-[38px] inline-flex items-center px-3 py-1.5 rounded-lg bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan-text)] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              {t('footer.aboutUs')}
            </Link>
            <Link
              href={localizeHref('/how-to-use-tiktok-profile-viewer')}
              className="min-h-[38px] inline-flex items-center px-3 py-1.5 rounded-lg bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan-text)] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              {t('footer.howToUse')}
            </Link>
            <Link
              href={localizeHref('/creators')}
              className="min-h-[38px] inline-flex items-center px-3 py-1.5 rounded-lg bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan-text)] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              {t('footer.topCreators')}
            </Link>
            <Link
              href={localizeHref('/sitemap')}
              className="min-h-[38px] inline-flex items-center px-3 py-1.5 rounded-lg bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan-text)] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              {sitemapLabel}
            </Link>
          </div>
        </div>

        {/* Col 2: Free Viewer & Downloader Tools */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-primary)]">
            {t('footer.freeTools')}
          </h2>
          <ul className="flex flex-col gap-1 text-xs text-[var(--ink-secondary)]">
            <li>
              <Link href={localizeHref('/tiktok-profile-viewer')} className={listLinkClass}>
                {t('nav.tool.viewer.label')}
              </Link>
            </li>
            <li>
              <Link href={localizeHref('/tiktok-video-viewer')} className={listLinkClass}>
                {t('page.videoViewer.crumb')}
              </Link>
            </li>
            <li>
              <Link href={localizeHref('/tiktok-username-search')} className={listLinkClass}>
                {t('page.usernameSearch.crumb')}
              </Link>
            </li>
            <li>
              <Link href={localizeHref('/tiktok-video-downloader')} className={listLinkClass}>
                {t('nav.tool.video.label')}
              </Link>
            </li>
            <li>
              <Link href={localizeHref('/tiktok-mp3-downloader')} className={listLinkClass}>
                {t('nav.tool.mp3.label')}
              </Link>
            </li>
            <li>
              <Link href={localizeHref('/tiktok-story-downloader')} className={listLinkClass}>
                {t('nav.tool.story.label')}
              </Link>
            </li>
            <li>
              <Link href={localizeHref('/tiktok-photo-downloader')} className={listLinkClass}>
                {t('nav.tool.photo.label')}
              </Link>
            </li>
            <li>
              <Link href={localizeHref('/tiktok-watermark-remover')} className={listLinkClass}>
                {t('nav.tool.watermark.label')}
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Creator Analytics, Guides & Explore */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-primary)]">
            {t('footer.creatorTools')}
          </h2>
          <ul className="flex flex-col gap-1 text-xs text-[var(--ink-secondary)]">
            <li>
              <Link href={localizeHref('/tiktok-analytics')} className={listLinkClass}>
                {t('nav.tool.analytics.label')}
              </Link>
            </li>
            <li>
              <Link href={localizeHref('/tiktok-money-calculator')} className={listLinkClass}>
                {t('nav.tool.money.label')}
              </Link>
            </li>
            <li>
              <Link href={localizeHref('/tiktok-engagement-calculator')} className={listLinkClass}>
                {t('nav.tool.engage.label')}
              </Link>
            </li>
            <li>
              <Link href={localizeHref('/tiktok-caption-generator')} className={listLinkClass}>
                {t('nav.tool.caption.label')}
              </Link>
            </li>
            <li>
              <Link href={localizeHref('/view-tiktok-without-account-guide')} className={listLinkClass}>
                {t('page.noAccountGuide.crumb')}
              </Link>
            </li>
            <li>
              <Link href={localizeHref('/creators')} className={listLinkClass}>
                {t('nav.creators')}
              </Link>
            </li>
            <li>
              <Link href={localizeHref('/categories')} className={listLinkClass}>
                {t('nav.categories')}
              </Link>
            </li>
            <li>
              <Link href={localizeHref('/sitemap')} className={listLinkClass}>
                {sitemapLabel}
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Legal & Policies */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-primary)]">
            {t('footer.legalHeading')}
          </h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-[var(--ink-secondary)]">
            <Link
              href={localizeHref('/terms-of-service')}
              className={`${listLinkClass} truncate`}
            >
              {t('legal.nav.terms')}
            </Link>
            <Link
              href={localizeHref('/privacy-policy')}
              className={`${listLinkClass} truncate`}
            >
              {t('legal.nav.privacy')}
            </Link>
            <Link
              href={localizeHref('/cookie-policy')}
              className={`${listLinkClass} truncate`}
            >
              {t('legal.nav.cookies')}
            </Link>
            <Link
              href={localizeHref('/disclaimer')}
              className={`${listLinkClass} truncate`}
            >
              {t('legal.nav.disclaimer')}
            </Link>
            <Link
              href={localizeHref('/legal-notice')}
              className={`${listLinkClass} truncate`}
            >
              {t('legal.nav.notice')}
            </Link>
            <Link
              href={localizeHref('/copyright-policy')}
              className={`${listLinkClass} truncate`}
            >
              {t('legal.nav.copyright')}
            </Link>
            <Link
              href={localizeHref('/tiktok-independence-disclaimer')}
              className={`${listLinkClass} truncate`}
            >
              {t('legal.nav.independence')}
            </Link>
            <Link
              href={localizeHref('/public-content-policy')}
              className={`${listLinkClass} truncate`}
            >
              {t('legal.nav.publicContent')}
            </Link>
            <Link
              href={localizeHref('/content-removal-policy')}
              className={`${listLinkClass} truncate`}
            >
              {t('legal.nav.removal')}
            </Link>
            <Link
              href={localizeHref('/acceptable-use-policy')}
              className={`${listLinkClass} truncate`}
            >
              {t('legal.nav.acceptableUse')}
            </Link>
            <Link
              href={localizeHref('/security-policy')}
              className={`${listLinkClass} truncate`}
            >
              {t('legal.nav.security')}
            </Link>
            <Link
              href={localizeHref('/service-availability-policy')}
              className={`${listLinkClass} truncate`}
            >
              {t('legal.nav.availability')}
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Legal Strip */}
      <div className="border-t border-[var(--border-subtle)] bg-[var(--surface-canvas)] py-4 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-[var(--ink-muted)]">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <p className="text-[var(--ink-primary)] font-semibold">
              © {new Date().getFullYear()} {t('footer.copyright')}
            </p>
            {showPrivacyPreferences && (
              <button
                type="button"
                onClick={handleOpenConsent}
                className="min-h-[36px] px-3 py-1 rounded-lg bg-[var(--surface-elevated)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] text-[var(--ink-primary)] hover:text-[var(--accent-cyan-text)] font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                {t('footer.privacyPreferences')}
              </button>
            )}
          </div>
          <p className="text-center md:text-end max-w-xl">
            {t('footer.disclaimer')}
          </p>
        </div>
      </div>
    </footer>
  );
}