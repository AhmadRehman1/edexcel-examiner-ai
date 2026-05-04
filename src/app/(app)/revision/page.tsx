'use client';
import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  BookOpen, Target, Flame, TrendingUp, AlertTriangle,
  CheckCircle2, Circle, ChevronRight, Filter, Zap,
} from 'lucide-react';
import { Pill, Button } from '@/components/ui/primitives';
import { ALL_TOPICS, TOPICS_BY_THEME } from '@/lib/revision/content';
import { computePriorityList, aStarBlockers } from '@/lib/revision/priority';
import type { TopicRevision } from '@/lib/revision/types';
import type { ConfidenceRating, UserTopicState } from '@/lib/revision/types';

type Tab = 'all' | 'priority' | 'gap' | 'astar';

const CONFIDENCE_CONFIG: Record<ConfidenceRating, { label: string; color: string; dot: string }> = {
  unrated: { label: 'Unrated', color: 'text-zinc-500', dot: 'bg-zinc-700' },
  red:     { label: "Don't know", color: 'text-red-400', dot: 'bg-red-500' },
  amber:   { label: 'Partial', color: 'text-amber-400', dot: 'bg-amber-500' },
  green:   { label: 'Exam ready', color: 'text-emerald-400', dot: 'bg-emerald-500' },
};

export default function RevisionPage() {
  const [activeTab, setActiveTab] = useState<Tab>('all');
  const [ratings, setRatings] = useState<Record<string, ConfidenceRating>>({});
  const [filter, setFilter] = useState<'all' | 'Theme 1' | 'Theme 2' | 'Theme 3' | 'Theme 4'>('all');
  const [saving, setSaving] = useState<string | null>(null);

  // Load ratings from API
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
    try {
      await fetch('/api/tracker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicId, confidence }),
      });
    } finally {
      setSaving(null);
    }
  };

  // Build user states for priority engine
  const userStates = useMemo((): Record<string, UserTopicState> => {
    return Object.fromEntries(
      ALL_TOPICS.map(t => [t.id, {
        topicId: t.id,
        confidence: ratings[t.id] ?? 'unrated',
        masteryLevel: 'weak',
        weaknessCount: 0,
      }])
    );
  }, [ratings]);

  const priorityList = useMemo(() => computePriorityList(ALL_TOPICS, userStates), [userStates]);
  const blockers = useMemo(() => aStarBlockers(priorityList, userStates), [priorityList, userStates]);

  // Stats
  const green  = ALL_TOPICS.filter(t => ratings[t.id] === 'green').length;
  const amber  = ALL_TOPICS.filter(t => ratings[t.id] === 'amber').length;
  const red    = ALL_TOPICS.filter(t => ratings[t.id] === 'red').length;
  const unrated = ALL_TOPICS.length - green - amber - red;

  // Filtered topics for "all" tab
  const displayTopics = useMemo(() => {
    const base = filter === 'all' ? ALL_TOPICS : (TOPICS_BY_THEME[filter as keyof typeof TOPICS_BY_THEME] ?? ALL_TOPICS);
    return base;
  }, [filter]);

  return (
    <div className="space-y-8">
      {/* HERO */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Pill color="amber"><BookOpen size={9} /> Revision Engine</Pill>
          <Pill color="zinc">87 Topics</Pill>
          <Pill color="zinc">9EC0 Spec</Pill>
        </div>
        <h1 className="font-serif text-5xl leading-tight mb-1">Your A* Revision System.</h1>
        <p className="text-zinc-500 text-sm font-mono">Rate your confidence → get a priority plan → revise what matters most.</p>
      </div>

      {/* STATS BAR */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: 'Total Topics', value: ALL_TOPICS.length, color: 'text-zinc-300' },
          { label: 'Exam Ready', value: green,   color: 'text-emerald-400' },
          { label: 'Partial',     value: amber,   color: 'text-amber-400' },
          { label: "Don't Know",  value: red,     color: 'text-red-400' },
          { label: 'Unrated',     value: unrated, color: 'text-zinc-500' },
        ].map(s => (
          <div key={s.label} className="border border-zinc-900 bg-zinc-950/40 p-4 text-center">
            <div className={`font-serif text-3xl ${s.color}`}>{s.value}</div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-600 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* PROGRESS BAR */}
      <div className="border border-zinc-900 bg-zinc-950/30 p-4">
        <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-2">
          <span>Overall progress</span>
          <span>{Math.round((green / ALL_TOPICS.length) * 100)}% exam ready</span>
        </div>
        <div className="h-2 bg-zinc-900 flex">
          <div className="bg-emerald-500 h-full transition-all" style={{ width: `${(green / ALL_TOPICS.length) * 100}%` }} />
          <div className="bg-amber-500 h-full transition-all" style={{ width: `${(amber / ALL_TOPICS.length) * 100}%` }} />
          <div className="bg-red-500 h-full transition-all" style={{ width: `${(red / ALL_TOPICS.length) * 100}%` }} />
        </div>
      </div>

      {/* TABS */}
      <div className="flex flex-wrap border-b border-zinc-900 gap-0">
        {([
          ['all',      'All Topics',        BookOpen],
          ['priority', 'Priority Plan',     Flame],
          ['gap',      'Gap Analysis',      Target],
          ['astar',    'A* Blockers',       Zap],
        ] as const).map(([id, label, Icon]) => (
          <button key={id} onClick={() => setActiveTab(id)}
            className={`px-4 py-3 text-[11px] font-mono uppercase tracking-wider flex items-center gap-2 border-b transition-colors ${
              activeTab === id ? 'text-amber-400 border-amber-500' : 'text-zinc-500 hover:text-zinc-200 border-transparent'
            }`}
          >
            <Icon size={11} /> {label}
          </button>
        ))}
      </div>

      {/* TAB: ALL TOPICS */}
      {activeTab === 'all' && (
        <div className="space-y-6">
          {/* Filter */}
          <div className="flex flex-wrap gap-2">
            {(['all', 'Theme 1', 'Theme 2', 'Theme 3', 'Theme 4'] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-colors border ${
                  filter === f ? 'border-amber-500 text-amber-400 bg-amber-500/5' : 'border-zinc-800 text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Topic cards grouped by theme */}
          {(filter === 'all' ? (['Theme 1','Theme 2','Theme 3','Theme 4'] as const) : [filter as 'Theme 1'|'Theme 2'|'Theme 3'|'Theme 4']).map(theme => {
            const topics = TOPICS_BY_THEME[theme];
            return (
              <div key={theme}>
                <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-3 flex items-center gap-2">
                  <span className="w-px h-3 bg-amber-500 inline-block"/>
                  {theme}
                </div>
                <div className="space-y-1">
                  {topics.map(t => (
                    <TopicRow
                      key={t.id}
                      topic={t}
                      confidence={ratings[t.id] ?? 'unrated'}
                      saving={saving === t.id}
                      onRate={c => setRating(t.id, c)}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB: PRIORITY PLAN */}
      {activeTab === 'priority' && (
        <div className="space-y-4">
          <div className="border-l-2 border-amber-500 bg-amber-500/5 px-6 py-4">
            <div className="flex items-center gap-2 mb-1">
              <Flame size={14} className="text-amber-400"/>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400">Your Highest-ROI Revision Plan</span>
            </div>
            <p className="text-xs text-zinc-400">Ranked by: your confidence rating + exam frequency + Paper 3 importance + recurring mistakes.</p>
          </div>
          {priorityList.slice(0, 20).map((p, i) => (
            <PriorityRow key={p.topic.id} item={p} rank={i + 1} confidence={ratings[p.topic.id] ?? 'unrated'} />
          ))}
        </div>
      )}

      {/* TAB: GAP ANALYSIS */}
      {activeTab === 'gap' && (
        <div className="space-y-6">
          {(['red', 'amber', 'unrated'] as const).map(conf => {
            const topics = ALL_TOPICS.filter(t => (ratings[t.id] ?? 'unrated') === conf);
            if (!topics.length) return null;
            const cfg = CONFIDENCE_CONFIG[conf];
            return (
              <div key={conf}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-3 h-3 rounded-full ${cfg.dot}`}/>
                  <span className={`text-[10px] font-mono uppercase tracking-widest ${cfg.color}`}>
                    {cfg.label} — {topics.length} topics
                  </span>
                </div>
                <div className="space-y-1">
                  {topics.map(t => (
                    <TopicRow
                      key={t.id}
                      topic={t}
                      confidence={conf}
                      saving={saving === t.id}
                      onRate={c => setRating(t.id, c)}
                    />
                  ))}
                </div>
              </div>
            );
          })}
          {green === ALL_TOPICS.length && (
            <div className="text-center py-16">
              <CheckCircle2 size={32} className="text-emerald-400 mx-auto mb-4"/>
              <div className="font-serif text-2xl text-emerald-400">All topics exam ready.</div>
            </div>
          )}
        </div>
      )}

      {/* TAB: A* BLOCKERS */}
      {activeTab === 'astar' && (
        <div className="space-y-4">
          <div className="border-l-2 border-red-500 bg-red-500/5 px-6 py-4">
            <div className="flex items-center gap-2 mb-1">
              <Zap size={14} className="text-red-400"/>
              <span className="text-[10px] font-mono uppercase tracking-widest text-red-400">Topics Stopping You From A*</span>
            </div>
            <p className="text-xs text-zinc-400">High-frequency exam topics where your confidence is red or amber. Fix these first.</p>
          </div>
          {blockers.length === 0 ? (
            <div className="text-center py-12 text-zinc-500 font-mono text-sm">No A* blockers detected — keep rating your topics.</div>
          ) : (
            blockers.map((p, i) => (
              <div key={p.topic.id} className="border border-red-500/20 bg-red-950/10 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs text-red-500">#{i + 1}</span>
                      <Link href={`/revision/${p.topic.id}`} className="font-serif text-lg hover:text-amber-400 transition-colors">
                        {p.topic.title}
                      </Link>
                    </div>
                    <div className="flex gap-2 flex-wrap mb-2">
                      <Pill color="zinc">{p.topic.theme}</Pill>
                      <Pill color={p.estimatedROI === 'very high' ? 'red' : 'amber'}>ROI: {p.estimatedROI}</Pill>
                      <Pill color="zinc">Freq {p.topic.examFrequency}/5</Pill>
                    </div>
                    <ul className="space-y-0.5">
                      {p.reasons.map((r, j) => (
                        <li key={j} className="text-xs text-zinc-400 flex items-start gap-1.5">
                          <span className="text-red-500 mt-0.5">→</span> {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href={`/revision/${p.topic.id}`}
                    className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider bg-amber-500 hover:bg-amber-400 text-black transition-colors flex-shrink-0"
                  >
                    Revise →
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

// ─── Row components ──────────────────────────────────────────────────────────

function TopicRow({
  topic, confidence, saving, onRate,
}: {
  topic: TopicRevision;
  confidence: ConfidenceRating;
  saving: boolean;
  onRate: (c: ConfidenceRating) => void;
}) {
  const cfg = CONFIDENCE_CONFIG[confidence];
  return (
    <div className="flex items-center gap-3 border border-zinc-900 hover:border-zinc-800 bg-zinc-950/20 px-4 py-3 group transition-colors">
      {/* Status dot */}
      <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${cfg.dot}`}/>

      {/* Title + meta */}
      <div className="flex-1 min-w-0">
        <Link href={`/revision/${topic.id}`} className="text-sm text-zinc-200 hover:text-amber-400 transition-colors font-medium truncate block">
          {topic.title}
        </Link>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="text-[10px] font-mono text-zinc-600">{topic.theme}</span>
          {topic.papers.map(p => <span key={p} className="text-[9px] font-mono text-zinc-700 border border-zinc-800 px-1">{p.replace('Paper ', 'P')}</span>)}
          {topic.examFrequency >= 4 && <span className="text-[9px] font-mono text-amber-600">★ HIGH FREQ</span>}
          {topic.id === 't3_monopsony' && <span className="text-[9px] font-mono text-red-500 animate-pulse">⚡ PREDICTED 2025</span>}
        </div>
      </div>

      {/* Rating buttons */}
      <div className="flex items-center gap-1 flex-shrink-0">
        {saving && <span className="text-[10px] font-mono text-zinc-600 mr-1">saving…</span>}
        {(['red', 'amber', 'green'] as const).map(c => (
          <button
            key={c}
            onClick={() => onRate(confidence === c ? 'unrated' : c)}
            className={`w-6 h-6 rounded-sm transition-all border ${
              confidence === c
                ? c === 'red' ? 'bg-red-500 border-red-400' : c === 'amber' ? 'bg-amber-500 border-amber-400' : 'bg-emerald-500 border-emerald-400'
                : 'bg-transparent border-zinc-800 hover:border-zinc-600'
            }`}
            title={CONFIDENCE_CONFIG[c].label}
          />
        ))}
      </div>

      <Link href={`/revision/${topic.id}`} className="text-zinc-700 group-hover:text-amber-400 transition-colors flex-shrink-0">
        <ChevronRight size={14}/>
      </Link>
    </div>
  );
}

function PriorityRow({ item, rank, confidence }: {
  item: ReturnType<typeof computePriorityList>[number];
  rank: number;
  confidence: ConfidenceRating;
}) {
  const cfg = CONFIDENCE_CONFIG[confidence];
  const roiColor = item.estimatedROI === 'very high' ? 'text-red-400' : item.estimatedROI === 'high' ? 'text-amber-400' : 'text-zinc-400';
  return (
    <Link href={`/revision/${item.topic.id}`}
      className="block border border-zinc-900 hover:border-amber-500/30 bg-zinc-950/20 p-4 transition-colors group"
    >
      <div className="flex items-start gap-4">
        <div className="w-8 h-8 bg-zinc-900 border border-zinc-800 flex items-center justify-center flex-shrink-0">
          <span className="font-mono text-xs text-zinc-400">{rank}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <div className={`w-2.5 h-2.5 rounded-full ${cfg.dot} flex-shrink-0`}/>
            <span className="font-serif text-base group-hover:text-amber-400 transition-colors">{item.topic.title}</span>
            {item.topic.id === 't3_monopsony' && <span className="text-[9px] font-mono text-red-500 animate-pulse">⚡ PREDICTED</span>}
          </div>
          <div className="flex items-center gap-2 mb-2">
            <Pill color="zinc">{item.topic.theme}</Pill>
            <span className={`text-[10px] font-mono uppercase ${roiColor}`}>ROI: {item.estimatedROI}</span>
            <span className="text-[10px] font-mono text-zinc-600">Score: {item.priorityScore}/100</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {item.reasons.map((r, i) => (
              <span key={i} className="text-[10px] text-zinc-500 bg-zinc-900 px-2 py-0.5">{r}</span>
            ))}
          </div>
        </div>
        <ChevronRight size={14} className="text-zinc-700 group-hover:text-amber-400 transition-colors mt-1 flex-shrink-0"/>
      </div>
    </Link>
  );
}
