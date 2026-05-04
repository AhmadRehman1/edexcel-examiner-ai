import { createClient, createServiceClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { WEAKNESS_TYPES } from '@/lib/marking/constants';

function predictGrade(avgPct: number) {
  if (avgPct >= 90) return 'A*';
  if (avgPct >= 80) return 'A';
  if (avgPct >= 70) return 'B';
  if (avgPct >= 60) return 'C';
  if (avgPct >= 50) return 'D';
  return 'E';
}

function gradeColor(grade: string) {
  if (grade === 'A*' || grade === 'A') return '#059669';
  if (grade === 'B') return '#d97706';
  return '#dc2626';
}

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const db = await createServiceClient();

  const [{ data: submissions }, { data: weaknesses }] = await Promise.all([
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
  ]);

  const subs = submissions ?? [];
  const totalSubs = subs.length;
  const avgScore = totalSubs > 0 ? subs.reduce((s, r) => s + (r.percentage ?? 0), 0) / totalSubs : 0;
  const recentSubs = subs.slice(0, 5);
  const recentAvg = recentSubs.length > 0 ? recentSubs.reduce((s, r) => s + (r.percentage ?? 0), 0) / recentSubs.length : 0;
  const predicted = predictGrade(recentAvg);

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '48px 0' }}>

      {/* Header */}
      <div style={{ marginBottom: 36 }}>
        <h1 style={{ fontSize: 28, fontWeight: 600, color: '#111827', letterSpacing: '-0.02em', marginBottom: 4 }}>Dashboard</h1>
        <p style={{ fontSize: 14, color: '#6b7280' }}>Your performance overview for Edexcel 9EC0</p>
      </div>

      {totalSubs === 0 ? (
        /* ── Empty state ── */
        <div style={{ padding: '64px 40px', border: '1px solid #e5e7eb', borderRadius: 10, textAlign: 'center', background: '#f9fafb' }}>
          <div style={{ fontSize: 40, marginBottom: 16 }}>📝</div>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: '#111827', marginBottom: 8 }}>No essays yet</h2>
          <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 24 }}>
            Submit your first essay to start tracking your performance and receive examiner-grade feedback.
          </p>
          <Link href="/" style={{
            display: 'inline-block', background: '#1e3a5f', color: '#fff',
            padding: '10px 24px', borderRadius: 6, fontSize: 14, fontWeight: 500,
            textDecoration: 'none',
          }}>
            Submit first essay →
          </Link>
        </div>
      ) : (
        <>
          {/* ── Stats row ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 32 }}>
            {[
              { label: 'Total Essays',    value: String(totalSubs),           sub: 'submitted'          },
              { label: 'Average Score',   value: `${avgScore.toFixed(0)}%`,   sub: 'across all essays'  },
              { label: 'Predicted Grade', value: predicted, sub: 'based on recent performance', highlight: true },
            ].map(card => (
              <div key={card.label} style={{
                padding: '20px 24px',
                border: '1px solid #e5e7eb',
                borderRadius: 8,
                background: card.highlight ? '#1e3a5f' : '#fff',
              }}>
                <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: card.highlight ? '#93c5fd' : '#6b7280', marginBottom: 8 }}>
                  {card.label}
                </div>
                <div style={{
                  fontFamily: "'Fraunces', Georgia, serif",
                  fontSize: card.highlight ? 52 : 36,
                  fontWeight: 400, lineHeight: 1, letterSpacing: '-0.02em',
                  color: card.highlight ? '#fff' : (card.label === 'Average Score' ? gradeColor(predictGrade(avgScore)) : '#111827'),
                  marginBottom: 6,
                }}>
                  {card.value}
                </div>
                <div style={{ fontSize: 12, color: card.highlight ? '#bfdbfe' : '#9ca3af' }}>{card.sub}</div>
              </div>
            ))}
          </div>

          {/* ── Recent essays ── */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, color: '#111827' }}>Recent Essays</h2>
              <Link href="/history" style={{ fontSize: 13, color: '#2563eb', textDecoration: 'none' }}>View all →</Link>
            </div>
            <div style={{ border: '1px solid #e5e7eb', borderRadius: 8, overflow: 'hidden' }}>
              {recentSubs.map((s, i) => {
                const color = (s.percentage ?? 0) >= 70 ? '#059669' : (s.percentage ?? 0) >= 50 ? '#d97706' : '#dc2626';
                return (
                  <div key={s.id} style={{
                    padding: '14px 20px',
                    display: 'flex', alignItems: 'center', gap: 16,
                    borderBottom: i < recentSubs.length - 1 ? '1px solid #f3f4f6' : 'none',
                    background: '#fff',
                  }}>
                    <div style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 26, color, width: 36, textAlign: 'center', flexShrink: 0, fontStyle: 'italic' }}>
                      {s.grade_equivalent}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13.5, color: '#111827', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {s.question_text}
                      </div>
                      <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 3 }}>
                        {s.paper_type} · {s.mark_tariff} marks · {new Date(s.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                    <div style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 16, color, fontWeight: 500, flexShrink: 0 }}>
                      {s.total_mark}/{s.max_marks}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Weaknesses ── */}
          {(weaknesses ?? []).length > 0 && (
            <div style={{ marginBottom: 28 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <h2 style={{ fontSize: 16, fontWeight: 600, color: '#111827' }}>Recurring Weaknesses</h2>
                <Link href="/weaknesses" style={{ fontSize: 13, color: '#2563eb', textDecoration: 'none' }}>View all →</Link>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                {(weaknesses ?? []).map(w => {
                  const meta = WEAKNESS_TYPES[w.weakness_type] ?? { label: w.weakness_type, ao: '?' };
                  return (
                    <div key={w.weakness_type} style={{ padding: '16px 18px', border: '1px solid #e5e7eb', borderRadius: 8, background: '#fff' }}>
                      <div style={{ fontSize: 11, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, marginBottom: 4 }}>{meta.ao}</div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: '#111827', marginBottom: 4 }}>{meta.label}</div>
                      <div style={{ fontSize: 20, fontWeight: 700, color: '#dc2626', fontFamily: "'Fraunces', Georgia, serif" }}>{w.occurrences}×</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}

      {/* ── CTA ── */}
      <div style={{
        background: '#1e3a5f', borderRadius: 10,
        padding: '28px 32px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ fontSize: 17, fontWeight: 600, color: '#fff', marginBottom: 4 }}>Ready for another essay?</div>
          <div style={{ fontSize: 13, color: '#93c5fd' }}>Submit for examiner-style marking with AO breakdown and model answer</div>
        </div>
        <Link href="/" style={{
          background: '#fff', color: '#1e3a5f',
          padding: '10px 22px', borderRadius: 6,
          fontSize: 14, fontWeight: 600, textDecoration: 'none', flexShrink: 0,
        }}>
          New Essay →
        </Link>
      </div>
    </div>
  );
}
