'use client';
import { useEffect, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Pill } from '@/components/ui/primitives';
import { WEAKNESS_TYPES } from '@/lib/marking/constants';

interface WeaknessRecord {
  weakness_type: string;
  occurrences: number;
  severity: string;
  first_detected: string;
  last_detected: string;
  examples: { sentence: string; fix: string; severity: string }[];
}

const TOOLTIP_STYLE = {
  background: '#fff', border: '1px solid #e2e8f0',
  fontSize: 12, fontFamily: 'Inter, sans-serif',
  borderRadius: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
};

export default function WeaknessesPage() {
  const [weaknesses, setWeaknesses] = useState<WeaknessRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/weaknesses')
      .then(r => r.json())
      .then(d => { setWeaknesses(d.weaknesses ?? []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div style={{ padding: '80px 0', textAlign: 'center', color: '#94a3b8', fontSize: 14 }}>Loading…</div>
  );

  if (!weaknesses.length) return (
    <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '64px 48px', textAlign: 'center' }}>
      <AlertCircle size={32} style={{ color: '#cbd5e1', margin: '0 auto 16px', display: 'block' }} />
      <div style={{ fontSize: 18, fontWeight: 600, color: '#111827', marginBottom: 8 }}>No weaknesses tracked yet</div>
      <div style={{ fontSize: 14, color: '#64748b' }}>Submit and mark essays to see your recurring patterns here.</div>
    </div>
  );

  const totalIssues = weaknesses.reduce((s, w) => s + w.occurrences, 0);
  const chartData = weaknesses.slice(0, 8).map(w => ({
    name: (WEAKNESS_TYPES[w.weakness_type]?.label ?? w.weakness_type).slice(0, 18),
    fullName: WEAKNESS_TYPES[w.weakness_type]?.label ?? w.weakness_type,
    count: w.occurrences,
  }));

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: '#111827', letterSpacing: '-0.02em', marginBottom: 4 }}>Gaps & Weaknesses</h1>
        <p style={{ fontSize: 14, color: '#64748b' }}>
          {totalIssues} issue{totalIssues !== 1 ? 's' : ''} identified across {weaknesses.length} weakness type{weaknesses.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Bar chart */}
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '20px 24px', marginBottom: 20 }}>
        <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: 16 }}>
          Frequency by type
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData} margin={{ bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#94a3b8', fontFamily: 'Inter' }} stroke="#e2e8f0" interval={0} angle={-25} textAnchor="end" />
            <YAxis tick={{ fontSize: 10, fill: '#94a3b8', fontFamily: 'Inter' }} stroke="#e2e8f0" allowDecimals={false} />
            <Tooltip contentStyle={TOOLTIP_STYLE} labelFormatter={(_, p) => p[0]?.payload?.fullName ?? ''} formatter={(v: number) => [v, 'occurrences']} />
            <Bar dataKey="count" fill="#1e3a5f" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Weakness cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {weaknesses.map(w => {
          const meta = WEAKNESS_TYPES[w.weakness_type] ?? { label: w.weakness_type, ao: '?', iconName: '' };
          const sevTone: 'red' | 'amber' | 'zinc' = w.severity === 'critical' ? 'red' : w.severity === 'major' ? 'amber' : 'zinc';
          const lastExample = Array.isArray(w.examples) ? w.examples[w.examples.length - 1] : null;

          return (
            <div key={w.weakness_type} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '20px 24px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: lastExample?.sentence ? 16 : 0 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: 3 }}>{meta.label}</div>
                  <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8' }}>{meta.ao} weakness</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 28, fontWeight: 400, color: '#dc2626' }}>{w.occurrences}×</div>
                  <Pill tone={sevTone}>{w.severity}</Pill>
                </div>
              </div>

              {lastExample?.sentence && (
                <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: 14 }}>
                  <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: 6 }}>Most recent example</div>
                  <div style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 13.5, fontStyle: 'italic', color: '#374151', lineHeight: 1.55, borderLeft: '3px solid #fecaca', paddingLeft: 12, marginBottom: 10 }}>
                    "{lastExample.sentence}"
                  </div>
                  {lastExample.fix && (
                    <div style={{ fontSize: 13, color: '#64748b', lineHeight: 1.55, borderLeft: '3px solid #a7f3d0', paddingLeft: 12 }}>
                      {lastExample.fix}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
