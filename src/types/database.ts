export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      submissions: {
        Row: {
          id: string;
          user_id: string | null;
          question_text: string;
          extract_text: string | null;
          student_answer: string;
          paper_type: string;
          mark_tariff: number;
          theme: string | null;
          command_word: string | null;
          total_mark: number | null;
          max_marks: number | null;
          percentage: number | null;
          level_awarded: string | null;
          grade_equivalent: string | null;
          ao1_score: number | null;
          ao1_max: number | null;
          ao1_feedback: string | null;
          ao2_score: number | null;
          ao2_max: number | null;
          ao2_feedback: string | null;
          ao3_score: number | null;
          ao3_max: number | null;
          ao3_feedback: string | null;
          ao4_score: number | null;
          ao4_max: number | null;
          ao4_feedback: string | null;
          strengths: Json | null;
          weaknesses: Json | null;
          examiner_thinking: Json | null;
          level_boundary_explanation: string | null;
          how_to_reach_next_level: string | null;
          a_star_rewrite: string | null;
          rewrite_explanation: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['submissions']['Row'], 'id' | 'created_at'> & { id?: string; created_at?: string };
        Update: Partial<Database['public']['Tables']['submissions']['Insert']>;
        Relationships: [];
      };
      weakness_tracker: {
        Row: {
          id: string;
          user_id: string | null;
          weakness_type: string;
          occurrences: number;
          severity: string | null;
          first_detected: string;
          last_detected: string;
          improvement_trend: string | null;
          examples: Json;
        };
        Insert: Omit<Database['public']['Tables']['weakness_tracker']['Row'], 'id' | 'first_detected' | 'last_detected'>;
        Update: Partial<Database['public']['Tables']['weakness_tracker']['Insert']>;
        Relationships: [];
      };
      topic_ratings: {
        Row: {
          id: string;
          user_id: string | null;
          topic_id: string;
          confidence: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['topic_ratings']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['topic_ratings']['Insert']>;
        Relationships: [];
      };
      past_questions: {
        Row: {
          id: string;
          question_text: string;
          year: number;
          paper_type: string;
          mark_tariff: number;
          theme: string | null;
          topic: string | null;
          command_word: string | null;
          mark_scheme: string | null;
          difficulty_rating: number | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['past_questions']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['past_questions']['Insert']>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      upsert_weakness: {
        Args: { p_user_id: string | null; p_weakness_type: string; p_severity: string; p_example: string };
        Returns: void;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
