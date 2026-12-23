'use client';
import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { dict, Lang } from '@/lib/i18n';

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: typeof dict['ar'] };
const LangCtx = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('ar');

  useEffect(() => {
    const saved = (typeof window !== 'undefined' && localStorage.getItem('ns-lang')) as Lang | null;
    if (saved === 'en' || saved === 'ar') setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('ns-lang', lang); } catch {}
  }, [lang]);

  const value = useMemo<Ctx>(() => ({
    lang,
    setLang: setLangState,
    t: dict[lang] as unknown as typeof dict['ar'],
  }), [lang]);

  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export function useLang() {
  const ctx = useContext(LangCtx);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
