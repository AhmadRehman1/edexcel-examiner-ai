'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ArrowUpRight, Filter } from 'lucide-react';
import { Pill, Selector, Label } from '@/components/ui/primitives';
import { PAST_QUESTIONS, searchQuestions } from '@/lib/marking/questions';
import { MARK_TARIFFS } from '@/lib/marking/constants';

const PAPERS = ['All', 'Paper 1', 'Paper 2', 'Paper 3'] as const;

export default function BankPage() {
  const [search, setSearch]   = useState('');
  const [paper, setPaper]     = useState<string>('All');
  const [tariff, setTariff]   = useState<string>('All');
  const [year, setYear]       = useState<string>('All');

  const years = ['All', ...Array.from(new Set(PAST_QUESTIONS.map(q => String(q.year)))).sort((a, b) => Number(b) - Number(a))];

  const filtered = useMemo(() => {
    let qs = search ? searchQuestions(search) : [...PAST_QUESTIONS];
    if (paper  !== 'All') qs = qs.filter(q => q.paper  === paper);
    if (tariff !== 'All') qs = qs.filter(q => q.tariff === Number(tariff));
    if (year   !== 'All') qs = qs.filter(q => String(q.year) === year);
    return qs.sort((a, b) => b.year - a.year);
  }, [search, paper, tariff, year]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-4xl mb-1">Past Papers</h1>
        <p className="font-mono text-[11px] uppercase tracking-widest" style={{ color: '#646669' }}>
          {PAST_QUESTIONS.length} questions · 2017–2024 · All mark tariffs · Extracts included
        </p>
      </div>

      {/* Filters */}
      <div style={{ background: '#111', border: '1px solid #1e1e1e' }} className="p-5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-1">
            <Label icon={Search}>Search</Label>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="topic, keyword, year…"
              className="w-full px-3 py-2 text-xs font-mono"
              style={{ background: '#0a0a0a', border: '1px solid #2a2a2a', color: '#d1d0c5' }}
            />
          </div>
          <Selector label="Paper" value={paper} options={[...PAPERS]} onChange={setPaper} />
          <Selector label="Tariff" value={tariff}
            options={['All', ...MARK_TARIFFS]} onChange={setTariff}
            renderOption={v => v === 'All' ? 'All marks' : `${v} marks`}
          />
          <Selector label="Year" value={year} options={years} onChange={setYear} />
        </div>
      </div>

      <div className="font-mono text-[10px] uppercase tracking-widest" style={{ color: '#646669' }}>
        {filtered.length} {filtered.length === 1 ? 'question' : 'questions'}
      </div>

      <div className="space-y-2">
        {filtered.map(q => (
          <div key={q.id}
            className="p-5 transition-all group"
            style={{ border: '1px solid #1e1e1e', background: '#0a0a0a' }}
            onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.borderColor = '#2a2a2a')}
            onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.borderColor = '#1e1e1e')}
          >
            <div className="flex items-start gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-2 flex-wrap">
                  <Pill color="amber">{q.year}</Pill>
                  <Pill color="zinc">{q.session}</Pill>
                  <Pill color="zinc">{q.paper}</Pill>
                  <Pill color="zinc">{q.tariff} marks</Pill>
                  <Pill color="zinc">{q.commandWord}</Pill>
                  <span className="font-mono text-[10px]" style={{ color: '#646669' }}>{q.topic}</span>
                  {'★'.repeat(q.difficulty).split('').map((_, i) => (
                    <span key={i} style={{ color: '#e2b714', fontSize: 10 }}>★</span>
                  ))}
                  {'★'.repeat(5 - q.difficulty).split('').map((_, i) => (
                    <span key={i} style={{ color: '#2a2a2a', fontSize: 10 }}>★</span>
                  ))}
                  {q.tags.includes('predicted 2025') && (
                    <span className="font-mono text-[9px] animate-pulse" style={{ color: '#ca4754' }}>⚡ PREDICTED</span>
                  )}
                </div>
                <p className="font-serif text-sm leading-relaxed mb-2" style={{ color: '#d1d0c5' }}>{q.question}</p>
                {q.extractText && (
                  <div className="mt-2 pl-3" style={{ borderLeft: '2px solid #2a2a2a' }}>
                    <div className="font-mono text-[9px] uppercase tracking-widest mb-1" style={{ color: '#646669' }}>Extract / Context</div>
                    <p className="text-[11px] leading-relaxed line-clamp-2" style={{ color: '#646669' }}>{q.extractText}</p>
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {q.tags.slice(0, 6).map(tag => (
                    <span key={tag} className="font-mono text-[9px] px-1.5 py-0.5 rounded-sm"
                      style={{ color: '#646669', background: '#1e1e1e', border: '1px solid #2a2a2a' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <Link href={`/?q=${q.id}`}
                className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-3 py-1.5 flex-shrink-0 transition-all"
                style={{ color: '#646669', border: '1px solid #2a2a2a' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#e2b714'; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(226,183,20,0.4)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#646669'; (e.currentTarget as HTMLAnchorElement).style.borderColor = '#2a2a2a'; }}
              >
                Practice <ArrowUpRight size={11} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
