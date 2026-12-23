'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { useLang } from '@/components/LangProvider';
import { demo, DEMO_ID } from '@/lib/demo';

type Layer = 'pred' | 'gt' | 'cmp';
type Region = 'wt' | 'tc' | 'et';

export default function CasePage() {
  const params = useParams<{ id: string }>();
  const { t, lang } = useLang();
  const id = typeof params?.id === 'string' ? params.id : Array.isArray(params?.id) ? params.id[0] : '';
  const [layer, setLayer] = useState<Layer>('pred');
  const [on, setOn] = useState<Record<Region, boolean>>({ wt: true, tc: true, et: true });

  if (id !== DEMO_ID) {
    return (
      <div className="wrap">
        <div className="empty" style={{ paddingTop: 80 }}>
          <div style={{ color: 'var(--txt)', fontWeight: 600, marginBottom: 8 }}>{t.result.noCase}</div>
          <Link href="/cases" className="btn sm" style={{ marginTop: 10 }}>{t.result.back}</Link>
        </div>
      </div>
    );
  }

  const regions: { key: Region; color: string; label: string }[] = [
    { key: 'wt', color: 'var(--ed)', label: t.result.wt },
    { key: 'tc', color: 'var(--ncr)', label: t.result.tc },
    { key: 'et', color: 'var(--et)', label: t.result.et },
  ];
  const fmt = (n: number) => (lang === 'ar' ? n.toFixed(1).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]) : n.toFixed(1));

  return (
    <div className="wrap">
      <div className="toolbar">
        <div className="crumb">
          <Link href="/cases">{t.result.back}</Link> / <b className="mono">{demo.id}</b>
        </div>
        <div className="seg" role="group">
          <button type="button" className="on">{t.result.axial}</button>
          <button type="button" disabled style={{ opacity: 0.45 }}>{t.result.coronal}</button>
          <button type="button" disabled style={{ opacity: 0.45 }}>{t.result.sagittal}</button>
        </div>
      </div>

      <div className="viewgrid">
        <div className="viewer">
          <div className="vhead">
            <span className="t mono">{demo.id} · FLAIR</span>
            <div className="seg sm">
              <button type="button" className={layer === 'pred' ? 'on' : ''} onClick={() => setLayer('pred')}>{t.result.pred}</button>
              <button type="button" className={layer === 'gt' ? 'on' : ''} onClick={() => setLayer('gt')}>{t.result.gt}</button>
              <button type="button" className={layer === 'cmp' ? 'on' : ''} onClick={() => setLayer('cmp')}>{t.result.diff}</button>
            </div>
          </div>

          <div className="canvas">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={demo.images[layer]} alt={`${demo.id} ${layer}`} />
            <div className="legend">
              {regions.filter((r) => on[r.key]).map((r) => (
                <div key={r.key}>
                  <span className="dot" style={{ background: r.color }} />
                  {r.label.split(' (')[0]} — <span dir="ltr">{fmt(demo.volumes[r.key])} {t.result.volume}</span>
                </div>
              ))}
            </div>
            <div className="corner mono">axial · slice {demo.slice.index} / {demo.slice.total} · 240×240 mm</div>
          </div>

          <div className="vfoot">
            <span className="mono" style={{ fontSize: 12, color: 'var(--muted)' }}>{demo.slice.index}</span>
            <div className="big-track"><i style={{ width: '60%' }} /><b style={{ insetInlineStart: 'calc(60% - 7px)' }} /></div>
            <span className="mono" style={{ fontSize: 12, color: 'var(--muted)' }}>{demo.slice.total}</span>
          </div>
        </div>

        <aside className="rt">
          <div className="card pad">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: 10 }}>
              <h2 className="mono" style={{ fontSize: 15 }}>{demo.id}</h2>
              <span className="pill demo">{t.result.demoBadge}</span>
            </div>
            <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>{t.result.seconds.replace('{s}', lang === 'ar' ? '١٫٤' : '1.4')} · fold 0</div>
            <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
              <span className="chip">{lang === 'ar' ? 'حالة عندها ماسك أرضي' : 'Has ground truth'}</span>
              <span className="chip">{lang === 'ar' ? '٤ تسلسلات' : '4 sequences'}</span>
              <span className="chip mono">{demo.size}</span>
            </div>
          </div>

          <div className="card pad">
            <h2 style={{ fontSize: 15, marginBottom: 6 }}>{t.result.regions}</h2>
            {regions.map((r) => (
              <div className="region" key={r.key}>
                <span className="nm"><span className="dot" style={{ background: r.color }} />{r.label}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span className="vol mono">{fmt(demo.volumes[r.key])} {t.result.volume}</span>
                  <button
                    type="button"
                    className={`sw${on[r.key] ? '' : ' off'}`}
                    aria-label={r.label}
                    onClick={() => setOn((s) => ({ ...s, [r.key]: !s[r.key] }))}
                  ><i /></button>
                </span>
              </div>
            ))}
          </div>

          <div className="card pad">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
              <h2 style={{ fontSize: 15 }}>{t.result.metrics}</h2>
              <span style={{ fontSize: 11.5, color: 'var(--dim)' }}>{t.result.vsGt}</span>
            </div>
            {regions.map((r) => (
              <div className="mrow" key={r.key}>
                <span className="k">{r.label.split(' (')[0]}</span>
                <div className="bar"><i style={{ width: `${demo.scores[r.key].dice * 100}%` }} /></div>
                <span className="v mono">{demo.scores[r.key].dice.toFixed(3)}</span>
                <span className="iou mono">IoU {demo.scores[r.key].iou.toFixed(3)}</span>
              </div>
            ))}
            <div className="muted" style={{ fontSize: 11.5, marginTop: 8, lineHeight: 1.7 }}>{t.result.demoNote}</div>
          </div>

          <div className="acts">
            <button className="btn primary" type="button" disabled title={t.newPage.offlineTitle}>{t.result.downloadMask}</button>
            <a className="btn" href={demo.images.pred} download={`${demo.id}-segmentation.png`}>{t.result.downloadPng}</a>
          </div>

          <div style={{ fontSize: 11, color: 'var(--dim)', lineHeight: 1.9 }}>{t.result.modelNote}</div>
        </aside>
      </div>
    </div>
  );
}
