import { NextResponse } from 'next/server';
import { createServiceClient, getCurrentUser } from '@/lib/supabase/server';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const supabase = await createServiceClient();
  const { data, error } = await supabase
    .from('submissions')
    .select('id, question_text, paper_type, mark_tariff, theme, command_word, total_mark, max_marks, percentage, level_awarded, grade_equivalent, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(100);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ submissions: data ?? [] });
}
