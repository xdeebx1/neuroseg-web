'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useLang } from './LangProvider';

export default function Header() {
  const { t, lang, setLang } = useLang();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const is = (p: string) => (p === '/' ? path === '/' : path.startsWith(p));

  return (
    <header className="site-header">
      <div className="wrap hdr">
        <Link href="/" className="brand" aria-label="NeuroSeg">
          <span className="logo">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 3.6c2.6 0 4.7 1.9 4.7 4.2 1.6.5 2.6 1.9 2.6 3.5 0 1.2-.6 2.3-1.6 3 .4.6.6 1.3.6 2 0 2.1-1.9 3.8-4.2 3.8-1 0-1.9-.3-2.6-.9-.7.6-1.6.9-2.6.9C6.6 20.1 4.7 18.4 4.7 16.3c0-.7.2-1.4.6-2-1-.7-1.6-1.8-1.6-3 0-1.6 1-3 2.6-3.5C6.3 5.5 8.4 3.6 12 3.6Z" stroke="#062018" strokeWidth="1.5"/>
              <circle cx="12" cy="12" r="2.6" stroke="#062018" strokeWidth="1.5"/>
            </svg>
          </span>
          <span>
            <span className="wordmark">Neuro<span>Seg</span></span>
            <span className="tagline" style={{ display: 'block' }}>{t.brandSub}</span>
          </span>
        </Link>

        <nav className={`main${open ? ' open' : ''}`} onClick={() => setOpen(false)}>
          <Link href="/" className={is('/') ? 'active' : ''}>{t.nav.home}</Link>
          <Link href="/cases" className={is('/cases') ? 'active' : ''}>{t.nav.cases}</Link>
          <Link href="/about" className={is('/about') ? 'active' : ''}>{t.nav.about}</Link>
          <a href="https://github.com/xdeebx1/brain-tumor-segmentation" target="_blank" rel="noreferrer">{t.nav.github}</a>
          <span className="navsep" />
          <Link href="/new" className="btn primary sm">{t.nav.newCase}</Link>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="lang" role="group" aria-label="Language">
            <button type="button" className={lang === 'ar' ? 'on' : ''} onClick={() => setLang('ar')}>ع</button>
            <button type="button" className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
          </div>
          <button className="burger" type="button" aria-label="Menu" onClick={() => setOpen((v) => !v)}>☰</button>
        </div>
      </div>
    </header>
  );
}
