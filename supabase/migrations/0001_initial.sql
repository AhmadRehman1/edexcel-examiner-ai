-- Edexcel Economics Examiner AI — Initial Schema
-- Run in Supabase SQL editor or via: supabase db push

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── SUBMISSIONS ─────────────────────────────────────────────────────────────

CREATE TABLE submissions (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID REFERENCES auth.users(id) ON DELETE CASCADE,

  -- Question data
  question_text   TEXT NOT NULL,
  extract_text    TEXT,
  student_answer  TEXT NOT NULL,

  -- Question metadata
  paper_type      TEXT NOT NULL CHECK (paper_type IN ('Paper 1', 'Paper 2', 'Paper 3')),
  -- Valid 9EC0 tariffs: 4, 5, 8, 10, 12, 15, 25 (NO 20-markers — they don't exist on 9EC0)
  mark_tariff     INTEGER NOT NULL CHECK (mark_tariff IN (4, 5, 8, 10, 12, 15, 25)),
  theme           TEXT CHECK (theme IN ('Theme 1', 'Theme 2', 'Theme 3', 'Theme 4')),
  command_word    TEXT,

  -- Marking results
  total_mark      INTEGER,
  max_marks       INTEGER,
  percentage      DECIMAL(5,2),
  level_awarded   TEXT,
  grade_equivalent TEXT,

  -- AO breakdown
  ao1_score       INTEGER,
  ao1_max         INTEGER,
  ao1_feedback    TEXT,
  ao2_score       INTEGER,
  ao2_max         INTEGER,
  ao2_feedback    TEXT,
  ao3_score       INTEGER,
  ao3_max         INTEGER,
  ao3_feedback    TEXT,
  ao4_score       INTEGER,
  ao4_max         INTEGER,
  ao4_feedback    TEXT,

  -- Detailed AI feedback
  strengths                   JSONB,
  weaknesses                  JSONB,
  examiner_thinking           JSONB,
  level_boundary_explanation  TEXT,
  how_to_reach_next_level     TEXT,
  a_star_rewrite              TEXT,
  rewrite_explanation         TEXT,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_user_submissions ON submissions(user_id, created_at DESC);
CREATE INDEX idx_paper_type ON submissions(paper_type);
CREATE INDEX idx_mark_tariff ON submissions(mark_tariff);

-- ─── WEAKNESS TRACKER ────────────────────────────────────────────────────────

CREATE TABLE weakness_tracker (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id          UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  weakness_type    TEXT NOT NULL,
  occurrences      INTEGER DEFAULT 1,
  severity         TEXT CHECK (severity IN ('critical', 'major', 'minor')),
  first_detected   TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_detected    TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  improvement_trend TEXT CHECK (improvement_trend IN ('improving', 'stable', 'worsening')),
  examples         JSONB DEFAULT '[]',
  UNIQUE(user_id, weakness_type)
);

-- Helper function for atomic weakness upsert
CREATE OR REPLACE FUNCTION upsert_weakness(
  p_user_id       UUID,
  p_weakness_type TEXT,
  p_severity      TEXT,
  p_example       TEXT
) RETURNS void AS $$
DECLARE
  v_examples JSONB;
BEGIN
  -- Try update first
  UPDATE weakness_tracker
  SET
    occurrences   = occurrences + 1,
    severity      = p_severity,
    last_detected = NOW(),
    examples      = (
      SELECT jsonb_agg(elem)
      FROM (
        SELECT elem FROM jsonb_array_elements(examples) AS elem
        UNION ALL
        SELECT p_example::jsonb
        LIMIT 10
      ) sub
    )
  WHERE user_id = p_user_id AND weakness_type = p_weakness_type;

  IF NOT FOUND THEN
    INSERT INTO weakness_tracker(user_id, weakness_type, occurrences, severity, examples)
    VALUES (p_user_id, p_weakness_type, 1, p_severity, jsonb_build_array(p_example::jsonb));
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ─── PAST QUESTIONS ──────────────────────────────────────────────────────────

CREATE TABLE past_questions (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question_text   TEXT NOT NULL,
  extract_text    TEXT,
  year            INTEGER NOT NULL,
  exam_session    TEXT,
  paper_type      TEXT NOT NULL,
  paper_code      TEXT,
  question_number TEXT,
  mark_tariff     INTEGER NOT NULL,
  theme           TEXT,
  topic           TEXT,
  subtopic        TEXT,
  command_word    TEXT,
  mark_scheme     TEXT,
  examiner_report TEXT,
  common_mistakes JSONB,
  model_answer    TEXT,
  difficulty_rating INTEGER CHECK (difficulty_rating BETWEEN 1 AND 5),
  tags            TEXT[],
  synoptic_themes TEXT[],
  created_at      TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_question_search ON past_questions(paper_type, topic, mark_tariff, year);
CREATE INDEX idx_tags ON past_questions USING GIN(tags);
CREATE INDEX idx_year_desc ON past_questions(year DESC);

-- ─── TOPIC RATINGS (Topic Tracker feature) ───────────────────────────────────

CREATE TABLE topic_ratings (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  topic_id    TEXT NOT NULL,                          -- e.g. 'theme1_ped'
  confidence  TEXT NOT NULL CHECK (confidence IN ('red', 'amber', 'green', 'unrated')),
  updated_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, topic_id)
);

CREATE INDEX idx_topic_ratings_user ON topic_ratings(user_id);

-- ─── ROW LEVEL SECURITY ──────────────────────────────────────────────────────

ALTER TABLE submissions     ENABLE ROW LEVEL SECURITY;
ALTER TABLE weakness_tracker ENABLE ROW LEVEL SECURITY;
ALTER TABLE topic_ratings   ENABLE ROW LEVEL SECURITY;

CREATE POLICY "users own submissions"
  ON submissions FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "users own weaknesses"
  ON weakness_tracker FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "users own topic_ratings"
  ON topic_ratings FOR ALL USING (auth.uid() = user_id);

-- past_questions is read-only for all authenticated users
ALTER TABLE past_questions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "authenticated read past_questions"
  ON past_questions FOR SELECT USING (auth.role() = 'authenticated');

