import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { en } from './en';
import { zh } from './zh';
import { ms } from './ms';

export type Language = 'en' | 'zh' | 'ms';

export const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
  { code: 'ms', label: 'BM' },
];

const DICTS: Record<Language, Record<string, string | string[]>> = { en, zh, ms };
const STORAGE_KEY = 'duomi-lang';

export function translate(lang: Language, key: string, params?: Record<string, string | number>): string {
  const raw = DICTS[lang][key] ?? en[key];
  if (raw === undefined) return key;
  let out: string;
  if (Array.isArray(raw)) {
    out = raw.join(' ');
  } else {
    out = raw;
  }
  if (params) {
    for (const [name, value] of Object.entries(params)) {
      out = out.split(`{${name}}`).join(String(value));
    }
  }
  return out;
}

export function translateArray(lang: Language, key: string): string[] {
  const raw = DICTS[lang][key] ?? en[key];
  if (Array.isArray(raw)) return raw;
  return typeof raw === 'string' ? [raw] : [];
}

interface I18nContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  /** Translate a single string, e.g. t('nav.home') or t('cart.count', { count: 2 }). */
  t: (key: string, params?: Record<string, string | number>) => string;
  /** Translate a string-array value (feature lists). */
  ta: (key: string) => string[];
}

const I18nContext = createContext<I18nContextValue | null>(null);

function loadSavedLang(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'zh' || saved === 'ms') return saved;
  } catch {
    // Storage unavailable — default to English.
  }
  return 'en';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(loadSavedLang);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Storage unavailable — the in-memory choice still works.
    }
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang === 'ms' ? 'ms' : 'en';
    document.title = translate(lang, 'meta.title');
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', translate(lang, 'meta.description'));
  }, [lang]);

  const setLang = useCallback((next: Language) => setLangState(next), []);
  const t = useCallback(
    (key: string, params?: Record<string, string | number>) => translate(lang, key, params),
    [lang]
  );
  const ta = useCallback((key: string) => translateArray(lang, key), [lang]);

  const value = useMemo(() => ({ lang, setLang, t, ta }), [lang, setLang, t, ta]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used inside an <I18nProvider>.');
  }
  return context;
}

/** Compact three-button language switcher. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang } = useI18n();
  return (
    <div className={`lang-switcher${className ? ` ${className}` : ''}`} role="group" aria-label="Language">
      {LANGUAGES.map((option) => (
        <button
          key={option.code}
          type="button"
          className={`lang-switcher__btn${lang === option.code ? ' is-active' : ''}`}
          aria-pressed={lang === option.code}
          onClick={() => setLang(option.code)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
