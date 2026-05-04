'use client';
import React from 'react';

/* ── Design tokens — light SaaS ─────────────────────────────────────────── */
export const T = {
  bg:       '#ffffff',
  surface:  '#f9fafb',
  surface2: '#f3f4f6',
  border:   '#e5e7eb',
  border2:  '#d1d5db',
  border3:  '#9ca3af',
  text:     '#111827',
  textDim:  '#374151',
  muted:    '#6b7280',
  faint:    '#e5e7eb',
  navy:     '#1e3a5f',
  navyMid:  '#2563eb',
  sage:     '#059669',
  sageDeep: '#047857',
  cream:    '#92400e',
  red:      '#dc2626',
  redInk:   '#b91c1c',
  green:    '#16a34a',
  amber:    '#d97706',
} as const;

/* ── LogoMark ───────────────────────────────────────────────────────────── */
export function LogoMark({ s = 30 }: { s?: number }) {
  return (
    <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
      <rect width="32" height="32" rx="7" fill="#1e3a5f"/>
      <text x="16" y="23" textAnchor="middle"
            fontFamily="Fraunces, Georgia, serif" fontStyle="italic" fontSize="20" fontWeight="500" fill="#ffffff">
        E
      </text>
      <path d="M8 27 Q 16 29 24 26" stroke="#6ee7b7" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

/* ── Pill ───────────────────────────────────────────────────────────────── */
const pillTones = {
  sage:  { c: '#065f46', bg: '#ecfdf5', b: '#a7f3d0' },
  cream: { c: '#92400e', bg: '#fffbeb', b: '#fde68a' },
  red:   { c: '#991b1b', bg: '#fef2f2', b: '#fecaca' },
  green: { c: '#14532d', bg: '#f0fdf4', b: '#bbf7d0' },
  amber: { c: '#78350f', bg: '#fffbeb', b: '#fed7aa' },
  zinc:  { c: '#374151', bg: '#f9fafb', b: '#e5e7eb' },
  ghost: { c: '#6b7280', bg: 'transparent', b: '#d1d5db' },
  navy:  { c: '#1e3a5f', bg: '#eff6ff', b: '#bfdbfe' },
} as const;

export function Pill({
  children, tone = 'zinc', style = {},
}: { children: React.ReactNode; tone?: keyof typeof pillTones; style?: React.CSSProperties }) {
  const t = pillTones[tone] ?? pillTones.zinc;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '2px 8px', fontSize: 11, fontWeight: 500,
      color: t.c, background: t.bg, border: `1px solid ${t.b}`, borderRadius: 4,
      letterSpacing: '0.01em', fontFamily: "'Inter', sans-serif", ...style,
    }}>{children}</span>
  );
}

/* ── Eyebrow ────────────────────────────────────────────────────────────── */
export function Eyebrow({
  children, tone = 'muted', style = {},
}: { children: React.ReactNode; tone?: 'navy' | 'muted'; style?: React.CSSProperties }) {
  return (
    <div style={{
      fontSize: 10.5, fontFamily: "'Inter', sans-serif",
      color: tone === 'navy' ? T.navy : T.muted,
      letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600, ...style,
    }}>{children}</div>
  );
}

/* ── Button ─────────────────────────────────────────────────────────────── */
const btnVariants = {
  primary: (disabled: boolean) => ({
    background: disabled ? T.surface2 : T.navy,
    color: disabled ? T.border3 : '#ffffff',
    border: 'none',
    boxShadow: 'none',
    hoverBg: disabled ? T.surface2 : '#1a3253',
  }),
  ghost: (_: boolean) => ({
    background: 'transparent',
    color: T.textDim,
    border: `1px solid ${T.border2}`,
    hoverBg: T.surface,
  }),
  minimal: (_: boolean) => ({
    background: 'transparent',
    color: T.textDim,
    border: 'none',
    borderBottom: `1px solid ${T.border2}`,
    borderRadius: '0' as const,
    padding: '6px 0',
    hoverBg: 'transparent',
  }),
} as const;

export function Button({
  children, variant = 'primary', onClick, style = {}, disabled = false, type = 'button',
  className = '',
}: {
  children: React.ReactNode; variant?: keyof typeof btnVariants;
  onClick?: () => void; style?: React.CSSProperties; disabled?: boolean;
  type?: 'button' | 'submit'; className?: string;
}) {
  const v = btnVariants[variant](disabled);
  const { hoverBg, ...css } = v as typeof v & { hoverBg: string };
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={className}
      style={{
        padding: '10px 20px', fontSize: 13.5, fontWeight: 500, borderRadius: 6,
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: "'Inter', sans-serif", transition: 'background 0.15s',
        ...css, ...style,
      }}
      onMouseEnter={e => { if (!disabled) (e.currentTarget as HTMLButtonElement).style.background = hoverBg; }}
      onMouseLeave={e => { if (!disabled) (e.currentTarget as HTMLButtonElement).style.background = css.background as string; }}
    >{children}</button>
  );
}

/* ── Selector ───────────────────────────────────────────────────────────── */
export function Selector({
  label, value, options, onChange, renderOption,
}: {
  label: string; value: string | number; options: (string | number)[];
  onChange: (v: string) => void; renderOption?: (v: string | number) => string;
}) {
  return (
    <div style={{ flex: 1 }}>
      <Eyebrow style={{ fontSize: 10, marginBottom: 6 }}>{label}</Eyebrow>
      <select value={value} onChange={e => onChange(e.target.value)} style={{
        width: '100%', background: T.bg, border: `1px solid ${T.border2}`, color: T.text,
        fontFamily: "'Inter', sans-serif", fontSize: 13.5, padding: '9px 12px', outline: 'none',
        cursor: 'pointer', borderRadius: 6, appearance: 'none',
        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'><path d='M3 5l3 3 3-3' stroke='%239ca3af' stroke-width='1.2' fill='none' stroke-linecap='round'/></svg>")`,
        backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center', paddingRight: 28,
      }}>
        {options.map(opt => (
          <option key={opt} value={opt} style={{ background: T.bg }}>
            {renderOption ? renderOption(opt) : opt}
          </option>
        ))}
      </select>
    </div>
  );
}

/* ── Label ──────────────────────────────────────────────────────────────── */
export function Label({
  icon: Icon, children,
}: { icon?: React.ComponentType<{ size?: number }>; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
      {Icon && <Icon size={12} />}
      <Eyebrow>{children as string}</Eyebrow>
    </div>
  );
}
