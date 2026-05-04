import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Examiner — 9EC0 Edexcel Economics A*',
  description: 'Senior Edexcel Economics examiner AI. Real mark schemes. A* model rewrites.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-zinc-100 antialiased">{children}</body>
    </html>
  );
}
