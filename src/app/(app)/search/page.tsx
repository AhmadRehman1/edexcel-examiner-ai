'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Search, BookOpen, FileText, ArrowRight, Brain, Zap } from 'lucide-react';
import type { TopicRevision } from '@/lib/revision/types';
import type { PastQuestion } from '@/lib/marking/questions';
import { Pill } from '@/components/ui/primitives';

interface SearchResult { topics: TopicRevision[]; questions: PastQuestion[]; query: string }

const QUICK = ['monopsony', 'externalities', 'monetary policy', 'oligopoly', 'PED', 'aggregate demand', 'minimum wage', 'Phillips curve'];

export default function SearchPage() {
  const [query,   setQuery]   = useState('');
  const [results, setResults] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);

  const search = useCallback(async (q: string) => {
    if (q.length < 2) { setResults(null); return; }
    setLoading(true);
    try {
      const res  = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setResults(data);
    } finally { setLoading(false); }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => search(query), 300);
    return () => clearTimeout(t);
  }, [query, search]);

  const total = (results?.topics.length ?? 0) + (results?.questions.length ?? 0);

  return (
    <div style={{ maxWidth: 860, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: '#111827', letterSpacing: '-0.02em', marginBottom: 4 }}>Search</h1>
        <p style={{ fontSize: 14, color: '#64748b' }}>Revision notes · past questions · definitions · evaluation points · diagrams</p>
      </div>

      {/* Search box */}
      <div style={{ position: 'relative', marginBottom: 14 }}>
        <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
        <input
          autoFocus
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Try: monopsony, Phillips curve, fiscal policy, PED…"
          style={{
            width: '100%', paddingLeft: 44, paddingRight: 16, paddingTop: 13, paddingBottom: 13,
            border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 15,
            color: '#111827', background: '#fff', outline: 'none', fontFamily: 'inherit',
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          }}
        />
        {loading && (
          <div style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, border: '2px solid #1e3a5f', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.6s linear infinite' }} />
        )}
      </div>

      {/* Quick searches */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 28 }}>
        {QUICK.map(s => (
          <button key={s} onClick={() => setQuery(s)}
            style={{ padding: '5px 12px', borderRadius: 20, border: '1px solid #e2e8f0', background: '#fff', fontSize: 12, color: '#64748b', cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.1s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#bfdbfe'; (e.currentTarget as HTMLElement).style.color = '#1e3a5f'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#e2e8f0'; (e.currentTarget as HTMLElement).style.color = '#64748b'; }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Results */}
      {results && query.length >= 2 && (
        <div>
          <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 20 }}>
            {total} result{total !== 1 ? 's' : ''} for "<strong style={{ color: '#374151' }}>{results.query}</strong>"
          </div>

          {/* Topics */}
          {results.topics.length > 0 && (
            <div style={{ marginBottom: 28 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#1e3a5f', marginBottom: 10 }}>
                <Brain size={12} /> Revision Topics ({results.topics.length})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {results.topics.map(t => (
                  <Link key={t.id} href={`/revision/${t.id}`} style={{ textDecoration: 'none' }}>
                    <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: '16px 20px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, transition: 'border-color 0.1s, box-shadow 0.1s' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#bfdbfe'; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#e2e8f0'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
                    >
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 8 }}>
                          <Pill tone="zinc">{t.theme}</Pill>
                          {t.papers.map(p => <Pill key={p} tone="zinc">{p}</Pill>)}
                          {t.examFrequency >= 4 && <Pill tone="amber">High frequency</Pill>}
                          {t.id === 't3_monopsony' && <span style={{ fontSize: 9, color: '#ef4444', fontWeight: 700 }}>⚡ PREDICTED</span>}
                        </div>
                        <div style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: 6 }}>{t.title}</div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 6 }}>
                          {t.keyTerms.slice(0, 4).map(kt => (
                            <span key={kt.term} style={{ fontSize: 10.5, background: '#f1f5f9', color: '#475569', borderRadius: 4, padding: '2px 7px' }}>{kt.term}</span>
                          ))}
                        </div>
                        <p style={{ fontSize: 12.5, color: '#64748b', lineHeight: 1.55, margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' } as React.CSSProperties}>
                          {t.coreChain.slice(0, 140)}…
                        </p>
                      </div>
                      <ArrowRight size={14} style={{ color: '#94a3b8', flexShrink: 0, marginTop: 4 }} />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Questions */}
          {results.questions.length > 0 && (
            <div style={{ marginBottom: 28 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#2563eb', marginBottom: 10 }}>
                <FileText size={12} /> Past Paper Questions ({results.questions.length})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {results.questions.map(q => (
                  <div key={q.id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: '16px 20px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 8 }}>
                        <Pill tone="amber">{q.year}</Pill>
                        <Pill tone="zinc">{q.paper}</Pill>
                        <Pill tone="zinc">{q.tariff} marks</Pill>
                        <Pill tone="zinc">{q.commandWord}</Pill>
                        <span style={{ fontSize: 11, color: '#94a3b8' }}>{q.topic}</span>
                        {q.tags.includes('predicted 2025') && <span style={{ fontSize: 9, color: '#ef4444', fontWeight: 700 }}>⚡ PREDICTED</span>}
                      </div>
                      <p style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 14, lineHeight: 1.6, color: '#111827', margin: '0 0 8px', fontStyle: 'italic' }}>{q.question}</p>
                      {q.extractText && (
                        <div style={{ borderLeft: '3px solid #e2e8f0', paddingLeft: 12, marginBottom: 8 }}>
                          <p style={{ fontSize: 12, color: '#64748b', lineHeight: 1.5, margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' } as React.CSSProperties}>
                            {q.extractText.slice(0, 150)}…
                          </p>
                        </div>
                      )}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                        {q.tags.slice(0, 5).map(tag => (
                          <button key={tag} onClick={() => setQuery(tag)}
                            style={{ fontSize: 10.5, background: '#f8fafc', color: '#64748b', border: '1px solid #e2e8f0', borderRadius: 4, padding: '2px 7px', cursor: 'pointer', fontFamily: 'inherit', transition: 'color 0.1s' }}
                            onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#1e3a5f')}
                            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#64748b')}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                    <Link href={`/?q=${q.id}`} style={{
                      fontSize: 12, fontWeight: 600, color: '#1e3a5f',
                      background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 7,
                      padding: '7px 14px', textDecoration: 'none', flexShrink: 0,
                      display: 'flex', alignItems: 'center', gap: 5,
                    }}>
                      Practice <ArrowRight size={11} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {total === 0 && !loading && (
            <div style={{ textAlign: 'center', padding: '48px 0', color: '#94a3b8', fontSize: 14 }}>
              No results for "{query}". Try a different term.
            </div>
          )}
        </div>
      )}

      {/* Empty state */}
      {!query && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {[
            { icon: Brain,    label: '87 Topics',      sub: 'Full 9EC0 spec coverage',    href: '/revision'          },
            { icon: FileText, label: '60+ Questions',  sub: '2017–2024 past papers',      href: '/bank'              },
            { icon: Zap,      label: 'A* Revision',    sub: 'Priority-ranked study plan', href: '/revision'          },
          ].map(c => (
            <Link key={c.label} href={c.href} style={{ textDecoration: 'none' }}>
              <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '28px 20px', textAlign: 'center', transition: 'border-color 0.1s, box-shadow 0.1s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#bfdbfe'; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#e2e8f0'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
              >
                <c.icon size={22} style={{ color: '#1e3a5f', margin: '0 auto 12px', display: 'block' }} />
                <div style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: 4 }}>{c.label}</div>
                <div style={{ fontSize: 12.5, color: '#64748b' }}>{c.sub}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
