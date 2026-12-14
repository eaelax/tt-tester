'use client';

import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import HowToUseSteps from '@/components/HowToUseSteps';
import CreatorToolsSection from '@/components/CreatorToolsSection';
import FaqSection from '@/components/FaqSection';
import AdSlot from '@/components/AdSlot';
import { MotionFadeIn } from '@/components/MotionPrimitives';
import { useI18n } from '@/lib/i18n/context';

const SUPPORTED_FORMATS = [
  { href: '/tiktok-video-downloader', key: 'f1' },
  { href: '/tiktok-mp3-downloader', key: 'f2' },
  { href: '/tiktok-story-downloader', key: 'f3' },
  { href: '/tiktok-photo-downloader', key: 'f4' },
  { href: '/tiktok-profile-viewer', key: 'f5' },
] as const;

const PRIVACY_POINTS = ['p1', 'p2', 'p3'] as const;
const DEVICE_PLATFORMS = ['d1', 'd2', 'd3', 'd4'] as const;

export default function HomeLowerSections() {
  const { t, localizeHref } = useI18n();

  const scrollToSearch = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const input = document.querySelector(
      '#tiktok-username-search'
    ) as HTMLInputElement | null;
    input?.focus();
  };

  return (
    <div className="w-full flex flex-col">
      {/* Band 1: How to Use */}
      <section
        id="how-to-use"
        className="w-full bg-[var(--surface-canvas)] border-b border-[var(--border-subtle)] py-12 sm:py-16 scroll-mt-16"
      >
        <MotionFadeIn inView className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight">
                {t('steps.title')}
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] mt-1.5">
                {t('steps.subtitle')}
              </p>
            </div>
            <Link
              href={localizeHref('/how-to-use-tiktok-profile-viewer')}
              className="min-h-[40px] px-4 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border-strong)] hover:bg-[var(--pastel-blue)] hover:border-[var(--accent-cyan)] text-xs font-semibold text-[var(--ink-primary)] inline-flex items-center gap-1.5 transition-colors shrink-0 w-fit shadow-xs"
            >
              <span>{t('steps.fullGuide')}</span>
              <ChevronRight className="w-3.5 h-3.5 text-[var(--accent-cyan-text)] rtl:rotate-180" />
            </Link>
          </div>

          <HowToUseSteps />
        </MotionFadeIn>
      </section>

      {/* Band 2: Supported Media & Formats */}
      <section className="w-full bg-[var(--surface-elevated)] border-b border-[var(--border-subtle)] py-12 sm:py-16">
        <MotionFadeIn inView className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight leading-tight">
                {t('formats.title')}
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
                {t('formats.subtitle')}
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToSearch}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-lg bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-contrast)] text-xs sm:text-sm font-bold transition-colors duration-150 cursor-pointer shrink-0 w-fit"
            >
              <span>{t('formats.cta')}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {SUPPORTED_FORMATS.map((item) => (
              <Link
                key={item.key}
                href={localizeHref(item.href)}
                className="group p-4 rounded-xl bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] transition-colors duration-150 flex flex-col justify-between gap-3"
              >
                <div className="flex flex-col gap-1.5">
                  <span
                    dir="ltr"
                    className="text-[11px] font-mono font-bold tracking-wider uppercase text-[var(--accent-cyan-text)] w-fit"
                  >
                    {t(`formats.${item.key}Code`)}
                  </span>
                  <h3 className="text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-cyan-text)] transition-colors duration-150">
                    {t(`formats.${item.key}Title`)}
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                    {t(`formats.${item.key}Desc`)}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-cyan-text)] transition-colors duration-150">
                  <span>{t('tools.openTool')}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:text-[var(--accent-cyan-text)] rtl:rotate-180" />
                </div>
              </Link>
            ))}
          </div>
        </MotionFadeIn>
      </section>

      {/* Band 3: Browser-First Privacy & Device Support */}
      <section className="w-full bg-[var(--surface-canvas)] border-b border-[var(--border-subtle)] py-12 sm:py-16">
        <MotionFadeIn inView className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight">
                {t('privacySection.title')}
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] mt-1.5 leading-relaxed">
                {t('privacySection.subtitle')}
              </p>
            </div>
            <Link
              href={localizeHref('/how-to-use-tiktok-profile-viewer')}
              className="min-h-[40px] px-4 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border-strong)] hover:bg-[var(--pastel-blue)] hover:border-[var(--accent-cyan)] text-xs font-semibold text-[var(--ink-primary)] inline-flex items-center gap-1.5 transition-colors shrink-0 w-fit shadow-xs"
            >
              <span>{t('privacySection.guideLink')}</span>
              <ChevronRight className="w-3.5 h-3.5 text-[var(--accent-cyan-text)] rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Column: Private Browser Architecture */}
            <div className="lg:col-span-6 p-5 sm:p-6 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col justify-between">
              <h3 className="text-base font-bold text-[var(--ink-primary)] pb-3 border-b border-[var(--border-subtle)]">
                {t('privacySection.archTitle')}
              </h3>

              <div className="divide-y divide-[var(--border-subtle)] flex-1 flex flex-col justify-center">
                {PRIVACY_POINTS.map((point, index) => (
                  <div key={point} className="py-3.5 first:pt-4 last:pb-1 flex items-start gap-3.5">
                    <span className="text-xs font-mono font-bold text-[var(--accent-primary-text)] bg-[var(--accent-soft)] border border-[var(--pastel-pink-border)] rounded-md px-2 py-0.5 tabular-nums shrink-0 mt-0.5">
                      0{index + 1}
                    </span>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-[var(--ink-primary)]">
                        {t(`privacySection.${point}Title`)}
                      </h4>
                      <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                        {t(`privacySection.${point}Desc`)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Cross-Device Compatibility Grid */}
            <div className="lg:col-span-6 p-5 sm:p-6 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col justify-between gap-4">
              <h3 className="text-base font-bold text-[var(--ink-primary)] pb-3 border-b border-[var(--border-subtle)]">
                {t('privacySection.devicesTitle')}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
                {DEVICE_PLATFORMS.map((device) => (
                  <div
                    key={device}
                    className="p-4 rounded-xl bg-[var(--surface-canvas)] border border-[var(--border-subtle)] flex flex-col gap-1.5"
                  >
                    <h4 className="text-sm font-bold text-[var(--ink-primary)]">
                      {t(`privacySection.${device}Name`)}
                    </h4>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      {t(`privacySection.${device}Desc`)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MotionFadeIn>
      </section>

      {/* Band 4: About Tik Profiles Viewer */}
      <section
        id="about"
        className="w-full bg-[var(--surface-elevated)] border-b border-[var(--border-subtle)] py-12 sm:py-16 scroll-mt-16"
      >
        <MotionFadeIn inView className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight">
                {t('home.aboutTitle')}
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] mt-1.5">
                {t('home.aboutSubtitle')}
              </p>
            </div>
            <Link
              href={localizeHref('/about-us')}
              className="min-h-[40px] px-4 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-strong)] hover:bg-[var(--pastel-blue)] hover:border-[var(--accent-cyan)] text-xs font-semibold text-[var(--ink-primary)] inline-flex items-center gap-1.5 transition-colors shrink-0 w-fit shadow-xs"
            >
              <span>{t('home.readMore')}</span>
              <ChevronRight className="w-3.5 h-3.5 text-[var(--accent-cyan-text)] rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-[var(--pastel-blue)] border border-[var(--pastel-blue-border)] flex flex-col gap-2">
              <h3 className="text-base font-bold text-[var(--ink-primary)]">
                {t('home.fastPlayerTitle')}
              </h3>
              <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                {t('home.fastPlayerDesc')}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[var(--pastel-pink)] border border-[var(--pastel-pink-border)] flex flex-col gap-2">
              <h3 className="text-base font-bold text-[var(--ink-primary)]">
                {t('home.freeTitle')}
              </h3>
              <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                {t('home.freeDesc')}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[var(--pastel-lavender)] border border-[var(--pastel-lavender-border)] flex flex-col gap-2">
              <h3 className="text-base font-bold text-[var(--ink-primary)]">
                {t('home.privateTitle')}
              </h3>
              <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                {t('home.privateDesc')}
              </p>
            </div>
          </div>
        </MotionFadeIn>
      </section>

      {/* Band 5: Free Downloader & Viewer Tools */}
      <section className="w-full bg-[var(--surface-canvas)] border-b border-[var(--border-subtle)] py-12 sm:py-16">
        <MotionFadeIn inView className="max-w-6xl mx-auto px-4 sm:px-6">
          <CreatorToolsSection />
        </MotionFadeIn>
      </section>

      {/* Band 6: AdSlot & FAQ */}
      <section className="w-full bg-[var(--surface-elevated)] py-12 sm:py-16">
        <MotionFadeIn inView className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <AdSlot placement="footer" />
          <FaqSection />
        </MotionFadeIn>
      </section>
    </div>
  );
}