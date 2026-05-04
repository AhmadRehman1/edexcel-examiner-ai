'use client';
import React, { useEffect, useState } from 'react';
import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { WEAKNESS_TYPES } from '@/lib/marking/constants';

interface AnalyticsData {
  trend: { month: string; avg: number; count: number }[];
  byTheme: { theme: string; avg: number; count: number }[];
  byPaper: { paper: string; avg: number; count: number }[];
  gradeDistribution: { grade: string; count: number }[];
  aoAverages: { ao1: number | null; ao2: number | null; ao3: number | null };
  weaknesses: { weakness_type: string; occurrences: number; severity: string }[];
  predictedGrade: string | null;
  totalSubmissions: number;
  avgScore: number | null;
  improvementTrend: string;
}

function gradeColor(g: string | null) {
  if (!g) return '#6b7280';
  if (g === 'A*' || g === 'A') return '#059669';
  if (g === 'B') return '#d97706';
  return '#dc2626';
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{ fontSize: 16, fontWeight: 600, color: '#111827', marginBottom: 14 }}>{children}</h2>
  );
}

function StatBox({ label, value, sub, color }: { label: string; value: string; sub?: string; color?: string }) {
  return (
    <div style={{ padding: '20px 24px', border: '1px solid #e5e7eb', borderRadius: 8, background: '#fff' }}>
      <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6b7280', marginBottom: 8 }}>{label}</div>
      <div style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 36, fontWeight: 400, lineHeight: 1, color: color ?? '#111827', marginBottom: 4 }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: '#9ca3af' }}>{sub}</div>}
    </div>
  );
}

const TOOLTIP_STYLE = { background: '#fff', border: '1px solid #e5e7eb', fontSize: 12, fontFamily: 'Inter, sans-serif', borderRadius: 6, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' };

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/analytics')
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div style={{ padding: '80px 0', textAlign: 'center', color: '#9ca3af', fontSize: 14 }}>Loading analytics…</div>
  );

  if (!data || data.totalSubmissions === 0) return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '80px 0', textAlign: 'center' }}>
      <div style={{ fontSize: 40, marginBottom: 16 }}>📊</div>
      <h2 style={{ fontSize: 20, fontWeight: 600, color: '#111827', marginBottom: 8 }}>No data yet</h2>
      <p style={{ fontSize: 14, color: '#6b7280' }}>Submit your first essay to see your performance analytics.</p>
    </div>
  );

  const trendLabel = data.improvementTrend === 'improving' ? '↑ Improving' : data.improvementTrend === 'declining' ? '↓ Declining' : '→ Stable';
  const trendColor = data.improvementTrend === 'improving' ? '#059669' : data.improvementTrend === 'declining' ? '#dc2626' : '#6b7280';

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '48px 0' }}>

      {/* Header */}
      <div style={{ marginBottom: 36 }}>
        <h1 style={{ fontSize: 28, fontWeight: 600, color: '#111827', letterSpacing: '-0.02em', marginBottom: 4 }}>Analytics</h1>
        <p style={{ fontSize: 14, color: '#6b7280' }}>Performance breakdown across {data.totalSubmissions} submission{data.totalSubmissions !== 1 ? 's' : ''}</p>
      </div>

      {/* Top stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 36 }}>
        <StatBox label="Essays submitted" value={String(data.totalSubmissions)} />
        <StatBox label="Average score" value={data.avgScore != null ? `${data.avgScore}%` : '—'} color={gradeColor(data.predictedGrade)} />
        <StatBox label="Predicted grade" value={data.predictedGrade ?? '—'} sub="based on recent 5" color={gradeColor(data.predictedGrade)} />
        <div style={{ padding: '20px 24px', border: '1px solid #e5e7eb', borderRadius: 8, background: '#fff' }}>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6b7280', marginBottom: 8 }}>Trend</div>
          <div style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 28, fontWeight: 400, color: trendColor, marginBottom: 4 }}>{trendLabel}</div>
          <div style={{ fontSize: 12, color: '#9ca3af' }}>vs. first submissions</div>
        </div>
      </div>

      {/* Score over time */}
      {data.trend.length >= 2 && (
        <div style={{ marginBottom: 32 }}>
          <SectionHeading>Score Over Time</SectionHeading>
          <div style={{ padding: '24px', border: '1px solid #e5e7eb', borderRadius: 8, background: '#fff' }}>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={data.trend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af', fontFamily: 'Inter' }} stroke="#e5e7eb" />
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af', fontFamily: 'Inter' }} stroke="#e5e7eb" domain={[0, 100]} />
                <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(v: number) => [`${v}%`, 'Average score']} />
                <Line type="monotone" dataKey="avg" stroke="#1e3a5f" strokeWidth={2.5} dot={{ fill: '#1e3a5f', r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* AO breakdown + grade distribution */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 32 }}>

        {/* AO averages */}
        <div>
          <SectionHeading>Assessment Objective Averages</SectionHeading>
          <div style={{ padding: '24px', border: '1px solid #e5e7eb', borderRadius: 8, background: '#fff' }}>
            {([
              { key: 'ao1', label: 'AO1 — Knowledge & Understanding' },
              { key: 'ao2', label: 'AO2 — Application & Analysis' },
              { key: 'ao3', label: 'AO3 — Evaluation' },
            ] as const).map(({ key, label }) => {
              const val = data.aoAverages[key];
              if (val === null) return null;
              const color = val >= 70 ? '#059669' : val >= 50 ? '#d97706' : '#dc2626';
              return (
                <div key={key} style={{ marginBottom: 18 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 12.5, color: '#374151' }}>{label}</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color, fontFamily: "'Fraunces', Georgia, serif" }}>{val}%</span>
                  </div>
                  <div style={{ height: 6, background: '#f3f4f6', borderRadius: 3 }}>
                    <div style={{ height: '100%', width: `${val}%`, background: color, borderRadius: 3, transition: 'width 0.4s ease' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Grade distribution */}
        <div>
          <SectionHeading>Grade Distribution</SectionHeading>
          <div style={{ padding: '24px', border: '1px solid #e5e7eb', borderRadius: 8, background: '#fff' }}>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={data.gradeDistribution} margin={{ top: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                <XAxis dataKey="grade" tick={{ fontSize: 12, fill: '#6b7280', fontFamily: 'Inter' }} stroke="#e5e7eb" />
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af', fontFamily: 'Inter' }} stroke="#e5e7eb" allowDecimals={false} />
                <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(v: number) => [v, 'Essays']} />
                <Bar dataKey="count" fill="#1e3a5f" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* By theme / paper */}
      {(data.byTheme.length > 0 || data.byPaper.length > 0) && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 32 }}>
          <div>
            <SectionHeading>Average by Theme</SectionHeading>
            <div style={{ border: '1px solid #e5e7eb', borderRadius: 8, overflow: 'hidden' }}>
              {data.byTheme.map((t, i) => {
                const color = t.avg >= 70 ? '#059669' : t.avg >= 50 ? '#d97706' : '#dc2626';
                return (
                  <div key={t.theme} style={{
                    padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    borderBottom: i < data.byTheme.length - 1 ? '1px solid #f3f4f6' : 'none',
                    background: '#fff',
                  }}>
                    <span style={{ fontSize: 13.5, color: '#374151' }}>{t.theme}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 11, color: '#9ca3af' }}>{t.count} essay{t.count !== 1 ? 's' : ''}</span>
                      <span style={{ fontSize: 15, fontWeight: 600, color, fontFamily: "'Fraunces', Georgia, serif" }}>{t.avg}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div>
            <SectionHeading>Average by Paper</SectionHeading>
            <div style={{ border: '1px solid #e5e7eb', borderRadius: 8, overflow: 'hidden' }}>
              {data.byPaper.map((p, i) => {
                const color = p.avg >= 70 ? '#059669' : p.avg >= 50 ? '#d97706' : '#dc2626';
                return (
                  <div key={p.paper} style={{
                    padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    borderBottom: i < data.byPaper.length - 1 ? '1px solid #f3f4f6' : 'none',
                    background: '#fff',
                  }}>
                    <span style={{ fontSize: 13.5, color: '#374151' }}>{p.paper}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 11, color: '#9ca3af' }}>{p.count} essay{p.count !== 1 ? 's' : ''}</span>
                      <span style={{ fontSize: 15, fontWeight: 600, color, fontFamily: "'Fraunces', Georgia, serif" }}>{p.avg}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Weaknesses */}
      {data.weaknesses.length > 0 && (
        <div>
          <SectionHeading>Recurring Weaknesses</SectionHeading>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {data.weaknesses.map(w => {
              const meta = WEAKNESS_TYPES[w.weakness_type] ?? { label: w.weakness_type, ao: '?' };
              const sevColor = w.severity === 'critical' ? '#dc2626' : w.severity === 'major' ? '#d97706' : '#6b7280';
              return (
                <div key={w.weakness_type} style={{ padding: '16px 18px', border: '1px solid #e5e7eb', borderRadius: 8, background: '#fff' }}>
                  <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#9ca3af', marginBottom: 4 }}>{meta.ao}</div>
                  <div style={{ fontSize: 13.5, fontWeight: 500, color: '#111827', marginBottom: 6 }}>{meta.label}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 11, color: sevColor, fontWeight: 500, textTransform: 'capitalize' }}>{w.severity}</span>
                    <span style={{ fontSize: 20, fontWeight: 700, color: '#dc2626', fontFamily: "'Fraunces', Georgia, serif" }}>{w.occurrences}×</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
