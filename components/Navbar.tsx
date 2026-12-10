'use client';

import { useState, useRef, useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, Check, Globe } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';
import { stripLangPrefix } from '@/lib/i18n/types';
import { MotionDropdownPanel } from './MotionPrimitives';

const TOOL_ITEMS = [
  {
    href: '/tiktok-profile-viewer',
    labelKey: 'nav.tool.viewer.label',
    descKey: 'nav.tool.viewer.desc',
  },
  {
    href: '/tiktok-video-viewer',
    labelKey: 'page.videoViewer.crumb',
    descKey: 'page.videoViewer.bandSubtitle',
  },
  {
    href: '/tiktok-username-search',
    labelKey: 'page.usernameSearch.crumb',
    descKey: 'page.usernameSearch.bandSubtitle',
  },
  {
    href: '/tiktok-video-downloader',
    labelKey: 'nav.tool.video.label',
    descKey: 'nav.tool.video.desc',
  },
  {
    href: '/tiktok-mp3-downloader',
    labelKey: 'nav.tool.mp3.label',
    descKey: 'nav.tool.mp3.desc',
  },
  {
    href: '/tiktok-story-downloader',
    labelKey: 'nav.tool.story.label',
    descKey: 'nav.tool.story.desc',
  },
  {
    href: '/tiktok-photo-downloader',
    labelKey: 'nav.tool.photo.label',
    descKey: 'nav.tool.photo.desc',
  },
  {
    href: '/tiktok-watermark-remover',
    labelKey: 'nav.tool.watermark.label',
    descKey: 'nav.tool.watermark.desc',
  },
  {
    href: '/tiktok-analytics',
    labelKey: 'nav.tool.analytics.label',
    descKey: 'nav.tool.analytics.desc',
  },
  {
    href: '/tiktok-money-calculator',
    labelKey: 'nav.tool.money.label',
    descKey: 'nav.tool.money.desc',
  },
  {
    href: '/tiktok-engagement-calculator',
    labelKey: 'nav.tool.engage.label',
    descKey: 'nav.tool.engage.desc',
  },
  {
    href: '/tiktok-caption-generator',
    labelKey: 'nav.tool.caption.label',
    descKey: 'nav.tool.caption.desc',
  },
] as const;

const SHORT_CODE_FALLBACK: Record<string, string> = {
  en: 'EN',
  ar: 'AR',
  fr: 'FR',
  es: 'SP',
  de: 'DE',
  ru: 'RU',
  zh: 'CH',
  pt: 'PT',
  he: 'HE',
  hi: 'HI',
};

function subscribeScroll(callback: () => void) {
  window.addEventListener('scroll', callback, { passive: true });
  return () => window.removeEventListener('scroll', callback);
}

function getScrollSnapshot(): boolean {
  return window.scrollY > 12;
}

function getServerScrollSnapshot(): boolean {
  return false;
}

export default function Navbar() {
  const { lang, languageInfo, languages, setLanguage, localizeHref, t } = useI18n();
  const rawPathname = usePathname();
  const activePathname = rawPathname || '/';
  const cleanPathname = stripLangPrefix(activePathname);

  const [drawerState, setDrawerState] = useState<{
    open: 'mobile' | 'tools' | 'lang' | null;
    pathname: string;
  }>({ open: null, pathname: activePathname });

  const activeDrawer =
    drawerState.pathname === activePathname ? drawerState.open : null;
  const mobileMenuOpen = activeDrawer === 'mobile';
  const toolsDropdownOpen = activeDrawer === 'tools';
  const langDropdownOpen = activeDrawer === 'lang';

  const isScrolled = useSyncExternalStore(
    subscribeScroll,
    getScrollSnapshot,
    getServerScrollSnapshot
  );

  const headerRef = useRef<HTMLElement>(null);
  const toolsRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  const currentShortCode =
    ('shortCode' in languageInfo && typeof languageInfo.shortCode === 'string'
      ? languageInfo.shortCode
      : SHORT_CODE_FALLBACK[languageInfo.code]) ||
    languageInfo.code.toUpperCase();

  const closeAllDrawers = () => {
    setDrawerState({ open: null, pathname: activePathname });
  };

  const handleGoHome = () => {
    closeAllDrawers();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('tpv:reset-home'));
    }
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      setDrawerState((prev) => {
        if (prev.open === 'tools' && toolsRef.current && !toolsRef.current.contains(target)) {
          return { open: null, pathname: prev.pathname };
        }
        if (prev.open === 'lang' && langRef.current && !langRef.current.contains(target)) {
          return { open: null, pathname: prev.pathname };
        }
        if (prev.open === 'mobile' && headerRef.current && !headerRef.current.contains(target)) {
          return { open: null, pathname: prev.pathname };
        }
        return prev;
      });
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDrawerState((prev) =>
          prev.open !== null ? { open: null, pathname: prev.pathname } : prev
        );
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const navLinkClass = (active: boolean) =>
    `h-9 px-2.5 xl:px-3 rounded-xl inline-flex items-center justify-center text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
      active
        ? 'bg-slate-900/[0.08] text-[var(--ink-primary)]'
        : 'text-[var(--ink-primary)]/80 hover:bg-[var(--accent-primary)]/12 hover:text-[var(--accent-primary-text)]'
    }`;

  const isHomeActive = cleanPathname === '/';
  const isCreatorsActive =
    cleanPathname === '/creators' || cleanPathname.startsWith('/profile/');
  const isCategoriesActive =
    cleanPathname === '/categories' || cleanPathname.startsWith('/category/');
  const isHowToActive = cleanPathname === '/how-to-use-tiktok-profile-viewer';
  const isAboutActive =
    cleanPathname === '/about-us' ||
    cleanPathname === '/about-tiktok-profile-viewer';
  const isToolsActive = TOOL_ITEMS.some((tool) => cleanPathname === tool.href);

  const hasMobileOverlay = mobileMenuOpen || langDropdownOpen;

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'bg-[var(--surface-canvas)]/85 backdrop-blur-md border-b border-[var(--border-subtle)]/70 shadow-xs'
          : hasMobileOverlay
          ? 'bg-[var(--surface-elevated)]/95 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none border-b border-[var(--border-subtle)]/80 lg:border-transparent'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand Mark */}
        <Link
          href={localizeHref('/')}
          onClick={handleGoHome}
          className="min-h-[44px] flex items-center gap-2.5 text-[var(--ink-primary)] select-none shrink-0 rounded-xl px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] group"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/aistudio/tik-profiles-viewer-logo_c4487561.png"
            alt={t('brand.name')}
            width={32}
            height={32}
            className="w-8 h-8 object-contain shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-bold text-sm tracking-tight text-[var(--ink-primary)] leading-none">
              {t('brand.name')}
            </span>
            <span
              data-no-translate="true"
              className="text-[11px] text-[var(--ink-muted)] font-medium mt-1 leading-none"
            >
              TikProfilesViewer.com
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1 xl:gap-1.5 shrink-0">
          <Link
            href={localizeHref('/')}
            onClick={handleGoHome}
            className={navLinkClass(isHomeActive)}
          >
            {t('nav.home')}
          </Link>

          <Link
            href={localizeHref('/creators')}
            className={navLinkClass(isCreatorsActive)}
          >
            {t('nav.creators')}
          </Link>

          <Link
            href={localizeHref('/categories')}
            className={navLinkClass(isCategoriesActive)}
          >
            {t('nav.categories')}
          </Link>

          {/* Tools Dropdown */}
          <div className="relative" ref={toolsRef}>
            <button
              type="button"
              aria-expanded={toolsDropdownOpen}
              onClick={() =>
                setDrawerState({
                  open: toolsDropdownOpen ? null : 'tools',
                  pathname: activePathname,
                })
              }
              className={`h-9 px-2.5 xl:px-3 rounded-xl inline-flex items-center justify-center gap-1 text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                toolsDropdownOpen
                  ? 'bg-[var(--accent-primary)]/12 text-[var(--accent-primary-text)]'
                  : isToolsActive
                  ? 'bg-slate-900/[0.08] text-[var(--ink-primary)]'
                  : 'text-[var(--ink-primary)]/80 hover:bg-[var(--accent-primary)]/12 hover:text-[var(--accent-primary-text)]'
              }`}
            >
              <span>{t('nav.tools')}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  toolsDropdownOpen
                    ? 'rotate-180 text-[var(--accent-primary-text)]'
                    : 'text-[var(--ink-muted)]'
                }`}
              />
            </button>

            <MotionDropdownPanel
              isOpen={toolsDropdownOpen}
              className="absolute top-full end-0 mt-2 w-[34rem] max-w-[90vw] max-h-[480px] overflow-y-auto rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-workbench)] p-2.5 z-50 grid grid-cols-2 gap-1"
            >
              {TOOL_ITEMS.map((tool) => {
                const isToolActive = cleanPathname === tool.href;
                return (
                  <Link
                    key={tool.href}
                    href={localizeHref(tool.href)}
                    onClick={closeAllDrawers}
                    className={`px-3 py-2 rounded-lg transition-colors group focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--focus-ring)] ${
                      isToolActive
                        ? 'bg-[var(--pastel-blue)] text-[var(--accent-cyan-text)]'
                        : 'hover:bg-[var(--pastel-blue)]/40 text-[var(--ink-primary)]'
                    }`}
                  >
                    <div className="font-semibold text-xs group-hover:text-[var(--accent-primary-text)] transition-colors">
                      {t(tool.labelKey)}
                    </div>
                    <div className="text-[11px] text-[var(--ink-muted)] mt-0.5 line-clamp-1">
                      {t(tool.descKey)}
                    </div>
                  </Link>
                );
              })}
            </MotionDropdownPanel>
          </div>

          <Link
            href={localizeHref('/how-to-use-tiktok-profile-viewer')}
            className={navLinkClass(isHowToActive)}
          >
            {t('nav.howToUse')}
          </Link>

          <Link
            href={localizeHref('/about-us')}
            className={navLinkClass(isAboutActive)}
          >
            {t('nav.about')}
          </Link>

          <div className="w-px h-5 bg-[var(--border-strong)]/40 mx-1" aria-hidden="true" />

          {/* Languages Button */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              aria-expanded={langDropdownOpen}
              aria-label={t('nav.selectLanguage')}
              onClick={() =>
                setDrawerState({
                  open: langDropdownOpen ? null : 'lang',
                  pathname: activePathname,
                })
              }
              className={`h-9 px-3 rounded-xl text-[13px] font-semibold border transition-colors duration-150 cursor-pointer inline-flex items-center justify-center gap-1.5 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                langDropdownOpen
                  ? 'bg-slate-50 border-[var(--border-strong)] text-[var(--ink-primary)]'
                  : 'bg-white hover:bg-slate-50 border-[var(--border-subtle)] text-[var(--ink-primary)]'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-[var(--accent-cyan-text)] shrink-0" />
              <span className="font-semibold tracking-wide leading-none">
                {currentShortCode}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[var(--ink-muted)] transition-transform duration-150 ${
                  langDropdownOpen ? 'rotate-180 text-[var(--ink-primary)]' : ''
                }`}
              />
            </button>

            <MotionDropdownPanel
              isOpen={langDropdownOpen}
              className="absolute top-full end-0 mt-2 w-56 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-workbench)] p-2 z-50 flex flex-col gap-0.5"
            >
              {languages.map((item) => {
                const isSelected = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      setLanguage(item.code);
                      closeAllDrawers();
                    }}
                    className={`w-full px-3 py-2 rounded-lg text-xs flex items-center justify-between text-start transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--focus-ring)] ${
                      isSelected
                        ? 'bg-[var(--pastel-blue)] text-[var(--accent-cyan-text)] font-semibold'
                        : 'text-[var(--ink-secondary)] hover:bg-[var(--pastel-blue)]/35 hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <span>
                      {item.name}{' '}
                      <span className="text-[var(--ink-muted)] font-normal">
                        ({item.native})
                      </span>
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[var(--accent-cyan-text)]" />}
                  </button>
                );
              })}
            </MotionDropdownPanel>
          </div>
        </nav>

        {/* Mobile Actions (44px+ Tap Targets) */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            aria-label={t('nav.selectLanguage')}
            aria-expanded={langDropdownOpen}
            onClick={() =>
              setDrawerState({
                open: langDropdownOpen ? null : 'lang',
                pathname: activePathname,
              })
            }
            className={`min-h-[44px] h-11 px-3.5 rounded-xl border text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
              langDropdownOpen
                ? 'bg-[var(--pastel-blue)] border-[var(--pastel-blue-border)] text-[var(--accent-cyan-text)]'
                : 'bg-white hover:bg-slate-50 border-[var(--border-subtle)] text-[var(--ink-primary)]'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-[var(--accent-cyan-text)] shrink-0" />
            <span className="leading-none">{currentShortCode}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-[var(--ink-muted)] transition-transform duration-150 ${
                langDropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() =>
              setDrawerState({
                open: mobileMenuOpen ? null : 'mobile',
                pathname: activePathname,
              })
            }
            className={`w-11 h-11 rounded-xl border transition-colors cursor-pointer flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
              mobileMenuOpen
                ? 'bg-[var(--accent-soft)] border-[var(--pastel-pink-border)] text-[var(--accent-primary-text)]'
                : 'bg-white/80 hover:bg-white border-[var(--border-subtle)] text-[var(--ink-primary)]'
            }`}
            aria-label={t('nav.toggleMenu')}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Overlay Backdrop */}
      {hasMobileOverlay && (
        <div
          aria-hidden="true"
          onClick={closeAllDrawers}
          className="lg:hidden fixed inset-0 top-16 z-40 bg-slate-950/25 backdrop-blur-[1px]"
        />
      )}

      {/* Floating Mobile Language Drawer */}
      <div className="lg:hidden absolute top-full inset-x-0 z-50 px-4 sm:px-6 pt-2 pointer-events-none">
        <MotionDropdownPanel
          isOpen={langDropdownOpen}
          className="pointer-events-auto max-w-lg mx-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-[var(--shadow-workbench)] p-3.5 max-h-[calc(100dvh-5.5rem)] overflow-y-auto"
        >
          <p className="text-[11px] font-bold text-[var(--ink-muted)] uppercase tracking-wider px-1 mb-2.5">
            {t('nav.selectLanguage')}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {languages.map((item) => {
              const isSelected = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    setLanguage(item.code);
                    closeAllDrawers();
                  }}
                  className={`min-h-[44px] px-3 py-2 rounded-xl text-xs text-start flex items-center justify-between gap-2 border cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--focus-ring)] ${
                    isSelected
                      ? 'bg-[var(--pastel-blue)] border-[var(--pastel-blue-border)] text-[var(--accent-cyan-text)] font-semibold'
                      : 'bg-[var(--surface-canvas)] border-[var(--border-subtle)] text-[var(--ink-primary)] hover:bg-[var(--pastel-blue)]/30'
                  }`}
                >
                  <span className="truncate">
                    {item.name}{' '}
                    <span className="text-[var(--ink-muted)] font-normal">
                      ({item.native})
                    </span>
                  </span>
                  {isSelected && (
                    <Check className="w-3.5 h-3.5 text-[var(--accent-cyan-text)] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </MotionDropdownPanel>
      </div>

      {/* Floating Mobile Navigation Drawer */}
      <div className="lg:hidden absolute top-full inset-x-0 z-50 px-4 sm:px-6 pt-2 pointer-events-none">
        <MotionDropdownPanel
          isOpen={mobileMenuOpen}
          className="pointer-events-auto max-w-lg mx-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-[var(--shadow-workbench)] p-3 flex flex-col gap-1 max-h-[calc(100dvh-5.5rem)] overflow-y-auto"
        >
          <Link
            href={localizeHref('/')}
            onClick={handleGoHome}
            className={`min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between transition-colors ${
              isHomeActive
                ? 'bg-[var(--accent-soft)] text-[var(--accent-primary-text)]'
                : 'text-[var(--ink-primary)] hover:bg-[var(--surface-canvas)]'
            }`}
          >
            <span>{t('nav.home')}</span>
          </Link>

          <Link
            href={localizeHref('/creators')}
            onClick={closeAllDrawers}
            className={`min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between transition-colors ${
              isCreatorsActive
                ? 'bg-[var(--accent-soft)] text-[var(--accent-primary-text)]'
                : 'text-[var(--ink-primary)] hover:bg-[var(--surface-canvas)]'
            }`}
          >
            <span>{t('nav.creators')}</span>
          </Link>

          <Link
            href={localizeHref('/categories')}
            onClick={closeAllDrawers}
            className={`min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between transition-colors ${
              isCategoriesActive
                ? 'bg-[var(--accent-soft)] text-[var(--accent-primary-text)]'
                : 'text-[var(--ink-primary)] hover:bg-[var(--surface-canvas)]'
            }`}
          >
            <span>{t('nav.categories')}</span>
          </Link>

          <Link
            href={localizeHref('/how-to-use-tiktok-profile-viewer')}
            onClick={closeAllDrawers}
            className={`min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between transition-colors ${
              isHowToActive
                ? 'bg-[var(--accent-soft)] text-[var(--accent-primary-text)]'
                : 'text-[var(--ink-primary)] hover:bg-[var(--surface-canvas)]'
            }`}
          >
            <span>{t('nav.howToUse')}</span>
          </Link>

          <Link
            href={localizeHref('/about-us')}
            onClick={closeAllDrawers}
            className={`min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between transition-colors ${
              isAboutActive
                ? 'bg-[var(--accent-soft)] text-[var(--accent-primary-text)]'
                : 'text-[var(--ink-primary)] hover:bg-[var(--surface-canvas)]'
            }`}
          >
            <span>{t('nav.about')}</span>
          </Link>

          <div className="pt-2.5 mt-1.5 border-t border-[var(--border-subtle)]">
            <span className="text-[11px] font-bold text-[var(--ink-muted)] uppercase tracking-wider block px-3.5 mb-1.5">
              {t('nav.tools')}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {TOOL_ITEMS.map((tool) => {
                const isToolActive = cleanPathname === tool.href;
                return (
                  <Link
                    key={tool.href}
                    href={localizeHref(tool.href)}
                    onClick={closeAllDrawers}
                    className={`min-h-[48px] px-3.5 py-2.5 rounded-xl transition-colors flex flex-col justify-center gap-0.5 ${
                      isToolActive
                        ? 'bg-[var(--pastel-blue)] text-[var(--accent-cyan-text)]'
                        : 'text-[var(--ink-primary)] hover:bg-[var(--surface-canvas)]'
                    }`}
                  >
                    <span className="text-[13px] font-semibold leading-snug">
                      {t(tool.labelKey)}
                    </span>
                    <span className="text-[11px] font-normal text-[var(--ink-muted)] leading-snug">
                      {t(tool.descKey)}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </MotionDropdownPanel>
      </div>
    </header>
  );
}