'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogoMark, T } from '@/components/ui/primitives';
import { createClient } from '@/lib/supabase/client';

const NAV = [
  { href: '/',           label: 'Mark'     },
  { href: '/search',     label: 'Search'   },
  { href: '/revision',   label: 'Revision' },
  { href: '/bank',       label: 'Bank'     },
  { href: '/tracker',    label: 'Tracker'  },
  { href: '/weaknesses', label: 'Gaps'     },
  { href: '/history',    label: 'History'  },
] as const;

export default function AppNav({ userEmail }: { userEmail: string }) {
  const pathname = usePathname();
  const router   = useRouter();
  const supabase = createClient();
  const initials = userEmail.slice(0, 2).toUpperCase();

  const signOut = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <header style={{ borderBottom: `1px solid ${T.border}`, background: T.bg, position: 'sticky', top: 0, zIndex: 40 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
          <LogoMark s={30} />
          <span style={{ fontFamily: "'Fraunces', Georgia, serif", color: T.text, fontSize: 19, letterSpacing: '-0.012em', fontWeight: 500 }}>
            Examiner
          </span>
          <span style={{ width: 1, height: 14, background: T.border2, margin: '0 4px' }} />
          <span style={{ fontSize: 11, color: T.muted, fontFamily: "'Inter', sans-serif" }}>Edexcel A-Level Economics</span>
        </Link>

        {/* Nav */}
        <nav style={{ display: 'flex', gap: 4 }}>
          {NAV.map(({ href, label }) => {
            const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <Link key={href} href={href}
                style={{
                  fontSize: 13.5, fontWeight: 500, fontFamily: "'Inter', sans-serif",
                  color: active ? T.text : T.muted,
                  borderBottom: active ? `1px solid ${T.sage}` : '1px solid transparent',
                  paddingBottom: 4, paddingTop: 4, paddingLeft: 12, paddingRight: 12,
                  textDecoration: 'none', transition: 'color 0.15s', display: 'block',
                }}
                onMouseEnter={e => { if (!active) (e.currentTarget as HTMLAnchorElement).style.color = T.textDim; }}
                onMouseLeave={e => { if (!active) (e.currentTarget as HTMLAnchorElement).style.color = T.muted; }}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* User info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: T.muted, fontFamily: "'Inter', sans-serif" }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: T.sage, boxShadow: `0 0 6px ${T.sage}` }} />
            {userEmail.split('@')[0]}
          </div>
          <button onClick={signOut}
            style={{ width: 28, height: 28, borderRadius: '50%', background: T.sageDeep, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            title="Sign out"
          >
            <span style={{ fontSize: 11, color: '#11120f', fontWeight: 700 }}>{initials}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
