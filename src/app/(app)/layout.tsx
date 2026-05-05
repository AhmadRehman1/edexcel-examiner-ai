import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import AppNav from '@/components/nav/AppNav';

export const dynamic = 'force-dynamic';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  let user: Awaited<ReturnType<Awaited<ReturnType<typeof createClient>>['auth']['getUser']>>['data']['user'] = null;
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    user = data.user;
  } catch {
    redirect('/login');
  }

  if (!user) redirect('/login');

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <AppNav userEmail={user.email ?? ''} />

      {/* Main content — offset by sidebar width */}
      <div style={{ flex: 1, marginLeft: 240, minHeight: '100vh', background: '#f0f4f8', display: 'flex', flexDirection: 'column' }}>
        <main className="fade" style={{ flex: 1, maxWidth: 1140, margin: '0 auto', width: '100%', padding: '40px 48px' }}>
          {children}
        </main>
        <footer style={{ borderTop: '1px solid #e2e8f0', padding: '18px 48px', background: '#fff' }}>
          <div style={{ maxWidth: 1140, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: '#94a3b8' }}>Economics Examiner · Edexcel 9EC0</span>
            <span style={{ fontSize: 11, color: '#cbd5e1' }}>For revision and practice only</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
