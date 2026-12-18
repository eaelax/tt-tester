'use client';

import { useState, useRef, useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, Check, Globe } from 'lucide-react';
import { useI18n } from '@/lib/i18n/context';
import { stripLangPrefix } from '@/lib/i18n/types';
import { MotionDropdownPanel } from './MotionPrimitives';

const TOOL_ITEMS = [
  { href: '/tiktok-video-downloader', key: 'video' },
  { href: '/tiktok-mp3-downloader', key: 'mp3' },
  { href: '/tiktok-profile-viewer', key: 'viewer' },
  { href: '/tiktok-story-downloader', key: 'story' },
  { href: '/tiktok-photo-downloader', key: 'photo' },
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

  const isAboutActive =
    cleanPathname === '/about-us' ||
    cleanPathname === '/about-tiktok-profile-viewer';
  const isToolsRoute = TOOL_ITEMS.some((tool) => cleanPathname === tool.href);
  const isToolsActive = toolsDropdownOpen || isToolsRoute;
  const hasMobileOverlay = mobileMenuOpen || langDropdownOpen;

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'bg-[var(--surface-elevated)]/92 backdrop-blur-md border-b border-[var(--border-subtle)]/80'
          : hasMobileOverlay
          ? 'bg-[var(--surface-elevated)]/95 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none border-b border-[var(--border-subtle)]/80 lg:border-transparent'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Mark */}
        <Link
          href={localizeHref('/')}
          onClick={handleGoHome}
          className="flex items-center gap-2.5 text-[var(--ink-primary)] select-none shrink-0 rounded-xl py-1 px-1.5 -ms-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.svg"
            alt={t('brand.name')}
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

        {/* Desktop Nav Buttons */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-2 shrink-0">
          <Link
            href={localizeHref('/')}
            onClick={handleGoHome}
            data-active={cleanPathname === '/' ? 'true' : undefined}
            className="nav-link-minimal"
          >
            {t('nav.home')}
          </Link>

          <Link
            href={localizeHref('/about-us')}
            data-active={isAboutActive ? 'true' : undefined}
            className="nav-link-minimal"
          >
            {t('nav.about')}
          </Link>

          <Link
            href={localizeHref('/how-to-use-tiktok-profile-viewer')}
            data-active={cleanPathname === '/how-to-use-tiktok-profile-viewer' ? 'true' : undefined}
            className="nav-link-minimal"
          >
            {t('nav.howToUse')}
          </Link>

          {/* Tools Dropdown Button */}
          <div className="relative" ref={toolsRef}>
            <button
              type="button"
              aria-expanded={toolsDropdownOpen}
              data-active={isToolsActive ? 'true' : undefined}
              onClick={() =>
                setDrawerState({
                  open: toolsDropdownOpen ? null : 'tools',
                  pathname: activePathname,
                })
              }
              className="nav-link-minimal"
            >
              <span>{t('nav.tools')}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  isToolsActive ? 'text-current' : 'text-[var(--ink-muted)]'
                } ${toolsDropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <MotionDropdownPanel
              isOpen={toolsDropdownOpen}
              className="absolute top-full end-0 mt-2 w-72 max-w-[90vw] max-h-[460px] overflow-y-auto rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-workbench)] p-1.5 z-50 grid grid-cols-1 gap-0.5"
            >
              {TOOL_ITEMS.map((tool) => {
                const isToolActive = cleanPathname === tool.href;
                return (
                  <Link
                    key={tool.href}
                    href={localizeHref(tool.href)}
                    onClick={closeAllDrawers}
                    data-active={isToolActive ? 'true' : undefined}
                    className="nav-menu-item px-3 py-2.5 flex flex-col justify-center"
                  >
                    <div className="font-semibold text-xs text-current">
                      {t(`nav.tool.${tool.key}.label`)}
                    </div>
                    <div className="text-[11px] text-[var(--ink-muted)] mt-0.5 line-clamp-1">
                      {t(`nav.tool.${tool.key}.desc`)}
                    </div>
                  </Link>
                );
              })}
            </MotionDropdownPanel>
          </div>

          <div className="w-px h-5 bg-[var(--border-subtle)] mx-1.5" aria-hidden="true" />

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
              className="nav-lang-btn h-[38px] px-3.5 text-[13px]"
            >
              <Globe
                className={`w-3.5 h-3.5 shrink-0 ${
                  langDropdownOpen ? 'text-current' : 'text-[var(--accent-cyan-text)]'
                }`}
              />
              <span className="leading-none">{languageInfo.native}</span>
              <span
                className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded-full leading-none ${
                  langDropdownOpen
                    ? 'bg-white/20 text-current'
                    : 'bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan-text)]'
                }`}
              >
                {currentShortCode}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  langDropdownOpen ? 'rotate-180 text-current' : 'text-[var(--ink-muted)]'
                }`}
              />
            </button>

            <MotionDropdownPanel
              isOpen={langDropdownOpen}
              className="absolute top-full end-0 mt-2 w-56 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-workbench)] p-1.5 z-50 flex flex-col gap-0.5"
            >
              {languages.map((item) => {
                const isSelected = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    data-active={isSelected ? 'true' : undefined}
                    onClick={() => {
                      setLanguage(item.code);
                      closeAllDrawers();
                    }}
                    className="nav-menu-item w-full px-3 py-2 text-xs flex items-center justify-between text-start"
                  >
                    <span>
                      {item.name}{' '}
                      <span className="text-[var(--ink-muted)] font-normal">
                        ({item.native})
                      </span>
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[var(--accent-primary)]" />}
                  </button>
                );
              })}
            </MotionDropdownPanel>
          </div>
        </nav>

        {/* Mobile Actions */}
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
            className="nav-lang-btn min-h-[44px] min-w-[44px] px-3.5 text-[13px]"
          >
            <Globe
              className={`w-3.5 h-3.5 shrink-0 ${
                langDropdownOpen ? 'text-current' : 'text-[var(--accent-cyan-text)]'
              }`}
            />
            <span className="font-semibold leading-none">{currentShortCode}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                langDropdownOpen ? 'rotate-180 text-current' : 'text-[var(--ink-muted)]'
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
            className="nav-control-minimal min-h-[44px] min-w-[44px]"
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
          className="pointer-events-auto max-w-lg mx-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-[var(--shadow-workbench)] p-3 max-h-[calc(100dvh-5.5rem)] overflow-y-auto"
        >
          <p className="text-[11px] font-semibold text-[var(--ink-muted)] uppercase tracking-wider px-1.5 mb-2">
            {t('nav.selectLanguage')}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {languages.map((item) => {
              const isSelected = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  data-active={isSelected ? 'true' : undefined}
                  onClick={() => {
                    setLanguage(item.code);
                    closeAllDrawers();
                  }}
                  className="nav-menu-item min-h-[44px] px-3 py-2 text-xs text-start flex items-center justify-between gap-2 border border-[var(--border-subtle)]"
                >
                  <span className="truncate">
                    {item.name}{' '}
                    <span className="text-[var(--ink-muted)] font-normal">
                      ({item.native})
                    </span>
                  </span>
                  {isSelected && (
                    <Check className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0" />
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
          className="pointer-events-auto max-w-lg mx-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-[var(--shadow-workbench)] p-2.5 flex flex-col gap-1 max-h-[calc(100dvh-5.5rem)] overflow-y-auto"
        >
          <Link
            href={localizeHref('/')}
            onClick={handleGoHome}
            data-active={cleanPathname === '/' ? 'true' : undefined}
            className="nav-menu-item min-h-[44px] px-3.5 py-2.5 text-sm font-medium flex items-center justify-between"
          >
            <span>{t('nav.home')}</span>
          </Link>

          <Link
            href={localizeHref('/about-us')}
            onClick={closeAllDrawers}
            data-active={isAboutActive ? 'true' : undefined}
            className="nav-menu-item min-h-[44px] px-3.5 py-2.5 text-sm font-medium flex items-center justify-between"
          >
            <span>{t('nav.about')}</span>
          </Link>

          <Link
            href={localizeHref('/how-to-use-tiktok-profile-viewer')}
            onClick={closeAllDrawers}
            data-active={cleanPathname === '/how-to-use-tiktok-profile-viewer' ? 'true' : undefined}
            className="nav-menu-item min-h-[44px] px-3.5 py-2.5 text-sm font-medium flex items-center justify-between"
          >
            <span>{t('nav.howToUse')}</span>
          </Link>

          <div className="pt-2.5 mt-1 border-t border-[var(--border-subtle)]">
            <span className="text-[11px] font-semibold text-[var(--ink-muted)] uppercase tracking-wider block px-3.5 mb-1.5">
              {t('nav.tools')}
            </span>
            <div className="grid grid-cols-1 gap-1">
              {TOOL_ITEMS.map((tool) => {
                const isToolActive = cleanPathname === tool.href;
                return (
                  <Link
                    key={tool.href}
                    href={localizeHref(tool.href)}
                    onClick={closeAllDrawers}
                    data-active={isToolActive ? 'true' : undefined}
                    className="nav-menu-item min-h-[44px] px-3.5 py-2 flex flex-col justify-center gap-0.5"
                  >
                    <span className="text-[13px] font-semibold text-current leading-snug">
                      {t(`nav.tool.${tool.key}.label`)}
                    </span>
                    <span className="text-[11px] font-normal text-[var(--ink-muted)] leading-snug">
                      {t(`nav.tool.${tool.key}.desc`)}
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