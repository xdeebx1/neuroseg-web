'use client';
import { useLang } from './LangProvider';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer>
      <div className="wrap foot">
        <span>{t.footer.left}</span>
        <span>{t.footer.right}</span>
      </div>
    </footer>
  );
}
