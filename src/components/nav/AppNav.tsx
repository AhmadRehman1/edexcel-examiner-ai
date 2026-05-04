'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogoMark } from '@/components/ui/primitives';
import { createClient } from '@/lib/supabase/client';
import {
  LayoutDashboard, PenLine, FolderOpen, BarChart3,
  BookOpen, FileQuestion, Search, Target, AlertCircle,
  Timer, ClipboardList, LogOut,
} from 'lucide-react';

const MAIN_NAV = [
  { href: '/dashboard', label: 'Dashboard',    icon: LayoutDashboard },
  { href: '/',          label: 'New Essay',    icon: PenLine         },
  { href: '/history',   label: 'My Essays',    icon: FolderOpen      },
  { href: '/analytics', label: 'Analytics',    icon: BarChart3       },
] as const;

const PRACTICE_NAV = [
  { href: '/practice', label: 'Timed Practice', icon: Timer         },
  { href: '/mock',     label: 'Mock Exam',       icon: ClipboardList },
] as const;

const RESOURCE_NAV = [
  { href: '/revision',   label: 'Revision',        icon: BookOpen      },
  { href: '/bank',       label: 'Question Bank',    icon: FileQuestion  },
  { href: '/search',     label: 'Search',           icon: Search        },
  { href: '/tracker',    label: 'Topic Tracker',    icon: Target        },
  { href: '/weaknesses', label: 'Gaps & Weaknesses',icon: AlertCircle   },
] as const;

export default function AppNav({ userEmail }: { userEmail: string }) {
  const pathname = usePathname();
  const router   = useRouter();

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/login');
    router.refresh();
  };

  const firstInitial = userEmail.charAt(0).toUpperCase();

  return (
    <aside style={{
      position: 'fixed', top: 0, left: 0,
      width: 240, height: '100vh',
      background: '#ffffff',
      borderRight: '1px solid #e2e8f0',
      display: 'flex', flexDirection: 'column',
      zIndex: 50, overflow: 'hidden',
    }}>

      {/* Logo */}
      <div style={{ padding: '20px 16px 12px', borderBottom: '1px solid #f1f5f9' }}>
        <Link href="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <LogoMark s={30} />
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: '#111827', letterSpacing: '-0.01em', lineHeight: 1.2 }}>
              Economics Examiner
            </div>
            <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 1 }}>Edexcel 9EC0</div>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '12px 8px' }}>

        {/* Main section */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#94a3b8', padding: '0 8px', marginBottom: 4 }}>
            Main
          </div>
          {MAIN_NAV.map(({ href, label, icon: Icon }) => {
            const active = isActive(href);
            return (
              <Link key={href} href={href} style={{ textDecoration: 'none' }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '8px 10px', borderRadius: 7, marginBottom: 1,
                  background: active ? '#eff6ff' : 'transparent',
                  borderLeft: active ? '3px solid #1e3a5f' : '3px solid transparent',
                  transition: 'background 0.1s',
                  cursor: 'pointer',
                }}
                  onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.background = '#f8fafc'; }}
                  onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                >
                  <Icon size={15} style={{ color: active ? '#1e3a5f' : '#64748b', flexShrink: 0 }} />
                  <span style={{ fontSize: 13.5, fontWeight: active ? 600 : 400, color: active ? '#1e3a5f' : '#374151' }}>
                    {label}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Practice section */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#94a3b8', padding: '0 8px', marginBottom: 4 }}>
            Practice
          </div>
          {PRACTICE_NAV.map(({ href, label, icon: Icon }) => {
            const active = isActive(href);
            return (
              <Link key={href} href={href} style={{ textDecoration: 'none' }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '7px 10px', borderRadius: 7, marginBottom: 1,
                  background: active ? '#eff6ff' : 'transparent',
                  borderLeft: active ? '3px solid #1e3a5f' : '3px solid transparent',
                  cursor: 'pointer', transition: 'background 0.1s',
                }}
                  onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.background = '#f8fafc'; }}
                  onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                >
                  <Icon size={14} style={{ color: active ? '#1e3a5f' : '#94a3b8', flexShrink: 0 }} />
                  <span style={{ fontSize: 13, fontWeight: active ? 600 : 400, color: active ? '#1e3a5f' : '#64748b' }}>
                    {label}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Resources section */}
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#94a3b8', padding: '0 8px', marginBottom: 4 }}>
            Resources
          </div>
          {RESOURCE_NAV.map(({ href, label, icon: Icon }) => {
            const active = isActive(href);
            return (
              <Link key={href} href={href} style={{ textDecoration: 'none' }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '7px 10px', borderRadius: 7, marginBottom: 1,
                  background: active ? '#eff6ff' : 'transparent',
                  borderLeft: active ? '3px solid #1e3a5f' : '3px solid transparent',
                  cursor: 'pointer', transition: 'background 0.1s',
                }}
                  onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.background = '#f8fafc'; }}
                  onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                >
                  <Icon size={14} style={{ color: active ? '#1e3a5f' : '#94a3b8', flexShrink: 0 }} />
                  <span style={{ fontSize: 13, fontWeight: active ? 600 : 400, color: active ? '#1e3a5f' : '#64748b' }}>
                    {label}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* User footer */}
      <div style={{ borderTop: '1px solid #f1f5f9', padding: '12px 12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <div style={{
            width: 28, height: 28, borderRadius: '50%',
            background: '#1e3a5f', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 11, fontWeight: 700, flexShrink: 0,
          }}>{firstInitial}</div>
          <span style={{
            fontSize: 11.5, color: '#64748b', overflow: 'hidden',
            textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1,
          }}>{userEmail}</span>
        </div>
        <button
          onClick={handleLogout}
          style={{
            width: '100%', display: 'flex', alignItems: 'center', gap: 8,
            fontSize: 12, color: '#94a3b8',
            background: 'none', border: 'none', padding: '6px 4px',
            cursor: 'pointer', borderRadius: 5, fontFamily: 'inherit',
            transition: 'color 0.1s',
          }}
          onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.color = '#374151')}
          onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.color = '#94a3b8')}
        >
          <LogOut size={12} /> Sign out
        </button>
      </div>
    </aside>
  );
}
