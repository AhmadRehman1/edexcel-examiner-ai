import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import AppNav from '@/components/nav/AppNav';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  return (
    <div style={{ minHeight: '100vh', background: '#ffffff', color: '#111827', display: 'flex', flexDirection: 'column' }}>
      <AppNav userEmail={user.email ?? ''} />
      <main className="fade" style={{ flex: 1, maxWidth: 1280, margin: '0 auto', width: '100%', padding: '0 32px' }}>
        {children}
      </main>
      <footer style={{ borderTop: '1px solid #e5e7eb', padding: '24px 32px', marginTop: 80 }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>
            Economics Examiner · 9EC0 · Pearson Edexcel A Level Economics
          </span>
          <span style={{ fontSize: 11, color: '#d1d5db', fontFamily: "'Inter', sans-serif" }}>
            For revision and practice only
          </span>
        </div>
      </footer>
    </div>
  );
}
