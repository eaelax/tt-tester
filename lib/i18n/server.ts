// File: lib/i18n/server.ts
import { UI_DICTIONARIES } from './dictionaries-ui';
import { PAGE_DICTIONARIES } from './dictionaries-pages';
import { DEFAULT_LANGUAGE, type LanguageCode, type TranslationMap } from './types';

export interface ActiveLocaleDictionaries {
  uiDict: TranslationMap;
  pageDict: TranslationMap;
}

export function getLocaleDictionaries(
  lang: LanguageCode
): ActiveLocaleDictionaries {
  const enUi = UI_DICTIONARIES[DEFAULT_LANGUAGE];
  const enPage = PAGE_DICTIONARIES[DEFAULT_LANGUAGE];

  if (lang === DEFAULT_LANGUAGE) {
    return {
      uiDict: enUi,
      pageDict: enPage,
    };
  }

  return {
    uiDict: {
      ...enUi,
      ...(UI_DICTIONARIES[lang] || {}),
    },
    pageDict: {
      ...enPage,
      ...(PAGE_DICTIONARIES[lang] || {}),
    },
  };
}