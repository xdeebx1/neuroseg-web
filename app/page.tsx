'use client';
import Link from 'next/link';
import { useLang } from '@/components/LangProvider';
import { DEMO_ID, modelMean } from '@/lib/demo';

export default function HomePage() {
  const { t, lang } = useLang();
  const pct = (n: number) => (n * 100).toFixed(1);

  return (
    <div className="wrap">
      <section className="hero">
        <div>
          <span className="badge"><i /> {t.hero.badge}</span>
          <h1 className="display">{t.hero.title}</h1>
          <p>{t.hero.body}</p>
          <div className="cta">
            <Link className="btn primary" href="/new">{t.hero.cta}</Link>
            <Link className="btn" href={`/case/${DEMO_ID}`}>{t.hero.cta2}</Link>
            <span style={{ fontSize: 12.5, color: 'var(--dim)' }}>{t.hero.formats}</span>
          </div>
        </div>

        <div className="preview">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/00211-pred.png" alt="BraTS2021_00211 segmentation overlay" />
          <div className="pv-top">
            <span className="pv-case mono">BraTS2021_00211 · axial FLAIR · slice 93</span>
          </div>
          <div className="pv-bar">
            <div className="pv-legend">
              <div><span className="dot" style={{ background: 'var(--ed)' }} />{t.legend.ed}</div>
              <div><span className="dot" style={{ background: 'var(--ncr)' }} />{t.legend.ncr}</div>
              <div><span className="dot" style={{ background: 'var(--et)' }} />{t.legend.et}</div>
            </div>
            <div className="pv-scores">
              <span className="mono">WT 0.991</span>
              <span className="mono">TC 0.991</span>
              <span className="mono">ET 0.974</span>
            </div>
          </div>
        </div>
      </section>

      <div className="sect">
        <h2>{t.statsTitle}</h2>
        <span style={{ fontSize: 12, color: 'var(--dim)' }}>{t.statsNote}</span>
      </div>

      <div className="stats">
        <div className="card stat">
          <div className="lab">{t.stats.wt}</div>
          <div className="val mono">{pct(modelMean.wt)}<small>%</small></div>
          <div className="sub">IoU 0.909</div>
        </div>
        <div className="card stat">
          <div className="lab">{t.stats.tc}</div>
          <div className="val mono">{pct(modelMean.tc)}<small>%</small></div>
          <div className="sub">IoU 0.854</div>
        </div>
        <div className="card stat">
          <div className="lab">{t.stats.et}</div>
          <div className="val mono">{pct(modelMean.et)}<small>%</small></div>
          <div className="sub">IoU 0.762</div>
        </div>
        <div className="card stat">
          <div className="lab">{t.stats.time}</div>
          <div className="val mono">{lang === 'ar' ? '١٫٥' : '1.5'}<small>{t.sec}</small></div>
          <div className="sub">Kaggle T4</div>
        </div>
      </div>

      <div className="feats">
        <div className="card feat">
          <div className="ico">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#2BD4B0" strokeWidth="1.7"><path d="M12 3v12m0 0 4-4m-4 4-4-4" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /></svg>
          </div>
          <div><h3>{t.features.a.t}</h3><p>{t.features.a.d}</p></div>
        </div>
        <div className="card feat">
          <div className="ico">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#2BD4B0" strokeWidth="1.7"><path d="M4 19V5m0 14h16" /><path d="M7 15l3-4 3 2 4-6" /></svg>
          </div>
          <div><h3>{t.features.b.t}</h3><p>{t.features.b.d}</p></div>
        </div>
        <div className="card feat">
          <div className="ico">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#2BD4B0" strokeWidth="1.7"><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /><path d="M9 13h6M9 17h4" /></svg>
          </div>
          <div><h3>{t.features.c.t}</h3><p>{t.features.c.d}</p></div>
        </div>
      </div>

      <div style={{ height: 28 }} />
    </div>
  );
}
