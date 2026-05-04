'use client';
import { useEffect, useState } from 'react';
import { Target, AlertTriangle } from 'lucide-react';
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

export default function WeaknessesPage() {
  const [weaknesses, setWeaknesses] = useState<WeaknessRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/weaknesses')
      .then(r => r.json())
      .then(d => { setWeaknesses(d.weaknesses ?? []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-zinc-500 font-mono text-sm py-20 text-center">Loading…</div>;

  if (!weaknesses.length) {
    return (
      <div className="text-center py-20">
        <Target size={32} className="text-zinc-700 mx-auto mb-4" />
        <div className="font-serif text-2xl text-zinc-300 mb-2">No weaknesses tracked yet</div>
        <div className="text-sm text-zinc-500">Submit marked answers to see your recurring patterns.</div>
      </div>
    );
  }

  const totalIssues = weaknesses.reduce((s, w) => s + w.occurrences, 0);
  const chartData = weaknesses.slice(0, 8).map(w => ({
    name: WEAKNESS_TYPES[w.weakness_type]?.label.slice(0, 18) || w.weakness_type,
    fullName: WEAKNESS_TYPES[w.weakness_type]?.label || w.weakness_type,
    count: w.occurrences,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-4xl">Personal Weakness Tracker</h1>
        <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 mt-1">
          {totalIssues} issues identified across {weaknesses.length} weakness types
        </p>
      </div>

      <div className="border border-zinc-900 bg-zinc-950/30 p-6">
        <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-4">Frequency by Type</div>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
            <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#71717a', fontFamily: 'JetBrains Mono' }} stroke="#3f3f46" interval={0} />
            <YAxis tick={{ fontSize: 10, fill: '#71717a', fontFamily: 'JetBrains Mono' }} stroke="#3f3f46" />
            <Tooltip
              contentStyle={{ background: '#000', border: '1px solid #27272a', fontSize: 11, fontFamily: 'JetBrains Mono' }}
              labelFormatter={(_, p) => p[0]?.payload?.fullName || ''}
            />
            <Bar dataKey="count" fill="#f59e0b" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-3">
        {weaknesses.map(w => {
          const meta = WEAKNESS_TYPES[w.weakness_type] || { label: w.weakness_type, ao: '?', iconName: '' };
          const sevColor: 'red' | 'amber' | 'zinc' = w.severity === 'critical' ? 'red' : w.severity === 'major' ? 'amber' : 'zinc';
          const lastExample = Array.isArray(w.examples) ? w.examples[w.examples.length - 1] : null;
          return (
            <div key={w.weakness_type} className="border border-zinc-900 bg-zinc-950/30 p-5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="font-serif text-lg">{meta.label}</div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">{meta.ao} weakness</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-2xl text-amber-400">{w.occurrences}×</div>
                  <Pill color={sevColor}>{w.severity}</Pill>
                </div>
              </div>
              {lastExample?.sentence && (
                <div className="border-t border-zinc-900 pt-3 mt-3">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1">Most recent example</div>
                  <div className="text-xs text-zinc-400 italic font-serif">"{lastExample.sentence}"</div>
                  {lastExample.fix && (
                    <div className="text-xs text-zinc-500 mt-1.5 border-l-2 border-emerald-500/40 pl-2">{lastExample.fix}</div>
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
