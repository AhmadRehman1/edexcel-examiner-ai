import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Economics Examiner — Edexcel A Level 9EC0',
  description: 'Examiner-style marking and performance tracking for Edexcel A Level Economics.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">{children}</body>
    </html>
  );
}
