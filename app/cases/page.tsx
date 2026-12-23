'use client';
import Link from 'next/link';
import { useLang } from '@/components/LangProvider';
import { sampleRows, modelMean } from '@/lib/demo';

export default function CasesPage() {
  const { t, lang } = useLang();

  return (
    <div className="wrap">
      <div className="titlebar">
        <div>
          <h1 className="display">{t.cases.title}</h1>
          <div className="sub">{t.cases.sub}</div>
        </div>
        <span className="chip">{t.cases.last}</span>
      </div>

      <div className="cards4">
        <div className="card st2"><div className="lab">{t.cases.total}</div><div className="val mono">{lang === 'ar' ? '٠' : '0'}</div></div>
        <div className="card st2"><div className="lab">{t.cases.wtAvg}</div><div className="val mono">{modelMean.wt.toFixed(3)}</div></div>
        <div className="card st2"><div className="lab">{t.cases.tcAvg}</div><div className="val mono">{modelMean.tc.toFixed(3)}</div></div>
        <div className="card st2"><div className="lab">{t.cases.avgTime}</div><div className="val mono">{lang === 'ar' ? '١٫٥' : '1.5'}<small>{t.sec}</small></div></div>
      </div>

      <div className="filters">
        <span className="chip on">{t.cases.all}</span>
        <span className="chip">{t.cases.withGt}</span>
        <span className="chip">{t.cases.failed}</span>
        <span className="chip">{t.cases.running}</span>
      </div>

      <div className="card tblcard">
        <div className="trow head">
          <span />
          <span>{t.cases.colCase}</span>
          <span className="hide-sm">{t.cases.colDate}</span>
          <span>WT Dice</span>
          <span className="hide-sm">TC Dice</span>
          <span className="hide-sm">ET Dice</span>
          <span>{t.cases.colStatus}</span>
        </div>

        {sampleRows.map((row) => (
          <Link key={row.id} href={`/case/${row.id}`} className="trow click">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="thumb" src={row.thumb} alt="" />
            <div>
              <div className="cid mono">{row.id}</div>
              <div className="meta">{lang === 'ar' ? '٤ تسلسلات' : '4 sequences'}</div>
            </div>
            <div className="meta hide-sm" style={{ margin: 0 }}>{lang === 'ar' ? row.date : row.dateEn}</div>
            <div className="num">{row.dice.wt.toFixed(3)}</div>
            <div className={`num hide-sm${row.dice.tc === 0 ? ' mut' : ''}`}>{row.dice.tc.toFixed(3)}</div>
            <div className={`num hide-sm${row.dice.et === 0 ? ' mut' : ''}`}>{row.dice.et.toFixed(3)}</div>
            <span className="pill demo">{t.cases.demoRow}</span>
          </Link>
        ))}

        <div className="empty">
          <div style={{ color: 'var(--txt)', fontWeight: 600, marginBottom: 6 }}>{t.cases.emptyTitle}</div>
          {t.cases.emptyBody}
        </div>
      </div>

      <div style={{ marginTop: 16, fontSize: 11.5, color: 'var(--dim)' }}>{t.cases.disclaimer}</div>
      <div style={{ height: 28 }} />
    </div>
  );
}
