import { NextRequest, NextResponse } from 'next/server';
import { ALL_TOPICS } from '@/lib/revision/content';
import { searchQuestions } from '@/lib/marking/questions';

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get('q')?.trim() ?? '';
  if (!query || query.length < 2) return NextResponse.json({ topics: [], questions: [] });

  const q = query.toLowerCase();

  const topics = ALL_TOPICS.filter(t =>
    t.title.toLowerCase().includes(q) ||
    t.keyTerms.some(kt => kt.term.toLowerCase().includes(q) || kt.definition.toLowerCase().includes(q)) ||
    t.theme.toLowerCase().includes(q) ||
    t.coreChain.toLowerCase().includes(q) ||
    t.evaluationPoints.some(e => e.toLowerCase().includes(q)) ||
    t.realWorldExamples.some(e => e.toLowerCase().includes(q))
  ).slice(0, 8);

  const questions = searchQuestions(query).slice(0, 12);

  return NextResponse.json({ topics, questions, query });
}
