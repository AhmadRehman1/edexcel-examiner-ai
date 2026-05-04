import { NextRequest, NextResponse } from 'next/server';
import { createServiceClient, getCurrentUser } from '@/lib/supabase/server';

const MAX_SIZE = 10 * 1024 * 1024; // 10 MB
const ALLOWED_TYPES = new Set([
  'application/pdf',
  'image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/heic', 'image/heif',
]);

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
  }

  const file = formData.get('file') as File | null;
  if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 });

  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json({ error: 'Only PDF and image files are allowed' }, { status: 400 });
  }
  if (file.size > MAX_SIZE) {
    return NextResponse.json({ error: 'File exceeds 10 MB limit' }, { status: 400 });
  }

  const isPdf    = file.type === 'application/pdf';
  const bucket   = isPdf ? 'essay-pdfs' : 'essay-images';
  const ext      = file.name.split('.').pop()?.toLowerCase() ?? (isPdf ? 'pdf' : 'jpg');
  const fileName = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const arrayBuffer = await file.arrayBuffer();
  const supabase    = await createServiceClient();

  const { data, error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(fileName, arrayBuffer, { contentType: file.type, upsert: false });

  if (uploadError) {
    console.error('Storage upload error:', uploadError);
    return NextResponse.json({ error: uploadError.message }, { status: 500 });
  }

  // Signed URL valid for 30 days — used for preview in the results view
  const { data: signedData } = await supabase.storage
    .from(bucket)
    .createSignedUrl(data.path, 30 * 24 * 3600);

  return NextResponse.json({
    path:      data.path,
    bucket,
    signedUrl: signedData?.signedUrl ?? null,
    name:      file.name,
    type:      file.type,
  });
}
