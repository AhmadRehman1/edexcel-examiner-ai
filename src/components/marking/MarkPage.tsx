'use client';
import { useState, useEffect } from 'react';
import { T, Pill, Eyebrow, Button, Selector } from '@/components/ui/primitives';
import ResultsView from './ResultsView';
import FileUploadZone, { type UploadedFile } from './FileUploadZone';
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

  // File upload state
  const [pdfItem, setPdfItem]         = useState<UploadedFile | null>(null);
  const [imageItems, setImageItems]   = useState<UploadedFile[]>([]);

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
      const donePdf    = pdfItem?.status === 'done' ? pdfItem : null;
      const doneImages = imageItems.filter(i => i.status === 'done');
      const payload = {
        ...form,
        hasPdf:      !!donePdf,
        imageCount:  doneImages.length,
        pdfPath:     donePdf?.path ?? null,
        imagePaths:  doneImages.map(i => i.path!),
      };
      const res  = await fetch('/api/mark', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? 'Marking failed');
      setResult(json);
    } catch (e) { setError(e instanceof Error ? e.message : 'Unknown error'); }
    finally { setLoading(false); }
  };

  if (result) return (
    <ResultsView
      result={result.result}
      grade={result.grade}
      percentage={result.percentage}
      form={form}
      reset={() => setResult(null)}
      pdfItem={pdfItem?.status === 'done' ? pdfItem : undefined}
      imageItems={imageItems.filter(i => i.status === 'done')}
    />
  );

  const words = form.studentAnswer.split(/\s+/).filter(Boolean).length;
  const targetWords = form.markTariff * 35;
  const ready = form.question.length > 0 && form.studentAnswer.length > 0;

  return (
    <div style={{ maxWidth: 880, margin: '0 auto', padding: '48px 0' }}>

      {/* Page header */}
      <div style={{ marginBottom: 32 }}>
        <Eyebrow style={{ marginBottom: 10 }}>New Essay</Eyebrow>
        <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 28, fontWeight: 600, letterSpacing: '-0.02em', color: T.text, marginBottom: 6 }}>
          Submit for marking
        </h1>
        <p style={{ fontSize: 14, color: T.muted, lineHeight: 1.55, maxWidth: 520 }}>
          Paste your essay below. It will be marked against official Edexcel mark schemes and level descriptors.{' '}
          <button onClick={() => setForm(SAMPLE)} style={{ background: 'none', border: 'none', color: T.navyMid, fontSize: 14, cursor: 'pointer', padding: 0, fontFamily: 'inherit', textDecoration: 'underline', textDecorationColor: T.border2, textUnderlineOffset: 3 }}>
            Load a sample answer
          </button>
        </p>
      </div>

      {/* Loaded question banner */}
      {loadedQ && (
        <div style={{ marginBottom: 16, padding: '10px 16px', background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: '#1e40af' }}>Question bank: {loadedQ}</span>
          <button onClick={() => setLoadedQ(null)} style={{ background: 'none', border: 'none', color: T.muted, cursor: 'pointer', fontSize: 16, lineHeight: 1 }}>×</button>
        </div>
      )}

      {/* Form card */}
      <div style={{ background: T.bg, border: `1px solid ${T.border}`, borderRadius: 8, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>

        {/* Config strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', borderBottom: `1px solid ${T.border}`, padding: '16px 20px', gap: 16, background: T.surface }}>
          <Selector label="Paper" value={form.paperType} options={['Paper 1','Paper 2','Paper 3']} onChange={v => update('paperType', v as PaperType)} />
          <Selector label="Mark tariff" value={form.markTariff} options={MARK_TARIFFS} onChange={v => update('markTariff', Number(v) as MarkTariff)} renderOption={v => `${v} marks`} />
          <Selector label="Theme" value={form.theme} options={Object.keys(THEMES)} onChange={v => update('theme', v as Theme)} />
          <Selector label="Command word" value={form.commandWord} options={COMMAND_WORDS[form.markTariff] ?? COMMAND_WORDS[25]} onChange={v => update('commandWord', v)} />
        </div>

        {/* Question */}
        <div style={{ padding: '20px 24px', borderBottom: `1px solid ${T.border}` }}>
          <Eyebrow style={{ marginBottom: 8 }}>Exam Question</Eyebrow>
          <textarea value={form.question} onChange={e => update('question', e.target.value)} rows={3}
            placeholder="Paste the exam question here…"
            style={{ width: '100%', background: T.surface, border: `1px solid ${T.border}`, color: T.text, fontFamily: "'Fraunces', Georgia, serif", fontSize: 15.5, padding: '12px 14px', resize: 'none', outline: 'none', lineHeight: 1.6, borderRadius: 6 }} />
        </div>

        {/* Extract */}
        <div style={{ padding: '20px 24px', borderBottom: `1px solid ${T.border}` }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 8 }}>
            <Eyebrow>Extract / Context</Eyebrow>
            <span style={{ fontSize: 11, color: T.border3 }}>
              {form.paperType === 'Paper 3' ? 'required for synoptic marking' : 'optional — paste data, extract or figures'}
            </span>
          </div>
          <textarea value={form.extractText} onChange={e => update('extractText', e.target.value)}
            rows={form.extractText.length > 0 ? 4 : 2}
            placeholder="e.g. Extract A: The price rose from £8 to £10, quantity fell from 500 to 400 units…"
            style={{ width: '100%', background: T.surface, border: `1px solid ${form.paperType === 'Paper 3' ? T.border2 : T.border}`, color: T.text, fontSize: 13.5, padding: '10px 14px', resize: 'none', outline: 'none', lineHeight: 1.6, borderRadius: 6 }} />
        </div>

        {/* Answer */}
        <div style={{ padding: '20px 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <Eyebrow>Your Essay</Eyebrow>
            <span style={{ fontSize: 11, color: words > 0 ? T.muted : T.border3 }}>
              {words} / ~{targetWords} words
            </span>
          </div>
          <textarea value={form.studentAnswer} onChange={e => update('studentAnswer', e.target.value)} rows={14}
            placeholder="Write or paste your essay here…"
            style={{ width: '100%', background: T.surface, border: `1px solid ${T.border}`, color: T.text, fontSize: 14, padding: '14px 16px', resize: 'none', outline: 'none', lineHeight: 1.75, borderRadius: 6 }} />
          <div style={{ marginTop: 8, height: 3, background: T.border, borderRadius: 2 }}>
            <div style={{ height: '100%', borderRadius: 2, background: words > targetWords * 1.3 ? T.red : T.sage, width: `${Math.min((words / targetWords) * 100, 100)}%`, transition: 'width 0.3s ease' }} />
          </div>
        </div>

        {/* File uploads */}
        <FileUploadZone
          pdfItem={pdfItem}
          imageItems={imageItems}
          setPdfItem={setPdfItem}
          setImageItems={setImageItems}
        />

        {/* Submit footer */}
        <div style={{ padding: '16px 24px', background: T.surface, borderTop: `1px solid ${T.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: error ? T.red : T.muted }}>
            {error ? `⚠ ${error}` : 'Marked against official Edexcel PMT mark schemes'}
          </span>
          <Button disabled={!ready || loading} onClick={submit}>
            {loading ? 'Marking…' : 'Submit for Marking →'}
          </Button>
        </div>
      </div>

      {/* Feature cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginTop: 24 }}>
        {[
          { n: '01', t: 'Official mark schemes',   b: 'KAAE mark grids with exact level descriptors per tariff. No invented criteria.' },
          { n: '02', t: 'AO-by-AO feedback',        b: 'Paragraph-by-paragraph breakdown across AO1, AO2, AO3. Know exactly where marks are lost.' },
          { n: '03', t: 'A* model answer',          b: 'A full Level 4 response to your question with per-AO commentary on why it scores higher.' },
        ].map(c => (
          <div key={c.n} style={{ padding: '22px 20px', border: `1px solid ${T.border}`, background: T.surface, borderRadius: 8 }}>
            <span style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 13, color: T.navy, fontStyle: 'italic' }}>{c.n}.</span>
            <div style={{ fontSize: 14, fontWeight: 600, color: T.text, marginTop: 8, marginBottom: 6 }}>{c.t}</div>
            <div style={{ fontSize: 13, color: T.muted, lineHeight: 1.6 }}>{c.b}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
