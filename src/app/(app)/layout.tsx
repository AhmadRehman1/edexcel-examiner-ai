import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import AppNav from '@/components/nav/AppNav';
import { T } from '@/components/ui/primitives';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  return (
    <div style={{ minHeight: '100vh', background: T.bg, color: T.text, display: 'flex', flexDirection: 'column' }}>
      <AppNav userEmail={user.email ?? ''} />
      <main className="fade" style={{ flex: 1 }}>{children}</main>
      <footer style={{ borderTop: `1px solid ${T.border}`, padding: '32px', marginTop: 80 }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontFamily: "'Fraunces', Georgia, serif", color: T.textDim, fontSize: 14, fontStyle: 'italic' }}>Examiner</span>
            <span style={{ fontSize: 11, color: T.faint, fontFamily: "'Inter', sans-serif", marginLeft: 8 }}>9EC0 · Pearson Edexcel · A Level Economics A</span>
          </div>
          <div style={{ display: 'flex', gap: 24 }}>
            {['About', 'Mark schemes', 'Spec', 'Privacy'].map(l => (
              <span key={l} style={{ fontSize: 12, color: T.muted, cursor: 'pointer', fontFamily: "'Inter', sans-serif" }}>{l}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
