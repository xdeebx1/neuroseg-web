'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/components/LangProvider';
import { DEMO_ID } from '@/lib/demo';

type SlotKey = 't1' | 't1ce' | 't2' | 'flair';
const SLOTS: { key: SlotKey; label: string; sub: string; subEn: string }[] = [
  { key: 't1', label: 'T1', sub: 'بدون صبغة', subEn: 'no contrast' },
  { key: 't1ce', label: 'T1ce', sub: 'بالصبغة', subEn: 'contrast' },
  { key: 't2', label: 'T2', sub: 'بدون صبغة', subEn: 'no contrast' },
  { key: 'flair', label: 'FLAIR', sub: '', subEn: '' },
];

export default function NewCasePage() {
  const { t, lang } = useLang();
  const [files, setFiles] = useState<Record<SlotKey, File | null>>({ t1: null, t1ce: null, t2: null, flair: null });
  const [caseId, setCaseId] = useState('');
  const [notes, setNotes] = useState('');
  const [gt, setGt] = useState(false);
  const [connected, setConnected] = useState<boolean | null>(null);
  const [status, setStatus] = useState<'idle' | 'running' | 'error' | 'offline'>('idle');
  const [message, setMessage] = useState('');
  const inputs = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    fetch('/api/segment')
      .then((r) => r.json())
      .then((d) => setConnected(Boolean(d.connected)))
      .catch(() => setConnected(false));
  }, []);

  const setFile = (key: SlotKey, f: File | null) => setFiles((prev) => ({ ...prev, [key]: f }));
  const missing = SLOTS.filter((s) => !files[s.key]).map((s) => s.label);

  async function submit() {
    if (missing.length) {
      setStatus('error');
      setMessage(`${t.newPage.missing}${missing.join(' · ')}`);
      return;
    }
    setStatus('running');
    setMessage('');
    const form = new FormData();
    SLOTS.forEach((s) => form.append(s.key, files[s.key] as File));
    if (caseId.trim()) form.append('case_id', caseId.trim());
    if (notes.trim()) form.append('notes', notes.trim());
    form.append('has_ground_truth', String(gt));

    try {
      const res = await fetch('/api/segment', { method: 'POST', body: form });
      const data = await res.json().catch(() => ({}));
      if (res.status === 503) {
        setStatus('offline');
        setMessage(t.newPage.offline);
        return;
      }
      if (!res.ok) {
        setStatus('error');
        setMessage(data?.message || data?.error || `HTTP ${res.status}`);
        return;
      }
      setStatus('idle');
      setMessage(JSON.stringify(data));
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : 'Request failed');
    }
  }

  return (
    <div className="wrap">
      <div className="steps">
        <span className="st on"><span className="n">1</span>{t.newPage.steps[0]}</span>
        <span className="sep" />
        <span className="st"><span className="n">2</span>{t.newPage.steps[1]}</span>
        <span className="sep" />
        <span className="st"><span className="n">3</span>{t.newPage.steps[2]}</span>
      </div>

      <div className="grid2">
        <section>
          <div className="notice" style={{ marginTop: 16 }}>
            <b>{t.newPage.warnTitle}.</b> {t.newPage.warnBody}
          </div>

          {connected === false && (
            <div className="notice" style={{ marginTop: 16 }}>
              <b>{t.newPage.offlineTitle}.</b> {t.newPage.offlineBody}{' '}
              <Link href={`/case/${DEMO_ID}`} style={{ color: 'var(--teal)' }}>{t.newPage.demoLink}</Link>
            </div>
          )}

          <div className="card pad" style={{ marginTop: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12, flexWrap: 'wrap' }}>
              <div>
                <h2 style={{ fontSize: 16 }}>{t.newPage.imagesTitle}</h2>
                <div className="muted" style={{ fontSize: 12.5, marginTop: 3 }}>{t.newPage.imagesSub}</div>
              </div>
              <span className="chip">{t.newPage.formats}</span>
            </div>

            <div className="slots">
              {SLOTS.map((s) => {
                const f = files[s.key];
                return (
                  <div
                    key={s.key}
                    className={`slot${f ? ' filled' : ''}`}
                    role="button"
                    tabIndex={0}
                    onClick={() => inputs.current[s.key]?.click()}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') inputs.current[s.key]?.click(); }}
                  >
                    <input
                      ref={(el) => { inputs.current[s.key] = el; }}
                      type="file"
                      accept=".nii,.gz,application/gzip"
                      style={{ display: 'none' }}
                      onChange={(e) => setFile(s.key, e.target.files?.[0] ?? null)}
                    />
                    <div className="sl-top">
                      <span className="tag">{s.label}<small>{lang === 'ar' ? s.sub : s.subEn}</small></span>
                      {f && <span className="ok">✓</span>}
                    </div>
                    {f ? (
                      <div>
                        <div className="fname mono">{f.name}</div>
                        <div className="fsize">{(f.size / 1048576).toFixed(1)} MB · {t.newPage.uploaded}</div>
                      </div>
                    ) : (
                      <>
                        <div className="slot-ico">↑</div>
                        <div>
                          <div className="stitle">{t.newPage.drop}</div>
                          <div className="ssub">{t.newPage.pick}</div>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card pad" style={{ marginTop: 14 }}>
            <h2 style={{ fontSize: 16 }}>{t.newPage.dataTitle}</h2>
            <div className="muted" style={{ fontSize: 12.5, marginTop: 3 }}>{t.newPage.dataSub}</div>
            <div className="fields">
              <div>
                <label className="lbl" htmlFor="caseid">{t.newPage.caseId}</label>
                <input id="caseid" className="input mono" value={caseId} onChange={(e) => setCaseId(e.target.value)} placeholder={t.newPage.caseIdPh} />
              </div>
              <div>
                <label className="lbl" htmlFor="notes">{t.newPage.notes}</label>
                <input id="notes" className="input" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t.newPage.notesPh} />
              </div>
            </div>
            <label className="check">
              <input type="checkbox" checked={gt} onChange={(e) => setGt(e.target.checked)} />
              {t.newPage.gt}
            </label>
          </div>

          <div className="runbar">
            <div className="hint">
              {t.newPage.hintA}<br />
              <span style={{ color: 'var(--dim)' }}>{t.newPage.hintB}</span>
            </div>
            <button className="btn primary big" type="button" onClick={submit} disabled={status === 'running' || connected === false}>
              {status === 'running' ? t.newPage.running : t.newPage.run}
            </button>
          </div>

          {(status === 'error' || status === 'offline' || (status === 'idle' && message)) && (
            <div className={`notice${status === 'offline' ? '' : ' err'}`} style={{ marginTop: 12 }}>
              {message || t.newPage.offline}
            </div>
          )}
        </section>

        <aside className="side">
          <div className="card pad">
            <h2 style={{ fontSize: 16 }}>{t.newPage.howTitle}</h2>
            <div className="arch">
              <div>{lang === 'ar' ? 'المتصفح' : 'Browser'}<br /><span style={{ fontSize: 10, color: 'var(--dim)' }}>{lang === 'ar' ? 'رفع + عرض' : 'upload + view'}</span></div>
              <span>←</span>
              <div>Next.js<br /><span style={{ fontSize: 10, color: 'var(--dim)' }}>API route</span></div>
              <span>←</span>
              <div>nnU-Net<br /><span style={{ fontSize: 10, color: 'var(--dim)' }}>GPU server</span></div>
            </div>
            <div className="flow">
              {t.newPage.how.map((h, i) => (
                <div key={h.t}>
                  {i > 0 && <div className="vline" />}
                  <div className="fstep">
                    <div className="fnum">{i + 1}</div>
                    <div><h4>{h.t}</h4><p>{h.d}</p></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card pad">
            <h2 style={{ fontSize: 16 }}>{t.newPage.preTitle}</h2>
            <div className="bullets">
              {t.newPage.pre.map((p) => (
                <div key={p}><i>•</i><span>{p}</span></div>
              ))}
            </div>
          </div>

          <div className="note">
            <h4>⚠ {t.newPage.noteTitle}</h4>
            <p>{t.newPage.noteBody}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
