import type { Metadata, Viewport } from 'next';
import './globals.css';
import { LangProvider } from '@/components/LangProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';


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
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@500;600;700&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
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
