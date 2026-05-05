'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogoMark } from '@/components/ui/primitives';
import {
  LayoutDashboard, PenLine, FolderOpen, BarChart3,
  BookOpen, FileQuestion, Search, Target, AlertCircle,
  Timer, ClipboardList,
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
  { href: '/revision',   label: 'Revision',         icon: BookOpen    },
  { href: '/bank',       label: 'Question Bank',     icon: FileQuestion},
  { href: '/search',     label: 'Search',            icon: Search      },
  { href: '/tracker',    label: 'Topic Tracker',     icon: Target      },
  { href: '/weaknesses', label: 'Gaps & Weaknesses', icon: AlertCircle },
] as const;

type NavItem = { href: string; label: string; icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }> };

export default function AppNav() {
  const pathname = usePathname();
  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href);

  const NavLink = ({ href, label, icon: Icon, small = false }: NavItem & { small?: boolean }) => {
    const active = isActive(href);
    return (
      <Link href={href} style={{ textDecoration: 'none' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: small ? '7px 10px' : '8px 10px',
          borderRadius: 7, marginBottom: 1,
          background: active ? '#eff6ff' : 'transparent',
          borderLeft: active ? '3px solid #1e3a5f' : '3px solid transparent',
          cursor: 'pointer', transition: 'background 0.1s',
        }}
          onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.background = '#f8fafc'; }}
          onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
        >
          <Icon size={small ? 14 : 15} style={{ color: active ? '#1e3a5f' : small ? '#94a3b8' : '#64748b', flexShrink: 0 }} />
          <span style={{ fontSize: small ? 13 : 13.5, fontWeight: active ? 600 : 400, color: active ? '#1e3a5f' : small ? '#64748b' : '#374151' }}>
            {label}
          </span>
        </div>
      </Link>
    );
  };

  const SectionLabel = ({ label }: { label: string }) => (
    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#94a3b8', padding: '0 8px', marginBottom: 4, marginTop: 4 }}>
      {label}
    </div>
  );

  return (
    <aside style={{
      position: 'fixed', top: 0, left: 0,
      width: 240, height: '100vh',
      background: '#ffffff', borderRight: '1px solid #e2e8f0',
      display: 'flex', flexDirection: 'column',
      zIndex: 50, overflow: 'hidden',
    }}>
      {/* Logo */}
      <div style={{ padding: '20px 16px 12px', borderBottom: '1px solid #f1f5f9' }}>
        <Link href="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <LogoMark s={30} />
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: '#111827', letterSpacing: '-0.01em', lineHeight: 1.2 }}>Economics Examiner</div>
            <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 1 }}>Edexcel 9EC0</div>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '12px 8px' }}>
        <SectionLabel label="Main" />
        {MAIN_NAV.map(item => <NavLink key={item.href} {...item} />)}

        <SectionLabel label="Practice" />
        {PRACTICE_NAV.map(item => <NavLink key={item.href} {...item} small />)}

        <SectionLabel label="Resources" />
        {RESOURCE_NAV.map(item => <NavLink key={item.href} {...item} small />)}
      </nav>

      {/* Guest indicator */}
      <div style={{ borderTop: '1px solid #f1f5f9', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#1e3a5f', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, flexShrink: 0 }}>G</div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 500, color: '#374151' }}>Guest mode</div>
          <div style={{ fontSize: 10, color: '#94a3b8' }}>Data saved locally</div>
        </div>
      </div>
    </aside>
  );
}
