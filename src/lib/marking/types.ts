export type PaperType = 'Paper 1' | 'Paper 2' | 'Paper 3';
export type MarkTariff = 4 | 5 | 8 | 10 | 12 | 15 | 25;
export type Theme = 'Theme 1' | 'Theme 2' | 'Theme 3' | 'Theme 4';
export type WeaknessSeverity = 'critical' | 'major' | 'minor';

export type WeaknessType =
  | 'weak_definitions'
  | 'incomplete_chains'
  | 'descriptive_writing'
  | 'weak_evaluation'
  | 'poor_judgement'
  | 'weak_extract_usage'
  | 'weak_synoptic_links'
  | 'missing_diagrams'
  | 'no_prioritisation'
  | 'weak_stakeholder'
  | 'no_quantification'
  | 'generic_evaluation';

export interface MarkingRequest {
  question: string;
  extractText?: string;
  studentAnswer: string;
  paperType: PaperType;
  markTariff: MarkTariff;
  theme?: Theme;
  commandWord?: string;
  // Attached supporting materials
  hasPdf?: boolean;
  imageCount?: number;
}

export interface AOScore {
  score: number;
  max: number;
  feedback: string;
}

export interface Weakness {
  type: WeaknessType;
  sentence: string;
  issue: string;
  fix: string;
  severity: WeaknessSeverity;
}

export interface ExaminerThought {
  paragraph: string;
  thinking: string;
}

export interface MarkingResult {
  totalMark: number;
  levelAwarded: string;
  levelReason: string;
  ao: {
    ao1: AOScore;
    ao2: AOScore;
    ao3?: AOScore;
    ao4?: AOScore;
  };
  strengths: string[];
  weaknesses: Weakness[];
  examinerThinking: ExaminerThought[];
  levelBoundary: string;
  howToReachNextLevel: string;
  aStarRewrite: string;
  rewriteExplanation: string;
}

export interface Submission {
  id: string;
  user_id: string;
  question_text: string;
  extract_text: string | null;
  student_answer: string;
  paper_type: PaperType;
  mark_tariff: MarkTariff;
  theme: Theme | null;
  command_word: string | null;
  total_mark: number;
  max_marks: number;
  percentage: number;
  level_awarded: string;
  grade_equivalent: string;
  ao1_score: number;
  ao1_max: number;
  ao1_feedback: string;
  ao2_score: number;
  ao2_max: number;
  ao2_feedback: string;
  ao3_score: number | null;
  ao3_max: number | null;
  ao3_feedback: string | null;
  ao4_score: number | null;
  ao4_max: number | null;
  ao4_feedback: string | null;
  strengths: string[];
  weaknesses: Weakness[];
  examiner_thinking: ExaminerThought[];
  level_boundary_explanation: string;
  how_to_reach_next_level: string;
  a_star_rewrite: string;
  rewrite_explanation: string;
  pdf_path: string | null;
  image_paths: string[];
  created_at: string;
}
