'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const signIn = async () => {
    if (!email.trim()) return;
    setLoading(true);
    setError('');
    const supabase = createClient();
    const { error: err } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    if (err) setError(err.message);
    else setSent(true);
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh', background: '#f9fafb',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: "'Inter', sans-serif", padding: '0 24px',
    }}>
      <div style={{ width: '100%', maxWidth: 400 }}>

        {/* Brand mark */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 52, height: 52, background: '#1e3a5f', borderRadius: 10,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px',
            fontFamily: "'Fraunces', Georgia, serif", fontSize: 28,
            color: '#fff', fontStyle: 'italic', fontWeight: 500,
          }}>E</div>
          <h1 style={{ fontSize: 20, fontWeight: 600, color: '#111827', marginBottom: 4 }}>
            Economics Examiner
          </h1>
          <p style={{ fontSize: 13, color: '#6b7280' }}>Edexcel A Level Economics · 9EC0</p>
        </div>

        {sent ? (
          <div style={{
            background: '#fff', border: '1px solid #e5e7eb',
            borderRadius: 10, padding: 32, textAlign: 'center',
            boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
          }}>
            <div style={{
              width: 44, height: 44, background: '#ecfdf5', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px', fontSize: 20, color: '#059669',
            }}>✓</div>
            <p style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: 6 }}>Check your email</p>
            <p style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.5 }}>
              We sent a sign-in link to <strong style={{ color: '#374151' }}>{email}</strong>
            </p>
            <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 16 }}>
              Check your spam folder if it doesn't arrive within a minute.
            </p>
          </div>
        ) : (
          <div style={{
            background: '#fff', border: '1px solid #e5e7eb',
            borderRadius: 10, padding: 32,
            boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
          }}>
            <h2 style={{ fontSize: 17, fontWeight: 600, color: '#111827', marginBottom: 4 }}>Sign in</h2>
            <p style={{ fontSize: 13, color: '#6b7280', marginBottom: 24 }}>
              Enter your email to receive a sign-in link.
            </p>

            <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: '#374151', marginBottom: 6 }}>
              Email address
            </label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && signIn()}
              placeholder="you@example.com"
              autoFocus
              style={{
                width: '100%', border: '1px solid #d1d5db', borderRadius: 6,
                padding: '10px 12px', fontSize: 14, color: '#111827',
                outline: 'none', marginBottom: error ? 8 : 20,
                background: '#fff',
              }}
            />
            {error && (
              <p style={{ fontSize: 12, color: '#dc2626', marginBottom: 16 }}>{error}</p>
            )}

            <button
              onClick={signIn}
              disabled={loading || !email.trim()}
              style={{
                width: '100%',
                background: loading || !email.trim() ? '#e5e7eb' : '#1e3a5f',
                color: loading || !email.trim() ? '#9ca3af' : '#fff',
                border: 'none', borderRadius: 6,
                padding: '11px 0', fontSize: 14, fontWeight: 500,
                cursor: loading || !email.trim() ? 'not-allowed' : 'pointer',
                fontFamily: 'inherit', transition: 'background 0.15s',
              }}
            >
              {loading ? 'Sending…' : 'Send sign-in link'}
            </button>
          </div>
        )}

        <p style={{ textAlign: 'center', fontSize: 11, color: '#9ca3af', marginTop: 24, lineHeight: 1.5 }}>
          For revision and practice only. Not affiliated with Pearson or Edexcel.
        </p>
      </div>
    </div>
  );
}
