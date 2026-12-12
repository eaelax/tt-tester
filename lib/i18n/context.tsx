// File: lib/i18n/context.tsx
'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  DEFAULT_LANGUAGE,
  LanguageCode,
  LanguageInfo,
  SUPPORTED_LANGUAGES,
  TranslationMap,
  extractLangFromPathname,
  getLanguageInfo,
  isSupportedLanguage,
  localizeHref as buildLocalizedHref,
  stripLangPrefix,
} from './types';

const STORAGE_KEY = 'tpv_selected_language';
const LANG_CHANGE_EVENT = 'tpv:language-changed';

type InterpolationVars = Record<string, string | number>;

interface I18nProviderProps {
  children: React.ReactNode;
  initialLang?: LanguageCode;
  initialUiDict?: TranslationMap;
  initialPageDict?: TranslationMap;
}

interface I18nContextValue {
  lang: LanguageCode;
  languageInfo: LanguageInfo;
  dir: 'ltr' | 'rtl';
  languages: LanguageInfo[];
  setLanguage: (code: LanguageCode) => void;
  localizeHref: (href: string) => string;
  t: (key: string, vars?: InterpolationVars) => string;
  translateText: (text: string) => string;
}

interface ClientLocaleOverride {
  lang: LanguageCode;
  pathname: string;
  uiDict?: TranslationMap;
  pageDict?: TranslationMap;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function interpolate(template: string, vars?: InterpolationVars): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, token: string) => {
    const val = vars[token];
    return val !== undefined && val !== null ? String(val) : `{${token}}`;
  });
}

async function loadLocaleMapsOnDemand(
  code: LanguageCode
): Promise<{ uiDict: TranslationMap; pageDict: TranslationMap } | null> {
  try {
    const [{ UI_DICTIONARIES }, { PAGE_DICTIONARIES }] = await Promise.all([
      import('./dictionaries-ui'),
      import('./dictionaries-pages'),
    ]);

    return {
      uiDict: {
        ...UI_DICTIONARIES[DEFAULT_LANGUAGE],
        ...(UI_DICTIONARIES[code] || {}),
      },
      pageDict: {
        ...PAGE_DICTIONARIES[DEFAULT_LANGUAGE],
        ...(PAGE_DICTIONARIES[code] || {}),
      },
    };
  } catch {
    return null;
  }
}

export function I18nProvider({
  children,
  initialLang = DEFAULT_LANGUAGE,
  initialUiDict = {},
  initialPageDict = {},
}: I18nProviderProps) {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const [manualOverride, setManualOverride] =
    useState<ClientLocaleOverride | null>(null);

  const urlLang = extractLangFromPathname(pathname);
  const activeOverride =
    manualOverride && manualOverride.pathname === pathname
      ? manualOverride
      : null;

  const lang: LanguageCode =
    activeOverride?.lang ?? urlLang ?? initialLang ?? DEFAULT_LANGUAGE;

  const activeUiDict =
    activeOverride && activeOverride.lang === lang && activeOverride.uiDict
      ? activeOverride.uiDict
      : initialUiDict;

  const activePageDict =
    activeOverride && activeOverride.lang === lang && activeOverride.pageDict
      ? activeOverride.pageDict
      : initialPageDict;

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleCustom = (e: Event) => {
      const custom = e as CustomEvent<{ lang?: string }>;
      const nextLang = custom.detail?.lang;
      if (nextLang && isSupportedLanguage(nextLang)) {
        const currentPath = window.location.pathname || '/';
        setManualOverride({ lang: nextLang, pathname: currentPath });
        void loadLocaleMapsOnDemand(nextLang).then((loaded) => {
          if (!loaded) return;
          setManualOverride((prev) =>
            prev && prev.lang === nextLang && prev.pathname === currentPath
              ? { ...prev, uiDict: loaded.uiDict, pageDict: loaded.pageDict }
              : prev
          );
        });
      }
    };

    window.addEventListener(LANG_CHANGE_EVENT, handleCustom);
    return () => {
      window.removeEventListener(LANG_CHANGE_EVENT, handleCustom);
    };
  }, []);

  const languageInfo = useMemo(() => getLanguageInfo(lang), [lang]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = languageInfo.code;
    document.documentElement.dir = languageInfo.dir;
  }, [languageInfo]);

  const setLanguage = useCallback(
    (code: LanguageCode) => {
      setManualOverride({ lang: code, pathname });

      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem(STORAGE_KEY, code);
          window.dispatchEvent(
            new CustomEvent(LANG_CHANGE_EVENT, { detail: { lang: code } })
          );
        } catch {
          // Ignore storage write errors in restricted browsing modes
        }
      }

      void loadLocaleMapsOnDemand(code).then((loaded) => {
        if (!loaded) return;
        setManualOverride((prev) =>
          prev && prev.lang === code && prev.pathname === pathname
            ? { ...prev, uiDict: loaded.uiDict, pageDict: loaded.pageDict }
            : prev
        );
      });

      const stripped = stripLangPrefix(pathname);
      const targetPath = buildLocalizedHref(stripped, code);
      const search = typeof window !== 'undefined' ? window.location.search : '';
      const nextUrl = `${targetPath}${search}`;

      if (nextUrl !== `${pathname}${search}`) {
        router.push(nextUrl);
      }
    },
    [pathname, router]
  );

  const localizeHref = useCallback(
    (href: string) => buildLocalizedHref(href, lang),
    [lang]
  );

  const t = useCallback(
    (key: string, vars?: InterpolationVars): string => {
      const resolved = activeUiDict[key] ?? activePageDict[key] ?? key;
      return interpolate(resolved, vars);
    },
    [activeUiDict, activePageDict]
  );

  const translateText = useCallback((text: string): string => text, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      languageInfo,
      dir: languageInfo.dir,
      languages: SUPPORTED_LANGUAGES,
      setLanguage,
      localizeHref,
      t,
      translateText,
    }),
    [lang, languageInfo, setLanguage, localizeHref, t, translateText]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (ctx) return ctx;

  return {
    lang: DEFAULT_LANGUAGE,
    languageInfo: SUPPORTED_LANGUAGES[0],
    dir: 'ltr',
    languages: SUPPORTED_LANGUAGES,
    setLanguage: () => {},
    localizeHref: (href: string) => href,
    t: (key: string, vars?: InterpolationVars) => interpolate(key, vars),
    translateText: (text: string) => text,
  };
}