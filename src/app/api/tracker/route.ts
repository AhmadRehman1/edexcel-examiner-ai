import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createServiceClient, getCurrentUser } from '@/lib/supabase/server';

const upsertSchema = z.object({
  topicId:    z.string(),
  confidence: z.enum(['red', 'amber', 'green', 'unrated']),
});

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const supabase = await createServiceClient();
  const { data, error } = await supabase
    .from('topic_ratings')
    .select('topic_id, confidence, updated_at')
    .eq('user_id', user.id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ratings: data ?? [] });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const parsed = upsertSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid' }, { status: 400 });

  const { topicId, confidence } = parsed.data;
  const supabase = await createServiceClient();

  await supabase
    .from('topic_ratings')
    .delete()
    .eq('user_id', user.id)
    .eq('topic_id', topicId);

  const { error } = await supabase
    .from('topic_ratings')
    .insert({ user_id: user.id, topic_id: topicId, confidence, updated_at: new Date().toISOString() });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
