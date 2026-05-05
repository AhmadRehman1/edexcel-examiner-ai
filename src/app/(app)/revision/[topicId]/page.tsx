'use client';
import React, { use, useState, useEffect } from 'react';
import Link from 'next/link';
import {
  BookMarked, Activity, Target, AlertTriangle, Zap, Brain,
  Globe, ArrowRight, CheckCircle2, XCircle, Star, ChevronLeft,
} from 'lucide-react';
import { Pill } from '@/components/ui/primitives';
import { TOPICS_BY_ID } from '@/lib/revision/content';
import { DiagramRenderer } from '@/components/revision/EconDiagrams';
import type { DiagramId, ConfidenceRating } from '@/lib/revision/types';

type Tab = 'notes' | 'diagrams' | 'eval' | 'astar' | 'traps';

const CONF_NEXT: Record<ConfidenceRating, ConfidenceRating> = {
  unrated: 'red', red: 'amber', amber: 'green', green: 'unrated',
};

const CONF_STYLE: Record<ConfidenceRating, React.CSSProperties> = {
  unrated: { background: '#f8fafc', color: '#64748b',  border: '1.5px solid #e2e8f0' },
  red:     { background: '#fef2f2', color: '#dc2626',  border: '1.5px solid #fecaca' },
  amber:   { background: '#fffbeb', color: '#d97706',  border: '1.5px solid #fde68a' },
  green:   { background: '#f0fdf4', color: '#059669',  border: '1.5px solid #a7f3d0' },
};

const CONF_LABEL: Record<ConfidenceRating, string> = {
  unrated: 'Rate confidence', red: "Don't know", amber: 'Needs work', green: 'Exam ready',
};

export default function TopicPage({ params }: { params: Promise<{ topicId: string }> }) {
  const { topicId } = use(params);
  const topic = TOPICS_BY_ID[topicId];

  const [tab,        setTab]        = useState<Tab>('notes');
  const [confidence, setConfidence] = useState<ConfidenceRating>('unrated');
  const [saving,     setSaving]     = useState(false);

  useEffect(() => {
    fetch('/api/tracker')
      .then(r => r.json())
      .then(d => {
        const r = d.ratings?.find((x: { topic_id: string; confidence: ConfidenceRating }) => x.topic_id === topicId);
        if (r) setConfidence(r.confidence);
      });
  }, [topicId]);

  const cycleConfidence = async () => {
    const next = CONF_NEXT[confidence];
    setSaving(true);
    setConfidence(next);
    await fetch('/api/tracker', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topicId, confidence: next }),
    });
    setSaving(false);
  };

  if (!topic) return (
    <div style={{ textAlign: 'center', padding: '80px 0' }}>
      <div style={{ fontSize: 18, fontWeight: 600, color: '#111827', marginBottom: 12 }}>Topic not found</div>
      <Link href="/revision" style={{ fontSize: 13, color: '#2563eb', textDecoration: 'none' }}>← Back to Revision</Link>
    </div>
  );

  const TABS = [
    { id: 'notes'    as Tab, label: 'Revision Notes',   icon: BookMarked   },
    { id: 'diagrams' as Tab, label: 'Diagrams',         icon: Activity     },
    { id: 'eval'     as Tab, label: 'Evaluation',       icon: Target       },
    { id: 'astar'    as Tab, label: 'A* Approach',      icon: Zap          },
    { id: 'traps'    as Tab, label: 'Exam Traps',       icon: AlertTriangle},
  ];

  return (
    <div style={{ maxWidth: 860 }}>

      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
        <Link href="/revision" style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#64748b', textDecoration: 'none' }}>
          <ChevronLeft size={13} /> Revision
        </Link>
        <span style={{ color: '#d1d5db' }}>/</span>
        <span style={{ fontSize: 12, color: '#94a3b8' }}>{topic.theme}</span>
      </div>

      {/* Topic header card */}
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '24px 28px', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 20 }}>
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
              <Pill tone="zinc">{topic.theme}</Pill>
              {topic.papers.map(p => <Pill key={p} tone="zinc">{p}</Pill>)}
              {topic.id === 't3_monopsony' && (
                <Pill tone="red">⚡ Predicted 2025/26</Pill>
              )}
            </div>
            <h1 style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 30, fontWeight: 400, color: '#111827', marginBottom: 14, lineHeight: 1.2 }}>
              {topic.title}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} size={13} style={{ color: i < topic.examFrequency ? '#f59e0b' : '#e2e8f0', fill: i < topic.examFrequency ? '#f59e0b' : '#e2e8f0' }} />
                ))}
                <span style={{ fontSize: 11, color: '#94a3b8', marginLeft: 4 }}>Exam frequency</span>
              </div>
              {topic.paper3Weight >= 4 && (
                <span style={{ fontSize: 11, fontWeight: 600, color: '#7c3aed' }}>★ Paper 3 essential</span>
              )}
            </div>
          </div>

          {/* Confidence button */}
          <button onClick={cycleConfidence} disabled={saving}
            style={{ padding: '9px 18px', borderRadius: 8, fontSize: 12.5, fontWeight: 600, cursor: 'pointer', flexShrink: 0, fontFamily: 'inherit', transition: 'all 0.15s', ...CONF_STYLE[confidence] }}>
            {saving ? 'Saving…' : CONF_LABEL[confidence]}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 20, flexWrap: 'wrap' }}>
        {TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setTab(id)}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '8px 16px', borderRadius: 8, cursor: 'pointer', fontSize: 13,
              fontWeight: tab === id ? 600 : 400, fontFamily: 'inherit', transition: 'all 0.12s',
              background: tab === id ? '#1e3a5f' : '#fff',
              color:      tab === id ? '#fff'    : '#64748b',
              border:     tab === id ? '1px solid transparent' : '1px solid #e2e8f0',
              boxShadow:  tab === id ? '0 1px 4px rgba(30,58,95,0.25)' : 'none',
            }}>
            <Icon size={13} /> {label}
          </button>
        ))}
      </div>

      {/* ── NOTES ─────────────────────────────────────────────────────────── */}
      {tab === 'notes' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Section title="Key Definitions" icon={BookMarked} accent="#d97706">
            {topic.keyTerms.map((t, i) => (
              <div key={i} style={{ borderLeft: '3px solid #fde68a', paddingLeft: 14, marginBottom: 12 }}>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#d97706', marginBottom: 3 }}>{t.term}</div>
                <div style={{ fontSize: 13.5, color: '#374151', lineHeight: 1.6 }}>{t.definition}</div>
              </div>
            ))}
          </Section>

          <Section title="Core Analysis Chain" icon={Activity} accent="#2563eb">
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, color: '#1e3a5f', lineHeight: 1.7, background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 8, padding: '14px 16px', whiteSpace: 'pre-wrap' }}>
              {topic.coreChain}
            </div>
            <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 8 }}>This is the chain examiners need to see in full for Level 3/4.</div>
          </Section>

          <Section title="Real-World Examples" icon={Globe} accent="#059669">
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {topic.realWorldExamples.map((e, i) => (
                <li key={i} style={{ display: 'flex', gap: 10, fontSize: 13.5, color: '#374151', lineHeight: 1.55 }}>
                  <ArrowRight size={14} style={{ color: '#059669', flexShrink: 0, marginTop: 2 }} />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="How Examiners Ask This" icon={Brain} accent="#64748b">
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {topic.howExaminersAskThis.map((q, i) => (
                <li key={i} style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 14, color: '#374151', fontStyle: 'italic', borderLeft: '3px solid #e2e8f0', paddingLeft: 12, lineHeight: 1.55 }}>
                  "{q}"
                </li>
              ))}
            </ul>
          </Section>

          {topic.likelyAngles.length > 0 && (
            <Section title="Likely 25-Marker Questions" icon={Star} accent="#d97706">
              <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {topic.likelyAngles.map((a, i) => (
                  <li key={i} style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 14, color: '#374151', fontStyle: 'italic', borderLeft: '3px solid #fde68a', paddingLeft: 12, lineHeight: 1.55 }}>
                    "{a}"
                  </li>
                ))}
              </ul>
            </Section>
          )}
        </div>
      )}

      {/* ── DIAGRAMS ──────────────────────────────────────────────────────── */}
      {tab === 'diagrams' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {topic.diagramIds.length === 0 ? (
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '48px 24px', textAlign: 'center', color: '#94a3b8', fontSize: 14 }}>
              No diagrams required for this topic.
            </div>
          ) : topic.diagramIds.map((id: DiagramId) => (
            <div key={id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden' }}>
              <div style={{ padding: '12px 20px', borderBottom: '1px solid #f1f5f9', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8' }}>
                {id.replace(/_/g, ' ')}
              </div>
              <div style={{ padding: '20px' }}>
                <DiagramRenderer id={id} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── EVALUATION ────────────────────────────────────────────────────── */}
      {tab === 'eval' && (
        <div>
          <div style={{ background: '#f0fdf4', border: '1px solid #a7f3d0', borderRadius: 10, padding: '12px 18px', marginBottom: 16, fontSize: 13, color: '#065f46', lineHeight: 1.55 }}>
            These are the evaluation dimensions examiners credit. Generic "however" statements are penalised at Level 1. Use these specifically.
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {topic.evaluationPoints.map((p, i) => (
              <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: '16px 20px', display: 'flex', gap: 14 }}>
                <div style={{ width: 28, height: 28, background: '#f0fdf4', border: '1px solid #a7f3d0', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#059669' }}>{i + 1}</span>
                </div>
                <div style={{ fontSize: 13.5, color: '#374151', lineHeight: 1.65 }}>{p}</div>
              </div>
            ))}
          </div>

          {topic.synopticLinks.length > 0 && (
            <div style={{ marginTop: 20 }}>
              <Section title="Paper 3 Synoptic Links" icon={Brain} accent="#d97706">
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {topic.synopticLinks.map((l, i) => (
                    <li key={i} style={{ display: 'flex', gap: 10, fontSize: 13.5, color: '#374151', lineHeight: 1.55 }}>
                      <span style={{ fontSize: 10.5, fontWeight: 700, color: '#d97706', flexShrink: 0, marginTop: 2, background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 4, padding: '1px 6px' }}>P3</span>
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </Section>
            </div>
          )}
        </div>
      )}

      {/* ── A* APPROACH ───────────────────────────────────────────────────── */}
      {tab === 'astar' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ background: '#faf5ff', border: '1px solid #e9d5ff', borderRadius: 12, padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <Zap size={15} style={{ color: '#7c3aed' }} />
              <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#7c3aed' }}>
                What A* Students Do Differently
              </span>
            </div>
            <div style={{ fontSize: 13.5, color: '#374151', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>{topic.aStarApproach}</div>
          </div>

          {topic.synopticLinks.length > 0 && (
            <Section title="Synoptic Integration (Paper 3)" icon={Brain} accent="#d97706">
              <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {topic.synopticLinks.map((l, i) => (
                  <li key={i} style={{ display: 'flex', gap: 10, fontSize: 13.5, color: '#374151', lineHeight: 1.55 }}>
                    <ArrowRight size={14} style={{ color: '#d97706', flexShrink: 0, marginTop: 2 }} />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}
        </div>
      )}

      {/* ── EXAM TRAPS ────────────────────────────────────────────────────── */}
      {tab === 'traps' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Section title="Exam Traps — What Students Get Wrong" icon={XCircle} accent="#dc2626">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {topic.examTraps.map((t, i) => (
                <div key={i} style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: '12px 16px', display: 'flex', gap: 10, fontSize: 13.5, color: '#374151', lineHeight: 1.55 }}>
                  <AlertTriangle size={14} style={{ color: '#dc2626', flexShrink: 0, marginTop: 2 }} />
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Common Mistakes (AO1/AO2)" icon={XCircle} accent="#dc2626">
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {topic.commonMistakes.map((m, i) => (
                <li key={i} style={{ display: 'flex', gap: 10, fontSize: 13.5, color: '#374151', lineHeight: 1.55 }}>
                  <XCircle size={14} style={{ color: '#dc2626', flexShrink: 0, marginTop: 2 }} />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      )}
    </div>
  );
}

/* ── Section card helper ─────────────────────────────────────────────────── */
function Section({
  title, icon: Icon, accent, children,
}: {
  title: string;
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '18px 22px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 14 }}>
        <Icon size={13} style={{ color: accent }} />
        <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: accent }}>
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}
