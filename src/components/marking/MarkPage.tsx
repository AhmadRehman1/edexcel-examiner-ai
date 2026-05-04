'use client';
import { useState, useEffect } from 'react';
import { T, Pill, Eyebrow, Button, Selector } from '@/components/ui/primitives';
import ResultsView from './ResultsView';
import { MARK_TARIFFS, COMMAND_WORDS, THEMES } from '@/lib/marking/constants';
import { PAST_QUESTIONS } from '@/lib/marking/questions';
import type { MarkingResult, PaperType, MarkTariff, Theme } from '@/lib/marking/types';

interface FormState {
  question: string; extractText: string; studentAnswer: string;
  paperType: PaperType; markTariff: MarkTariff; theme: Theme; commandWord: string;
}

const SAMPLE: FormState = {
  question: 'Evaluate the view that monetary policy is the most effective way to control inflation in the UK economy.',
  extractText: '',
  studentAnswer: `Monetary policy refers to the use of interest rates by the Bank of England to control inflation. When inflation is high, the Bank can raise interest rates which makes borrowing more expensive. This means consumers will spend less and firms will invest less, which reduces aggregate demand and brings down inflation.

However, monetary policy has time lags. It can take 18 months for changes in interest rates to affect the economy fully. This means it might not work quickly when inflation is rising.

Also, fiscal policy could be used instead. The government could raise taxes to reduce spending. This would reduce aggregate demand too. However, this is unpopular politically.

Overall, monetary policy is quite effective at controlling inflation in the UK because the Bank of England is independent and can act quickly.`,
  paperType: 'Paper 2', markTariff: 25, theme: 'Theme 2', commandWord: 'Evaluate',
};

export default function MarkPage({ seedId }: { seedId?: string }) {
  const [form, setForm] = useState<FormState>({
    question: '', extractText: '', studentAnswer: '',
    paperType: 'Paper 1', markTariff: 25, theme: 'Theme 3', commandWord: 'Evaluate',
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ result: MarkingResult; grade: string; percentage: number; submissionId: string | null } | null>(null);
  const [error, setError]   = useState<string | null>(null);
  const [loadedQ, setLoadedQ] = useState<string | null>(null);

  const update = <K extends keyof FormState>(k: K, v: FormState[K]) => setForm(p => ({ ...p, [k]: v }));

  useEffect(() => {
    if (seedId) {
      const q = PAST_QUESTIONS.find(p => String(p.id) === seedId);
      if (q) {
        setForm(prev => ({
          ...prev,
          question: q.question, extractText: q.extractText ?? '',
          paperType: q.paper, markTariff: q.tariff,
          theme: (q.theme.includes('Theme 1') ? 'Theme 1' : q.theme.includes('Theme 2') ? 'Theme 2' : q.theme.includes('Theme 3') ? 'Theme 3' : 'Theme 4') as Theme,
          commandWord: q.commandWord,
        }));
        setLoadedQ(`${q.year} · ${q.paper} · ${q.tariff} marks · ${q.topic}`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [seedId]);

  useEffect(() => {
    const words = COMMAND_WORDS[form.markTariff];
    if (!words.includes(form.commandWord)) update('commandWord', words[0]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.markTariff]);

  const submit = async () => {
    setLoading(true); setError(null);
    try {
      const res  = await fetch('/api/mark', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? 'Marking failed');
      setResult(json);
    } catch (e) { setError(e instanceof Error ? e.message : 'Unknown error'); }
    finally { setLoading(false); }
  };

  if (result) return <ResultsView result={result.result} grade={result.grade} percentage={result.percentage} form={form} reset={() => setResult(null)} />;

  const words = form.studentAnswer.split(/\s+/).filter(Boolean).length;
  const targetWords = form.markTariff * 35;
  const ready = form.question.length > 0 && form.studentAnswer.length > 0;

  return (
    <div style={{ maxWidth: 880, margin: '0 auto', padding: '56px 32px' }}>
      {/* Hero */}
      <div style={{ marginBottom: 36 }}>
        <Eyebrow style={{ marginBottom: 12 }}>New submission</Eyebrow>
        <h1 style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 52, lineHeight: 1.05, letterSpacing: '-0.025em', fontWeight: 400, marginBottom: 8, color: T.text }}>
          Tell us what you wrote.
        </h1>
        <p style={{ fontSize: 15, color: T.textDim, lineHeight: 1.55, maxWidth: 540, fontFamily: "'Inter', sans-serif" }}>
          Paste your essay below — we'll mark it like a real examiner in about 8 seconds.{' '}
          <button onClick={() => setForm(SAMPLE)} style={{ background: 'none', border: 'none', color: T.sage, fontSize: 15, cursor: 'pointer', padding: 0, fontFamily: 'inherit', fontStyle: 'italic', textDecoration: 'underline', textDecorationColor: T.border3, textUnderlineOffset: 4 }}>
            Or load a sample answer →
          </button>
        </p>
      </div>

      {/* Loaded banner */}
      {loadedQ && (
        <div style={{ marginBottom: 16, padding: '10px 16px', background: 'rgba(168,200,156,0.06)', border: `1px solid rgba(168,200,156,0.2)`, borderRadius: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: T.sage, fontFamily: "'Inter', sans-serif" }}>↗ Loaded from question bank: {loadedQ}</span>
          <button onClick={() => setLoadedQ(null)} style={{ background: 'none', border: 'none', color: T.muted, cursor: 'pointer', fontSize: 14 }}>✕</button>
        </div>
      )}

      {/* Form card */}
      <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 6, overflow: 'hidden' }}>
        {/* Config strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', borderBottom: `1px solid ${T.border}`, padding: 20, gap: 16 }}>
          <Selector label="Paper" value={form.paperType} options={['Paper 1','Paper 2','Paper 3']} onChange={v => update('paperType', v as PaperType)} />
          <Selector label="Tariff" value={form.markTariff} options={MARK_TARIFFS} onChange={v => update('markTariff', Number(v) as MarkTariff)} renderOption={v => `${v} marks`} />
          <Selector label="Theme" value={form.theme} options={Object.keys(THEMES)} onChange={v => update('theme', v as Theme)} />
          <Selector label="Command" value={form.commandWord} options={COMMAND_WORDS[form.markTariff] ?? COMMAND_WORDS[25]} onChange={v => update('commandWord', v)} />
        </div>

        {/* Question */}
        <div style={{ padding: '24px 28px', borderBottom: `1px solid ${T.border}` }}>
          <Eyebrow style={{ marginBottom: 10 }}>⊞ Question</Eyebrow>
          <textarea value={form.question} onChange={e => update('question', e.target.value)} rows={3}
            placeholder="Paste the exam question here…"
            style={{ width: '100%', background: T.bg, border: `1px solid ${T.border2}`, color: T.text, fontFamily: "'Fraunces', Georgia, serif", fontSize: 16, padding: '14px 16px', resize: 'none', outline: 'none', lineHeight: 1.55, borderRadius: 4, fontStyle: form.question ? 'italic' : 'normal' }} />
        </div>

        {/* Extract */}
        <div style={{ padding: '24px 28px', borderBottom: `1px solid ${T.border}` }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 10 }}>
            <Eyebrow>❝ Extract / Context</Eyebrow>
            <span style={{ fontSize: 11, color: T.faint, fontFamily: "'Inter', sans-serif" }}>
              {form.paperType === 'Paper 3' ? 'required for synoptic marking' : 'optional — paste data, figures or extract'}
            </span>
          </div>
          <textarea value={form.extractText} onChange={e => update('extractText', e.target.value)}
            rows={form.extractText.length > 0 ? 4 : 2}
            placeholder="e.g. Extract A: The price rose from £8 to £10, quantity fell from 500 to 400 units…"
            style={{ width: '100%', background: T.bg, border: `1px solid ${form.paperType === 'Paper 3' ? T.border3 : T.border2}`, color: T.text, fontFamily: "'Inter', sans-serif", fontSize: 13.5, padding: '12px 16px', resize: 'none', outline: 'none', lineHeight: 1.6, borderRadius: 4 }} />
        </div>

        {/* Answer */}
        <div style={{ padding: '24px 28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <Eyebrow>✎ Your answer</Eyebrow>
            <span style={{ fontSize: 11, color: words > 0 ? T.textDim : T.faint, fontFamily: "'Inter', sans-serif" }}>
              {words} of ~{targetWords} suggested words
            </span>
          </div>
          <textarea value={form.studentAnswer} onChange={e => update('studentAnswer', e.target.value)} rows={14}
            placeholder="Write or paste your answer here…"
            style={{ width: '100%', background: T.bg, border: `1px solid ${T.border2}`, color: T.text, fontFamily: "'Inter', sans-serif", fontSize: 14, padding: '16px 18px', resize: 'none', outline: 'none', lineHeight: 1.7, borderRadius: 4 }} />
          {/* Word count bar */}
          <div style={{ marginTop: 8, height: 2, background: T.border, borderRadius: 1 }}>
            <div style={{ height: '100%', borderRadius: 1, background: words > targetWords * 1.3 ? T.red : T.sage, width: `${Math.min((words / targetWords) * 100, 100)}%`, transition: 'width 0.3s ease' }} />
          </div>
        </div>

        {/* Submit footer */}
        <div style={{ padding: '20px 28px', background: T.bg, borderTop: `1px solid ${T.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: T.muted, fontFamily: "'Inter', sans-serif" }}>
            {error
              ? <span style={{ color: T.red }}>⚠ {error}</span>
              : 'Marked against official PMT mark schemes'}
          </span>
          <Button disabled={!ready || loading} onClick={submit}>
            {loading ? 'Marking…' : 'Mark my answer →'}
          </Button>
        </div>
      </div>

      {/* Value props */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginTop: 32 }}>
        {[
          { n: '01', t: 'PMT mark schemes',    b: 'Official Edexcel KAAE grids. Exact level descriptors per tariff. No invented criteria.' },
          { n: '02', t: 'Examiner thinking',   b: 'Paragraph-by-paragraph monologue. Know exactly where marks went and where they leaked.' },
          { n: '03', t: 'A∗ model rewrites',   b: 'A full Level 4 answer to your prompt — with per-AO commentary on why it scores higher.' },
        ].map(c => (
          <div key={c.n} style={{ padding: '28px 24px', border: `1px solid ${T.border}`, background: T.surface, borderRadius: 6, transition: 'border-color 0.15s' }}
            onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.borderColor = T.border2)}
            onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.borderColor = T.border)}
          >
            <span style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 14, color: T.sage, fontStyle: 'italic' }}>{c.n}.</span>
            <div style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 20, color: T.text, marginTop: 10, marginBottom: 8, fontWeight: 500 }}>{c.t}</div>
            <div style={{ fontSize: 13.5, color: T.textDim, lineHeight: 1.65, fontFamily: "'Inter', sans-serif" }}>{c.b}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
