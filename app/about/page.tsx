'use client';
import { useLang } from '@/components/LangProvider';
import { modelMean } from '@/lib/demo';

export default function AboutPage() {
  const { t, lang } = useLang();
  const f = (n: number) => n.toFixed(3);

  return (
    <div className="wrap">
      <article className="prose">
        <h1 className="display">{t.about.title}</h1>
        <p style={{ fontSize: 15, color: 'var(--txt)' }}>{t.about.lead}</p>

        <h2>{t.about.h1}</h2>
        <p>{t.about.p1}</p>

        <h2>{t.about.h2}</h2>
        <p>{t.about.p2}</p>
        <table>
          <thead>
            <tr>
              <th>{lang === 'ar' ? 'المنطقة' : 'Region'}</th>
              <th>Dice</th>
              <th>IoU</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>{t.stats.wt}</td><td className="n">{f(modelMean.wt)}</td><td className="n">0.909</td></tr>
            <tr><td>{t.stats.tc}</td><td className="n">{f(modelMean.tc)}</td><td className="n">0.854</td></tr>
            <tr><td>{t.stats.et}</td><td className="n">{f(modelMean.et)}</td><td className="n">0.762</td></tr>
          </tbody>
        </table>

        <h2>{t.about.h3}</h2>
        <p>{t.about.p3}</p>

        <h2>{t.about.h4}</h2>
        <p>
          {t.about.p4}{' '}
          <a href="https://github.com/xdeebx1/brain-tumor-segmentation" target="_blank" rel="noreferrer" style={{ color: 'var(--teal)' }}>
            github.com/xdeebx1/brain-tumor-segmentation
          </a>
        </p>
        <ul>
          <li>nnU-Net v2.8.1 — <span style={{ direction: 'ltr', display: 'inline-block' }}>Dataset137_BraTS2021</span>, fold 0</li>
          <li>huggingface.co/MIC-DKFZ/nnUNet_brats2021</li>
          <li>BraTS 2021 · Synapse syn25829067</li>
        </ul>
      </article>
    </div>
  );
}
