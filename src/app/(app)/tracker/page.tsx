'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { ALL_TOPICS, TOPICS_BY_THEME } from '@/lib/revision/content';
import type { ConfidenceRating } from '@/lib/revision/types';

const CONF_STYLE: Record<ConfidenceRating, { dot: string; label: string }> = {
  unrated: { dot: '#cbd5e1', label: 'Not rated'   },
  red:     { dot: '#ef4444', label: "Don't know"  },
  amber:   { dot: '#f59e0b', label: 'Needs work'  },
  green:   { dot: '#10b981', label: 'Exam ready'  },
};

const RAG_COLORS: Record<string, { active: string; activeBorder: string }> = {
  red:   { active: '#ef4444', activeBorder: '#dc2626' },
  amber: { active: '#f59e0b', activeBorder: '#d97706' },
  green: { active: '#10b981', activeBorder: '#059669' },
};

const THEME_LABELS: Record<string, string> = {
  'Theme 1': 'Introduction to Markets',
  'Theme 2': 'The UK Economy',
  'Theme 3': 'Business Behaviour',
  'Theme 4': 'Global Economy',
};

export default function TrackerPage() {
  const [ratings, setRatings] = useState<Record<string, ConfidenceRating>>({});
  const [saving,  setSaving]  = useState<string | null>(null);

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
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topicId, confidence }),
    });
    setSaving(null);
  };

  const green  = ALL_TOPICS.filter(t => ratings[t.id] === 'green').length;
  const amber  = ALL_TOPICS.filter(t => ratings[t.id] === 'amber').length;
  const red    = ALL_TOPICS.filter(t => ratings[t.id] === 'red').length;
  const readyPct = Math.round((green / ALL_TOPICS.length) * 100);

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: '#111827', letterSpacing: '-0.02em', marginBottom: 4 }}>Topic Tracker</h1>
        <p style={{ fontSize: 14, color: '#64748b' }}>Rate your confidence on every 9EC0 topic. Your ratings power the priority revision plan.</p>
      </div>

      {/* Progress bar + stats */}
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '16px 20px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 24 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#374151' }}>Overall progress</span>
            <span style={{ fontSize: 12, color: '#64748b' }}>{green}/{ALL_TOPICS.length} exam ready</span>
          </div>
          <div style={{ height: 8, background: '#f1f5f9', borderRadius: 4, display: 'flex', overflow: 'hidden' }}>
            <div style={{ width: `${(green / ALL_TOPICS.length) * 100}%`, background: '#10b981', transition: 'width 0.3s' }} />
            <div style={{ width: `${(amber / ALL_TOPICS.length) * 100}%`, background: '#f59e0b', transition: 'width 0.3s' }} />
            <div style={{ width: `${(red   / ALL_TOPICS.length) * 100}%`, background: '#ef4444', transition: 'width 0.3s' }} />
          </div>
        </div>
        {[
          { label: 'Exam ready', value: green, color: '#10b981' },
          { label: 'Needs work', value: amber, color: '#f59e0b' },
          { label: "Don't know", value: red,   color: '#ef4444' },
        ].map(s => (
          <div key={s.label} style={{ textAlign: 'center', flexShrink: 0 }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: s.color, fontFamily: "'Fraunces', Georgia, serif" }}>{s.value}</div>
            <div style={{ fontSize: 10, color: '#94a3b8', fontWeight: 500 }}>{s.label}</div>
          </div>
        ))}
        <div style={{ fontSize: 32, fontWeight: 700, color: readyPct >= 80 ? '#10b981' : readyPct >= 50 ? '#f59e0b' : '#94a3b8', fontFamily: "'Fraunces', Georgia, serif", flexShrink: 0 }}>
          {readyPct}%
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20, fontSize: 12, color: '#64748b' }}>
        <span style={{ fontWeight: 600 }}>Rate confidence:</span>
        {(['red', 'amber', 'green'] as const).map(c => (
          <span key={c} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 12, height: 12, borderRadius: 3, background: RAG_COLORS[c].active, display: 'inline-block' }} />
            {CONF_STYLE[c].label}
          </span>
        ))}
      </div>

      {/* Topics by theme */}
      {(['Theme 1', 'Theme 2', 'Theme 3', 'Theme 4'] as const).map(theme => (
        <div key={theme} style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <div style={{ width: 3, height: 18, background: '#1e3a5f', borderRadius: 2 }} />
            <span style={{ fontSize: 14, fontWeight: 700, color: '#111827' }}>{theme}</span>
            <span style={{ fontSize: 12, color: '#94a3b8' }}>{THEME_LABELS[theme]}</span>
            <span style={{ marginLeft: 'auto', fontSize: 11, color: '#94a3b8', background: '#f1f5f9', borderRadius: 20, padding: '2px 8px' }}>
              {TOPICS_BY_THEME[theme].filter(t => ratings[t.id] === 'green').length}/{TOPICS_BY_THEME[theme].length} ready
            </span>
          </div>

          <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden' }}>
            {TOPICS_BY_THEME[theme].map((t, i) => {
              const conf = ratings[t.id] ?? 'unrated';
              const dot  = CONF_STYLE[conf].dot;
              return (
                <div key={t.id} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '10px 16px',
                  borderBottom: i < TOPICS_BY_THEME[theme].length - 1 ? '1px solid #f8fafc' : 'none',
                  transition: 'background 0.1s',
                }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = '#fafbfc')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'transparent')}
                >
                  {/* Confidence dot */}
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: dot, flexShrink: 0 }} />

                  {/* Title */}
                  <Link href={`/revision/${t.id}`} style={{ flex: 1, fontSize: 13.5, color: '#111827', textDecoration: 'none', minWidth: 0 }}>
                    {t.title}
                    {t.id === 't3_monopsony' && <span style={{ marginLeft: 8, fontSize: 9, color: '#ef4444', fontWeight: 700 }}>⚡ PREDICTED</span>}
                  </Link>

                  {/* RAG buttons */}
                  <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
                    {saving === t.id && <span style={{ fontSize: 10, color: '#94a3b8', alignSelf: 'center', marginRight: 4 }}>saving…</span>}
                    {(['red', 'amber', 'green'] as const).map(c => (
                      <button key={c}
                        onClick={() => setRating(t.id, conf === c ? 'unrated' : c)}
                        disabled={saving === t.id}
                        title={CONF_STYLE[c].label}
                        style={{
                          width: 22, height: 22, borderRadius: 4, border: '1.5px solid',
                          cursor: 'pointer', transition: 'all 0.1s',
                          background: conf === c ? RAG_COLORS[c].active : 'transparent',
                          borderColor: conf === c ? RAG_COLORS[c].activeBorder : '#d1d5db',
                        }}
                      />
                    ))}
                  </div>

                  <Link href={`/revision/${t.id}`} style={{ color: '#94a3b8', flexShrink: 0 }}>
                    <ChevronRight size={13} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
