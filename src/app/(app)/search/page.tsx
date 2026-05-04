'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Search, BookOpen, FileText, ArrowRight, Brain, Zap } from 'lucide-react';
import type { TopicRevision } from '@/lib/revision/types';
import type { PastQuestion } from '@/lib/marking/questions';
import { Pill } from '@/components/ui/primitives';

interface SearchResult { topics: TopicRevision[]; questions: PastQuestion[]; query: string }

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);

  const search = useCallback(async (q: string) => {
    if (q.length < 2) { setResults(null); return; }
    setLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setResults(data);
    } finally { setLoading(false); }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => search(query), 300);
    return () => clearTimeout(t);
  }, [query, search]);

  const totalResults = (results?.topics.length ?? 0) + (results?.questions.length ?? 0);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Hero search */}
      <div className="text-center pt-8">
        <h1 className="font-serif text-5xl mb-2">Search</h1>
        <p className="text-zinc-500 text-sm font-mono mb-8">revision notes · past questions · definitions · evaluation · diagrams</p>

        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Try: subsidies, monopsony, Phillips curve, fiscal policy..."
            className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/60 pl-12 pr-4 py-4 text-base font-mono text-zinc-100 placeholder:text-zinc-600 outline-none transition-colors"
          />
          {loading && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 border border-amber-500 border-t-transparent rounded-full animate-spin" />
          )}
        </div>

        {/* Quick searches */}
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {['monopsony', 'externalities', 'monetary policy', 'oligopoly', 'PED', 'aggregate demand', 'minimum wage', 'Phillips curve'].map(s => (
            <button key={s} onClick={() => setQuery(s)}
              className="px-3 py-1 text-[11px] font-mono text-zinc-500 border border-zinc-800 hover:border-amber-500/50 hover:text-amber-400 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {results && query.length >= 2 && (
        <div className="space-y-8">
          <div className="text-[11px] font-mono text-zinc-600 uppercase tracking-widest">
            {totalResults} results for "{results.query}"
          </div>

          {/* TOPICS */}
          {results.topics.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-amber-400">
                <Brain size={11} /> Revision Topics ({results.topics.length})
              </div>
              {results.topics.map(t => (
                <Link key={t.id} href={`/revision/${t.id}`}
                  className="block border border-zinc-900 hover:border-amber-500/30 bg-zinc-950/20 p-5 transition-all group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <Pill color="zinc">{t.theme}</Pill>
                        {t.papers.map(p => <Pill key={p} color="zinc">{p}</Pill>)}
                        {t.examFrequency >= 4 && <Pill color="amber">High frequency</Pill>}
                        {t.id === 't3_monopsony' && <span className="text-[9px] font-mono text-red-400 animate-pulse">⚡ PREDICTED 2025</span>}
                      </div>
                      <div className="font-serif text-lg group-hover:text-amber-400 transition-colors mb-2">{t.title}</div>
                      {/* Key terms preview */}
                      <div className="flex flex-wrap gap-1.5">
                        {t.keyTerms.slice(0, 3).map(kt => (
                          <span key={kt.term} className="text-[10px] font-mono text-zinc-600 bg-zinc-900/60 px-2 py-0.5">{kt.term}</span>
                        ))}
                      </div>
                      {/* Core chain preview */}
                      <p className="text-xs text-zinc-500 mt-2 line-clamp-2 leading-relaxed">{t.coreChain.slice(0, 120)}…</p>
                    </div>
                    <ArrowRight size={14} className="text-zinc-700 group-hover:text-amber-400 transition-colors flex-shrink-0 mt-1" />
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* PAST QUESTIONS */}
          {results.questions.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-blue-400">
                <FileText size={11} /> Past Paper Questions ({results.questions.length})
              </div>
              {results.questions.map(q => (
                <div key={q.id} className="border border-zinc-900 hover:border-zinc-700 bg-zinc-950/20 p-5 transition-all group">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5 mb-2 flex-wrap">
                        <Pill color="amber">{q.year}</Pill>
                        <Pill color="zinc">{q.paper}</Pill>
                        <Pill color="zinc">{q.tariff} marks</Pill>
                        <Pill color="zinc">{q.commandWord}</Pill>
                        <span className="text-[10px] font-mono text-zinc-600">{q.topic}</span>
                        {q.tags.includes('predicted 2025') && (
                          <span className="text-[9px] font-mono text-red-400 animate-pulse">⚡ PREDICTED</span>
                        )}
                      </div>
                      <p className="font-serif text-sm text-zinc-200 leading-relaxed mb-2">{q.question}</p>
                      {q.extractText && (
                        <div className="border-l-2 border-zinc-800 pl-3 mt-2">
                          <p className="text-[11px] text-zinc-500 line-clamp-2">{q.extractText.slice(0, 150)}…</p>
                        </div>
                      )}
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {q.tags.slice(0, 5).map(tag => (
                          <button key={tag} onClick={() => setQuery(tag)}
                            className="text-[10px] font-mono text-zinc-600 bg-zinc-900/60 px-2 py-0.5 hover:text-amber-400 transition-colors"
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                    <Link href={`/?q=${encodeURIComponent(q.id)}`}
                      className="text-[10px] font-mono uppercase tracking-wider text-zinc-600 hover:text-amber-400 transition-colors flex-shrink-0 border border-zinc-800 hover:border-amber-500/50 px-2 py-1"
                    >
                      Practice →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* No results */}
          {totalResults === 0 && !loading && (
            <div className="text-center py-12 text-zinc-600 font-mono text-sm">
              No results for "{query}". Try a different term.
            </div>
          )}
        </div>
      )}

      {/* Empty state */}
      {!query && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          {[
            { icon: Brain, label: '87 Topics', sub: 'Full 9EC0 spec coverage', href: '/revision' },
            { icon: FileText, label: '60+ Questions', sub: '2017–2024 past papers', href: '/bank' },
            { icon: Zap, label: 'A* Revision', sub: 'Priority-ranked plan', href: '/revision?tab=astar' },
          ].map(c => (
            <Link key={c.label} href={c.href}
              className="border border-zinc-900 hover:border-amber-500/30 bg-zinc-950/20 p-6 transition-all group text-center"
            >
              <c.icon size={20} className="text-amber-400 mx-auto mb-3" />
              <div className="font-serif text-base mb-1">{c.label}</div>
              <div className="text-xs text-zinc-500 font-mono">{c.sub}</div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
