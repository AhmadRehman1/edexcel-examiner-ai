import { NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase/server';

export async function GET() {
  try {
    const supabase = await createServiceClient();
    const { data, error } = await supabase
      .from('submissions')
      .select('id, question_text, paper_type, mark_tariff, theme, command_word, total_mark, max_marks, percentage, level_awarded, grade_equivalent, created_at')
      .is('user_id', null)
      .order('created_at', { ascending: false })
      .limit(100);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ submissions: data ?? [] });
  } catch {
    return NextResponse.json({ submissions: [] });
  }
}
