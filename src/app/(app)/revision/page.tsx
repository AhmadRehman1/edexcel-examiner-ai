'use client';
import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { BookOpen, Flame, Target, Zap, ChevronRight, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ALL_TOPICS, TOPICS_BY_THEME } from '@/lib/revision/content';
import { computePriorityList, aStarBlockers } from '@/lib/revision/priority';
import type { TopicRevision } from '@/lib/revision/types';
import type { ConfidenceRating, UserTopicState } from '@/lib/revision/types';

type Tab = 'all' | 'priority' | 'gap' | 'astar';

const CONF: Record<ConfidenceRating, { label: string; color: string; bg: string; border: string; dot: string }> = {
  unrated: { label: 'Not rated',   color: '#94a3b8', bg: '#f8fafc', border: '#e2e8f0', dot: '#cbd5e1' },
  red:     { label: "Don't know",  color: '#ef4444', bg: '#fef2f2', border: '#fecaca', dot: '#ef4444' },
  amber:   { label: 'Needs work',  color: '#f59e0b', bg: '#fffbeb', border: '#fde68a', dot: '#f59e0b' },
  green:   { label: 'Exam ready',  color: '#10b981', bg: '#f0fdf4', border: '#a7f3d0', dot: '#10b981' },
};

const THEMES_LIST = ['Theme 1', 'Theme 2', 'Theme 3', 'Theme 4'] as const;
const THEME_LABELS: Record<string, string> = {
  'Theme 1': 'Introduction to Markets',
  'Theme 2': 'The UK Economy',
  'Theme 3': 'Business Behaviour',
  'Theme 4': 'Global Economy',
};

export default function RevisionPage() {
  const [activeTab, setActiveTab] = useState<Tab>('all');
  const [ratings, setRatings]     = useState<Record<string, ConfidenceRating>>({});
  const [filter, setFilter]       = useState<'all' | typeof THEMES_LIST[number]>('all');
  const [saving, setSaving]       = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/tracker')
      .then(r => r.json())
      .then(d => {
        const map: Record<string, ConfidenceRating> = {};
        for (const r of d.ratings ?? []) map[r.topic_id] = r.confidence;
        setRatings(map);
      })
      .catch(() => {});
  }, []);

  const setRating = async (topicId: string, confidence: ConfidenceRating) => {
    setSaving(topicId);
    setRatings(prev => ({ ...prev, [topicId]: confidence }));
    await fetch('/api/tracker', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topicId, confidence }),
    }).finally(() => setSaving(null));
  };

  const userStates = useMemo((): Record<string, UserTopicState> =>
    Object.fromEntries(ALL_TOPICS.map(t => [t.id, {
      topicId: t.id, confidence: ratings[t.id] ?? 'unrated', masteryLevel: 'weak' as const, weaknessCount: 0,
    }])), [ratings]);

  const priorityList = useMemo(() => computePriorityList(ALL_TOPICS, userStates), [userStates]);
  const blockers     = useMemo(() => aStarBlockers(priorityList, userStates), [priorityList, userStates]);

  const green   = ALL_TOPICS.filter(t => ratings[t.id] === 'green').length;
  const amber   = ALL_TOPICS.filter(t => ratings[t.id] === 'amber').length;
  const red     = ALL_TOPICS.filter(t => ratings[t.id] === 'red').length;
  const readyPct = Math.round((green / ALL_TOPICS.length) * 100);

  return (
    <div>
      {/* ── Header ───────────────────────────────────────────────────── */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: '#111827', letterSpacing: '-0.02em', marginBottom: 4 }}>Revision</h1>
        <p style={{ fontSize: 14, color: '#64748b' }}>87 topics across the full Edexcel 9EC0 specification. Rate your confidence to get a priority study plan.</p>
      </div>

      {/* ── Progress summary bar ─────────────────────────────────────── */}
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '16px 20px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 24 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#374151' }}>Spec coverage</span>
            <span style={{ fontSize: 12, color: '#64748b' }}>{green} / {ALL_TOPICS.length} exam ready</span>
          </div>
          <div style={{ height: 8, background: '#f1f5f9', borderRadius: 4, display: 'flex', overflow: 'hidden' }}>
            <div style={{ width: `${(green / ALL_TOPICS.length) * 100}%`, background: '#10b981', transition: 'width 0.4s ease' }} />
            <div style={{ width: `${(amber / ALL_TOPICS.length) * 100}%`, background: '#f59e0b', transition: 'width 0.4s ease' }} />
            <div style={{ width: `${(red   / ALL_TOPICS.length) * 100}%`, background: '#ef4444', transition: 'width 0.4s ease' }} />
          </div>
        </div>
        {[
          { label: 'Exam ready', value: green,  color: '#10b981' },
          { label: 'Needs work', value: amber,  color: '#f59e0b' },
          { label: "Don't know",  value: red,   color: '#ef4444' },
          { label: 'Not rated', value: ALL_TOPICS.length - green - amber - red, color: '#94a3b8' },
        ].map(s => (
          <div key={s.label} style={{ textAlign: 'center', flexShrink: 0 }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: s.color, fontFamily: "'Fraunces', Georgia, serif" }}>{s.value}</div>
            <div style={{ fontSize: 10, color: '#94a3b8', fontWeight: 500 }}>{s.label}</div>
          </div>
        ))}
        <div style={{ fontSize: 32, fontWeight: 700, color: readyPct >= 80 ? '#10b981' : readyPct >= 50 ? '#f59e0b' : '#94a3b8', fontFamily: "'Fraunces', Georgia, serif", flexShrink: 0 }}>
          {readyPct}%
        </div>
      </div>

      {/* ── Tabs ─────────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 24 }}>
        {([
          ['all',      'All Topics',    BookOpen],
          ['priority', 'Priority Plan', Flame],
          ['gap',      'Gap Analysis',  Target],
          ['astar',    'A* Blockers',   Zap],
        ] as const).map(([id, label, Icon]) => (
          <button key={id} onClick={() => setActiveTab(id as Tab)}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '8px 16px', borderRadius: 8, cursor: 'pointer',
              fontSize: 13, fontWeight: activeTab === id ? 600 : 400,
              background: activeTab === id ? '#1e3a5f' : '#fff',
              color: activeTab === id ? '#fff' : '#64748b',
              border: activeTab !== id ? '1px solid #e2e8f0' : '1px solid transparent',
              fontFamily: 'inherit', transition: 'all 0.15s',
              boxShadow: activeTab === id ? '0 1px 4px rgba(30,58,95,0.25)' : 'none',
            } as React.CSSProperties}
          >
            <Icon size={13} /> {label}
          </button>
        ))}
      </div>

      {/* ── TAB: ALL TOPICS ──────────────────────────────────────────── */}
      {activeTab === 'all' && (
        <div>
          {/* Theme filter */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 24, flexWrap: 'wrap' }}>
            {(['all', ...THEMES_LIST] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)}
                style={{
                  padding: '6px 14px', borderRadius: 20, border: '1px solid',
                  fontSize: 12.5, fontWeight: filter === f ? 600 : 400,
                  background: filter === f ? '#eff6ff' : '#fff',
                  color: filter === f ? '#1e3a5f' : '#64748b',
                  borderColor: filter === f ? '#bfdbfe' : '#e2e8f0',
                  cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.12s',
                }}
              >
                {f === 'all' ? 'All Themes' : f}
              </button>
            ))}
          </div>

          {/* Topic card grid — grouped by theme */}
          {(filter === 'all' ? THEMES_LIST : [filter as typeof THEMES_LIST[number]]).map(theme => {
            const topics = TOPICS_BY_THEME[theme];
            return (
              <div key={theme} style={{ marginBottom: 32 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <div style={{ width: 3, height: 18, background: '#1e3a5f', borderRadius: 2 }} />
                  <div>
                    <span style={{ fontSize: 14, fontWeight: 700, color: '#111827' }}>{theme}</span>
                    <span style={{ fontSize: 12, color: '#94a3b8', marginLeft: 8 }}>{THEME_LABELS[theme]}</span>
                  </div>
                  <span style={{ fontSize: 11, color: '#94a3b8', marginLeft: 'auto', background: '#f1f5f9', borderRadius: 20, padding: '2px 8px' }}>
                    {topics.filter(t => ratings[t.id] === 'green').length}/{topics.length} ready
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
                  {topics.map(t => (
                    <TopicCard key={t.id} topic={t} confidence={ratings[t.id] ?? 'unrated'} saving={saving === t.id} onRate={c => setRating(t.id, c)} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── TAB: PRIORITY PLAN ───────────────────────────────────────── */}
      {activeTab === 'priority' && (
        <div>
          <div style={{ background: '#fff8f0', border: '1px solid #fed7aa', borderRadius: 10, padding: '14px 18px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
            <Flame size={16} style={{ color: '#f59e0b', flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#92400e' }}>Your highest-ROI revision plan</div>
              <div style={{ fontSize: 12, color: '#b45309' }}>Ranked by confidence rating × exam frequency × Paper 3 importance × recurring mistakes.</div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {priorityList.slice(0, 20).map((p, i) => (
              <PriorityRow key={p.topic.id} item={p} rank={i + 1} confidence={ratings[p.topic.id] ?? 'unrated'} />
            ))}
          </div>
        </div>
      )}

      {/* ── TAB: GAP ANALYSIS ────────────────────────────────────────── */}
      {activeTab === 'gap' && (
        <div>
          {(['red', 'amber', 'unrated'] as const).map(conf => {
            const topics = ALL_TOPICS.filter(t => (ratings[t.id] ?? 'unrated') === conf);
            if (!topics.length) return null;
            const cfg = CONF[conf];
            return (
              <div key={conf} style={{ marginBottom: 28 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: cfg.dot }} />
                  <span style={{ fontSize: 14, fontWeight: 600, color: '#374151' }}>{cfg.label}</span>
                  <span style={{ fontSize: 12, color: '#94a3b8', background: '#f1f5f9', borderRadius: 20, padding: '2px 8px' }}>{topics.length} topics</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
                  {topics.map(t => (
                    <TopicCard key={t.id} topic={t} confidence={conf} saving={saving === t.id} onRate={c => setRating(t.id, c)} />
                  ))}
                </div>
              </div>
            );
          })}
          {green === ALL_TOPICS.length && (
            <div style={{ textAlign: 'center', padding: '48px 0' }}>
              <CheckCircle2 size={36} style={{ color: '#10b981', margin: '0 auto 12px', display: 'block' }} />
              <div style={{ fontSize: 18, fontWeight: 600, color: '#059669' }}>All topics exam ready!</div>
            </div>
          )}
        </div>
      )}

      {/* ── TAB: A* BLOCKERS ─────────────────────────────────────────── */}
      {activeTab === 'astar' && (
        <div>
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 10, padding: '14px 18px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
            <Zap size={16} style={{ color: '#ef4444', flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#991b1b' }}>Topics stopping you from A*</div>
              <div style={{ fontSize: 12, color: '#b91c1c' }}>High-frequency exam topics where your confidence is red or amber. Fix these first.</div>
            </div>
          </div>
          {blockers.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 0', color: '#94a3b8', fontSize: 14 }}>
              No A* blockers detected — keep rating your topics in the All Topics tab.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {blockers.map((p, i) => (
                <div key={p.topic.id} style={{ background: '#fff', border: '1px solid #fecaca', borderRadius: 10, padding: '16px 20px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                    <div style={{ width: 32, height: 32, background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#ef4444', flexShrink: 0 }}>#{i + 1}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 4 }}>{p.topic.title}</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
                        <span style={{ fontSize: 11, background: '#f1f5f9', color: '#374151', borderRadius: 4, padding: '2px 8px' }}>{p.topic.theme}</span>
                        <span style={{ fontSize: 11, background: '#fef2f2', color: '#dc2626', borderRadius: 4, padding: '2px 8px', fontWeight: 600 }}>ROI: {p.estimatedROI}</span>
                        <span style={{ fontSize: 11, background: '#f1f5f9', color: '#374151', borderRadius: 4, padding: '2px 8px' }}>Freq {p.topic.examFrequency}/5</span>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {p.reasons.map((r, j) => <span key={j} style={{ fontSize: 11, color: '#64748b' }}>→ {r}</span>)}
                      </div>
                    </div>
                    <Link href={`/revision/${p.topic.id}`} style={{
                      background: '#1e3a5f', color: '#fff', borderRadius: 7,
                      padding: '7px 14px', fontSize: 12, fontWeight: 600, textDecoration: 'none',
                      display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0,
                    }}>
                      Study <ArrowRight size={11} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ── Topic Card (SME-inspired) ─────────────────────────────────────────────── */
function TopicCard({ topic, confidence, saving, onRate }: {
  topic: TopicRevision; confidence: ConfidenceRating;
  saving: boolean; onRate: (c: ConfidenceRating) => void;
}) {
  const cfg = CONF[confidence];
  const isHigh = topic.examFrequency >= 4;
  const isPredicted = topic.id === 't3_monopsony';

  return (
    <div style={{
      background: '#fff',
      border: '1px solid #e2e8f0',
      borderTop: `3px solid ${cfg.dot}`,
      borderRadius: '0 0 10px 10px',
      display: 'flex', flexDirection: 'column',
      boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
      transition: 'box-shadow 0.15s, transform 0.15s',
    }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)'; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
    >
      <div style={{ padding: '14px 16px', flex: 1 }}>
        {/* Badges row */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 8, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 10, background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`, borderRadius: 4, padding: '2px 6px', fontWeight: 600 }}>
            {cfg.label}
          </span>
          {isHigh && <span style={{ fontSize: 10, background: '#fff8f0', color: '#d97706', border: '1px solid #fde68a', borderRadius: 4, padding: '2px 6px', fontWeight: 600 }}>★ HIGH FREQ</span>}
          {isPredicted && <span style={{ fontSize: 10, background: '#fef2f2', color: '#ef4444', border: '1px solid #fecaca', borderRadius: 4, padding: '2px 6px', fontWeight: 700 }}>⚡ PREDICTED</span>}
        </div>

        {/* Title */}
        <Link href={`/revision/${topic.id}`} style={{ textDecoration: 'none' }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#111827', lineHeight: 1.35, marginBottom: 8 }}>
            {topic.title}
          </div>
        </Link>

        {/* Meta */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {topic.papers.map(p => (
            <span key={p} style={{ fontSize: 10, background: '#f1f5f9', color: '#475569', borderRadius: 3, padding: '1px 6px' }}>{p}</span>
          ))}
          <span style={{ fontSize: 10, color: '#94a3b8' }}>{topic.keyTerms.length} key terms</span>
        </div>
      </div>

      {/* Footer */}
      <div style={{ padding: '10px 16px', borderTop: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* RAG buttons */}
        <div style={{ display: 'flex', gap: 4 }}>
          {saving ? (
            <span style={{ fontSize: 10, color: '#94a3b8' }}>saving…</span>
          ) : (['red', 'amber', 'green'] as const).map(c => (
            <button key={c} onClick={() => onRate(confidence === c ? 'unrated' : c)}
              title={{ red: "Don't know", amber: 'Needs work', green: 'Exam ready' }[c]}
              style={{
                width: 22, height: 22, borderRadius: 4, border: 'none', cursor: 'pointer',
                background: confidence === c
                  ? (c === 'red' ? '#ef4444' : c === 'amber' ? '#f59e0b' : '#10b981')
                  : '#f1f5f9',
                transition: 'background 0.1s',
              }}
            />
          ))}
        </div>
        <Link href={`/revision/${topic.id}`} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#1e3a5f', textDecoration: 'none', fontWeight: 600 }}>
          Study <ChevronRight size={12} />
        </Link>
      </div>
    </div>
  );
}

/* ── Priority Row ──────────────────────────────────────────────────────────── */
function PriorityRow({ item, rank, confidence }: {
  item: ReturnType<typeof computePriorityList>[number]; rank: number; confidence: ConfidenceRating;
}) {
  const cfg = CONF[confidence];
  return (
    <Link href={`/revision/${item.topic.id}`} style={{ textDecoration: 'none' }}>
      <div style={{
        background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: '14px 18px',
        display: 'flex', alignItems: 'center', gap: 14, transition: 'border-color 0.12s, box-shadow 0.12s',
      }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#bfdbfe'; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#e2e8f0'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
      >
        <div style={{ width: 32, height: 32, background: '#f1f5f9', border: '1px solid #e2e8f0', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#374151', flexShrink: 0 }}>{rank}</div>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: cfg.dot, flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 3 }}>{item.topic.title}</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 11, color: '#64748b' }}>{item.topic.theme}</span>
            <span style={{ fontSize: 11, color: item.estimatedROI === 'very high' ? '#dc2626' : '#d97706', fontWeight: 600 }}>ROI: {item.estimatedROI}</span>
            {item.reasons.slice(0, 2).map((r, i) => <span key={i} style={{ fontSize: 11, color: '#94a3b8' }}>· {r}</span>)}
          </div>
        </div>
        <ChevronRight size={15} style={{ color: '#94a3b8', flexShrink: 0 }} />
      </div>
    </Link>
  );
}
