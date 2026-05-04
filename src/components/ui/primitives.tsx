'use client';
import React from 'react';

/* ── Design tokens (must match globals.css) ─────────────────────────────── */
export const T = {
  bg:       '#11120f', surface:  '#181915', surface2: '#1f211c',
  border:   '#262822', border2:  '#34372f', border3:  '#454841',
  text:     '#ebe9df', textDim:  '#a8a99c', muted:    '#6e6f63', faint: '#3c3e36',
  sage:     '#a8c89c', sageDeep: '#7ba56d',
  cream:    '#e8d9b0', red:      '#cc7a76', redInk:   '#c2625e',
  green:    '#9bbf86', amber:    '#d6b87a',
} as const;

/* ── LogoMark ───────────────────────────────────────────────────────────── */
export function LogoMark({ s = 30 }: { s?: number }) {
  return (
    <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
      <rect x="0.5" y="0.5" width="31" height="31" rx="6" fill={T.surface2} stroke={T.border2}/>
      <text x="16" y="23" textAnchor="middle"
            fontFamily="Fraunces, Georgia, serif" fontStyle="italic" fontSize="20" fontWeight="500" fill={T.text}>
        E
      </text>
      <path d="M8 26 Q 16 28 24 25" stroke={T.redInk} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

/* ── Pill ───────────────────────────────────────────────────────────────── */
const pillTones = {
  sage:  { c: T.sage,  bg: 'rgba(168,200,156,0.08)', b: 'rgba(168,200,156,0.22)' },
  cream: { c: T.cream, bg: 'rgba(232,217,176,0.06)', b: 'rgba(232,217,176,0.20)' },
  red:   { c: T.red,   bg: 'rgba(204,122,118,0.08)', b: 'rgba(204,122,118,0.22)' },
  green: { c: T.green, bg: 'rgba(155,191,134,0.08)', b: 'rgba(155,191,134,0.22)' },
  amber: { c: T.amber, bg: 'rgba(214,184,122,0.08)', b: 'rgba(214,184,122,0.22)' },
  zinc:  { c: T.textDim, bg: 'rgba(255,255,255,0.02)', b: T.border2 },
  ghost: { c: T.muted, bg: 'transparent', b: T.border },
} as const;

export function Pill({
  children, tone = 'zinc', style = {},
}: { children: React.ReactNode; tone?: keyof typeof pillTones; style?: React.CSSProperties }) {
  const t = pillTones[tone] ?? pillTones.zinc;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '3px 10px', fontSize: 10.5, fontWeight: 500,
      color: t.c, background: t.bg, border: `1px solid ${t.b}`, borderRadius: 4,
      letterSpacing: '0.02em', fontFamily: "'Inter', sans-serif", ...style,
    }}>{children}</span>
  );
}

/* ── Eyebrow ────────────────────────────────────────────────────────────── */
export function Eyebrow({
  children, tone = 'sage', style = {},
}: { children: React.ReactNode; tone?: 'sage' | 'muted'; style?: React.CSSProperties }) {
  return (
    <div style={{
      fontSize: 10.5, fontFamily: "'JetBrains Mono', monospace",
      color: tone === 'sage' ? T.sage : T.muted,
      letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 500, ...style,
    }}>{children}</div>
  );
}

/* ── Button ─────────────────────────────────────────────────────────────── */
const btnVariants = {
  primary: (disabled: boolean) => ({
    background: disabled ? T.surface2 : T.sage, color: disabled ? T.muted : '#11120f',
    border: 'none', boxShadow: disabled ? 'none' : '0 6px 18px -10px rgba(168,200,156,0.5)',
    hoverBg: disabled ? T.surface2 : T.sageDeep,
  }),
  ghost: (_: boolean) => ({
    background: 'transparent', color: T.text, border: `1px solid ${T.border2}`,
    hoverBg: T.surface2,
  }),
  minimal: (_: boolean) => ({
    background: 'transparent', color: T.text,
    border: 'none', borderBottom: `1px solid ${T.border2}`, borderRadius: '0',
    padding: '6px 0', hoverBg: 'transparent',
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
        padding: '11px 22px', fontSize: 13, fontWeight: 600, borderRadius: 4,
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: "'Inter', sans-serif", transition: 'all 0.15s',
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
      <Eyebrow tone="muted" style={{ fontSize: 9.5, marginBottom: 6 }}>{label}</Eyebrow>
      <select value={value} onChange={e => onChange(e.target.value)} style={{
        width: '100%', background: T.bg, border: `1px solid ${T.border2}`, color: T.text,
        fontFamily: "'Inter', sans-serif", fontSize: 13, padding: '9px 12px', outline: 'none',
        cursor: 'pointer', borderRadius: 4, appearance: 'none',
        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'><path d='M3 5l3 3 3-3' stroke='%236e6f63' stroke-width='1.2' fill='none' stroke-linecap='round'/></svg>")`,
        backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center', paddingRight: 28,
      }}>
        {options.map(opt => (
          <option key={opt} value={opt} style={{ background: T.surface }}>
            {renderOption ? renderOption(opt) : opt}
          </option>
        ))}
      </select>
    </div>
  );
}

/* ── Label (field heading) ──────────────────────────────────────────────── */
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
