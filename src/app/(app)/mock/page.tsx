'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { Clock, ChevronRight, AlertCircle, CheckCircle2, RotateCcw, FileText } from 'lucide-react';
import { PAST_QUESTIONS } from '@/lib/marking/questions';
import { gradeFromPercentage } from '@/lib/marking/constants';
import { WEAKNESS_TYPES } from '@/lib/marking/constants';
import type { PaperType, MarkTariff, Theme, MarkingResult } from '@/lib/marking/types';

type Stage = 'setup' | 'exam' | 'submitting' | 'results';

interface MockQ {
  q: (typeof PAST_QUESTIONS)[0];
  answer: string;
  result?: MarkingResult;
  grade?: string;
  pct?: number;
}

const TEMPLATES: Record<PaperType, { tariffs: MarkTariff[]; mins: number; subtitle: string; section: string }> = {
  'Paper 1': { tariffs: [4, 8, 12, 25], mins: 90,  subtitle: 'Markets and Business Behaviour',   section: 'Microeconomics' },
  'Paper 2': { tariffs: [5, 8, 12, 25], mins: 90,  subtitle: 'The National and Global Economy',  section: 'Macroeconomics' },
  'Paper 3': { tariffs: [5, 8, 25],     mins: 105, subtitle: 'Microeconomics and Macroeconomics', section: 'Synoptic' },
};

function toTheme(s: string): Theme {
  if (s.includes('Theme 4')) return 'Theme 4';
  if (s.includes('Theme 3')) return 'Theme 3';
  if (s.includes('Theme 2')) return 'Theme 2';
  return 'Theme 1';
}

function buildPaper(paper: PaperType): MockQ[] {
  const tariffs = TEMPLATES[paper].tariffs;
  const pool    = PAST_QUESTIONS.filter(q => q.paper === paper);
  const used    = new Set<number>();
  return tariffs.map(tariff => {
    const candidates = pool.filter(q => q.tariff === tariff && !used.has(q.id));
    // Fall back to any tariff match if paper is exhausted
    const fallback   = PAST_QUESTIONS.filter(q => q.tariff === tariff && !used.has(q.id));
    const bank       = candidates.length > 0 ? candidates : fallback;
    const picked     = bank[Math.floor(Math.random() * bank.length)];
    if (picked) used.add(picked.id);
    return { q: picked, answer: '' };
  }).filter(mq => !!mq.q);
}

/* ── Exam clock ─────────────────────────────────────────────────────────────── */
function ExamClock({ secondsLeft }: { secondsLeft: number }) {
  const h = Math.floor(secondsLeft / 3600);
  const m = Math.floor((secondsLeft % 3600) / 60);
  const s = secondsLeft % 60;
  const low = secondsLeft < 600;
  const fmt = h > 0
    ? `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
    : `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 16px', background: low ? '#fef2f2' : '#f8fafc', border: `1px solid ${low ? '#fecaca' : '#e2e8f0'}`, borderRadius: 8, transition: 'all 0.3s' }}>
      <Clock size={14} style={{ color: low ? '#ef4444' : '#64748b' }} />
      <span style={{ fontFamily: 'monospace', fontSize: 18, fontWeight: 700, color: low ? '#ef4444' : '#1e3a5f', letterSpacing: '0.04em' }}>
        {fmt}
      </span>
      {low && <span style={{ fontSize: 11, color: '#ef4444', fontWeight: 600 }}>LOW TIME</span>}
    </div>
  );
}

function gradeColors(g: string) {
  const m: Record<string, { c: string; bg: string; b: string }> = {
    'A*': { c: '#7c3aed', bg: '#faf5ff', b: '#e9d5ff' },
    'A':  { c: '#059669', bg: '#f0fdf4', b: '#a7f3d0' },
    'B':  { c: '#2563eb', bg: '#eff6ff', b: '#bfdbfe' },
    'C':  { c: '#d97706', bg: '#fffbeb', b: '#fde68a' },
    'D':  { c: '#dc2626', bg: '#fef2f2', b: '#fecaca' },
    'E':  { c: '#9ca3af', bg: '#f9fafb', b: '#e5e7eb' },
  };
  return m[g] ?? m['E'];
}

export default function MockPage() {
  const [stage, setStage]       = useState<Stage>('setup');
  const [paper, setPaper]       = useState<PaperType>('Paper 1');
  const [questions, setQuestions] = useState<MockQ[]>([]);
  const [secondsLeft, setSeconds] = useState(0);
  const [markingIdx, setMarkingIdx] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stopTimer = useCallback(() => { if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; } }, []);

  useEffect(() => () => stopTimer(), [stopTimer]);

  const startExam = () => {
    const qs = buildPaper(paper);
    setQuestions(qs);
    const secs = TEMPLATES[paper].mins * 60;
    setSeconds(secs);
    timerRef.current = setInterval(() => setSeconds(p => { if (p <= 1) { stopTimer(); return 0; } return p - 1; }), 1000);
    setStage('exam');
  };

  const updateAnswer = (idx: number, val: string) => {
    setQuestions(prev => prev.map((q, i) => i === idx ? { ...q, answer: val } : q));
  };

  const submitPaper = async () => {
    stopTimer();
    setStage('submitting');
    setMarkingIdx(0);

    const results = await Promise.all(
      questions.map(async (mq, i) => {
        setMarkingIdx(i);
        try {
          const res = await fetch('/api/mark', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              question: mq.q.question,
              extractText: mq.q.extractText ?? '',
              studentAnswer: mq.answer || '[No answer provided — score 0]',
              paperType: mq.q.paper,
              markTariff: mq.q.tariff,
              theme: toTheme(mq.q.theme),
              commandWord: mq.q.commandWord,
            }),
          });
          const json = await res.json();
          return { ...mq, result: json.result, grade: json.grade, pct: json.percentage };
        } catch {
          return mq;
        }
      })
    );

    setQuestions(results);
    setStage('results');
  };

  const totalMarks = questions.reduce((s, q) => s + (q.q?.tariff ?? 0), 0);
  const answeredCount = questions.filter(q => q.answer.trim().length >= 20).length;
  const completedPct = answeredCount / Math.max(questions.length, 1) * 100;

  /* ── SETUP ──────────────────────────────────────────────────────────────── */
  if (stage === 'setup') return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: '#111827', letterSpacing: '-0.02em', marginBottom: 6 }}>Mock Exam</h1>
        <p style={{ fontSize: 14, color: '#64748b' }}>A full timed mock paper built from real Edexcel past questions. Complete under exam conditions.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 28 }}>
        {(['Paper 1', 'Paper 2', 'Paper 3'] as const).map(p => {
          const t = TEMPLATES[p];
          const selected = paper === p;
          return (
            <button key={p} onClick={() => setPaper(p)}
              style={{ padding: '20px 16px', borderRadius: 12, border: `2px solid ${selected ? '#1e3a5f' : '#e2e8f0'}`, background: selected ? '#eff6ff' : '#fff', cursor: 'pointer', textAlign: 'left', transition: 'all 0.12s' }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: selected ? '#1e3a5f' : '#111827', marginBottom: 4 }}>{p}</div>
              <div style={{ fontSize: 12.5, color: '#64748b', marginBottom: 10, lineHeight: 1.4 }}>{t.subtitle}</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {t.tariffs.map(m => <span key={m} style={{ fontSize: 10.5, background: selected ? '#dbeafe' : '#f1f5f9', color: selected ? '#1e40af' : '#475569', borderRadius: 4, padding: '2px 6px', fontWeight: 600 }}>{m}m</span>)}
              </div>
              <div style={{ marginTop: 10, fontSize: 11, color: '#94a3b8' }}>⏱ {t.mins} minutes · {t.tariffs.reduce((a, b) => a + b, 0)} marks</div>
            </button>
          );
        })}
      </div>

      {/* Info block */}
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '18px 24px', marginBottom: 24 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#111827', marginBottom: 10 }}>Exam conditions</div>
        {[
          'Questions are drawn randomly from real past papers',
          `Time limit: ${TEMPLATES[paper].mins} minutes — a countdown timer will be visible`,
          'You can answer questions in any order and go back to edit',
          'Once submitted, each answer is marked individually',
          'Results include a full breakdown by question and AO',
        ].map((item, i) => (
          <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
            <span style={{ color: '#10b981', flexShrink: 0, marginTop: 1 }}>✓</span>
            <span style={{ fontSize: 13, color: '#64748b' }}>{item}</span>
          </div>
        ))}
      </div>

      <button onClick={startExam} style={{ width: '100%', background: '#1e3a5f', color: '#fff', border: 'none', borderRadius: 10, padding: '15px 0', fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        Begin {paper} mock exam <ChevronRight size={16} />
      </button>
    </div>
  );

  /* ── EXAM ────────────────────────────────────────────────────────────────── */
  if (stage === 'exam') return (
    <div style={{ maxWidth: 860, margin: '0 auto' }}>
      {/* Sticky exam bar */}
      <div style={{ position: 'sticky', top: 0, zIndex: 30, background: '#1e3a5f', borderRadius: 10, padding: '12px 20px', marginBottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 2px 12px rgba(30,58,95,0.3)' }}>
        <div>
          <div style={{ fontSize: 11, color: '#93c5fd', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Edexcel A Level Economics · {paper}</div>
          <div style={{ fontSize: 13, color: '#bfdbfe', marginTop: 2 }}>
            {answeredCount}/{questions.length} answered · {totalMarks} marks total
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {/* Progress dots */}
          <div style={{ display: 'flex', gap: 6 }}>
            {questions.map((q, i) => (
              <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: q.answer.trim().length >= 20 ? '#10b981' : 'rgba(255,255,255,0.3)', transition: 'background 0.2s', cursor: 'pointer' }} onClick={() => document.getElementById(`q-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })} title={`Q${i + 1}: ${q.answer.trim().length >= 20 ? 'Answered' : 'Empty'}`} />
            ))}
          </div>
          <ExamClock secondsLeft={secondsLeft} />
        </div>
      </div>

      {/* Formal paper header */}
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '24px 32px', marginBottom: 20, textAlign: 'center' }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', color: '#94a3b8', textTransform: 'uppercase', marginBottom: 6 }}>Pearson Edexcel · A Level Economics A · 9EC0</div>
        <div style={{ fontSize: 20, fontWeight: 700, color: '#111827', marginBottom: 4 }}>{paper}: {TEMPLATES[paper].subtitle}</div>
        <div style={{ fontSize: 13, color: '#64748b' }}>Time allowed: {TEMPLATES[paper].mins} minutes · Total marks: {totalMarks}</div>
        <div style={{ height: 2, background: '#1e3a5f', borderRadius: 1, margin: '16px auto 0', width: 80 }} />
      </div>

      {/* Questions */}
      {questions.map((mq, i) => {
        const wc = mq.answer.split(/\s+/).filter(Boolean).length;
        const target = mq.q.tariff * 35;
        const filled = mq.answer.trim().length >= 20;
        return (
          <div key={i} id={`q-${i}`} style={{ background: '#fff', border: `1px solid ${filled ? '#a7f3d0' : '#e2e8f0'}`, borderRadius: 12, marginBottom: 20, overflow: 'hidden', scrollMarginTop: 80, transition: 'border-color 0.2s' }}>
            {/* Q header */}
            <div style={{ padding: '16px 24px', background: '#f8fafc', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#1e3a5f', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 13, fontWeight: 700 }}>{i + 1}</div>
                <div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{mq.q.topic}</span>
                  <span style={{ fontSize: 11, color: '#94a3b8', marginLeft: 8 }}>{mq.q.commandWord} · {mq.q.year}</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {filled && <CheckCircle2 size={14} style={{ color: '#10b981' }} />}
                <span style={{ fontSize: 13, fontWeight: 700, color: '#1e3a5f', background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 6, padding: '4px 12px' }}>[{mq.q.tariff} marks]</span>
              </div>
            </div>

            {/* Extract */}
            {mq.q.extractText && (
              <div style={{ padding: '16px 24px', background: '#fafbfc', borderBottom: '1px solid #f1f5f9' }}>
                <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#94a3b8', marginBottom: 8 }}>Extract</div>
                <p style={{ fontSize: 13, lineHeight: 1.65, color: '#374151', margin: 0, borderLeft: '3px solid #1e3a5f', paddingLeft: 14 }}>{mq.q.extractText}</p>
              </div>
            )}

            {/* Question text */}
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #f1f5f9' }}>
              <p style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 17, lineHeight: 1.6, color: '#111827', margin: 0, fontStyle: 'italic' }}>{mq.q.question}</p>
            </div>

            {/* Answer area */}
            <div style={{ padding: '16px 24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8' }}>Answer</span>
                <span style={{ fontSize: 11, color: wc > 0 ? '#64748b' : '#cbd5e1' }}>{wc} / ~{target} words</span>
              </div>
              <textarea
                value={mq.answer}
                onChange={e => updateAnswer(i, e.target.value)}
                rows={mq.q.tariff >= 25 ? 14 : mq.q.tariff >= 12 ? 9 : mq.q.tariff >= 8 ? 7 : 4}
                placeholder={`Write your ${mq.q.tariff}-mark answer here…`}
                style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 8, padding: '12px 16px', fontSize: 14, lineHeight: 1.75, color: '#111827', background: '#fafbfc', resize: 'vertical', outline: 'none', fontFamily: 'inherit' }}
              />
              <div style={{ marginTop: 6, height: 3, background: '#f1f5f9', borderRadius: 2 }}>
                <div style={{ height: '100%', background: wc > target * 1.3 ? '#ef4444' : '#10b981', width: `${Math.min((wc / target) * 100, 100)}%`, borderRadius: 2, transition: 'width 0.2s' }} />
              </div>
            </div>
          </div>
        );
      })}

      {/* Submit */}
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 2 }}>
            {answeredCount < questions.length
              ? <span style={{ color: '#d97706' }}>⚠ {questions.length - answeredCount} question{questions.length - answeredCount > 1 ? 's' : ''} unanswered</span>
              : <span style={{ color: '#059669' }}>✓ All questions answered</span>
            }
          </div>
          <div style={{ fontSize: 12, color: '#94a3b8' }}>Unanswered questions will receive 0 marks.</div>
        </div>
        <button onClick={submitPaper} style={{ background: '#1e3a5f', color: '#fff', border: 'none', borderRadius: 9, padding: '12px 28px', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 8 }}>
          Submit paper <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );

  /* ── SUBMITTING ──────────────────────────────────────────────────────────── */
  if (stage === 'submitting') {
    const pct = Math.round((markingIdx / questions.length) * 100);
    return (
      <div style={{ maxWidth: 520, margin: '0 auto', textAlign: 'center', paddingTop: 80 }}>
        <div style={{ width: 56, height: 56, border: '3px solid #1e3a5f', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 24px' }} />
        <div style={{ fontSize: 18, fontWeight: 700, color: '#111827', marginBottom: 6 }}>Marking your paper…</div>
        <div style={{ fontSize: 13, color: '#64748b', marginBottom: 28 }}>Examining Q{markingIdx + 1} of {questions.length}</div>
        <div style={{ height: 6, background: '#e2e8f0', borderRadius: 3 }}>
          <div style={{ height: '100%', background: '#1e3a5f', borderRadius: 3, width: `${pct}%`, transition: 'width 0.4s ease' }} />
        </div>
      </div>
    );
  }

  /* ── RESULTS ─────────────────────────────────────────────────────────────── */
  if (stage === 'results') {
    const scored  = questions.filter(q => q.result);
    const total   = scored.reduce((s, q) => s + (q.result?.totalMark ?? 0), 0);
    const max     = questions.reduce((s, q) => s + q.q.tariff, 0);
    const avgPct  = max > 0 ? (total / max) * 100 : 0;
    const grade   = gradeFromPercentage(avgPct);
    const gs      = gradeColors(grade);

    // AO averages across paper
    const aoSums = { ao1: 0, ao2: 0, ao3: 0 };
    const aoCt   = { ao1: 0, ao2: 0, ao3: 0 };
    for (const q of scored) {
      if (q.result?.ao.ao1) { aoSums.ao1 += (q.result.ao.ao1.score / q.result.ao.ao1.max) * 100; aoCt.ao1++; }
      if (q.result?.ao.ao2) { aoSums.ao2 += (q.result.ao.ao2.score / q.result.ao.ao2.max) * 100; aoCt.ao2++; }
      if (q.result?.ao.ao3) { aoSums.ao3 += (q.result.ao.ao3.score / q.result.ao.ao3.max) * 100; aoCt.ao3++; }
    }
    const aoAvg = {
      ao1: aoCt.ao1 > 0 ? aoSums.ao1 / aoCt.ao1 : null,
      ao2: aoCt.ao2 > 0 ? aoSums.ao2 / aoCt.ao2 : null,
      ao3: aoCt.ao3 > 0 ? aoSums.ao3 / aoCt.ao3 : null,
    };

    return (
      <div style={{ maxWidth: 780, margin: '0 auto' }}>
        {/* Hero */}
        <div style={{ background: 'linear-gradient(135deg, #1e3a5f 0%, #2d5282 100%)', borderRadius: 16, padding: '32px 40px', marginBottom: 24 }}>
          <div style={{ fontSize: 11, color: '#93c5fd', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>Mock paper complete · {paper}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 42, color: '#fff', fontStyle: 'italic', lineHeight: 1 }}>{grade}</span>
            </div>
            <div>
              <div style={{ fontSize: 36, fontWeight: 700, color: '#fff' }}>{total}<span style={{ fontSize: 18, color: '#93c5fd' }}>/{max}</span></div>
              <div style={{ fontSize: 16, color: '#93c5fd' }}>{avgPct.toFixed(1)}%</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', gap: 16 }}>
                {Object.entries(aoAvg).map(([key, val]) => val === null ? null : (
                  <div key={key} style={{ flex: 1 }}>
                    <div style={{ fontSize: 11, color: '#93c5fd', marginBottom: 4, textTransform: 'uppercase', fontWeight: 600 }}>{key.toUpperCase()}</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: val >= 70 ? '#6ee7b7' : val >= 50 ? '#fde68a' : '#fca5a5' }}>{val.toFixed(0)}%</div>
                    <div style={{ height: 3, background: 'rgba(255,255,255,0.2)', borderRadius: 2, marginTop: 4 }}>
                      <div style={{ height: '100%', width: `${val}%`, background: val >= 70 ? '#6ee7b7' : val >= 50 ? '#fde68a' : '#fca5a5', borderRadius: 2 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Question breakdown */}
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden', marginBottom: 20 }}>
          <div style={{ padding: '16px 24px', borderBottom: '1px solid #f1f5f9', fontSize: 14, fontWeight: 600, color: '#111827' }}>Question-by-question breakdown</div>
          {questions.map((mq, i) => {
            const qGrade = mq.grade ?? 'E';
            const qGs = gradeColors(qGrade);
            const qPct = mq.pct ?? 0;
            const topW = (mq.result?.weaknesses ?? []).slice(0, 2);
            return (
              <div key={i} style={{ padding: '16px 24px', borderBottom: i < questions.length - 1 ? '1px solid #f8fafc' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: topW.length > 0 ? 12 : 0 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: qGs.bg, border: `1.5px solid ${qGs.b}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Fraunces', Georgia, serif", fontSize: 18, color: qGs.c, fontStyle: 'italic', flexShrink: 0 }}>{qGrade}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <span style={{ fontSize: 13.5, fontWeight: 600, color: '#111827' }}>Q{i + 1}: {mq.q.topic}</span>
                      <span style={{ fontSize: 11, background: '#f1f5f9', color: '#475569', borderRadius: 4, padding: '2px 7px' }}>{mq.q.tariff} marks</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ flex: 1, height: 6, background: '#f1f5f9', borderRadius: 3 }}>
                        <div style={{ height: '100%', width: `${qPct}%`, background: qGs.c, borderRadius: 3, transition: 'width 0.5s ease' }} />
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 700, color: qGs.c, flexShrink: 0 }}>
                        {mq.result?.totalMark ?? '—'}/{mq.q.tariff}
                      </span>
                    </div>
                  </div>
                </div>
                {topW.length > 0 && (
                  <div style={{ marginLeft: 50, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {topW.map((w, j) => (
                      <span key={j} style={{ fontSize: 11, background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', borderRadius: 4, padding: '2px 8px' }}>
                        {WEAKNESS_TYPES[w.type]?.label ?? w.type}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
          <button onClick={() => setStage('setup')} style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', border: '1px solid #e2e8f0', borderRadius: 9, padding: '11px 24px', fontSize: 14, fontWeight: 600, color: '#374151', cursor: 'pointer', fontFamily: 'inherit' }}>
            <RotateCcw size={14} /> New mock
          </button>
        </div>
      </div>
    );
  }

  return null;
}
