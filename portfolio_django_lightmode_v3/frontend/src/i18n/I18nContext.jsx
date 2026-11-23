import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const I18nContext = createContext(null);

function readInitialLang() {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'ar' || saved === 'en') return saved;
  } catch (e) {
    /* storage unavailable */
  }
  return 'en'; // English-first
}

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(readInitialLang);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('lang', lang);
    } catch (e) {
      /* ignore */
    }
  }, [lang]);

  const toggle = useCallback(() => setLang((l) => (l === 'en' ? 'ar' : 'en')), []);

  // t() accepts { en, ar } objects (returns the active language) or any other value as-is.
  const t = useCallback(
    (v) => (v && typeof v === 'object' && !Array.isArray(v) && 'en' in v ? v[lang] ?? v.en : v),
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, toggle, t, isRtl: lang === 'ar' }), [lang, toggle, t]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
