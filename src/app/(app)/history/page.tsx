'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PenLine, TrendingUp, BarChart2, ArrowRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface SubmissionSummary {
  id: string; question_text: string; paper_type: string;
  mark_tariff: number; theme: string; total_mark: number;
  max_marks: number; percentage: number; level_awarded: string;
  grade_equivalent: string; created_at: string;
}

function gradeStyle(g: string) {
  if (g === 'A*') return { color: '#7c3aed', bg: '#faf5ff', border: '#e9d5ff' };
  if (g === 'A')  return { color: '#059669', bg: '#f0fdf4', border: '#a7f3d0' };
  if (g === 'B')  return { color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe' };
  if (g === 'C')  return { color: '#d97706', bg: '#fffbeb', border: '#fde68a' };
  return                 { color: '#9ca3af', bg: '#f9fafb', border: '#e5e7eb' };
}

const TOOLTIP_STYLE = {
  background: '#fff', border: '1px solid #e2e8f0', fontSize: 12,
  fontFamily: 'Inter, sans-serif', borderRadius: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
};

export default function HistoryPage() {
  const [submissions, setSubmissions] = useState<SubmissionSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'Paper 1' | 'Paper 2' | 'Paper 3'>('all');

  useEffect(() => {
    fetch('/api/submissions')
      .then(r => r.json())
      .then(d => { setSubmissions(d.submissions ?? []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ padding: '80px 0', textAlign: 'center', color: '#94a3b8', fontSize: 14 }}>Loading…</div>;

  if (!submissions.length) {
    return (
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '64px 48px', textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, background: '#eff6ff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
          <PenLine size={24} style={{ color: '#1e3a5f' }} />
        </div>
        <h2 style={{ fontSize: 20, fontWeight: 600, color: '#111827', marginBottom: 8 }}>No essays yet</h2>
        <p style={{ fontSize: 14, color: '#64748b', marginBottom: 20 }}>Mark your first answer to build your track record.</p>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#1e3a5f', color: '#fff', padding: '10px 22px', borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>
          Submit first essay <ArrowRight size={14} />
        </Link>
      </div>
    );
  }

  const avg  = submissions.reduce((s, h) => s + h.percentage, 0) / submissions.length;
  const best = submissions.reduce((b, s) => s.percentage > b.percentage ? s : b, submissions[0]);
  const trend = submissions.slice(0, 12).reverse().map((h, i) => ({ n: i + 1, pct: Math.round(h.percentage) }));
  const filtered = filter === 'all' ? submissions : submissions.filter(s => s.paper_type === filter);

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: '#111827', letterSpacing: '-0.02em', marginBottom: 4 }}>My Essays</h1>
        <p style={{ fontSize: 14, color: '#64748b' }}>{submissions.length} submission{submissions.length !== 1 ? 's' : ''} — your full marking history</p>
      </div>

      {/* Stats + chart */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 2fr', gap: 14, marginBottom: 28 }}>
        {[
          { label: 'Total essays',   value: String(submissions.length), sub: 'submitted' },
          { label: 'Average score',  value: `${avg.toFixed(0)}%`,       sub: 'all time'  },
          { label: 'Best essay',     value: best.grade_equivalent,      sub: `${best.total_mark}/${best.max_marks} marks`, color: gradeStyle(best.grade_equivalent).color },
        ].map(card => (
          <div key={card.label} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '18px 22px' }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: 8 }}>{card.label}</div>
            <div style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 34, fontWeight: 400, lineHeight: 1, color: (card as { color?: string }).color ?? '#111827', marginBottom: 4 }}>{card.value}</div>
            <div style={{ fontSize: 11, color: '#94a3b8' }}>{card.sub}</div>
          </div>
        ))}

        {/* Trend chart */}
        {trend.length >= 3 ? (
          <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '18px 22px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
              <TrendingUp size={13} style={{ color: '#1e3a5f' }} />
              <span style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8' }}>Score Trend</span>
            </div>
            <ResponsiveContainer width="100%" height={80}>
              <LineChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="n" tick={{ fontSize: 9, fill: '#94a3b8' }} stroke="#e2e8f0" />
                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} stroke="#e2e8f0" domain={[0, 100]} width={24} />
                <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(v: number) => [`${v}%`, 'Score']} />
                <Line type="monotone" dataKey="pct" stroke="#1e3a5f" strokeWidth={2} dot={{ fill: '#1e3a5f', r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '18px 22px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center', color: '#94a3b8', fontSize: 13 }}>
              <BarChart2 size={24} style={{ margin: '0 auto 6px', display: 'block' }} />
              Submit 3+ essays for trend chart
            </div>
          </div>
        )}
      </div>

      {/* Filter row */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
        {(['all', 'Paper 1', 'Paper 2', 'Paper 3'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{
              padding: '6px 14px', borderRadius: 20, border: '1px solid',
              fontSize: 12.5, fontWeight: filter === f ? 600 : 400, cursor: 'pointer',
              background: filter === f ? '#eff6ff' : '#fff',
              color: filter === f ? '#1e3a5f' : '#64748b',
              borderColor: filter === f ? '#bfdbfe' : '#e2e8f0',
              fontFamily: 'inherit', transition: 'all 0.12s',
            }}
          >{f === 'all' ? 'All Papers' : f}</button>
        ))}
        <span style={{ marginLeft: 'auto', fontSize: 12, color: '#94a3b8', alignSelf: 'center' }}>{filtered.length} essays</span>
      </div>

      {/* Essay list */}
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden' }}>
        {filtered.map((h, i) => {
          const gs = gradeStyle(h.grade_equivalent);
          const pct = Math.round(h.percentage);
          return (
            <div key={h.id} style={{
              padding: '16px 20px',
              borderBottom: i < filtered.length - 1 ? '1px solid #f8fafc' : 'none',
              display: 'flex', alignItems: 'center', gap: 16,
              transition: 'background 0.1s',
            }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = '#fafbfc')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'transparent')}
            >
              {/* Grade badge */}
              <div style={{
                width: 44, height: 44, borderRadius: 10, flexShrink: 0,
                background: gs.bg, border: `1.5px solid ${gs.border}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Fraunces', Georgia, serif", fontSize: 20,
                color: gs.color, fontStyle: 'italic',
              }}>{h.grade_equivalent}</div>

              {/* Content */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, color: '#111827', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginBottom: 4 }}>
                  {h.question_text}
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                  {[h.paper_type, `${h.mark_tariff} marks`, h.theme].filter(Boolean).map(tag => (
                    <span key={tag} style={{ fontSize: 11, background: '#f1f5f9', color: '#475569', borderRadius: 4, padding: '2px 7px' }}>{tag}</span>
                  ))}
                  <span style={{ fontSize: 11, color: '#94a3b8' }}>
                    {new Date(h.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </span>
                </div>
              </div>

              {/* Score */}
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: gs.color, fontFamily: "'Fraunces', Georgia, serif" }}>
                  {h.total_mark}/{h.max_marks}
                </div>
                <div style={{ fontSize: 11, color: '#94a3b8' }}>{pct}%</div>
              </div>

              {/* Score bar */}
              <div style={{ width: 48, flexShrink: 0 }}>
                <div style={{ height: 4, background: '#f1f5f9', borderRadius: 2 }}>
                  <div style={{ height: '100%', width: `${pct}%`, background: gs.color, borderRadius: 2, transition: 'width 0.4s ease' }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
