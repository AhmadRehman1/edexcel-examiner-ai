import { NextResponse } from 'next/server';
import { createServiceClient, getCurrentUser } from '@/lib/supabase/server';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const supabase = await createServiceClient();
  const { data, error } = await supabase
    .from('weakness_tracker')
    .select('*')
    .eq('user_id', user.id)
    .order('occurrences', { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ weaknesses: data ?? [] });
}
