'use client';
import React, { useState } from 'react';
import { Copy, FileText, Image } from 'lucide-react';
import { T, Pill, Eyebrow, Button } from '@/components/ui/primitives';
import { WEAKNESS_TYPES } from '@/lib/marking/constants';
import type { MarkingResult, PaperType, MarkTariff, Theme } from '@/lib/marking/types';
import type { UploadedFile } from './FileUploadZone';

interface FormSnapshot { paperType: PaperType; markTariff: MarkTariff; theme: Theme; commandWord: string }
interface Props {
  result: MarkingResult; grade: string; percentage: number;
  form: FormSnapshot; reset: () => void;
  pdfItem?: UploadedFile;
  imageItems?: UploadedFile[];
}

type Tab = 'overview' | 'breakdown' | 'thinking' | 'weaknesses' | 'rewrite' | 'plan';
const TABS: { id: Tab; label: string }[] = [
  { id: 'overview',   label: 'Overview'         },
  { id: 'breakdown',  label: 'AO Breakdown'      },
  { id: 'thinking',   label: 'Examiner Notes'    },
  { id: 'weaknesses', label: 'Weaknesses'        },
  { id: 'rewrite',    label: 'A* Model Answer'   },
  { id: 'plan',       label: 'Next Steps'        },
];

export default function ResultsView({ result, grade, percentage, form, reset, pdfItem, imageItems = [] }: Props) {
  const [tab, setTab] = useState<Tab>('overview');
  const gradeColor = grade === 'A*' ? T.sage : grade === 'A' ? T.green : grade === 'B' ? T.amber : T.muted;

  const aoData = (['ao1','ao2','ao3','ao4'] as const)
    .filter(k => result.ao[k])
    .map(k => ({ name: k.toUpperCase(), ...result.ao[k]!, pct: (result.ao[k]!.score / result.ao[k]!.max) * 100 }));

  return (
    <div style={{ maxWidth: 1060, margin: '0 auto', padding: '40px 0' }}>

      {/* Top bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <button onClick={reset}
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, color: T.muted, display: 'flex', alignItems: 'center', gap: 6, fontFamily: "'Inter', sans-serif" }}
          onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.color = T.text)}
          onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.color = T.muted)}
        >← Submit another essay</button>
        <div style={{ display: 'flex', gap: 6 }}>
          <Pill>{form.paperType}</Pill>
          <Pill>{form.markTariff} marks</Pill>
          <Pill>{form.theme}</Pill>
          <Pill>{form.commandWord}</Pill>
        </div>
      </div>

      {/* Score hero */}
      <div style={{ background: T.bg, border: `1px solid ${T.border}`, borderRadius: 10, marginBottom: 24, overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr 1.2fr' }}>

          {/* Score */}
          <div style={{ padding: '32px 36px', borderRight: `1px solid ${T.border}` }}>
            <Eyebrow style={{ marginBottom: 14 }}>Final Mark</Eyebrow>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 96, lineHeight: 1, color: gradeColor, letterSpacing: '-0.03em', fontWeight: 400 }}>{result.totalMark}</span>
              <span style={{ fontSize: 22, color: T.border3, fontFamily: "'Inter', sans-serif" }}>/{form.markTariff}</span>
            </div>
            <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 16, color: T.textDim, fontWeight: 600 }}>{percentage.toFixed(0)}%</span>
              <span style={{ width: 1, height: 14, background: T.border2 }} />
              <span style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 26, color: gradeColor, fontStyle: 'italic' }}>{grade}</span>
            </div>
          </div>

          {/* Level */}
          <div style={{ padding: '32px 28px', borderRight: `1px solid ${T.border}` }}>
            <Eyebrow style={{ marginBottom: 14 }}>Level Awarded</Eyebrow>
            <div style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 24, lineHeight: 1.2, color: T.text, marginBottom: 10, fontWeight: 500 }}>
              {result.levelAwarded}
            </div>
            <div style={{ fontSize: 12.5, color: T.muted, lineHeight: 1.55 }}>{result.levelReason}</div>
          </div>

          {/* AO bars */}
          <div style={{ padding: '32px 28px' }}>
            <Eyebrow style={{ marginBottom: 16 }}>Assessment Objectives</Eyebrow>
            {aoData.map(ao => (
              <div key={ao.name} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 12, color: T.muted }}>{ao.name}</span>
                  <span style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 13, color: T.text, fontStyle: 'italic' }}>{ao.score} / {ao.max}</span>
                </div>
                <div style={{ height: 4, background: T.border, borderRadius: 2 }}>
                  <div style={{ height: '100%', borderRadius: 2, width: `${ao.pct}%`, background: ao.pct >= 70 ? T.green : ao.pct >= 50 ? T.amber : T.red, transition: 'width 0.4s ease' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {result.levelBoundary && (
          <div style={{ borderTop: `1px solid ${T.border}`, padding: '14px 28px', display: 'flex', gap: 10, alignItems: 'flex-start', background: T.surface }}>
            <span style={{ color: T.navy, fontSize: 13, flexShrink: 0, marginTop: 1 }}>◎</span>
            <div style={{ fontSize: 13, color: T.textDim, lineHeight: 1.55 }}>{result.levelBoundary}</div>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: `1px solid ${T.border}`, marginBottom: 24, gap: 0, overflowX: 'auto' }}>
        {TABS.map(t => {
          const label = t.id === 'weaknesses' ? `Weaknesses (${result.weaknesses?.length ?? 0})` : t.label;
          return (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              background: 'none', border: 'none',
              borderBottom: tab === t.id ? `2px solid ${T.navy}` : '2px solid transparent',
              color: tab === t.id ? T.text : T.muted,
              cursor: 'pointer', padding: '10px 16px', fontSize: 13, fontWeight: tab === t.id ? 500 : 400,
              fontFamily: "'Inter', sans-serif", whiteSpace: 'nowrap', transition: 'color 0.12s',
            }}
              onMouseEnter={e => { if (tab !== t.id) (e.currentTarget as HTMLButtonElement).style.color = T.textDim; }}
              onMouseLeave={e => { if (tab !== t.id) (e.currentTarget as HTMLButtonElement).style.color = T.muted; }}
            >{label}</button>
          );
        })}
      </div>

      {/* Supporting materials */}
      {(pdfItem || imageItems.length > 0) && (
        <div style={{ marginBottom: 24, padding: '14px 20px', border: `1px solid ${T.border}`, borderRadius: 8, background: T.surface, display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <Eyebrow style={{ flexShrink: 0 }}>Submitted materials</Eyebrow>
          {pdfItem && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: T.textDim }}>
              <FileText size={13} style={{ color: '#dc2626' }} />
              <span style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{pdfItem.file.name}</span>
            </div>
          )}
          {imageItems.map((img, i) => (
            <div key={img.id} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 40, height: 40, borderRadius: 4, overflow: 'hidden', border: `1px solid ${T.border}`, flexShrink: 0 }}>
                <img src={img.previewUrl} alt={`Attachment ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          ))}
          <span style={{ fontSize: 11, color: T.muted, marginLeft: 'auto' }}>
            {[pdfItem ? '1 PDF' : null, imageItems.length ? `${imageItems.length} image${imageItems.length > 1 ? 's' : ''}` : null].filter(Boolean).join(' · ')} noted by examiner
          </span>
        </div>
      )}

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

function Card({ children, style = {} }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{ padding: 24, border: `1px solid ${T.border}`, background: T.bg, borderRadius: 8, ...style }}>
      {children}
    </div>
  );
}

function OverviewTab({ result }: { result: MarkingResult }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
      <Card>
        <Eyebrow style={{ color: T.green, marginBottom: 16 }}>Strengths</Eyebrow>
        {(result.strengths ?? []).map((s, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 12, fontSize: 13.5, color: T.textDim, lineHeight: 1.6 }}>
            <span style={{ fontFamily: "'Fraunces', Georgia, serif", color: T.navy, flexShrink: 0, fontStyle: 'italic', minWidth: 24 }}>{String(i + 1).padStart(2, '0')}</span>
            <span>{s}</span>
          </div>
        ))}
      </Card>
      <Card>
        <Eyebrow style={{ color: T.red, marginBottom: 16 }}>Areas for Improvement</Eyebrow>
        {(result.weaknesses ?? []).slice(0, 3).map((w, i) => {
          const meta = WEAKNESS_TYPES[w.type] ?? { label: w.type, ao: '?' };
          return (
            <div key={i} style={{ marginBottom: 18 }}>
              <div style={{ display: 'flex', gap: 8, marginBottom: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                <Pill tone={w.severity === 'critical' ? 'red' : w.severity === 'major' ? 'amber' : 'zinc'}>{w.severity}</Pill>
                <span style={{ fontSize: 12, color: T.muted }}>{meta.label} · {meta.ao}</span>
              </div>
              <div style={{ fontSize: 13, color: T.textDim, lineHeight: 1.55 }}>{w.issue}</div>
            </div>
          );
        })}
      </Card>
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {Object.entries(result.ao).map(([key, ao]) => {
        if (!ao) return null;
        const pct = (ao.score / ao.max) * 100;
        const col = pct >= 70 ? T.green : pct >= 50 ? T.amber : T.red;
        return (
          <Card key={key} style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: 32 }}>
            <div>
              <Eyebrow>{key.toUpperCase()}</Eyebrow>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 12 }}>
                <span style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 54, color: col, lineHeight: 1, letterSpacing: '-0.02em', fontWeight: 400 }}>{ao.score}</span>
                <span style={{ fontSize: 18, color: T.border3 }}>/ {ao.max}</span>
              </div>
              <div style={{ marginTop: 10, height: 4, background: T.border, borderRadius: 2 }}>
                <div style={{ height: '100%', width: `${pct}%`, background: col, borderRadius: 2 }} />
              </div>
            </div>
            <div>
              <Eyebrow style={{ marginBottom: 8 }}>Examiner Feedback</Eyebrow>
              <div style={{ fontSize: 11, color: T.border3, marginBottom: 10 }}>{descs[key]}</div>
              <p style={{ fontSize: 14, color: T.textDim, lineHeight: 1.7 }}>{ao.feedback}</p>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

function ThinkingTab({ result }: { result: MarkingResult }) {
  return (
    <div style={{ border: `1px solid ${T.border}`, borderRadius: 8, overflow: 'hidden' }}>
      <div style={{ padding: '16px 24px', borderBottom: `1px solid ${T.border}`, background: T.surface }}>
        <Eyebrow>Examiner commentary — paragraph by paragraph</Eyebrow>
      </div>
      {(result.examinerThinking ?? []).map((p, i, arr) => (
        <div key={i} style={{
          padding: '22px 24px',
          borderBottom: i < arr.length - 1 ? `1px solid ${T.border}` : 'none',
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24,
        }}>
          <div>
            <div style={{ fontSize: 11, color: T.muted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 500 }}>Your paragraph {i + 1}</div>
            <p style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 14.5, lineHeight: 1.7, color: T.textDim, fontStyle: 'italic' }}>"{p.paragraph}"</p>
          </div>
          <div style={{ borderLeft: `3px solid ${T.navy}`, paddingLeft: 20 }}>
            <div style={{ fontSize: 11, color: T.navy, marginBottom: 8, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Examiner note
            </div>
            <p style={{ fontSize: 13.5, lineHeight: 1.65, color: T.text }}>{p.thinking}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function WeaknessesTab({ result }: { result: MarkingResult }) {
  if (!result.weaknesses?.length) return (
    <div style={{ padding: 40, textAlign: 'center', color: T.muted, fontSize: 14 }}>No weaknesses detected in this submission.</div>
  );
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {result.weaknesses.map((w, i) => {
        const meta = WEAKNESS_TYPES[w.type] ?? { label: w.type, ao: '?', iconName: '' };
        return (
          <Card key={i}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 14, alignItems: 'center', flexWrap: 'wrap' }}>
              <Pill tone={w.severity === 'critical' ? 'red' : w.severity === 'major' ? 'amber' : 'zinc'}>{w.severity}</Pill>
              <Pill tone="navy">{meta.ao}</Pill>
              <span style={{ fontSize: 15, fontWeight: 600, color: T.text, marginLeft: 4 }}>{meta.label}</span>
            </div>
            <div style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 14, color: T.muted, fontStyle: 'italic', borderLeft: `3px solid ${T.red}`, paddingLeft: 12, marginBottom: 14 }}>"{w.sentence}"</div>
            <div style={{ fontSize: 13.5, color: T.textDim, lineHeight: 1.65, marginBottom: 14 }}>{w.issue}</div>
            <div style={{ paddingTop: 14, borderTop: `1px solid ${T.border}`, display: 'flex', gap: 12, alignItems: 'baseline' }}>
              <Eyebrow style={{ color: T.sage, flexShrink: 0 }}>Recommended fix</Eyebrow>
              <span style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 14, color: T.text, fontStyle: 'italic', lineHeight: 1.55 }}>{w.fix}</span>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

function RewriteTab({ result }: { result: MarkingResult }) {
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard?.writeText(result.aStarRewrite); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Card style={{ borderLeft: `3px solid ${T.sage}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <Eyebrow style={{ color: T.sage }}>A* Model Answer</Eyebrow>
          <button onClick={copy} style={{ background: 'none', border: '1px solid #e5e7eb', borderRadius: 4, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: T.muted, padding: '4px 10px', fontFamily: 'inherit' }}>
            <Copy size={11} />{copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <p style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 16, lineHeight: 1.85, color: T.text, fontWeight: 400, whiteSpace: 'pre-wrap' }}>
          {result.aStarRewrite}
        </p>
      </Card>
      <Card>
        <Eyebrow style={{ marginBottom: 14 }}>Why this scores higher</Eyebrow>
        <div style={{ fontSize: 13.5, color: T.textDim, lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
          {result.rewriteExplanation}
        </div>
      </Card>
    </div>
  );
}

function PlanTab({ result }: { result: MarkingResult }) {
  const steps = (result.howToReachNextLevel ?? '').split(/(?=\d+\.)/).filter(Boolean);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <Card style={{ borderLeft: `3px solid ${T.navy}`, marginBottom: 4 }}>
        <Eyebrow style={{ color: T.navy, marginBottom: 12 }}>Path to the next level</Eyebrow>
        <h3 style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 24, color: T.text, lineHeight: 1.25, fontWeight: 500, marginBottom: 8 }}>
          Specific, actionable steps tied to this essay.
        </h3>
        <p style={{ fontSize: 13.5, color: T.muted, lineHeight: 1.6 }}>
          These recommendations are derived from your AO breakdown and identified weaknesses above.
        </p>
      </Card>
      {steps.length > 1 ? steps.map((step, i) => (
        <Card key={i} style={{ display: 'grid', gridTemplateColumns: '56px 1fr', gap: 20, alignItems: 'start' }}>
          <span style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 28, color: T.navy, fontStyle: 'italic', fontWeight: 400, lineHeight: 1 }}>{String(i + 1).padStart(2, '0')}</span>
          <div style={{ fontSize: 14, color: T.textDim, lineHeight: 1.65, paddingTop: 4 }}>
            {step.replace(/^\d+\.\s*/, '').trim()}
          </div>
        </Card>
      )) : (
        <Card>
          <div style={{ fontSize: 14, color: T.textDim, lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>{result.howToReachNextLevel}</div>
        </Card>
      )}
    </div>
  );
}
