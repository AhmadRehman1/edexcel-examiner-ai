'use client';
import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { MapPin, Brain, ChevronRight } from 'lucide-react';
import { Pill } from '@/components/ui/primitives';
import { ALL_TOPICS, TOPICS_BY_THEME } from '@/lib/revision/content';
import type { ConfidenceRating } from '@/lib/revision/types';

export default function TrackerPage() {
  const [ratings, setRatings] = useState<Record<string, ConfidenceRating>>({});
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/tracker')
      .then(r => r.json())
      .then(d => {
        const map: Record<string, ConfidenceRating> = {};
        for (const r of d.ratings ?? []) map[r.topic_id] = r.confidence;
        setRatings(map);
      });
  }, []);

  const setRating = async (topicId: string, confidence: ConfidenceRating) => {
    setSaving(topicId);
    setRatings(prev => ({ ...prev, [topicId]: confidence }));
    await fetch('/api/tracker', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topicId, confidence }),
    });
    setSaving(null);
  };

  const green  = ALL_TOPICS.filter(t => ratings[t.id] === 'green').length;
  const amber  = ALL_TOPICS.filter(t => ratings[t.id] === 'amber').length;
  const red    = ALL_TOPICS.filter(t => ratings[t.id] === 'red').length;

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Pill color="amber"><MapPin size={9}/> Topic Tracker</Pill>
            <Pill color="zinc">{ALL_TOPICS.length} topics</Pill>
          </div>
          <h1 className="font-serif text-4xl">9EC0 Topic Tracker</h1>
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 mt-1">Rate every topic. See your gaps. Build your A* plan.</p>
        </div>
        <Link href="/revision" className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-amber-400 hover:text-amber-300 border border-amber-500/30 px-3 py-2 transition-colors">
          <Brain size={11}/> Full Revision Engine
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Exam Ready', n: green,  bg: 'bg-emerald-500', text: 'text-emerald-400' },
          { label: 'Partial',    n: amber,  bg: 'bg-amber-500',   text: 'text-amber-400' },
          { label: "Don't Know", n: red,    bg: 'bg-red-500',     text: 'text-red-400' },
        ].map(s => (
          <div key={s.label} className="border border-zinc-900 bg-zinc-950/40 p-4 text-center">
            <div className={`font-serif text-3xl ${s.text}`}>{s.n}</div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-600 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 text-[11px] font-mono text-zinc-500">
        <span>Rate confidence:</span>
        {[
          { c: 'bg-red-500', label: "Don't know" },
          { c: 'bg-amber-500', label: 'Partial' },
          { c: 'bg-emerald-500', label: 'Exam ready' },
        ].map(l => (
          <span key={l.label} className="flex items-center gap-1.5">
            <span className={`w-3 h-3 rounded-sm ${l.c} inline-block`}/>
            {l.label}
          </span>
        ))}
      </div>

      {/* Topics by theme */}
      {(['Theme 1','Theme 2','Theme 3','Theme 4'] as const).map(theme => (
        <div key={theme} className="space-y-1">
          <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-2 flex items-center gap-2">
            <span className="w-px h-3 bg-amber-500 inline-block"/>
            {theme}
          </div>
          {TOPICS_BY_THEME[theme].map(t => {
            const conf = ratings[t.id] ?? 'unrated';
            return (
              <div key={t.id} className="flex items-center gap-3 border border-zinc-900 hover:border-zinc-800 bg-zinc-950/20 px-4 py-2.5 group transition-colors">
                <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                  conf === 'green' ? 'bg-emerald-500' : conf === 'amber' ? 'bg-amber-500' : conf === 'red' ? 'bg-red-500' : 'bg-zinc-700'
                }`}/>
                <Link href={`/revision/${t.id}`} className="flex-1 text-sm text-zinc-300 hover:text-amber-400 transition-colors min-w-0 truncate">
                  {t.title}
                  {t.id === 't3_monopsony' && <span className="ml-2 text-[9px] text-red-500 font-mono animate-pulse">⚡ PREDICTED</span>}
                </Link>
                <div className="flex items-center gap-1 flex-shrink-0">
                  {(['red','amber','green'] as const).map(c => (
                    <button key={c} onClick={() => setRating(t.id, conf === c ? 'unrated' : c)}
                      disabled={saving === t.id}
                      className={`w-5 h-5 transition-all border ${
                        conf === c
                          ? c === 'red' ? 'bg-red-500 border-red-400' : c === 'amber' ? 'bg-amber-500 border-amber-400' : 'bg-emerald-500 border-emerald-400'
                          : 'bg-transparent border-zinc-800 hover:border-zinc-600'
                      }`}
                    />
                  ))}
                </div>
                <Link href={`/revision/${t.id}`} className="text-zinc-700 group-hover:text-amber-400 transition-colors flex-shrink-0">
                  <ChevronRight size={13}/>
                </Link>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
