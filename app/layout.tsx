import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Riddled | A daily cultural riddle',
  description: 'Three clues. One answer. A new riddle every day.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-abyss font-sans text-slate-100 antialiased">{children}</body>
    </html>
  );
}
