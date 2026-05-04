'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const [email,   setEmail]   = useState('');
  const [sent,    setSent]    = useState(false);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${location.origin}/auth/callback` },
    });
    if (error) setError(error.message); else setSent(true);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4" style={{ background: '#0a0a0a' }}>
      <div className="w-full max-w-sm space-y-10">
        {/* Logo */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center mb-6" style={{ width: 40, height: 40, background: '#e2b714' }}>
            <span className="font-serif text-black text-xl font-bold leading-none">E</span>
          </div>
          <h1 className="font-serif text-3xl" style={{ color: '#d1d0c5' }}>Examiner</h1>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] mt-1" style={{ color: '#646669' }}>9EC0 · Edexcel · A Level Economics</p>
        </div>

        {sent ? (
          <div className="p-5 text-center" style={{ border: '1px solid rgba(76,175,101,0.3)', background: 'rgba(76,175,101,0.05)' }}>
            <div className="font-mono text-sm mb-1" style={{ color: '#4caf65' }}>Magic link sent.</div>
            <div className="font-mono text-xs" style={{ color: '#646669' }}>Check your inbox and click the link to sign in.</div>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest mb-1.5" style={{ color: '#646669' }}>Email</div>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                required placeholder="your@email.com"
                className="w-full px-4 py-3 text-sm font-mono"
                style={{ background: '#111', border: '1px solid #2a2a2a', color: '#d1d0c5' }}
              />
            </div>
            {error && <div className="font-mono text-xs" style={{ color: '#ca4754' }}>{error}</div>}
            <button type="submit" disabled={loading || !email}
              className="w-full py-3 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors disabled:opacity-30"
              style={{ background: '#e2b714', color: '#000', border: 'none', cursor: loading ? 'wait' : 'pointer' }}
            >
              {loading ? 'Sending…' : 'Send magic link →'}
            </button>
          </form>
        )}

        <p className="text-center font-mono text-[10px]" style={{ color: '#646669' }}>
          No password required · Free to use
        </p>
      </div>
    </div>
  );
}
