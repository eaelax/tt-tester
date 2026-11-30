// File: lib/settings-store.ts
'use client';

import {
  createContext,
  createElement,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_SETTINGS,
  SiteSettings,
  AdPlacement,
  sanitizeSiteSettings,
} from './settings-defaults';

export { DEFAULT_SETTINGS, type SiteSettings, type AdPlacement };

export interface SaveSettingsResponse {
  ok: boolean;
  persisted?: boolean;
  backend?: string;
  notice?: string;
  error?: string;
}

interface SiteSettingsContextValue {
  settings: SiteSettings;
  saveSettings: (newSettings: SiteSettings) => Promise<SaveSettingsResponse>;
}

interface SiteSettingsProviderProps {
  initialSettings?: SiteSettings;
  children: ReactNode;
}

const SETTINGS_CHANGE_EVENT = 'tpv_settings_updated';

const SiteSettingsContext = createContext<SiteSettingsContextValue | null>(null);

export async function saveGlobalSettings(
  newSettings: SiteSettings
): Promise<SaveSettingsResponse> {
  try {
    const res = await fetch('/api/settings', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(newSettings),
    });

    const json = (await res.json()) as {
      settings?: unknown;
      persisted?: boolean;
      backend?: string;
      notice?: string;
      error?: string;
    };

    if (!res.ok) {
      return {
        ok: false,
        error: json.error || `Failed to save settings (HTTP ${res.status}).`,
      };
    }

    if (json.settings && typeof window !== 'undefined') {
      const sanitized = sanitizeSiteSettings(json.settings);
      window.dispatchEvent(
        new CustomEvent<SiteSettings>(SETTINGS_CHANGE_EVENT, {
          detail: sanitized,
        })
      );
    }

    return {
      ok: true,
      persisted: Boolean(json.persisted),
      backend: json.backend,
      notice: json.notice,
    };
  } catch (err: unknown) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Network error saving settings.',
    };
  }
}

export function SiteSettingsProvider({
  initialSettings,
  children,
}: SiteSettingsProviderProps) {
  const baseSettings = useMemo(
    () => sanitizeSiteSettings(initialSettings ?? DEFAULT_SETTINGS),
    [initialSettings]
  );

  const baseKey = useMemo(() => JSON.stringify(baseSettings), [baseSettings]);

  const [override, setOverride] = useState<{
    baseKey: string;
    settings: SiteSettings;
  } | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleSettingsChange = (event: Event) => {
      const customEvent = event as CustomEvent<SiteSettings>;
      if (customEvent.detail) {
        setOverride({
          baseKey,
          settings: sanitizeSiteSettings(customEvent.detail),
        });
      }
    };

    window.addEventListener(SETTINGS_CHANGE_EVENT, handleSettingsChange);
    return () => {
      window.removeEventListener(SETTINGS_CHANGE_EVENT, handleSettingsChange);
    };
  }, [baseKey]);

  const settings =
    override && override.baseKey === baseKey ? override.settings : baseSettings;

  const value = useMemo<SiteSettingsContextValue>(
    () => ({
      settings,
      saveSettings: saveGlobalSettings,
    }),
    [settings]
  );

  return createElement(SiteSettingsContext.Provider, { value }, children);
}

export function useSiteSettings(): [
  SiteSettings,
  (newSettings: SiteSettings) => Promise<SaveSettingsResponse>,
] {
  const ctx = useContext(SiteSettingsContext);
  if (ctx) {
    return [ctx.settings, ctx.saveSettings];
  }
  return [DEFAULT_SETTINGS, saveGlobalSettings];
}