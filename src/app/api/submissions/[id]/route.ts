import { NextRequest, NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase/server';

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const supabase = await createServiceClient();
    const { data, error } = await supabase
      .from('submissions')
      .select('*')
      .eq('id', id)
      .is('user_id', null)
      .single();
    if (error || !data) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ submission: data });
  } catch {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
}
