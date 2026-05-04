import { createClient, createServiceClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { PenLine, ArrowRight, TrendingUp, TrendingDown, Minus, AlertCircle, BookOpen } from 'lucide-react';
import { ALL_TOPICS } from '@/lib/revision/content';
import { computePriorityList } from '@/lib/revision/priority';
import { WEAKNESS_TYPES } from '@/lib/marking/constants';
import type { ConfidenceRating, UserTopicState } from '@/lib/revision/types';

function predictGrade(pct: number) {
  if (pct >= 90) return { grade: 'A*', color: '#7c3aed', bg: '#faf5ff', border: '#e9d5ff' };
  if (pct >= 80) return { grade: 'A',  color: '#059669', bg: '#f0fdf4', border: '#a7f3d0' };
  if (pct >= 70) return { grade: 'B',  color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe' };
  if (pct >= 60) return { grade: 'C',  color: '#d97706', bg: '#fffbeb', border: '#fde68a' };
  if (pct >= 50) return { grade: 'D',  color: '#dc2626', bg: '#fef2f2', border: '#fecaca' };
  return               { grade: 'E',   color: '#9ca3af', bg: '#f9fafb', border: '#e5e7eb' };
}

function daysToExam(): number {
  // Edexcel A Level Economics Paper 1 — typically early June
  const exam = new Date('2026-06-05');
  const now  = new Date();
  return Math.max(0, Math.ceil((exam.getTime() - now.getTime()) / 86400000));
}

function gradeBarColor(pct: number) {
  if (pct >= 80) return '#059669';
  if (pct >= 70) return '#2563eb';
  if (pct >= 60) return '#d97706';
  return '#dc2626';
}

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const db = await createServiceClient();

  const [{ data: submissions }, { data: weaknesses }, { data: ratings }] = await Promise.all([
    db.from('submissions')
      .select('id, question_text, total_mark, max_marks, percentage, grade_equivalent, paper_type, mark_tariff, theme, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(50),
    db.from('weakness_tracker')
      .select('weakness_type, occurrences, severity')
      .eq('user_id', user.id)
      .order('occurrences', { ascending: false })
      .limit(3),
    db.from('topic_ratings')
      .select('topic_id, confidence')
      .eq('user_id', user.id),
  ]);

  const subs      = submissions ?? [];
  const totalSubs = subs.length;
  const avgPct    = totalSubs > 0 ? subs.reduce((s, r) => s + (r.percentage ?? 0), 0) / totalSubs : 0;
  const recent5   = subs.slice(0, 5);
  const recentAvg = recent5.length > 0 ? recent5.reduce((s, r) => s + (r.percentage ?? 0), 0) / recent5.length : 0;
  const prediction = predictGrade(recentAvg);

  // Improvement trend
  let trend: 'up' | 'down' | 'stable' = 'stable';
  if (subs.length >= 6) {
    const first = subs.slice(-3).reduce((s, r) => s + (r.percentage ?? 0), 0) / 3;
    const last  = subs.slice(0, 3).reduce((s, r) => s + (r.percentage ?? 0), 0) / 3;
    if (last - first > 4) trend = 'up';
    if (first - last > 4) trend = 'down';
  }

  // Priority topics (server-side)
  const ratingMap: Record<string, ConfidenceRating> = {};
  for (const r of ratings ?? []) ratingMap[r.topic_id] = r.confidence as ConfidenceRating;
  const userStates: Record<string, UserTopicState> = Object.fromEntries(
    ALL_TOPICS.map(t => [t.id, { topicId: t.id, confidence: ratingMap[t.id] ?? 'unrated', masteryLevel: 'weak' as const, weaknessCount: 0 }])
  );
  const topPriority = computePriorityList(ALL_TOPICS, userStates).slice(0, 4);

  // Topic coverage
  const topicsRated = Object.keys(ratingMap).length;
  const topicsGreen = Object.values(ratingMap).filter(c => c === 'green').length;

  const firstName = user.email?.split('@')[0]?.split('.')?.[0] ?? 'there';
  const days = daysToExam();

  return (
    <div>
      {/* ── Page header ─────────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: '#111827', letterSpacing: '-0.02em', marginBottom: 4 }}>
            Good morning, {firstName.charAt(0).toUpperCase() + firstName.slice(1)} 👋
          </h1>
          <p style={{ fontSize: 14, color: '#64748b' }}>Here's your Edexcel Economics performance overview.</p>
        </div>

        {/* Exam countdown chip */}
        <div style={{
          background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10,
          padding: '10px 18px', textAlign: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        }}>
          <div style={{ fontSize: 11, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>Edexcel Summer 2026</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: '#1e3a5f', lineHeight: 1.1, marginTop: 2 }}>{days}</div>
          <div style={{ fontSize: 11, color: '#94a3b8' }}>days to exam</div>
        </div>
      </div>

      {totalSubs === 0 ? (
        /* ── Empty state ──────────────────────────────────────────────── */
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '64px 48px', textAlign: 'center' }}>
          <div style={{ width: 56, height: 56, background: '#eff6ff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <PenLine size={24} style={{ color: '#1e3a5f' }} />
          </div>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: '#111827', marginBottom: 8 }}>No essays submitted yet</h2>
          <p style={{ fontSize: 14, color: '#64748b', maxWidth: 380, margin: '0 auto 24px', lineHeight: 1.6 }}>
            Submit your first essay to unlock your personalised performance dashboard, grade predictions, and revision priorities.
          </p>
          <Link href="/" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: '#1e3a5f', color: '#fff', padding: '11px 24px',
            borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: 'none',
          }}>
            Submit your first essay <ArrowRight size={15} />
          </Link>
        </div>
      ) : (
        <>
          {/* ── Stats row ──────────────────────────────────────────────── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 28 }}>

            {/* Predicted grade — big visual */}
            <div style={{
              background: prediction.bg,
              border: `1px solid ${prediction.border}`,
              borderRadius: 12, padding: '20px 24px',
              display: 'flex', alignItems: 'center', gap: 16,
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: '50%',
                background: prediction.color, color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Fraunces', Georgia, serif", fontSize: 26, fontWeight: 400,
                fontStyle: 'italic', flexShrink: 0,
              }}>{prediction.grade}</div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: prediction.color, marginBottom: 2 }}>Predicted grade</div>
                <div style={{ fontSize: 12, color: '#6b7280' }}>based on last {recent5.length} essays</div>
              </div>
            </div>

            {/* Avg score */}
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '20px 24px' }}>
              <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: 8 }}>Average score</div>
              <div style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 36, fontWeight: 400, color: gradeBarColor(avgPct), lineHeight: 1, marginBottom: 4 }}>
                {avgPct.toFixed(0)}%
              </div>
              <div style={{ height: 4, background: '#f1f5f9', borderRadius: 2 }}>
                <div style={{ height: '100%', width: `${avgPct}%`, background: gradeBarColor(avgPct), borderRadius: 2 }} />
              </div>
            </div>

            {/* Total essays */}
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '20px 24px' }}>
              <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: 8 }}>Essays submitted</div>
              <div style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 36, fontWeight: 400, color: '#111827', lineHeight: 1, marginBottom: 4 }}>
                {totalSubs}
              </div>
              <div style={{ fontSize: 12, color: '#94a3b8' }}>{topicsRated} topics rated</div>
            </div>

            {/* Trend */}
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '20px 24px' }}>
              <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: 8 }}>Performance trend</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {trend === 'up'     && <TrendingUp size={28} style={{ color: '#059669' }} />}
                {trend === 'down'   && <TrendingDown size={28} style={{ color: '#dc2626' }} />}
                {trend === 'stable' && <Minus size={28} style={{ color: '#6b7280' }} />}
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: trend === 'up' ? '#059669' : trend === 'down' ? '#dc2626' : '#6b7280' }}>
                    {trend === 'up' ? 'Improving' : trend === 'down' ? 'Declining' : 'Stable'}
                  </div>
                  <div style={{ fontSize: 11, color: '#94a3b8' }}>vs. earlier submissions</div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Two-column body ─────────────────────────────────────────── */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>

            {/* Recent essays */}
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden' }}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>Recent Essays</span>
                <Link href="/history" style={{ fontSize: 12, color: '#2563eb', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
                  View all <ArrowRight size={11} />
                </Link>
              </div>
              {subs.slice(0, 5).map((s, i) => {
                const p = predictGrade(s.percentage ?? 0);
                return (
                  <div key={s.id} style={{
                    padding: '12px 20px',
                    borderBottom: i < 4 ? '1px solid #f8fafc' : 'none',
                    display: 'flex', alignItems: 'center', gap: 12,
                  }}>
                    <div style={{
                      width: 34, height: 34, borderRadius: 8,
                      background: p.bg, border: `1px solid ${p.border}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: "'Fraunces', Georgia, serif", fontSize: 16,
                      color: p.color, fontStyle: 'italic', flexShrink: 0,
                    }}>{s.grade_equivalent}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, color: '#111827', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {s.question_text}
                      </div>
                      <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>
                        {s.paper_type} · {s.mark_tariff} marks · {new Date(s.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                      </div>
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: p.color, flexShrink: 0 }}>
                      {s.total_mark}/{s.max_marks}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Priority topics */}
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden' }}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>Priority Topics</span>
                <Link href="/revision?tab=priority" style={{ fontSize: 12, color: '#2563eb', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
                  Full plan <ArrowRight size={11} />
                </Link>
              </div>
              {topPriority.length === 0 ? (
                <div style={{ padding: '32px 20px', textAlign: 'center' }}>
                  <BookOpen size={24} style={{ color: '#cbd5e1', margin: '0 auto 8px', display: 'block' }} />
                  <div style={{ fontSize: 13, color: '#94a3b8' }}>Rate topics in Revision to get your priority plan</div>
                  <Link href="/revision" style={{ display: 'inline-block', marginTop: 12, fontSize: 12, color: '#2563eb', textDecoration: 'none' }}>Go to Revision →</Link>
                </div>
              ) : topPriority.map((p, i) => {
                const conf = ratingMap[p.topic.id] ?? 'unrated';
                const dotColor = conf === 'red' ? '#ef4444' : conf === 'amber' ? '#f59e0b' : conf === 'green' ? '#10b981' : '#cbd5e1';
                return (
                  <Link key={p.topic.id} href={`/revision/${p.topic.id}`} style={{ textDecoration: 'none' }}>
                    <div style={{
                      padding: '12px 20px',
                      borderBottom: i < topPriority.length - 1 ? '1px solid #f8fafc' : 'none',
                      display: 'flex', alignItems: 'center', gap: 12,
                      cursor: 'pointer',
                    }}
                      onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = '#f8fafc')}
                      onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'transparent')}
                    >
                      <div style={{
                        width: 26, height: 26, borderRadius: 6, background: '#f1f5f9',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 11, fontWeight: 700, color: '#94a3b8', flexShrink: 0,
                      }}>#{i + 1}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, color: '#111827', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {p.topic.title}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                          <div style={{ width: 6, height: 6, borderRadius: '50%', background: dotColor, flexShrink: 0 }} />
                          <span style={{ fontSize: 11, color: '#94a3b8' }}>{p.topic.theme}</span>
                          {p.topic.examFrequency >= 4 && <span style={{ fontSize: 10, color: '#d97706', fontWeight: 600 }}>★ HIGH FREQ</span>}
                        </div>
                      </div>
                      <div style={{ fontSize: 11, color: p.estimatedROI === 'very high' ? '#dc2626' : '#f59e0b', fontWeight: 600, flexShrink: 0 }}>
                        {p.estimatedROI === 'very high' ? '🔥 Very high' : p.estimatedROI === 'high' ? '↑ High' : 'Med'} ROI
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* ── Weaknesses ─────────────────────────────────────────────── */}
          {(weaknesses ?? []).length > 0 && (
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden', marginBottom: 24 }}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <AlertCircle size={15} style={{ color: '#dc2626' }} />
                  <span style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>Recurring Weaknesses</span>
                </div>
                <Link href="/weaknesses" style={{ fontSize: 12, color: '#2563eb', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
                  View all <ArrowRight size={11} />
                </Link>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0 }}>
                {(weaknesses ?? []).map((w, i) => {
                  const meta = WEAKNESS_TYPES[w.weakness_type] ?? { label: w.weakness_type, ao: '?' };
                  return (
                    <div key={w.weakness_type} style={{
                      padding: '14px 20px',
                      borderRight: i < 2 ? '1px solid #f1f5f9' : 'none',
                    }}>
                      <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: 4 }}>{meta.ao}</div>
                      <div style={{ fontSize: 13.5, fontWeight: 500, color: '#111827', marginBottom: 4 }}>{meta.label}</div>
                      <div style={{ fontSize: 20, fontWeight: 700, color: '#dc2626', fontFamily: "'Fraunces', Georgia, serif" }}>{w.occurrences}×</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}

      {/* ── CTA ─────────────────────────────────────────────────────────── */}
      <div style={{
        background: 'linear-gradient(135deg, #1e3a5f 0%, #2d5282 100%)',
        borderRadius: 12, padding: '28px 32px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 4 }}>
            Ready to practise?
          </div>
          <div style={{ fontSize: 13, color: '#93c5fd' }}>
            Submit an essay for examiner-style marking with AO breakdown, weaknesses, and a model A* answer.
          </div>
        </div>
        <Link href="/" style={{
          background: '#fff', color: '#1e3a5f',
          padding: '11px 24px', borderRadius: 8,
          fontSize: 14, fontWeight: 700, textDecoration: 'none',
          flexShrink: 0, display: 'flex', alignItems: 'center', gap: 8,
        }}>
          New Essay <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
