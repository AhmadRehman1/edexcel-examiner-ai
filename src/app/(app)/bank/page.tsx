'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ArrowUpRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { PAST_QUESTIONS, searchQuestions } from '@/lib/marking/questions';
import { MARK_TARIFFS } from '@/lib/marking/constants';

const PAPERS  = ['All', 'Paper 1', 'Paper 2', 'Paper 3'] as const;
const PER_PAGE = 15;

const TARIFF_COLORS: Record<number, { bg: string; color: string; border: string }> = {
  4:  { bg: '#f0fdf4', color: '#15803d', border: '#bbf7d0' },
  5:  { bg: '#f0fdf4', color: '#15803d', border: '#bbf7d0' },
  8:  { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' },
  10: { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' },
  12: { bg: '#fff7ed', color: '#c2410c', border: '#fed7aa' },
  15: { bg: '#fff7ed', color: '#c2410c', border: '#fed7aa' },
  25: { bg: '#faf5ff', color: '#7c3aed', border: '#e9d5ff' },
};

export default function BankPage() {
  const [search, setSearch] = useState('');
  const [paper, setPaper]   = useState('All');
  const [tariff, setTariff] = useState('All');
  const [year, setYear]     = useState('All');
  const [page, setPage]     = useState(1);

  const years = useMemo(() =>
    ['All', ...Array.from(new Set(PAST_QUESTIONS.map(q => String(q.year)))).sort((a, b) => Number(b) - Number(a))],
  []);

  const filtered = useMemo(() => {
    let qs = search.trim() ? searchQuestions(search) : [...PAST_QUESTIONS];
    if (paper  !== 'All') qs = qs.filter(q => q.paper  === paper);
    if (tariff !== 'All') qs = qs.filter(q => q.tariff === Number(tariff));
    if (year   !== 'All') qs = qs.filter(q => String(q.year) === year);
    return qs.sort((a, b) => b.year - a.year);
  }, [search, paper, tariff, year]);

  // Reset to page 1 when filters change
  useMemo(() => setPage(1), [filtered]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pageItems  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const FilterBtn = ({ val, current, onClick }: { val: string; current: string; onClick: () => void }) => (
    <button onClick={onClick} style={{
      padding: '6px 14px', borderRadius: 20, border: '1px solid',
      fontSize: 12.5, fontWeight: current === val ? 600 : 400,
      background: current === val ? '#eff6ff' : '#fff',
      color: current === val ? '#1e3a5f' : '#64748b',
      borderColor: current === val ? '#bfdbfe' : '#e2e8f0',
      cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.12s',
    }}>{val}</button>
  );

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: '#111827', letterSpacing: '-0.02em', marginBottom: 4 }}>Question Bank</h1>
        <p style={{ fontSize: 14, color: '#64748b' }}>{PAST_QUESTIONS.length} questions · 2017–2024 · All mark tariffs · Extracts included</p>
      </div>

      {/* Search + filters */}
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '16px 20px', marginBottom: 20 }}>
        {/* Search */}
        <div style={{ position: 'relative', marginBottom: 16 }}>
          <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search topics, keywords, command words…"
            style={{ width: '100%', paddingLeft: 36, paddingRight: 14, paddingTop: 9, paddingBottom: 9, border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 13.5, color: '#111827', background: '#f8fafc', outline: 'none', fontFamily: 'inherit' }}
          />
        </div>

        {/* Paper filter */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', alignSelf: 'center', marginRight: 4 }}>Paper</span>
          {PAPERS.map(p => <FilterBtn key={p} val={p} current={paper} onClick={() => setPaper(p)} />)}
        </div>

        {/* Tariff filter */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', alignSelf: 'center', marginRight: 4 }}>Marks</span>
          <FilterBtn val="All" current={tariff} onClick={() => setTariff('All')} />
          {MARK_TARIFFS.map(t => <FilterBtn key={t} val={String(t)} current={tariff} onClick={() => setTariff(String(t))} />)}
        </div>

        {/* Year filter */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', alignSelf: 'center', marginRight: 4 }}>Year</span>
          {years.map(y => <FilterBtn key={y} val={y} current={year} onClick={() => setYear(y)} />)}
        </div>
      </div>

      {/* Results count */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <span style={{ fontSize: 13, color: '#64748b' }}>{filtered.length} {filtered.length === 1 ? 'question' : 'questions'}</span>
        {totalPages > 1 && (
          <span style={{ fontSize: 12, color: '#94a3b8' }}>Page {page} of {totalPages}</span>
        )}
      </div>

      {/* Question list */}
      {filtered.length === 0 ? (
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '48px 24px', textAlign: 'center', color: '#94a3b8', fontSize: 14 }}>
          No questions match your filters.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {pageItems.map(q => {
            const tc = TARIFF_COLORS[q.tariff] ?? TARIFF_COLORS[8];
            return (
              <div key={q.id} style={{
                background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: '16px 20px',
                transition: 'border-color 0.12s, box-shadow 0.12s',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#bfdbfe'; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#e2e8f0'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    {/* Meta row */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10, alignItems: 'center' }}>
                      {/* Mark tariff — most prominent */}
                      <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 5, background: tc.bg, color: tc.color, border: `1px solid ${tc.border}` }}>
                        {q.tariff} marks
                      </span>
                      <span style={{ fontSize: 11, background: '#f1f5f9', color: '#475569', borderRadius: 4, padding: '3px 8px' }}>{q.year} {q.session}</span>
                      <span style={{ fontSize: 11, background: '#f1f5f9', color: '#475569', borderRadius: 4, padding: '3px 8px' }}>{q.paper}</span>
                      <span style={{ fontSize: 11, background: '#f1f5f9', color: '#475569', borderRadius: 4, padding: '3px 8px' }}>{q.commandWord}</span>
                      <span style={{ fontSize: 11, color: '#94a3b8' }}>{q.topic}</span>
                      {/* Difficulty stars */}
                      <span style={{ display: 'flex', gap: 1 }}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={10} style={{ color: i < q.difficulty ? '#f59e0b' : '#e2e8f0', fill: i < q.difficulty ? '#f59e0b' : '#e2e8f0' }} />
                        ))}
                      </span>
                      {q.tags.includes('predicted 2025') && (
                        <span style={{ fontSize: 10, color: '#ef4444', fontWeight: 700 }}>⚡ PREDICTED</span>
                      )}
                    </div>

                    {/* Question text */}
                    <p style={{ fontSize: 14, lineHeight: 1.6, color: '#111827', fontFamily: "'Fraunces', Georgia, serif", fontStyle: 'italic', margin: '0 0 10px' }}>
                      {q.question}
                    </p>

                    {/* Extract */}
                    {q.extractText && (
                      <div style={{ borderLeft: '3px solid #e2e8f0', paddingLeft: 12, marginBottom: 10 }}>
                        <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: 4 }}>Extract</div>
                        <p style={{ fontSize: 12, color: '#64748b', lineHeight: 1.55, margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' } as React.CSSProperties}>
                          {q.extractText}
                        </p>
                      </div>
                    )}

                    {/* Tags */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                      {q.tags.slice(0, 6).map(tag => (
                        <span key={tag} style={{ fontSize: 10.5, background: '#f8fafc', color: '#64748b', border: '1px solid #e2e8f0', borderRadius: 4, padding: '2px 7px' }}>{tag}</span>
                      ))}
                    </div>
                  </div>

                  {/* Practice button */}
                  <Link href={`/?q=${q.id}`} style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    fontSize: 12.5, fontWeight: 600, color: '#1e3a5f',
                    background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 7,
                    padding: '8px 14px', textDecoration: 'none', flexShrink: 0,
                    transition: 'background 0.12s',
                  }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = '#dbeafe')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = '#eff6ff')}
                  >
                    Practice <ArrowUpRight size={12} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 24 }}>
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '8px 16px', borderRadius: 8, border: '1px solid #e2e8f0', background: '#fff', color: page === 1 ? '#cbd5e1' : '#374151', fontSize: 13, fontWeight: 500, cursor: page === 1 ? 'not-allowed' : 'pointer', fontFamily: 'inherit' }}
          >
            <ChevronLeft size={14} /> Previous
          </button>

          {/* Page numbers */}
          <div style={{ display: 'flex', gap: 4 }}>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(n => n === 1 || n === totalPages || Math.abs(n - page) <= 2)
              .reduce<(number | '…')[]>((acc, n, i, arr) => {
                if (i > 0 && n - (arr[i - 1] as number) > 1) acc.push('…');
                acc.push(n);
                return acc;
              }, [])
              .map((n, i) => n === '…' ? (
                <span key={`ellipsis-${i}`} style={{ padding: '8px 4px', color: '#94a3b8', fontSize: 13 }}>…</span>
              ) : (
                <button key={n} onClick={() => setPage(n as number)}
                  style={{ width: 36, height: 36, borderRadius: 8, border: '1px solid', fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.1s', background: page === n ? '#1e3a5f' : '#fff', color: page === n ? '#fff' : '#374151', borderColor: page === n ? '#1e3a5f' : '#e2e8f0' }}>
                  {n}
                </button>
              ))}
          </div>

          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '8px 16px', borderRadius: 8, border: '1px solid #e2e8f0', background: '#fff', color: page === totalPages ? '#cbd5e1' : '#374151', fontSize: 13, fontWeight: 500, cursor: page === totalPages ? 'not-allowed' : 'pointer', fontFamily: 'inherit' }}
          >
            Next <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
