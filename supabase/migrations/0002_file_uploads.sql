-- File upload support: PDF and image attachments per submission
-- Run AFTER creating the storage buckets via Supabase dashboard:
--   1. Go to Storage → Create bucket → Name: "essay-pdfs"   → Private (toggle off public)
--   2. Go to Storage → Create bucket → Name: "essay-images" → Private (toggle off public)

-- ─── Add file columns to submissions ─────────────────────────────────────────

ALTER TABLE submissions
  ADD COLUMN IF NOT EXISTS pdf_path    TEXT,
  ADD COLUMN IF NOT EXISTS image_paths TEXT[] DEFAULT '{}';

-- ─── Storage RLS policies ────────────────────────────────────────────────────
-- File paths are stored as {user_id}/{timestamp}-{random}.{ext}
-- RLS checks that the first path segment matches the authenticated user's id.

-- PDF bucket
CREATE POLICY "Users can upload their own PDFs"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'essay-pdfs'
    AND auth.uid()::text = (string_to_array(name, '/'))[1]
  );

CREATE POLICY "Users can read their own PDFs"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'essay-pdfs'
    AND auth.uid()::text = (string_to_array(name, '/'))[1]
  );

CREATE POLICY "Users can delete their own PDFs"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'essay-pdfs'
    AND auth.uid()::text = (string_to_array(name, '/'))[1]
  );

-- Images bucket
CREATE POLICY "Users can upload their own images"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'essay-images'
    AND auth.uid()::text = (string_to_array(name, '/'))[1]
  );

CREATE POLICY "Users can read their own images"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'essay-images'
    AND auth.uid()::text = (string_to_array(name, '/'))[1]
  );

CREATE POLICY "Users can delete their own images"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'essay-images'
    AND auth.uid()::text = (string_to_array(name, '/'))[1]
  );
