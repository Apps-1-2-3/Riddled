import type { Metadata } from 'next';
import Script from 'next/script';
import { ProgressProvider } from '@/components/progress-provider';
import './globals.css';

// GTM container IDs are designed to be public. Set NEXT_PUBLIC_GTM_ID in Vercel
// to override this deployment's container without changing application code.
const googleTagManagerId = process.env.NEXT_PUBLIC_GTM_ID ?? 'GTM-T2JX7BK4';

export const metadata: Metadata = {
  title: 'Riddled | A daily cultural riddle',
  description: 'Three clues. One answer. A new riddle every day.',
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-abyss font-sans text-slate-100 antialiased">
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtm.js?id=${googleTagManagerId}`}
        />
        <Script id="google-tag-manager-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`}
        </Script>
        <ProgressProvider>{children}</ProgressProvider>
      </body>
    </html>
  );
}
