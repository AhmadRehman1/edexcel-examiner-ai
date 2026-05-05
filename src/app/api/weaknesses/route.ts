import { NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase/server';

export async function GET() {
  try {
    const supabase = await createServiceClient();
    const { data, error } = await supabase
      .from('weakness_tracker')
      .select('*')
      .is('user_id', null)
      .order('occurrences', { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ weaknesses: data ?? [] });
  } catch {
    return NextResponse.json({ weaknesses: [] });
  }
}
