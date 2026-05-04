'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogoMark } from '@/components/ui/primitives';
import { createClient } from '@/lib/supabase/client';
import { LogOut } from 'lucide-react';

const PRIMARY_NAV = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/',          label: 'New Essay'  },
  { href: '/history',   label: 'My Essays'  },
  { href: '/analytics', label: 'Analytics'  },
] as const;

const SECONDARY_NAV = [
  { href: '/revision',   label: 'Revision' },
  { href: '/bank',       label: 'Bank'     },
  { href: '/search',     label: 'Search'   },
  { href: '/tracker',    label: 'Tracker'  },
] as const;

export default function AppNav({ userEmail }: { userEmail: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/login');
    router.refresh();
  };

  const linkStyle = (active: boolean, primary = true): React.CSSProperties => ({
    fontSize: primary ? 13.5 : 12.5,
    fontWeight: active ? 500 : 400,
    color: active ? '#111827' : primary ? '#6b7280' : '#9ca3af',
    borderBottom: active
      ? `2px solid ${primary ? '#1e3a5f' : '#9ca3af'}`
      : '2px solid transparent',
    padding: primary ? '0 16px' : '0 10px',
    height: 60,
    display: 'flex',
    alignItems: 'center',
    textDecoration: 'none',
    transition: 'color 0.12s',
    whiteSpace: 'nowrap' as const,
    fontFamily: "'Inter', sans-serif",
  });

  return (
    <header style={{
      borderBottom: '1px solid #e5e7eb',
      background: '#ffffff',
      position: 'sticky', top: 0, zIndex: 40,
    }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto', padding: '0 32px',
        height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>

        {/* Logo */}
        <Link href="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', flexShrink: 0 }}>
          <LogoMark s={28} />
          <span style={{
            fontFamily: "'Inter', sans-serif", color: '#111827',
            fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em',
          }}>
            Economics Examiner
          </span>
        </Link>

        {/* Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', overflowX: 'auto' }}>
          {PRIMARY_NAV.map(({ href, label }) => (
            <Link key={href} href={href} style={linkStyle(isActive(href), true)}>
              {label}
            </Link>
          ))}

          <div style={{ width: 1, height: 18, background: '#e5e7eb', margin: '0 6px', flexShrink: 0 }} />

          {SECONDARY_NAV.map(({ href, label }) => (
            <Link key={href} href={href} style={linkStyle(isActive(href), false)}>
              {label}
            </Link>
          ))}
        </nav>

        {/* User */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0, marginLeft: 16 }}>
          <span style={{ fontSize: 12, color: '#9ca3af', fontFamily: "'Inter', sans-serif", maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {userEmail}
          </span>
          <button
            onClick={handleLogout}
            style={{
              display: 'flex', alignItems: 'center', gap: 5,
              fontSize: 12, color: '#6b7280',
              background: 'none', border: '1px solid #e5e7eb',
              padding: '5px 10px', borderRadius: 5,
              cursor: 'pointer', fontFamily: "'Inter', sans-serif",
              transition: 'border-color 0.12s, color 0.12s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = '#d1d5db';
              (e.currentTarget as HTMLButtonElement).style.color = '#374151';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = '#e5e7eb';
              (e.currentTarget as HTMLButtonElement).style.color = '#6b7280';
            }}
          >
            <LogOut size={11} /> Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
