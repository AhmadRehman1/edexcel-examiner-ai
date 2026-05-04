'use client';
import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import {
  BookMarked, Activity, Target, AlertTriangle, Zap, Brain,
  Globe, ArrowRight, CheckCircle2, XCircle, Star, ChevronLeft,
} from 'lucide-react';
import { Pill } from '@/components/ui/primitives';
import { TOPICS_BY_ID } from '@/lib/revision/content';
import { DiagramRenderer } from '@/components/revision/EconDiagram<Pill tone="zinc">s';
import type { DiagramId, ConfidenceRating } from '@/lib/revision/types';

type Tab = 'notes' | 'diagrams' | 'eval' | 'astar' | 'traps';

const CONFIDENCE_NEXT: Record<ConfidenceRating, ConfidenceRating> = {
  unrated: 'red', red: 'amber', amber: 'green', green: 'unrated',
};
const CONFIDENCE_STYLE: Record<ConfidenceRating, string> = {
  unrated: 'border-zinc-800 text-zinc-500',
  red:     'border-red-500 text-red-400 bg-red-500/10',
  amber:   'border-amber-500 text-amber-400 bg-amber-500/10',
  green:   'border-emerald-500 text-emerald-400 bg-emerald-500/10',
};
const CONFIDENCE_LABEL: Record<ConfidenceRating, string> = {
  unrated: 'Rate confidence', red: "Don't know", amber: 'Partial', green: 'Exam ready',
};

export default function TopicPage({ params }: { params: Promise<{ topicId: string }> }) {
  const { topicId } = use(params);
  const topic = TOPICS_BY_ID[topicId];

  const [tab, setTab] = useState<Tab>('notes');
  const [confidence, setConfidence] = useState<ConfidenceRating>('unrated');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/tracker')
      .then(r => r.json())
      .then(d => {
        const rating = d.ratings?.find((r: { topic_id: string; confidence: ConfidenceRating }) => r.topic_id === topicId);
        if (rating) setConfidence(rating.confidence);
      });
  }, [topicId]);

  const cycleConfidence = async () => {
    const next = CONFIDENCE_NEXT[confidence];
    setSaving(true);
    setConfidence(next);
    await fetch('/api/tracker', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topicId, confidence: next }),
    });
    setSaving(false);
  };

  if (!topic) {
    return (
      <div className="text-center py-20">
        <div className="font-serif text-2xl text-zinc-400 mb-4">Topic not found</div>
        <Link href="/revision" className="text-amber-400 text-sm font-mono">← Back to revision</Link>
      </div>
    );
  }

  const freqStars = Array.from({ length: 5 }, (_, i) => i < topic.examFrequency);

  return (
    <div className="space-y-6 max-w-4xl">
      {/* BACK + BREADCRUMB */}
      <div className="flex items-center gap-3">
        <Link href="/revision" className="text-zinc-500 hover:text-amber-400 transition-colors flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider">
          <ChevronLeft size={12}/> Revision
        </Link>
        <span className="text-zinc-800">/</span>
        <span className="text-[11px] font-mono text-zinc-600">{topic.theme}</span>
      </div>

      {/* HEADER */}
      <div className="border border-zinc-900 bg-zinc-950/40 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <Pill tone="zinc">{topic.theme}</Pill>
              {topic.papers.map(p => <Pill key={p} tone="zinc">{p}</Pill>)}
              {topic.id === 't3_monopsony' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider border border-red-500/50 text-red-400 bg-red-500/10 animate-pulse">
                  ⚡ Predicted 2025/26
                </span>
              )}
            </div>
            <h1 className="font-serif text-4xl mb-3">{topic.title}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {freqStars.map((filled, i) => (
                  <Star key={i} size={12} className={filled ? 'text-amber-400 fill-amber-400' : 'text-zinc-700'} />
                ))}
                <span className="text-[10px] font-mono text-zinc-500 ml-1">Exam frequency</span>
              </div>
              {topic.paper3Weight >= 4 && (
                <div className="text-[10px] font-mono text-amber-500">★ Paper 3 essential</div>
              )}
            </div>
          </div>

          {/* Confidence button */}
          <button
            onClick={cycleConfidence}
            disabled={saving}
            className={`px-4 py-2.5 text-[11px] font-mono uppercase tracking-wider border transition-colors flex-shrink-0 ${CONFIDENCE_STYLE[confidence]}`}
          >
            {saving ? 'Saving…' : CONFIDENCE_LABEL[confidence]}
          </button>
        </div>
      </div>

      {/* TABS */}
      <div className="flex flex-wrap border-b border-zinc-900">
        {([
          ['notes',    'Revision Notes',     BookMarked],
          ['diagrams', 'Diagrams',           Activity],
          ['eval',     'Evaluation Points',  Target],
          ['astar',    'A* Approach',        Zap],
          ['traps',    'Exam Traps',         AlertTriangle],
        ] as const).map(([id, label, Icon]) => (
          <button key={id} onClick={() => setTab(id)}
            className={`px-4 py-3 text-[11px] font-mono uppercase tracking-wider flex items-center gap-2 border-b transition-colors ${
              tab === id ? 'text-amber-400 border-amber-500' : 'text-zinc-500 hover:text-zinc-200 border-transparent'
            }`}
          >
            <Icon size={11}/> {label}
          </button>
        ))}
      </div>

      {/* TAB: NOTES */}
      {tab === 'notes' && (
        <div className="space-y-5">
          {/* Key Definitions */}
          <Section title="Key Definitions" icon={BookMarked} tone="amber">
            <div className="space-y-3">
              {topic.keyTerms.map((t, i) => (
                <div key={i} className="border-l-2 border-amber-500/40 pl-4">
                  <div className="text-sm font-mono text-amber-400 mb-0.5">{t.term}</div>
                  <div className="text-sm text-zinc-300 leading-relaxed">{t.definition}</div>
                </div>
              ))}
            </div>
          </Section>

          {/* Core Analysis Chain */}
          <Section title="Core Analysis Chain" icon={Activity} tone="blue">
            <div className="font-mono text-sm text-zinc-200 leading-relaxed whitespace-pre-wrap bg-blue-500/5 border border-blue-500/20 p-4">
              {topic.coreChain}
            </div>
            <div className="mt-3 text-[10px] font-mono text-zinc-600 uppercase tracking-wider">
              This is the chain examiners need to see in full to award L3/L4.
            </div>
          </Section>

          {/* Real-world examples */}
          <Section title="Real-World Examples" icon={Globe} tone="emerald">
            <ul className="space-y-2">
              {topic.realWorldExamples.map((e, i) => (
                <li key={i} className="flex gap-3 text-sm text-zinc-300 leading-relaxed">
                  <ArrowRight size={14} className="text-emerald-400 flex-shrink-0 mt-0.5"/>
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </Section>

          {/* How examiners ask this */}
          <Section title="How Examiners Ask This" icon={Brain} tone="zinc">
            <ul className="space-y-2">
              {topic.howExaminersAskThis.map((q, i) => (
                <li key={i} className="text-sm text-zinc-400 italic font-serif leading-relaxed border-l-2 border-zinc-700 pl-3">
                  "{q}"
                </li>
              ))}
            </ul>
          </Section>

          {/* Likely 25-marker angles */}
          {topic.likelyAngles.length > 0 && (
            <Section title="Likely 25-Marker Questions" icon={Star} tone="amber">
              <ul className="space-y-2">
                {topic.likelyAngles.map((a, i) => (
                  <li key={i} className="text-sm text-zinc-300 leading-relaxed border-l-2 border-amber-500/50 pl-3 italic font-serif">
                    "{a}"
                  </li>
                ))}
              </ul>
            </Section>
          )}
        </div>
      )}

      {/* TAB: DIAGRAMS */}
      {tab === 'diagrams' && (
        <div className="space-y-6">
          {topic.diagramIds.length === 0 ? (
            <div className="border border-zinc-900 p-8 text-center text-zinc-500 font-mono text-sm">
              No diagrams required for this topic.
            </div>
          ) : (
            topic.diagramIds.map((id: DiagramId) => (
              <div key={id} className="border border-zinc-900 bg-zinc-950/30 p-4">
                <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-3">{id.replace(/_/g, ' ')}</div>
                <DiagramRenderer id={id} />
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB: EVALUATION */}
      {tab === 'eval' && (
        <div className="space-y-4">
          <div className="border-l-2 border-green-500 bg-green-500/5 px-5 py-3 text-xs text-zinc-400">
            These are the evaluation dimensions examiners credit. Generic "however" statements are penalised. Use these specifically.
          </div>
          {topic.evaluationPoints.map((p, i) => (
            <div key={i} className="border border-zinc-900 bg-zinc-950/30 p-5 flex gap-4">
              <div className="w-7 h-7 bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
                <span className="font-mono text-xs text-emerald-400">{i + 1}</span>
              </div>
              <div className="text-sm text-zinc-200 leading-relaxed">{p}</div>
            </div>
          ))}

          {/* Synoptic links for Paper 3 */}
          {topic.synopticLinks.length > 0 && (
            <Section title="Paper 3 Synoptic Links" icon={Brain} tone="amber">
              <ul className="space-y-2">
                {topic.synopticLinks.map((l, i) => (
                  <li key={i} className="text-sm text-zinc-300 leading-relaxed flex gap-3">
                    <span className="text-amber-500 font-mono text-xs flex-shrink-0 mt-0.5">P3</span>
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}
        </div>
      )}

      {/* TAB: A* APPROACH */}
      {tab === 'astar' && (
        <div className="space-y-5">
          <div className="border border-amber-500/30 bg-gradient-to-br from-amber-500/5 to-transparent p-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap size={14} className="text-amber-400"/>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400">What A* Students Do Differently</span>
            </div>
            <div className="text-sm text-zinc-200 leading-relaxed whitespace-pre-wrap">{topic.aStarApproach}</div>
          </div>

          {/* Chains and synoptic */}
          <Section title="Synoptic Integration (Paper 3)" icon={Brain} tone="amber">
            <ul className="space-y-3">
              {topic.synopticLinks.map((l, i) => (
                <li key={i} className="flex gap-3 text-sm text-zinc-300 leading-relaxed">
                  <ArrowRight size={14} className="text-amber-400 flex-shrink-0 mt-0.5"/>
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      )}

      {/* TAB: EXAM TRAPS */}
      {tab === 'traps' && (
        <div className="space-y-5">
          <Section title="Exam Traps — What Students Get Wrong" icon={XCircle} tone="red">
            <ul className="space-y-3">
              {topic.examTraps.map((t, i) => (
                <li key={i} className="border border-red-900/30 bg-red-950/10 p-4 text-sm text-zinc-300 leading-relaxed flex gap-3">
                  <AlertTriangle size={14} className="text-red-400 flex-shrink-0 mt-0.5"/>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Common Mistakes (AO1/AO2)" icon={XCircle} tone="red">
            <ul className="space-y-2">
              {topic.commonMistakes.map((m, i) => (
                <li key={i} className="flex gap-3 text-sm text-zinc-300 leading-relaxed">
                  <XCircle size={14} className="text-red-400 flex-shrink-0 mt-0.5"/>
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

// ─── Section helper ───────────────────────────────────────────────────────────
function Section({
  title, icon: Icon, color, children,
}: {
  title: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  color: 'amber' | 'blue' | 'emerald' | 'red' | 'zinc';
  children: React.ReactNode;
}) {
  const colors = {
    amber:   'text-amber-400',
    blue:    'text-blue-400',
    emerald: 'text-emerald-400',
    red:     'text-red-400',
    zinc:    'text-zinc-400',
  };
  return (
    <div className="border border-zinc-900 bg-zinc-950/30 p-5">
      <div className={`flex items-center gap-2 mb-3 text-[10px] font-mono uppercase tracking-widest ${colors[color]}`}>
        <Icon size={12}/> {title}
      </div>
      {children}
    </div>
  );
}
