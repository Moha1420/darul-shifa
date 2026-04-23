import type { Metadata } from 'next';
import { Cormorant_Garamond, Lato, Noto_Naskh_Arabic } from 'next/font/google';
import { Providers } from '@/components/providers';
import { Toaster } from 'sonner';
import './globals.css';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const body = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-body',
  display: 'swap',
});

const arabic = Noto_Naskh_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s | Darul-Shifa\'i',
    default: 'Darul-Shifa\'i — Remote Medical Consultancy',
  },
  description:
    'Connect with certified physicians from the comfort of your home. Book video, audio, or chat consultations in minutes.',
  keywords: ['telemedicine', 'online doctor', 'remote consultation', 'healthcare'],
  openGraph: {
    siteName: "Darul-Shifa'i",
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${display.variable} ${body.variable} ${arabic.variable} font-sans antialiased`}>
        <Providers>
          {children}
          <Toaster position="top-right" richColors />
        </Providers>
      </body>
    </html>
  );
}
