'use client';
import { useState } from 'react';
import { Copy } from 'lucide-react';
import { T, Pill, Eyebrow, Button } from '@/components/ui/primitives';
import { WEAKNESS_TYPES } from '@/lib/marking/constants';
import type { MarkingResult, PaperType, MarkTariff, Theme } from '@/lib/marking/types';

interface FormSnapshot { paperType: PaperType; markTariff: MarkTariff; theme: Theme; commandWord: string }
interface Props { result: MarkingResult; grade: string; percentage: number; form: FormSnapshot; reset: () => void }

type Tab = 'overview' | 'breakdown' | 'thinking' | 'weaknesses' | 'rewrite' | 'plan';
const TABS: { id: Tab; label: string }[] = [
  { id: 'overview',   label: 'Overview'          },
  { id: 'breakdown',  label: 'AO Breakdown'       },
  { id: 'thinking',   label: 'Examiner thinking'  },
  { id: 'weaknesses', label: 'Weaknesses'         },
  { id: 'rewrite',    label: 'A∗ Rewrite'         },
  { id: 'plan',       label: 'Next level'         },
];

export default function ResultsView({ result, grade, percentage, form, reset }: Props) {
  const [tab, setTab] = useState<Tab>('overview');
  const gradeColor = grade === 'A*' ? T.sage : grade === 'A' ? T.green : T.textDim;

  const aoData = (['ao1','ao2','ao3','ao4'] as const)
    .filter(k => result.ao[k])
    .map(k => ({ name: k.toUpperCase(), ...result.ao[k]!, pct: (result.ao[k]!.score / result.ao[k]!.max) * 100 }));

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: '40px 32px' }}>
      {/* Top bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <button onClick={reset} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, color: T.muted, fontFamily: "'Inter', sans-serif", display: 'flex', alignItems: 'center', gap: 6 }}
          onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.color = T.text)}
          onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.color = T.muted)}
        >← mark another answer</button>
        <div style={{ display: 'flex', gap: 8 }}>
          <Pill>{form.paperType}</Pill><Pill>{form.markTariff} marks</Pill>
          <Pill>{form.theme}</Pill><Pill>{form.commandWord}</Pill>
        </div>
      </div>

      {/* Score hero */}
      <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 6, marginBottom: 28, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr 1.2fr' }}>
          {/* Score */}
          <div style={{ padding: '36px', borderRight: `1px solid ${T.border}` }}>
            <Eyebrow style={{ marginBottom: 12 }}>Final mark</Eyebrow>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 100, lineHeight: 1, color: gradeColor, letterSpacing: '-0.03em', fontWeight: 400 }}>{result.totalMark}</span>
              <span style={{ fontSize: 22, color: T.faint, fontFamily: "'Inter', sans-serif" }}>/{form.markTariff}</span>
            </div>
            <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontSize: 16, color: T.textDim, fontWeight: 500 }}>{percentage.toFixed(0)}%</span>
              <span style={{ width: 1, height: 14, background: T.border2 }} />
              <span style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 24, color: gradeColor, fontStyle: 'italic' }}>{grade}</span>
            </div>
          </div>

          {/* Level */}
          <div style={{ padding: '36px 32px', borderRight: `1px solid ${T.border}` }}>
            <Eyebrow style={{ marginBottom: 12 }}>Level awarded</Eyebrow>
            <div style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 26, lineHeight: 1.2, color: T.text, marginBottom: 10, fontWeight: 500 }}>
              {result.levelAwarded}
            </div>
            <div style={{ fontSize: 12.5, color: T.muted, lineHeight: 1.55, fontFamily: "'Inter', sans-serif" }}>{result.levelReason}</div>
          </div>

          {/* AO bars */}
          <div style={{ padding: '36px 32px' }}>
            <Eyebrow style={{ marginBottom: 16 }}>AO Breakdown</Eyebrow>
            {aoData.map(ao => (
              <div key={ao.name} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 12, color: T.textDim, fontFamily: "'Inter', sans-serif" }}>{ao.name}</span>
                  <span style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 13, color: T.text, fontStyle: 'italic' }}>{ao.score} / {ao.max}</span>
                </div>
                <div style={{ height: 2, background: T.border }}>
                  <div style={{ height: '100%', width: `${ao.pct}%`, background: ao.pct >= 70 ? T.green : ao.pct >= 50 ? T.sage : T.red }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Boundary bar */}
        {result.levelBoundary && (
          <div style={{ borderTop: `1px solid ${T.border}`, padding: '16px 32px', display: 'flex', gap: 12, alignItems: 'flex-start', background: T.bg }}>
            <span style={{ color: T.sage, fontSize: 14, marginTop: 1 }}>◎</span>
            <div style={{ fontSize: 13, color: T.textDim, lineHeight: 1.55, flex: 1, fontFamily: "'Inter', sans-serif" }}>{result.levelBoundary}</div>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: `1px solid ${T.border}`, marginBottom: 28, gap: 0, overflowX: 'auto' }}>
        {TABS.map(t => {
          const label = t.id === 'weaknesses' ? `Weaknesses (${result.weaknesses?.length ?? 0})` : t.label;
          return (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              background: 'none', border: 'none',
              borderBottom: tab === t.id ? `1px solid ${T.sage}` : '1px solid transparent',
              color: tab === t.id ? T.text : T.muted, cursor: 'pointer',
              padding: '12px 18px', fontSize: 13, fontWeight: 500,
              fontFamily: "'Inter', sans-serif", whiteSpace: 'nowrap', transition: 'color 0.15s',
            }}
              onMouseEnter={e => { if (tab !== t.id) (e.currentTarget as HTMLButtonElement).style.color = T.textDim; }}
              onMouseLeave={e => { if (tab !== t.id) (e.currentTarget as HTMLButtonElement).style.color = T.muted; }}
            >{label}</button>
          );
        })}
      </div>

      {/* Tab content */}
      {tab === 'overview'   && <OverviewTab   result={result} />}
      {tab === 'breakdown'  && <BreakdownTab  result={result} />}
      {tab === 'thinking'   && <ThinkingTab   result={result} />}
      {tab === 'weaknesses' && <WeaknessesTab result={result} />}
      {tab === 'rewrite'    && <RewriteTab    result={result} />}
      {tab === 'plan'       && <PlanTab       result={result} />}
    </div>
  );
}

/* ── Tabs ──────────────────────────────────────────────────────────────────── */

function OverviewTab({ result }: { result: MarkingResult }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
      <div style={{ padding: 28, border: `1px solid ${T.border}`, background: T.surface, borderRadius: 6 }}>
        <Eyebrow style={{ color: T.green, marginBottom: 16 }}>+ Strengths</Eyebrow>
        {(result.strengths ?? []).map((s, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 12, fontSize: 13.5, color: T.textDim, lineHeight: 1.6, fontFamily: "'Inter', sans-serif" }}>
            <span style={{ fontFamily: "'Fraunces', Georgia, serif", color: T.sage, flexShrink: 0, fontStyle: 'italic' }}>{String(i + 1).padStart(2, '0')}</span>
            <span>{s}</span>
          </div>
        ))}
      </div>
      <div style={{ padding: 28, border: `1px solid ${T.border}`, background: T.surface, borderRadius: 6 }}>
        <Eyebrow style={{ color: T.red, marginBottom: 16 }}>− Top weaknesses</Eyebrow>
        {(result.weaknesses ?? []).slice(0, 3).map((w, i) => {
          const meta = WEAKNESS_TYPES[w.type] ?? { label: w.type, ao: '?' };
          return (
            <div key={i} style={{ marginBottom: 18 }}>
              <div style={{ display: 'flex', gap: 8, marginBottom: 6, alignItems: 'center' }}>
                <Pill tone={w.severity === 'critical' ? 'red' : w.severity === 'major' ? 'amber' : 'zinc'}>{w.severity}</Pill>
                <span style={{ fontSize: 12, color: T.muted, fontFamily: "'Inter', sans-serif" }}>{meta.label} · {meta.ao}</span>
              </div>
              <div style={{ fontSize: 13, color: T.textDim, lineHeight: 1.55, fontFamily: "'Inter', sans-serif" }}>{w.issue}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BreakdownTab({ result }: { result: MarkingResult }) {
  const descs: Record<string, string> = {
    ao1: 'Knowledge — definitions, terminology, concept identification',
    ao2: 'Application & Analysis — chains of reasoning, context, mechanisms',
    ao3: 'Evaluation — magnitude, time period, assumptions, stakeholders',
    ao4: 'Synoptic — micro+macro integration, extract usage, judgement',
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {Object.entries(result.ao).map(([key, ao]) => {
        if (!ao) return null;
        const pct = (ao.score / ao.max) * 100;
        const col = pct >= 70 ? T.green : pct >= 50 ? T.sage : T.red;
        return (
          <div key={key} style={{ padding: 28, border: `1px solid ${T.border}`, background: T.surface, borderRadius: 6, display: 'grid', gridTemplateColumns: '200px 1fr', gap: 32 }}>
            <div>
              <Eyebrow>{key.toUpperCase()}</Eyebrow>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 12 }}>
                <span style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 56, color: col, lineHeight: 1, letterSpacing: '-0.02em', fontWeight: 400 }}>{ao.score}</span>
                <span style={{ fontSize: 18, color: T.faint, fontFamily: "'Inter', sans-serif" }}>/ {ao.max}</span>
              </div>
              <div style={{ marginTop: 8 }}>
                <Pill tone="amber">Level {Math.ceil(pct / 33)}</Pill>
              </div>
            </div>
            <div>
              <Eyebrow style={{ marginBottom: 8 }}>Examiner notes</Eyebrow>
              <div style={{ fontSize: 10.5, color: T.muted, fontFamily: "'Inter', sans-serif", marginBottom: 10 }}>{descs[key]}</div>
              <p style={{ fontSize: 14, color: T.textDim, lineHeight: 1.7, fontFamily: "'Inter', sans-serif" }}>{ao.feedback}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ThinkingTab({ result }: { result: MarkingResult }) {
  return (
    <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 6 }}>
      <div style={{ padding: '20px 28px', borderBottom: `1px solid ${T.border}` }}>
        <Eyebrow>Examiner's internal monologue, paragraph by paragraph</Eyebrow>
      </div>
      {(result.examinerThinking ?? []).map((p, i, arr) => (
        <div key={i} style={{
          padding: '24px 28px', borderBottom: i < arr.length - 1 ? `1px solid ${T.border}` : 'none',
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28,
        }}>
          <div>
            <div style={{ fontSize: 11, color: T.muted, marginBottom: 8, fontFamily: "'Inter', sans-serif" }}>Your paragraph {i + 1}</div>
            <p style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 14.5, lineHeight: 1.7, color: T.textDim, fontStyle: 'italic' }}>"{p.paragraph}"</p>
          </div>
          <div style={{ borderLeft: `2px solid ${T.sage}`, paddingLeft: 20 }}>
            <div style={{ fontSize: 11, color: T.sage, marginBottom: 8, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
              Examiner thinks
            </div>
            <p style={{ fontSize: 13.5, lineHeight: 1.6, color: T.text, fontFamily: "'Inter', sans-serif" }}>{p.thinking}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function WeaknessesTab({ result }: { result: MarkingResult }) {
  if (!result.weaknesses?.length) return <div style={{ padding: 32, textAlign: 'center', color: T.muted }}>No weaknesses detected.</div>;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {result.weaknesses.map((w, i) => {
        const meta = WEAKNESS_TYPES[w.type] ?? { label: w.type, ao: '?', iconName: '' };
        return (
          <div key={i} style={{ padding: 28, border: `1px solid ${T.border}`, background: T.surface, borderRadius: 6 }}>
            <div style={{ display: 'flex', gap: 10, marginBottom: 14, alignItems: 'center' }}>
              <Pill tone={w.severity === 'critical' ? 'red' : w.severity === 'major' ? 'amber' : 'zinc'}>{w.severity}</Pill>
              <Pill>{meta.ao}</Pill>
              <span style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 18, color: T.text, fontWeight: 500, marginLeft: 4 }}>{meta.label}</span>
            </div>
            <div style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 14, color: T.textDim, fontStyle: 'italic', borderLeft: `2px solid ${T.red}`, paddingLeft: 12, marginBottom: 16 }}>"{w.sentence}"</div>
            <div style={{ fontSize: 14, color: T.textDim, lineHeight: 1.65, marginBottom: 16, fontFamily: "'Inter', sans-serif" }}>{w.issue}</div>
            <div style={{ paddingTop: 14, borderTop: `1px solid ${T.border}`, display: 'flex', gap: 12, alignItems: 'baseline' }}>
              <Eyebrow style={{ color: T.sage }}>Fix</Eyebrow>
              <span style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 14, color: T.text, fontStyle: 'italic', lineHeight: 1.5 }}>{w.fix}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function RewriteTab({ result }: { result: MarkingResult }) {
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard?.writeText(result.aStarRewrite); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <div>
      <div style={{ padding: 32, border: `1px solid ${T.border2}`, background: T.surface, borderRadius: 6, marginBottom: 16, borderLeft: `2px solid ${T.sage}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <Eyebrow>★ A∗ Model rewrite</Eyebrow>
          <button onClick={copy} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: T.muted, fontFamily: "'Inter', sans-serif" }}>
            <Copy size={12} />{copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
        <p style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 16, lineHeight: 1.85, color: T.text, fontWeight: 400, whiteSpace: 'pre-wrap' }}>
          {result.aStarRewrite}
        </p>
      </div>
      <div style={{ padding: 28, border: `1px solid ${T.border}`, background: T.surface, borderRadius: 6 }}>
        <Eyebrow style={{ marginBottom: 14 }}>Why this scores higher</Eyebrow>
        <div style={{ fontSize: 13.5, color: T.textDim, lineHeight: 1.7, fontFamily: "'Inter', sans-serif", whiteSpace: 'pre-wrap' }}>
          {result.rewriteExplanation}
        </div>
      </div>
    </div>
  );
}

function PlanTab({ result }: { result: MarkingResult }) {
  const steps = (result.howToReachNextLevel ?? '').split(/(?=\d+\.)/).filter(Boolean);
  return (
    <div>
      <div style={{ padding: 36, border: `1px solid ${T.border2}`, background: T.surface, borderRadius: 6, marginBottom: 16, borderLeft: `2px solid ${T.sage}` }}>
        <Eyebrow style={{ marginBottom: 14 }}>◎ Path to next level</Eyebrow>
        <h3 style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 28, color: T.text, lineHeight: 1.2, fontWeight: 500, marginBottom: 12 }}>
          Here's the <span style={{ color: T.sage, fontStyle: 'italic' }}>shortest path</span> to more marks.
        </h3>
        <p style={{ fontSize: 14, color: T.textDim, lineHeight: 1.65, fontFamily: "'Inter', sans-serif" }}>Specific, actionable steps tied directly to this answer.</p>
      </div>
      {steps.length > 1 ? steps.map((step, i) => (
        <div key={i} style={{ padding: '24px 28px', border: `1px solid ${T.border}`, background: T.surface, borderRadius: 6, marginBottom: 10, display: 'grid', gridTemplateColumns: '60px 1fr', gap: 24, alignItems: 'start' }}>
          <span style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 32, color: T.sage, fontStyle: 'italic', fontWeight: 400 }}>{String(i + 1).padStart(2, '0')}</span>
          <div style={{ fontSize: 14, color: T.textDim, lineHeight: 1.65, fontFamily: "'Inter', sans-serif", paddingTop: 6 }}>
            {step.replace(/^\d+\.\s*/, '').trim()}
          </div>
        </div>
      )) : (
        <div style={{ padding: 28, border: `1px solid ${T.border}`, background: T.surface, borderRadius: 6 }}>
          <div style={{ fontSize: 14, color: T.textDim, lineHeight: 1.7, fontFamily: "'Inter', sans-serif", whiteSpace: 'pre-wrap' }}>{result.howToReachNextLevel}</div>
        </div>
      )}
    </div>
  );
}
