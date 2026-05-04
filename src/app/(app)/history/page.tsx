'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { History, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Pill, Button } from '@/components/ui/primitives';
import { gradeFromPercentage } from '@/lib/marking/constants';

interface SubmissionSummary {
  id: string;
  question_text: string;
  paper_type: string;
  mark_tariff: number;
  theme: string;
  total_mark: number;
  max_marks: number;
  percentage: number;
  level_awarded: string;
  grade_equivalent: string;
  created_at: string;
}

export default function HistoryPage() {
  const [submissions, setSubmissions] = useState<SubmissionSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/submissions')
      .then(r => r.json())
      .then(d => { setSubmissions(d.submissions ?? []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-zinc-500 font-mono text-sm py-20 text-center">Loading history…</div>;

  if (!submissions.length) {
    return (
      <div className="text-center py-20">
        <History size={32} className="text-zinc-700 mx-auto mb-4" />
        <div className="font-serif text-2xl text-zinc-300 mb-2">No submissions yet</div>
        <div className="text-sm text-zinc-500 mb-6">Mark your first answer to build your track record.</div>
        <Link href="/">
          <Button>Start Marking</Button>
        </Link>
      </div>
    );
  }

  const avg = submissions.reduce((s, h) => s + h.percentage, 0) / submissions.length;
  const trend = submissions.slice(0, 12).reverse().map((h, i) => ({ n: i + 1, pct: h.percentage }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-4xl">History</h1>
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 mt-1">{submissions.length} submissions</p>
        </div>
        <div className="flex gap-3">
          <div className="border border-zinc-900 bg-zinc-950 px-5 py-3">
            <div className="text-[9px] font-mono uppercase tracking-widest text-zinc-500">Average</div>
            <div className="font-serif text-2xl text-amber-400">{avg.toFixed(0)}%</div>
          </div>
          <div className="border border-zinc-900 bg-zinc-950 px-5 py-3">
            <div className="text-[9px] font-mono uppercase tracking-widest text-zinc-500">Total</div>
            <div className="font-serif text-2xl">{submissions.length}</div>
          </div>
        </div>
      </div>

      {trend.length >= 3 && (
        <div className="border border-zinc-900 bg-zinc-950/30 p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={12} className="text-amber-400" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Performance Trend</span>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <LineChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="n" tick={{ fontSize: 10, fill: '#71717a', fontFamily: 'JetBrains Mono' }} stroke="#3f3f46" />
              <YAxis tick={{ fontSize: 10, fill: '#71717a', fontFamily: 'JetBrains Mono' }} stroke="#3f3f46" domain={[0, 100]} />
              <Tooltip contentStyle={{ background: '#000', border: '1px solid #27272a', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
              <Line type="monotone" dataKey="pct" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="space-y-2">
        {submissions.map(h => {
          const color = h.percentage >= 70 ? 'text-emerald-400' : h.percentage >= 50 ? 'text-amber-400' : 'text-red-400';
          return (
            <div key={h.id} className="border border-zinc-900 bg-zinc-950/30 hover:bg-zinc-950/60 hover:border-zinc-800 transition-colors p-4 flex items-center gap-4">
              <div className={`font-serif text-3xl w-14 text-center ${color}`}>{h.grade_equivalent}</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm text-zinc-200 truncate">{h.question_text}</div>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  <Pill color="zinc">{h.paper_type}</Pill>
                  <Pill color="zinc">{h.mark_tariff} marks</Pill>
                  {h.theme && <Pill color="zinc">{h.theme}</Pill>}
                  <span className="text-[10px] font-mono text-zinc-600">
                    {new Date(h.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono text-lg">
                  <span className={color}>{h.total_mark}</span>
                  <span className="text-zinc-700">/{h.mark_tariff}</span>
                </div>
                <div className="text-[10px] font-mono text-zinc-500">{h.level_awarded}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
