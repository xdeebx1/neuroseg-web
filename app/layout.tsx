import type { Metadata, Viewport } from 'next';
import { Noto_Sans_Arabic, Noto_Kufi_Arabic } from 'next/font/google';
import './globals.css';
import { LangProvider } from '@/components/LangProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const sans = Noto_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});
const display = Noto_Kufi_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NeuroSeg — تقسيم أورام المخ',
  description: 'تقسيم أورام المخ من صور الـMRI بموديل nnU-Net المتدرب على BraTS 2021.',
};

export const viewport: Viewport = {
  themeColor: '#06090E',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${sans.variable} ${display.variable}`}>
      <body>
        <LangProvider>
          <Header />
          <main style={{ flex: 1 }}>{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
