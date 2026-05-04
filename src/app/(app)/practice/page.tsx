'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronRight, RotateCcw, SkipForward, CheckCircle2, AlertCircle, TrendingUp, Clock } from 'lucide-react';
import { PAST_QUESTIONS } from '@/lib/marking/questions';
import { gradeFromPercentage } from '@/lib/marking/constants';
import { WEAKNESS_TYPES } from '@/lib/marking/constants';
import type { PaperType, MarkTariff, Theme, MarkingResult } from '@/lib/marking/types';

type Stage = 'setup' | 'question' | 'marking' | 'result' | 'complete';

interface SessionQ {
  q: (typeof PAST_QUESTIONS)[0];
  answer: string;
  result?: MarkingResult;
  grade?: string;
  pct?: number;
  skipped?: boolean;
}

const TARIFF_MINS: Record<number, number> = { 4: 4, 5: 5, 8: 8, 10: 10, 12: 12, 15: 15, 25: 30 };

function toTheme(s: string): Theme {
  if (s.includes('Theme 4')) return 'Theme 4';
  if (s.includes('Theme 3')) return 'Theme 3';
  if (s.includes('Theme 2')) return 'Theme 2';
  return 'Theme 1';
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function selectQuestions(
  paper: PaperType | 'mixed',
  tariff: MarkTariff | 'mixed',
  count: number,
): (typeof PAST_QUESTIONS)[0][] {
  let pool = paper === 'mixed' ? PAST_QUESTIONS : PAST_QUESTIONS.filter(q => q.paper === paper);
  if (tariff !== 'mixed') pool = pool.filter(q => q.tariff === tariff);
  return shuffle(pool).slice(0, count);
}

/* ── Ring timer ─────────────────────────────────────────────────────────────── */
function RingTimer({ secondsLeft, total }: { secondsLeft: number; total: number }) {
  const r = 26, circ = 2 * Math.PI * r;
  const pct  = Math.max(0, secondsLeft / total);
  const dash = pct * circ;
  const col  = secondsLeft < 120 ? '#ef4444' : secondsLeft < 300 ? '#f59e0b' : '#1e3a5f';
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  return (
    <div style={{ position: 'relative', width: 64, height: 64, flexShrink: 0 }}>
      <svg width="64" height="64" style={{ transform: 'rotate(-90deg)', position: 'absolute' }}>
        <circle cx="32" cy="32" r={r} fill="none" stroke="#e2e8f0" strokeWidth="3.5" />
        <circle cx="32" cy="32" r={r} fill="none" stroke={col} strokeWidth="3.5"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 1s linear, stroke 0.3s' }} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: col, fontFamily: 'monospace', lineHeight: 1 }}>
          {mins}:{secs.toString().padStart(2, '0')}
        </span>
        <span style={{ fontSize: 9, color: '#94a3b8', marginTop: 1 }}>left</span>
      </div>
    </div>
  );
}

/* ── Grade badge ────────────────────────────────────────────────────────────── */
function GradeBadge({ grade, score, max }: { grade: string; score: number; max: number }) {
  const colors: Record<string, { c: string; bg: string; b: string }> = {
    'A*': { c: '#7c3aed', bg: '#faf5ff', b: '#e9d5ff' },
    'A':  { c: '#059669', bg: '#f0fdf4', b: '#a7f3d0' },
    'B':  { c: '#2563eb', bg: '#eff6ff', b: '#bfdbfe' },
    'C':  { c: '#d97706', bg: '#fffbeb', b: '#fde68a' },
    'D':  { c: '#dc2626', bg: '#fef2f2', b: '#fecaca' },
    'E':  { c: '#9ca3af', bg: '#f9fafb', b: '#e5e7eb' },
  };
  const s = colors[grade] ?? colors['E'];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ width: 72, height: 72, borderRadius: '50%', background: s.bg, border: `2px solid ${s.b}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 30, fontStyle: 'italic', color: s.c, lineHeight: 1 }}>{grade}</span>
      </div>
      <div>
        <div style={{ fontSize: 26, fontWeight: 700, color: s.c, fontFamily: "'Fraunces', Georgia, serif" }}>{score}<span style={{ fontSize: 14, color: '#94a3b8', fontWeight: 400 }}>/{max}</span></div>
        <div style={{ fontSize: 12, color: '#64748b' }}>marks awarded</div>
      </div>
    </div>
  );
}

/* ── Main component ─────────────────────────────────────────────────────────── */
export default function PracticePage() {
  const [stage, setStage]       = useState<Stage>('setup');
  const [paper, setPaper]       = useState<PaperType | 'mixed'>('mixed');
  const [tariff, setTariff]     = useState<MarkTariff | 'mixed'>('mixed');
  const [qCount, setQCount]     = useState(3);
  const [questions, setQuestions] = useState<SessionQ[]>([]);
  const [idx, setIdx]           = useState(0);
  const [answer, setAnswer]     = useState('');
  const [secondsLeft, setSeconds] = useState(0);
  const [totalSecs, setTotal]   = useState(0);
  const [error, setError]       = useState('');
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentQ = questions[idx];

  const stopTimer = useCallback(() => {
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
  }, []);

  const startTimer = useCallback((secs: number) => {
    stopTimer();
    setSeconds(secs);
    setTotal(secs);
    timerRef.current = setInterval(() => {
      setSeconds(prev => {
        if (prev <= 1) { stopTimer(); return 0; }
        return prev - 1;
      });
    }, 1000);
  }, [stopTimer]);

  useEffect(() => () => stopTimer(), [stopTimer]);

  const startSession = () => {
    const qs = selectQuestions(paper, tariff, qCount);
    if (qs.length === 0) { setError('No questions match your filters. Try "Mixed" options.'); return; }
    setQuestions(qs.map(q => ({ q, answer: '' })));
    setIdx(0);
    setAnswer('');
    setError('');
    const secs = (TARIFF_MINS[qs[0].tariff] ?? 25) * 60;
    startTimer(secs);
    setStage('question');
  };

  const submitAnswer = async () => {
    stopTimer();
    setStage('marking');
    try {
      const q = currentQ.q;
      const res = await fetch('/api/mark', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q.question,
          extractText: q.extractText ?? '',
          studentAnswer: answer,
          paperType: q.paper,
          markTariff: q.tariff,
          theme: toTheme(q.theme),
          commandWord: q.commandWord,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setQuestions(prev => prev.map((s, i) =>
        i === idx ? { ...s, answer, result: json.result, grade: json.grade, pct: json.percentage } : s
      ));
      setStage('result');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Marking failed');
      setStage('question');
      startTimer(secondsLeft);
    }
  };

  const skipQuestion = () => {
    stopTimer();
    setQuestions(prev => prev.map((s, i) => i === idx ? { ...s, skipped: true } : s));
    nextQuestion();
  };

  const nextQuestion = () => {
    const next = idx + 1;
    if (next >= questions.length) {
      setStage('complete');
      return;
    }
    setIdx(next);
    setAnswer('');
    const secs = (TARIFF_MINS[questions[next].q.tariff] ?? 25) * 60;
    startTimer(secs);
    setStage('question');
  };

  const reset = () => { stopTimer(); setStage('setup'); setQuestions([]); setIdx(0); setAnswer(''); };

  /* ── SETUP ──────────────────────────────────────────────────────────────── */
  if (stage === 'setup') return (
    <div style={{ maxWidth: 680, margin: '0 auto' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: '#111827', letterSpacing: '-0.02em', marginBottom: 6 }}>Timed Practice</h1>
        <p style={{ fontSize: 14, color: '#64748b' }}>Drill exam-style questions under timed conditions. Each question is marked individually by the examiner engine.</p>
      </div>

      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 14, padding: 32 }}>
        {/* Paper selection */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: 12 }}>Paper</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {([
              ['mixed',   'Mixed',    'All papers'],
              ['Paper 1', 'Paper 1',  'Micro'],
              ['Paper 2', 'Paper 2',  'Macro'],
              ['Paper 3', 'Paper 3',  'Synoptic'],
            ] as const).map(([val, label, sub]) => (
              <button key={val} onClick={() => setPaper(val as typeof paper)}
                style={{ padding: '12px 8px', borderRadius: 10, border: `2px solid ${paper === val ? '#1e3a5f' : '#e2e8f0'}`, background: paper === val ? '#eff6ff' : '#fff', cursor: 'pointer', textAlign: 'center', transition: 'all 0.12s' }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: paper === val ? '#1e3a5f' : '#374151' }}>{label}</div>
                <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>{sub}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Tariff selection */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: 12 }}>Question type</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {(['mixed', 4, 5, 8, 10, 12, 15, 25] as const).map(t => (
              <button key={t} onClick={() => setTariff(t)}
                style={{ padding: '8px 16px', borderRadius: 20, border: `1.5px solid ${tariff === t ? '#1e3a5f' : '#e2e8f0'}`, background: tariff === t ? '#eff6ff' : '#fff', color: tariff === t ? '#1e3a5f' : '#64748b', fontSize: 13, fontWeight: tariff === t ? 600 : 400, cursor: 'pointer', transition: 'all 0.12s', fontFamily: 'inherit' }}>
                {t === 'mixed' ? 'Mixed' : `${t} marks`}
              </button>
            ))}
          </div>
        </div>

        {/* Question count */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: 12 }}>Number of questions</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {[2, 3, 4, 5].map(n => (
              <button key={n} onClick={() => setQCount(n)}
                style={{ width: 48, height: 48, borderRadius: 10, border: `2px solid ${qCount === n ? '#1e3a5f' : '#e2e8f0'}`, background: qCount === n ? '#eff6ff' : '#fff', color: qCount === n ? '#1e3a5f' : '#64748b', fontSize: 16, fontWeight: 700, cursor: 'pointer', transition: 'all 0.12s', fontFamily: 'inherit' }}>
                {n}
              </button>
            ))}
          </div>
        </div>

        {error && <div style={{ marginBottom: 16, padding: '10px 14px', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, fontSize: 13, color: '#dc2626' }}>{error}</div>}

        {/* Session info */}
        <div style={{ display: 'flex', gap: 16, marginBottom: 20, padding: '12px 16px', background: '#f8fafc', borderRadius: 8 }}>
          <div style={{ fontSize: 12, color: '#64748b' }}>⏱ 4m for 4-mark · 8m for 8-mark · 15m for 15-mark · 30m for 25-mark</div>
          <div style={{ fontSize: 12, color: '#64748b' }}>· Results saved to your history</div>
        </div>

        <button onClick={startSession} style={{
          width: '100%', background: '#1e3a5f', color: '#fff', border: 'none',
          borderRadius: 10, padding: '14px 0', fontSize: 15, fontWeight: 700,
          cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          Start session <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );

  /* ── QUESTION ────────────────────────────────────────────────────────────── */
  if (stage === 'question' && currentQ) {
    const q  = currentQ.q;
    const wc = answer.split(/\s+/).filter(Boolean).length;
    const target = q.tariff * 35;
    return (
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        {/* Progress bar */}
        <div style={{ height: 4, background: '#e2e8f0', borderRadius: 2, marginBottom: 24 }}>
          <div style={{ height: '100%', background: '#1e3a5f', borderRadius: 2, width: `${((idx) / questions.length) * 100}%`, transition: 'width 0.4s ease' }} />
        </div>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#1e3a5f', background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 6, padding: '4px 12px' }}>
              Q{idx + 1} of {questions.length}
            </div>
            {[q.paper, `${q.tariff} marks`, q.commandWord].map(tag => (
              <span key={tag} style={{ fontSize: 11, background: '#f1f5f9', color: '#475569', borderRadius: 4, padding: '3px 8px' }}>{tag}</span>
            ))}
          </div>
          <RingTimer secondsLeft={secondsLeft} total={totalSecs} />
        </div>

        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 14, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          {/* Question */}
          <div style={{ padding: '28px 32px', borderBottom: q.extractText ? '1px solid #f1f5f9' : 'none' }}>
            <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#94a3b8', marginBottom: 12 }}>Question · {q.year} {q.session}</div>
            <p style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 19, lineHeight: 1.55, color: '#111827', fontWeight: 400, fontStyle: 'italic', margin: 0 }}>
              {q.question}
            </p>
          </div>

          {/* Extract */}
          {q.extractText && (
            <div style={{ padding: '20px 32px', borderBottom: '1px solid #f1f5f9', background: '#fafbfc' }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#94a3b8', marginBottom: 10 }}>Extract</div>
              <p style={{ fontSize: 13.5, lineHeight: 1.65, color: '#374151', margin: 0, borderLeft: '3px solid #1e3a5f', paddingLeft: 16 }}>
                {q.extractText}
              </p>
            </div>
          )}

          {/* Answer */}
          <div style={{ padding: '24px 32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#94a3b8' }}>Your answer</div>
              <span style={{ fontSize: 12, color: wc > 0 ? '#64748b' : '#cbd5e1' }}>{wc} / ~{target} words</span>
            </div>
            <textarea
              value={answer}
              onChange={e => setAnswer(e.target.value)}
              autoFocus
              rows={12}
              placeholder="Write your answer here…"
              style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 8, padding: '14px 16px', fontSize: 14, lineHeight: 1.75, color: '#111827', background: '#fafbfc', resize: 'vertical', outline: 'none', fontFamily: 'inherit' }}
            />
            <div style={{ marginTop: 8, height: 3, background: '#f1f5f9', borderRadius: 2 }}>
              <div style={{ height: '100%', background: wc > target * 1.3 ? '#ef4444' : '#1e3a5f', width: `${Math.min((wc / target) * 100, 100)}%`, borderRadius: 2, transition: 'width 0.2s' }} />
            </div>
          </div>

          {/* Footer */}
          <div style={{ padding: '16px 32px', background: '#f8fafc', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {error && <span style={{ fontSize: 12, color: '#dc2626' }}>{error}</span>}
            <button onClick={skipQuestion} style={{ background: 'none', border: '1px solid #e2e8f0', borderRadius: 8, padding: '9px 16px', fontSize: 13, color: '#64748b', cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6 }}>
              <SkipForward size={13} /> Skip
            </button>
            <button
              onClick={submitAnswer}
              disabled={answer.trim().length < 20}
              style={{ background: answer.trim().length >= 20 ? '#1e3a5f' : '#e2e8f0', color: answer.trim().length >= 20 ? '#fff' : '#9ca3af', border: 'none', borderRadius: 8, padding: '10px 24px', fontSize: 14, fontWeight: 600, cursor: answer.trim().length >= 20 ? 'pointer' : 'not-allowed', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 8 }}>
              Submit answer <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── MARKING ─────────────────────────────────────────────────────────────── */
  if (stage === 'marking') return (
    <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 400 }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, border: '3px solid #1e3a5f', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 20px' }} />
        <div style={{ fontSize: 17, fontWeight: 600, color: '#111827', marginBottom: 6 }}>Examiner is marking your answer…</div>
        <div style={{ fontSize: 13, color: '#64748b' }}>Applying official Edexcel mark schemes · ~8 seconds</div>
      </div>
    </div>
  );

  /* ── RESULT ──────────────────────────────────────────────────────────────── */
  if (stage === 'result' && currentQ?.result) {
    const { result, grade, pct } = currentQ;
    const topWeaknesses = (result!.weaknesses ?? []).slice(0, 3);
    const isLast = idx + 1 >= questions.length;
    return (
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        {/* Progress bar */}
        <div style={{ height: 4, background: '#e2e8f0', borderRadius: 2, marginBottom: 24 }}>
          <div style={{ height: '100%', background: '#10b981', borderRadius: 2, width: `${((idx + 1) / questions.length) * 100}%`, transition: 'width 0.4s ease' }} />
        </div>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div style={{ fontSize: 13, color: '#64748b' }}>Q{idx + 1} of {questions.length} · {currentQ.q.topic}</div>
          <div style={{ fontSize: 12, color: '#64748b', background: '#f1f5f9', borderRadius: 6, padding: '4px 12px' }}>
            {isLast ? 'Final question' : `${questions.length - idx - 1} remaining`}
          </div>
        </div>

        {/* Result card */}
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 14, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: 16 }}>
          <div style={{ padding: '28px 32px', borderBottom: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24 }}>
              <GradeBadge grade={grade!} score={result!.totalMark} max={currentQ.q.tariff} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 6 }}>{result!.levelAwarded}</div>
                <p style={{ fontSize: 13.5, color: '#64748b', lineHeight: 1.6, margin: 0 }}>{result!.levelReason}</p>
              </div>
            </div>
          </div>

          {/* AO breakdown */}
          <div style={{ padding: '18px 32px', borderBottom: '1px solid #f1f5f9', display: 'flex', gap: 24 }}>
            {Object.entries(result!.ao).map(([key, ao]) => {
              if (!ao) return null;
              const p = (ao.score / ao.max) * 100;
              return (
                <div key={key} style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#374151', textTransform: 'uppercase' }}>{key}</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: p >= 70 ? '#059669' : p >= 50 ? '#d97706' : '#dc2626' }}>{ao.score}/{ao.max}</span>
                  </div>
                  <div style={{ height: 4, background: '#f1f5f9', borderRadius: 2 }}>
                    <div style={{ height: '100%', width: `${p}%`, background: p >= 70 ? '#10b981' : p >= 50 ? '#f59e0b' : '#ef4444', borderRadius: 2 }} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Strengths + Weaknesses */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
            <div style={{ padding: '18px 24px', borderRight: '1px solid #f1f5f9' }}>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#10b981', marginBottom: 10 }}>Strengths</div>
              {(result!.strengths ?? []).slice(0, 2).map((s, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                  <CheckCircle2 size={13} style={{ color: '#10b981', flexShrink: 0, marginTop: 2 }} />
                  <span style={{ fontSize: 12.5, color: '#374151', lineHeight: 1.5 }}>{s}</span>
                </div>
              ))}
            </div>
            <div style={{ padding: '18px 24px' }}>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#dc2626', marginBottom: 10 }}>To improve</div>
              {topWeaknesses.slice(0, 2).map((w, i) => {
                const meta = WEAKNESS_TYPES[w.type] ?? { label: w.type, ao: '?' };
                return (
                  <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                    <AlertCircle size={13} style={{ color: '#dc2626', flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 12.5, color: '#374151', lineHeight: 1.5 }}>{meta.label}: {w.issue}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Next CTA */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button onClick={isLast ? () => setStage('complete') : nextQuestion}
            style={{ background: '#1e3a5f', color: '#fff', border: 'none', borderRadius: 9, padding: '12px 28px', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 8 }}>
            {isLast ? 'View session summary' : 'Next question'} <ChevronRight size={15} />
          </button>
        </div>
      </div>
    );
  }

  /* ── COMPLETE ────────────────────────────────────────────────────────────── */
  if (stage === 'complete') {
    const done = questions.filter(q => !q.skipped && q.result);
    const totalMarks = done.reduce((s, q) => s + (q.result?.totalMark ?? 0), 0);
    const maxMarks   = done.reduce((s, q) => s + q.q.tariff, 0);
    const avgPct     = maxMarks > 0 ? (totalMarks / maxMarks) * 100 : 0;
    const sessionGrade = gradeFromPercentage(avgPct);
    const allWeaknesses = done.flatMap(q => q.result?.weaknesses ?? []);
    const weakCount: Record<string, number> = {};
    for (const w of allWeaknesses) weakCount[w.type] = (weakCount[w.type] ?? 0) + 1;
    const topWeak = Object.entries(weakCount).sort((a, b) => b[1] - a[1])[0];

    return (
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        {/* Hero */}
        <div style={{ background: 'linear-gradient(135deg, #1e3a5f 0%, #2d5282 100%)', borderRadius: 16, padding: '36px 40px', marginBottom: 24, textAlign: 'center' }}>
          <div style={{ fontSize: 13, color: '#93c5fd', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>Session complete</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginBottom: 12 }}>
            <div style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 64, color: '#fff', lineHeight: 1, fontStyle: 'italic' }}>{sessionGrade}</div>
            <div>
              <div style={{ fontSize: 36, fontWeight: 700, color: '#fff' }}>{totalMarks}<span style={{ fontSize: 18, color: '#93c5fd' }}>/{maxMarks}</span></div>
              <div style={{ fontSize: 14, color: '#93c5fd' }}>{avgPct.toFixed(0)}% overall</div>
            </div>
          </div>
          {topWeak && (
            <div style={{ fontSize: 13, color: '#bfdbfe' }}>
              Most common weakness: <strong style={{ color: '#fff' }}>{WEAKNESS_TYPES[topWeak[0]]?.label ?? topWeak[0]}</strong> ({topWeak[1]}×)
            </div>
          )}
        </div>

        {/* Question breakdown */}
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 14, overflow: 'hidden', marginBottom: 20 }}>
          <div style={{ padding: '16px 24px', borderBottom: '1px solid #f1f5f9', fontSize: 14, fontWeight: 600, color: '#111827' }}>Question breakdown</div>
          {questions.map((sq, i) => {
            if (sq.skipped) return (
              <div key={i} style={{ padding: '14px 24px', borderBottom: i < questions.length - 1 ? '1px solid #f8fafc' : 'none', display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#94a3b8' }}>Q{i + 1}</div>
                <span style={{ fontSize: 13, color: '#94a3b8', fontStyle: 'italic' }}>Skipped</span>
              </div>
            );
            const gs = { 'A*': '#7c3aed', A: '#059669', B: '#2563eb', C: '#d97706', D: '#dc2626', E: '#9ca3af' };
            const col = (gs as Record<string, string>)[sq.grade ?? 'E'] ?? '#9ca3af';
            const pct = sq.pct ?? 0;
            return (
              <div key={i} style={{ padding: '14px 24px', borderBottom: i < questions.length - 1 ? '1px solid #f8fafc' : 'none', display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#374151' }}>Q{i + 1}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 500, color: '#111827', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{sq.q.topic}</div>
                  <div style={{ fontSize: 11, color: '#94a3b8' }}>{sq.q.paper} · {sq.q.tariff} marks · {sq.q.commandWord}</div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: col }}>{sq.result?.totalMark}/{sq.q.tariff}</div>
                  <div style={{ fontSize: 11, color: col, fontWeight: 600 }}>{sq.grade}</div>
                </div>
                <div style={{ width: 48 }}>
                  <div style={{ height: 4, background: '#f1f5f9', borderRadius: 2 }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: col, borderRadius: 2 }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
          <button onClick={reset} style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', border: '1px solid #e2e8f0', borderRadius: 9, padding: '11px 24px', fontSize: 14, fontWeight: 600, color: '#374151', cursor: 'pointer', fontFamily: 'inherit' }}>
            <RotateCcw size={14} /> New session
          </button>
        </div>
      </div>
    );
  }

  return null;
}
